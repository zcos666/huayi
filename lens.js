'use strict';
const $=id=>document.getElementById(id);
const show=(element,on)=>{if(typeof element==='string')element=$(element);element.hidden=!on};
const nextPaint=()=>new Promise(resolve=>requestAnimationFrame(resolve));
const pauseFor=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const nowSeconds=()=>performance.now()*.001;
const smallScreen=()=>window.matchMedia('(pointer: coarse)').matches||innerWidth<=700;
const isWeixin=/MicroMessenger/i.test(navigator.userAgent);
const prefersCalm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const STAMP_FONT='"Songti SC","STSong","Noto Serif SC","SimSun",serif';
const U_FONT='-apple-system,"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
const pictureCache=new Map,scriptCache=new Map;
const asset=(spot,set='k')=>'a/'+set+'/'+spot.key+'.webp';
function preload(path){
 if(pictureCache.has(path))return pictureCache.get(path);
 const r=new Promise((resolve,reject)=>{
  const m=new Image();m.decoding='async';
  m.onerror=()=>{pictureCache.delete(path);reject(Error('图片没有加载好，请再试一次'))};
  m.onload=()=>resolve(m);m.src=path
 });
 if(pictureCache.size>21)pictureCache.delete(pictureCache.keys().next().value);
 pictureCache.set(path,r);return r
}
function script(src){
 if(scriptCache.has(src))return scriptCache.get(src);
 const a=new Promise((resolve,reject)=>{
  let tag=document.createElement('script');
  tag.onload=resolve;tag.onerror=()=>{scriptCache.delete(src);tag.remove();reject(Error('组件没加载好，再试一次'))};
  tag.async=true;tag.src=src+'?v=3.10';document.head.appendChild(tag)
 });scriptCache.set(src,a);return a
}
function made(W,H){let q=document.createElement('canvas');q.width=W;q.height=H;return q}
function fitDraw(ctx,img,x,y,w,h,fx=.5,fy=.5,z=1){
 const s=Math.max(w/img.width,h/img.height)*z,a=w/s,b=h/s;
 ctx.drawImage(img,(img.width-a)*fx,(img.height-b)*fy,a,b,x,y,w,h)
}
function setSize(canvas,w,h){if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h}}
function resolution(factor=1){
 let ratio=Math.min(devicePixelRatio||1,smallScreen()?2:1.58,Math.sqrt((smallScreen()?850000:1740000)/(innerWidth*innerHeight)))*factor;
 return [Math.round(innerWidth*ratio),Math.round(innerHeight*ratio)]
}
const windBits=(()=>{let r=seeded(151901);return Array.from({length:235},()=>[r(),r(),r(),r(),r()])})();
function flakes(cx,W,H,t,count=125,c=.94){
 for(let i=0;i<count;i++){
  let [a,b,j,z,u]=windBits[i];
  let speed=.43+j*.65;let x=mod(a*W-17.4*speed*t+14*Math.sin(z*TAU+t*speed*.96),W+18)-9;
  let y=mod(b*H+50*t*speed,H+18)-9;
  let size=(.66+1.36*z*z+2.41*(u>.967))*clamp(H/786,.781,2.11);
  cx.fillStyle='rgba(249,252,255,'+((.24+u*.575)*(u>.967?.46:1)*c)+')';
  cx.beginPath();cx.arc(x,y,size,0,TAU);cx.fill()
 }
}
let snowId=0;
function snowfall(enable){
 show('snow',enable);
 cancelAnimationFrame(snowId);
 if(!enable)return;
 let c=$('snow'),ctx=c.getContext('2d'),prev=-100;
 function paint(now){
  if(now-prev>39){
   let w=innerWidth,h=innerHeight;setSize(c,w,h);
   ctx.clearRect(0,0,w,h);
   flakes(ctx,w,h,now*.001,Math.round(clamp(w*h/4931,83,234)),.94);prev=now
  }
  if(!prefersCalm)snowId=requestAnimationFrame(paint);
 }
 paint(performance.now())
}
// Horizontal cube faces in N/E/S/W order, then zenith and nadir.
// No WebGL dependency. Only reprojects while the user is turning.
class SnowLens{
 constructor(){this.key='';this.data=null;this.promise=null}
 async load(spot){
  if(this.key===spot.key&&this.data)return this;
  const key=spot.key,uri=asset(spot,'v');
  const m=await preload(uri);
  const c=made(m.width,m.height),cx=c.getContext('2d',{willReadFrequently:true});
  cx.drawImage(m,0,0);
  const px=cx.getImageData(0,0,m.width,m.height);
  const v=new Uint32Array(px.data.buffer);
  this.key=key;this.data=v;this.N=m.width/3;
  c.width=c.height=1;pictureCache.delete(uri);return this
 }
 draw(c,cam,W,H){
  if(!this.data)return;
  const data=this.data,N=this.N,stride=N*3,half=N*.5,offset=N*stride;
  const {dir,r,u,A,B}=camera(cam,W,H);
  setSize(c,W,H);
  const x=c.getContext('2d',{alpha:false});
  if(!this.frame||this.frame.width!==W||this.frame.height!==H)this.frame=x.createImageData(W,H);
  let dst=new Uint32Array(this.frame.data.buffer);
  let tx=2*A/W,ty=2*B/H,dx=tx*r[0],dy=tx*r[1],dz=tx*r[2];
  let o=0;
  for(let y=0;y<H;y++){
   let side=B-ty*(y+.5),left=.5*tx-A;
   let a=dir[0]+left*r[0]+side*u[0],b=dir[1]+left*r[1]+side*u[1],z=dir[2]+left*r[2]+side*u[2];
   for(let i=0;i<W;i++,a+=dx,b+=dy,z+=dz){
    let j=Math.abs(a),k=Math.abs(b),l=Math.abs(z),f,xc,yc,d;
    if(k>=j&&k>=l){f=b>=0?0:N+N;xc=b>=0?a:-a;yc=-z;d=k}
    else if(j>=l){f=a>=0?N:offset;xc=a>=0?-b:b;yc=-z;d=j}
    else{f=offset+N+(z>=0?0:N);xc=z>=0?-a:a;yc=-b;d=l}
    let px=Math.min(N-1.001,Math.max(0,half*(1+xc/d)-.5)),py=Math.min(N-1.001,Math.max(0,half*(1+yc/d)-.5));
    let ix=px|0,iy=py|0,hx=(px-ix)*256|0,hy=(py-iy)*256|0;
    let index=f+stride*iy+ix,v0=data[index],v1=data[index+1],v2=data[index+stride],v3=data[index+stride+1];
    let sum0=((((v0&16711935)*(256-hx)+(v1&16711935)*hx)>>>8)&16711935)|((((v0&65280)*(256-hx)+(v1&65280)*hx)>>8)&65280);
    let sum1=((((v2&16711935)*(256-hx)+(v3&16711935)*hx)>>>8)&16711935)|((((v2&65280)*(256-hx)+(v3&65280)*hx)>>8)&65280);
    dst[o++]=4278190080|(((((sum0&16711935)*(256-hy)+(sum1&16711935)*hy)>>>8)&16711935)|((((sum0&65280)*(256-hy)+(sum1&65280)*hy)>>8)&65280))
   }
  }
  x.putImageData(this.frame,0,0);return c
 }
}
function sight(mark){return gaze(loc(mark.p,mark.yaw,0,0,HEAD),mark.yaw,mark.tilt,SCHOOL[mark.i].fov||74)}
function plateOf(lens,mark){
 let can=made(856,542);lens.draw(can,sight(mark),856,542);return can
}
function detail(img,mark,level=0){
 if(mark.card&&img.sourceCard)return cluePhoto(img,mark.card,level);

 const c=made(736,432),g=c.getContext('2d');
 const fx=.323+((mark.seed||0)%59)/161,fy=.316+((mark.seed||0)%31)/101;
 fitDraw(g,img,0,0,736,432,fx,fy,[2.63,1.611,1][level]);return c
}
function fittedPlan(mark,guest,nav=null){
 if(nav){
  let p=groundPoint(nav,mark.p,.197);
  if(p&&Math.abs(p[2]-mark.p[2])<.182){
   let exact=filmPlan(nav,{...mark,p},guest);
   if(exact)return exact
  }
 }
 const site=ZONES[mark.i];
 const st=site.st,place=SCHOOL[mark.i],lane=stageLane(st),steps=foots(lane);
 const route=mark.path?.length>1?mark.path:[{p:site.anchor.p,yaw:mark.yaw,tilt:mark.tilt,t:0},{p:site.anchor.p,yaw:mark.yaw,tilt:mark.tilt,t:6}];
 return {st,place,mark:{...mark,p:site.anchor.p},guest,lane,steps,tracks:[],route,beg:0,end:6,approx:!atRest(mark.p,mark.i)}
}
function onScreen(c,p,w,h){
 let v=V.sub(p,c.p),d=V.dot(v,c.dir);
 if(d<.023)return null;
 let scale=w/(2*c.A*d);
 return [w*.5+V.dot(v,c.r)*scale,h*.5-V.dot(v,c.u)*scale,scale]
}
function surfaceSpot(cx,proj,p,w,h){
 let a=onScreen(proj,p,w,h);if(!a)return;
 cx.save();cx.translate(a[0],a[1]);cx.scale(.422*a[2],.111*a[2]);
 let s=cx.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,'rgba(11,19,32,.55)');s.addColorStop(.56,'rgba(21,29,47,.26)');s.addColorStop(1,'rgba(18,30,52,0)');
 cx.fillStyle=s;cx.fillRect(-1,-1,2,2);cx.restore()
}
let miniPass;
function textRows(cx,str,width,lines=3){
 let parts=[],line='';
 for(let ch of Array.from(str||'')){
  if(cx.measureText(line+ch).width>width&&line.length){parts.push(line);line=''}
  line+=ch
 }
 if(line)parts.push(line);
 if(parts.length>1){
  const shorter=Array.from(str||'');
  const goal=Math.ceil(shorter.length/parts.length);
  const cuts=[];let pos=0;
  for(let q=0;q<parts.length;q++){
   let n=q===parts.length-1?shorter.length:Math.min(shorter.length,pos+goal);
   if('，。？！：；”」…'.includes(shorter[n]||' '))n++;
   let chunk=shorter.slice(pos,n).join('');
   cuts.push(chunk);pos=n
  }
  if(cuts.every(s=>s&&cx.measureText(s).width<=width))parts=cuts
 }
 if(parts.length>lines){parts=parts.slice(0,lines);parts[lines-1]=Array.from(parts[lines-1]).slice(0,-1).join('')+'…'}
 return parts
}
function shading(cx,W,H,top=.41,bottom=.52){
 let g=cx.createLinearGradient(0,0,0,H);
 for(let [v,op]of [[0,top],[.39,0],[.61,0],[1,bottom]])g.addColorStop(v,'rgba(9,18,32,'+op+')');
 cx.fillStyle=g;cx.fillRect(0,0,W,H)
}
function projectionForPlate(st,key,w,h,zoom,fx,fy){
 let cam=crane(st,1,.5625,key);
 const c=camera(cam,w,h);
 let s=1.0/zoom*Math.min(1,w/h);
 c.A=c.A/.55*s;c.B=c.A*h/w;
 return {cam,c}
}
// For a phone without WebGL 2 the campus is photographed at the same
// physical focal length as the articulated 3D figures, with snow added live.
class LightCast{
 constructor(plan,picture=null){
  this.plan=plan;this.picture=picture;this.sheet={};this.mini=null
 }
 async ready(){
  const {place,mark,guest}=this.plan;
  if(miniPass===undefined){
   try{miniPass=new MiniStage()}catch{miniPass=null}
  }
  if(miniPass){
   try{await miniPass.ensure([mark.id,guest.id])}catch{miniPass=null}
  }
  this.mini=miniPass;
  let tasks=[preload(asset(place,'j')).then(x=>this.empty=x)];
  if(!this.picture)tasks.push(preload(asset(place)).then(x=>this.picture=x));
  for(let id of new Set([mark.id,guest.id]))for(let f of [0,1])tasks.push(preload('a/u/'+id+'-'+f+'.webp').then(x=>this.sheet[id+'-'+f]=x));
  await Promise.all(tasks);return this
 }
 frame(cx,t,W,H,walk=null){
  let {st,place,mark,guest}=this.plan,{a,sign,p,q}=st;
  const b=t/BEAT;
  const zoom=walk!=null?lerp(1,1.756,smooth(walk)):b<4?1+(b/4)*.149:b<8?1.84-.24*smooth((b-4)/4):b<12?1.61+.263*smooth((b-8)/4):b<16?1.32+.082*smooth((b-12)/4):1.389-.389*smooth((b-16)/9.03);
  const sky=mark.card?WINTER_LIGHT[mark.card.sky].night:place.night;
  if(walk==null&&b<4){
   fitDraw(cx,this.picture,0,0,W,H,.481+.04*smooth(b/4),.5,zoom);
   flakes(cx,W,H,t,76);return
  }
  let side=Math.max(W,H)*zoom,ox=(W-side)*.5,oy=(H-side)*.5;
  let aim=0;
  if(walk!=null||b<12)aim=sign*(walk==null?.118:.095)*side;
  if(walk==null&&b>=4&&b<8)aim=-sign*.087*side;
  aim=clamp(aim,-(side-W)*.5,(side-W)*.5);
  ox+=aim;
  const C=crane(st,1,.5625,place.key);
  C.fov=2*Math.atan(Math.tan(C.fov*.5*d2r)/.55)/d2r;
  let edge=Math.min(smallScreen()?1272:1684,Math.round(side));
  let proj=camera(C,side,side);
  cx.drawImage(this.empty,ox,oy,side,side);
  const state=worldFrame(C,81.947+t,sky);
  const wave=walk!=null?.5+.5*Math.sin(t*1.86):smooth((b-7.56)/1.54)*(1-smooth((b-10.34)/1.57));
  const turn=sign*(.221+.534*wave);
  const fig=[];
  if(walk!=null||b>=7.93)fig.push([mark.id,p,{turn:sign*(.28+.793*wave),grip:1,gripSide:sign,tuck:.972,smile:.422}]);
  if(walk==null&&(b<8||b>=12)){
   const r=smooth((b-4)/5);
   const dz=b<8?Math.min(.608,(st.lane.length-1)*.24)*(1-r):.103*(1-smooth((b-12)/1.493));
   const v=loc(q,a,.01,-dz);
   fig.push([guest.id,v,{turn:-sign*.582,m:b<8?.8:0,d:t*1.34,grip:paceAt(4,5,t),gripSide:-sign,tuck:.86}])
  }
  cx.save();cx.translate(ox,oy);
  // Foot marks are placed in world metres through the same lens.
  for(let j=0;j<9;j++){
   let r=j*.294+.41,pos=loc(p,a,(j%2?-.096:.096)+sign*.036*j,-r,.032);
   let t2=onScreen(proj,pos,side,side);if(!t2)continue;
   let [x,y,sc]=t2;
   cx.save();cx.translate(x,y);cx.rotate((j%2?1:-1)*.142-.026);cx.scale(sc*.072,sc*.054);
   let warmth=.5+.5*Math.sin(4.44*t+j*.96);
   let radial=cx.createRadialGradient(0,0,0,0,0,2.39);
   radial.addColorStop(0,'rgba(255,208,121,'+(.53+.23*warmth)+')');radial.addColorStop(1,'rgba(247,161,83,0)');
   cx.fillStyle=radial;cx.fillRect(-2.4,-2.4,4.8,4.8);
   cx.fillStyle='rgba(79,59,50,.62)';cx.beginPath();cx.ellipse(0,-.49,.81,.879,0,0,TAU);cx.ellipse(.04,.884,.62,.447,0,0,TAU);cx.fill();
   cx.fillStyle='rgba(253,182,93,'+(.52+.171*warmth)+')';cx.fill();
   cx.strokeStyle='rgba(255,238,196,.653)';cx.lineWidth=.064;cx.stroke();
   cx.fillStyle='rgba(97,54,23,.292)';for(let i=0;i<4;i++)cx.fillRect(-.494,-1+.316*i,1.01,.066);
   cx.restore()
  }
  for(let [id,pos,o]of fig){pose(state,id,pos,a,o);surfaceSpot(cx,proj,pos,side,side)}
  if(this.mini){
   try{cx.drawImage(this.mini.draw(state,edge,edge),0,0,side,side)}
   catch{this.mini=null;miniPass=null}
  }
  if(!this.mini)for(let [id,pos,o]of fig){
   let d=onScreen(proj,pos,side,side);if(d){
    let [x,y,s]=d;let pic=this.sheet[id+'-'+(o.wave>.48?1:0)];
    cx.drawImage(pic,x-.617*s,y-1.889*s,1.24*s,2*s)
   }
  }
  cx.restore();
  if((!mark.card||!(mark.card.sky%2))&&!['class','lunch','stairs'].includes(place.key))flakes(cx,W,H,t,77,.76)
 }
}
