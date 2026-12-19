'use strict';
const PI=Math.PI,TAU=2*PI,d2r=PI/180,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(x,a)),lerp=(a,b,t)=>a+(b-a)*t,smooth=x=>clamp(x)**2*(3-2*clamp(x)),mod=(a,b)=>((a%b)+b)%b;
const V={add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],mul:(p,k)=>[p[0]*k,p[1]*k,p[2]*k],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len:p=>Math.hypot(p[0],p[1],p[2]),norm:p=>V.mul(p,1/(V.len(p)||1)),mix:(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)};
const Z=[0,0,1],R0=[1,0,0];
function path4(a,b,c,d,f){
 return a.map((x,i)=>{let y=b[i],z=c[i],w=d[i];return y+.5*f*(z-x+f*(2*x-5*y+4*z-w+f*(3*(y-z)+w-x)))});
}
function mulMat(a,b){
 const out=new Float32Array(16);
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)out[i+4*j]=a[i]*b[j*4]+a[i+4]*b[j*4+1]+a[i+8]*b[j*4+2]+a[i+12]*b[j*4+3];
 return out;
}
function view(p,dir,up=Z){
 const f=V.mul(dir,-1),r=V.norm(V.cross(up,f)),u=V.cross(f,r);
 return [r[0],u[0],f[0],0,r[1],u[1],f[1],0,r[2],u[2],f[2],0,-V.dot(p,r),-V.dot(p,u),-V.dot(p,f),1];
}
const NEAR=.145,FAR=1330;
function camera(cam,w,h,jitter=[0,0]){
 const p=cam.p,dir=V.norm(V.sub(cam.at,p)),R=V.norm(V.cross(dir,Math.abs(dir[2])>.99998?[0,1,0]:Z)),U=V.cross(R,dir);
 const yaw=cam.roll||0,r=V.add(V.mul(R,Math.cos(yaw)),V.mul(U,Math.sin(yaw))),u=V.cross(r,dir);
 const a=w/h,A=Math.tan(.5*(cam.fov||67)*d2r)*(cam.fixH?1:Math.min(1,Math.pow(a/1.62,.70))), B=A/a;
 const m=[1/A,0,0,0,0,1/B,0,0,jitter[0]*2/w,jitter[1]*2/h,-(FAR+NEAR)/(FAR-NEAR),-1,0,0,-2*FAR*NEAR/(FAR-NEAR),0];
 const vp=mulMat(m,view(p,dir,u));
 return {p,dir,r,u,A,B,vp,aspect:a};
}
function ortho(center,dir,width,far=1200) {
 const eye=V.add(center,V.mul(dir,far*.5)),k=2/width;
 return mulMat([k,0,0,0,0,k,0,0,0,0,-2/(far-1),0,0,0,-(far+1)/(far-1),1],view(eye,V.mul(dir,-1),dir[2]>.999?[0,1,0]:Z));
}
function seeded(seed=71316){return ()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296}}

// Collision and traversal are independent of rendering and shared with the test runner.
// Coordinates are metres, Z up. Floors are sloped rectangles, buildings vertical boxes.
const HEAD=1.60, BODY=.219, FLOOR=.092;
function polygon(ps){
 let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,segs=[];
 for(let i=0,j=ps.length-1;i<ps.length;j=i++){
  const [x,y]=ps[i],[a,b]=ps[j];
  x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
  if(b!==y)segs.push([x,y,b,(a-x)/(b-y)])
 }
 return (x,y)=>{
  if(x<x0||x>x1||y<y0||y>y1)return false;
  let inside=false;
  for(const t of segs)if((t[1]>y)!==(t[2]>y)&&x<t[0]+t[3]*(y-t[1]))inside=!inside;
  return inside
 }
}
class Footing{
 constructor(w){
  this.world=w;this.table=new Map;this.floors=new Map;
  this.outline=polygon(w.params.boundary);
  this.water=w.lakes.map(polygon);this.deck=w.params.overwater.map(([p,z])=>[polygon(p),z]);
  this.bridge=polygon(w.params.bridge);
  this.build(this.table,w.bounds,.51);this.build(this.floors,w.floors,.35);
  this.empty=[];this.hits=[0,0,0,-1];this.level='';
 }
 key(x,y){return Math.floor(x/7.5)*4096+Math.floor(y/7.5)}
 build(out,boxes,margin){
  for(let i=0;i<boxes.length;i++){
   const [x,y,w,h,ang,b,t,name]=boxes[i],c=Math.cos(ang),s=Math.sin(ang);
   const ex=Math.abs(w*c)+Math.abs(h*s)+margin,ey=Math.abs(h*c)+Math.abs(w*s)+margin;
   const rec={x,y,w,h,c,s,b,t,i,name};
   for(let a=Math.floor((x-ex)/7.5);a<=Math.floor((x+ex)/7.5);a++)
   for(let d=Math.floor((y-ey)/7.5);d<=Math.floor((y+ey)/7.5);d++){
    let k=4096*a+d;if(!out.has(k))out.set(k,[]);
    out.get(k).push(rec)
   }
  }
 }
 height(x,y,z,arrive=false){
  this.level='';
  if(!this.outline(x,y))return NaN;
  let best=Infinity,closest=-Infinity,pad=false;
  for(const b of this.floors.get(this.key(x,y))||this.empty){
   const dx=x-b.x,dy=y-b.y;
   if(Math.abs(dx*b.c+dy*b.s)>b.w+.008)continue;
   let ly=-dx*b.s+dy*b.c;
   if(Math.abs(ly)>b.h+.008)continue;
   let floor=b.b+(b.t-b.b)*clamp(.5+.5*ly/b.h);
   let dist=Math.abs(floor-z);
   if(dist<best-1e-4||(Math.abs(dist-best)<1e-4&&floor>closest)){
    closest=floor;best=dist;this.level=b.name||'';
   }
  }
  if(best<(arrive?.67:.321)){if(this.level==='白石桥'||this.level==='知行亭'||this.level==='')pad=true}
  else {
   if(best!==Infinity)return NaN;
   closest=FLOOR;
  }
  if(!pad){
   for(const [test,floor]of this.deck)if(test(x,y)){closest=floor;pad=true;break}
   if(!pad&&!this.bridge(x,y))for(const test of this.water)if(test(x,y))return NaN;
  }
  if(typeof top9==='function'&&y>=-84&&y<=-30&&Math.abs(x)<=11.2){
   const top=top9(this,x,y,z,closest);
   if(top>closest)return top;
   if(z>.49&&z<.56&&closest<.31&&Math.abs(z-closest)<.56)return closest
  }
  if(Math.abs(z-closest)>(arrive?.68:.333))return NaN;
  return closest
 }
 hit(x,y,z,r=BODY){
  let peak=0,id=-1;
  for(const b of this.table.get(this.key(x,y))||this.empty){
   if(z+.187>=b.t||Math.max(z,this.airZ9??z)+1.731<=b.b)continue;
   const dx=x-b.x,dy=y-b.y;
   const ax=dx*b.c+dy*b.s;
   if(Math.abs(ax)>=b.w+r)continue;
   const ay=-dx*b.s+dy*b.c;
   if(Math.abs(ay)>=b.h+r)continue;
   let u=ax-clamp(ax,-b.w,b.w),v=ay-clamp(ay,-b.h,b.h);
   let d2=u*u+v*v;
   if(d2>=r*r-1e-8)continue;
   let d=Math.sqrt(d2);
   if(d<.000001){
    if(b.w-Math.abs(ax)<b.h-Math.abs(ay)){u=ax>=0?1:-1;v=0;d=Math.abs(ax)-b.w}
    else{u=0;v=ay>=0?1:-1;d=Math.abs(ay)-b.h}
   }else{u/=d;v/=d}
   if(r-d>peak){
    peak=r-d;id=b.i;
    this.hits[0]=u*b.c-v*b.s;this.hits[1]=u*b.s+v*b.c;
   }
  }
  this.hits[2]=peak;this.hits[3]=id;return id;
 }
 valid(p){
  let z=this.height(p[0],p[1],p[2]);return Number.isFinite(z)&&Math.abs(z-p[2])<.12&&this.hit(p[0],p[1],z)<0;
 }
 landing(p,search=true,any=false){
  const x=p[0],y=p[1],z=p[2]-HEAD;
  const test=(x,y,z)=>{
   let h=this.height(x,y,z,true);
   if(Number.isFinite(h)&&this.hit(x,y,h)<0)return [x,y,h];
  };
  let place=test(x,y,z);
  if(place||!search)return place;
  for(let r=.09;r<=(any?28:2.6);r+=r>3?.43:.09){
   const n=Math.ceil(6*r/(r>3?.52:.14));
   for(let i=0;i<n;i++){
    let px=x+r*Math.cos(i*TAU/n),py=y+r*Math.sin(i*TAU/n);
    place=test(px,py,z);if(place)return place
   }
  }
 }
 try(p,x,y,slide){
  let z=this.height(x,y,p[2]);if(!Number.isFinite(z))return false;
  for(let iter=0;iter<=3;iter++){
   if(this.hit(x,y,z)<0){
    p[0]=x;p[1]=y;p[2]=z;return true
   }
   if(!slide||this.hits[2]>.192)return false;
   let d=this.hits[2]+.00017;
   x+=this.hits[0]*d;y+=this.hits[1]*d;
   z=this.height(x,y,p[2]);if(!Number.isFinite(z))return false;
  }
  return false
 }
 move(p,dx,dy){
  let sx=p[0],sy=p[1];let n=Math.max(1,Math.ceil(Math.hypot(dx,dy)/.134));
  dx/=n;dy/=n;
  for(let i=0;i<n;i++){
   let x=p[0],y=p[1];
   if(!this.try(p,x+dx,y+dy,true)){
    if(Math.abs(dx)>=Math.abs(dy)){
     if(!this.try(p,x+dx,y,false)&&!this.try(p,x,y+dy,false))break;
    }else if(!this.try(p,x,y+dy,false)&&!this.try(p,x+dx,y,false))break;
   }
  }
  return Math.hypot(p[0]-sx,p[1]-sy)
 }
}
function facing(cam){
 const v=V.sub(cam.at,cam.p);
 return [Math.atan2(v[0],v[1]),Math.atan2(v[2],Math.hypot(v[0],v[1]))]
}
function gaze(p,yaw,pitch,fov=72,roll=0){
 let c=Math.cos(pitch);
 return {p,at:[p[0]+Math.sin(yaw)*c,p[1]+Math.cos(yaw)*c,p[2]+Math.sin(pitch)],fov,roll}
}
class Walker{
 constructor(world){
  this.world=world;this.nav=new Footing(world);this.steps=new Float32Array(64).fill(-999);
  this.stepCount=0;this.lastPlace=null;
  this.go(world.spot.balcony);
 }
 go(cam){
  const [yaw,pitch]=facing(cam);let fly=!!cam.fly;
  let p=fly?null:this.nav.landing(cam.p,true);
  if(!p)fly=true;
  if(fly)p=[cam.p[0],cam.p[1],cam.p[2]-HEAD];
  if(!fly)this.lastPlace=cam;
  this.place=cam;this.p=p;this.yaw=yaw;this.pitch=pitch;this.fov=cam.fov||74;
  this.height=cam.p[2];this.eyeOffset=this.height-(p[2]+HEAD);
  this.bob=0;this.foot=0;this.travel=0;this.vx=this.vy=this.vz=0;
  this.fly=fly;this.still=true;this.roll=cam.roll||0;
 }
 changeMode(){
  if(this.fly){
   let p=this.nav.landing([this.p[0],this.p[1],HEAD+FLOOR],true,true);
   if(!p)this.go(this.lastPlace||this.world.spot.balcony);
   else this.go({...gaze([p[0],p[1],p[2]+HEAD],this.yaw,clamp(this.pitch,-.44,.31),78),name:'校园漫步'});
  }else{
   this.fly=true;this.p[2]+=2.41;this.height=this.p[2]+HEAD;
   this.eyeOffset=0;
  }
 }
 turn(dx,dy){
  this.yaw+=dx;this.pitch=clamp(this.pitch+dy,-1.508,1.43);
 }
 tick(dt,input,footstep){
  const {x=0,y=0,z=0,run=false,quiet=false}=input;
  const norm=Math.max(1,Math.hypot(x,y));
  const A=Math.sin(this.yaw),B=Math.cos(this.yaw),sp=(this.fly?(run?49:17.4):(run?5.606:2.56))/norm;
  const airborne=this.nav.airZ9!=null;const e=1-Math.exp(-dt*(this.fly?8:airborne?(x||y?5.7:2.15):16));
  this.vx=lerp(this.vx,(A*y+B*x)*sp,e);this.vy=lerp(this.vy,(B*y-A*x)*sp,e);
  this.vz=lerp(this.vz,this.fly?z*sp*.815:0,e);
  if(Math.abs(this.vx)+Math.abs(this.vy)+Math.abs(this.vz)<.015)this.vx=this.vy=this.vz=0;
  let d=0;
  if(this.fly){
   const p=this.p;
   p[0]=clamp(p[0]+dt*this.vx,-298,457);p[1]=clamp(p[1]+dt*this.vy,-323,313);
   p[2]=clamp(p[2]+dt*this.vz,-1.495,245);
   d=Math.hypot(this.vx,this.vy,this.vz)*dt;
  }else if(this.vx||this.vy){
   d=this.nav.move(this.p,dt*this.vx,dt*this.vy);
   let rate=(run?1.281:.927);
   if(!airborne)this.travel+=d/rate;
   if(!airborne&&this.travel>this.foot+.51){
    this.foot++;
    let direction=Math.atan2(this.vx,this.vy),a=direction+(this.foot%2?1:-1)*.087;
    let side=(this.foot%2?.103:-.103);
    if(this.p[2]<.56){
     this.steps.set([this.p[0]+side*Math.cos(a),this.p[1]-side*Math.sin(a),Math.cos(a),-Math.sin(a)],this.stepCount++%16*4)
    }
    if(footstep)footstep(this.p,this.foot%2,run,this.nav.level);
   }
  }
  if(d>.0001)this.still=false;
  if(!this.still){
   this.eyeOffset*=Math.exp(-dt*5.6);
   this.fov=lerp(this.fov,this.fly?(run?86:77):(run&&!this.steady10?83:76),1-Math.exp(-dt*4.72));
  }
  this.height=lerp(this.height,this.p[2]+HEAD+this.eyeOffset,1-Math.exp(-dt*(this.fly?25:17)));
  this.bob=lerp(this.bob,!quiet&&!airborne&&!this.fly&&d>.003?(run?1.45:1):0,1-Math.exp(-dt*13));
  this.roll*=Math.exp(-dt*9);
  return d
 }
 view(){
  let t=this.travel*PI,b=this.steady10?0:this.bob;
  const sway=Math.sin(t)*.018*b;
  const p=[this.p[0]+Math.cos(this.yaw)*sway,this.p[1]-Math.sin(this.yaw)*sway,this.height+b*(.007-.021*Math.cos(t*2))];
  return gaze(p,this.yaw,this.pitch+.0016*b*Math.sin(2*t),this.fov,this.roll+sway*.21)
 }
 stop(){this.vx=this.vy=this.vz=0;this.bob=0}
}
