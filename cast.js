'use strict';
// School performers. Rigid skin transforms are interpolated as normalised dual quaternions.
// z-up, y-forward, all distances in metres. The web and Blender animation use this solver.
const EMPTY_GROUND=new Float32Array(8),EMPTY_TRACKS=new Float32Array(28*4),UNIFORM_COLORS={};
const StageRig=(()=>{
 const {sin,cos,sqrt,atan2,abs,min,max,acos,PI,hypot}=Math;
 const tau=2*PI,ease=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));
 const mix=(a,b,t)=>a+(b-a)*t,at=(a,b,t)=>ease((t-a)/(b-a)),I=[0,0,0,1],zero=[0,0,0],X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
 const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],sum=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
 const mul=(p,k)=>[p[0]*k,p[1]*k,p[2]*k],lerp=(a,b,t)=>sum(mul(a,1-t),mul(b,t)),dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const unit=v=>mul(v,1/(hypot(...v)||1)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const prod=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-dot(a,b)];
 const qnorm=q=>{let w=1/(hypot(...q)||1);return q.map(i=>i*w)};
 const quat=(axis,a)=>[...mul(axis,sin(a*.5)),cos(a*.5)];
 const rx=a=>quat(X,a),ry=a=>quat(Y,a),rz=a=>quat(Z,a),rot=(z,x=0,y=0)=>prod(rz(z),prod(rx(x),ry(y)));
 function arc(u,v){
  u=unit(u);v=unit(v);
  if(dot(u,v)<-.99995)return quat(unit(cross(u,abs(u[2])>.7?X:Z)),PI);
  return qnorm([...cross(u,v),1+dot(u,v)]);
 }
 function slerp(a,b,t){
  let cosi=dot(a,b)+a[3]*b[3];if(cosi<0){b=b.map(x=>-x);cosi=-cosi}
  if(cosi>.9997)return qnorm(a.map((x,i)=>mix(x,b[i],t)));
  let ang=acos(cosi);return a.map((x,i)=>(sin((1-t)*ang)*x+sin(t*ang)*b[i])/sin(ang))
 }
 const rotate=(q,v)=>{let k=mul(cross(q,v),2);return sum(v,sum(mul(k,q[3]),cross(q,k)))};
 const pivot=(q,src,dst=src)=>({q,d:sub(dst,rotate(q,src))});
 const point=(bone,v)=>sum(rotate(bone.q,v),bone.d);
 const chain=(a,b)=>({q:prod(a.q,b.q),d:point(a,b.d)});
 function hinge(a,c,pole,l1,l2){
  let to=sub(c,a),d=max(.0002,min(hypot(...to),l1+l2-.0001)),axis=unit(to);
  let radial=unit(sub(pole,mul(axis,dot(pole,axis))));
  let s=(d*d+l1*l1-l2*l2)/(2*d),h=sqrt(max(0,l1*l1-s*s));
  return sum(a,sum(mul(axis,s),mul(radial,h)))
 }
 const bone=(a,b,p,q,twist=0)=>pivot(prod(quat(unit(sub(q,p)),twist),arc(sub(b,a),sub(q,p))),a,p);
 const hip=[0,0,.904],headPivot=[0,.01,1.563],packPivot=[0,-.129,1.368];
 const names=['Hips','Spine','Head','Bag','Thigh.L','Shin.L','Foot.L','Thigh.R','Shin.R','Foot.R','UpperArm.L','ForeArm.L','Hand.L','UpperArm.R','ForeArm.R','Hand.R','Ponytail','Digits.L','Digits.R'];
 const profileSole=[[-.0653,.0045],[-.0619,.0034],[-.0568,.0019],[-.0461,.0004],[-.0427,.0001],[-.031,0],[.132,0],[.1445,.0008],[.1574,.0026],[.1706,.0057],[.1804,.0088],[.189,.0125]];
 const anchors=[hip,[0,0,1.07],headPivot,packPivot,[-.092,0,.904],[-.1,.02,.465],[-.098,0,.077],[.092,0,.904],[.1,.02,.465],[.098,0,.077],[-.19,0,1.392],[-.26,.004,1.12],[-.283,.059,.834],[.19,0,1.392],[.26,.004,1.12],[.283,.059,.834],[0,-.07,1.623],[-.283,.059,.765],[.283,.059,.765]];
 const parents=[-1,0,1,1,0,4,5,0,7,8,1,10,11,1,13,14,2,12,15];
 function solve(id,time,o={}){
  const girl=!!(id&4),winter=(id&3)===2,scale=girl?.938:1,seed=girl?1.722:.333;
  // Blend into the existing two-link solver so that footwear, straps and
  // the head use the same joint constraints as the walk cycle. Phase is
  // clamped at 0 before liftoff and at 1 during the landing compression.
  const j9=o.jump9;
  const t9=j9?min(1,max(0,j9.phase)):0,load9=j9?min(1,max(0,j9.bend)):0;
  const run9=j9?min(1,max(0,j9.run)):0;
  const air9=j9?at(0,.20,t9)*(1-at(.78,1,t9)):0;
  // Keep the running gait out of the rig at both points of contact, even
  // when the legs are straight and compression alone would have vanished.
  const w9=j9&&Number.isFinite(j9.weight)?min(1,max(0,j9.weight)):air9+(1-air9)*load9;
  const tuck9=j9?at(.045,.48,t9)*(1-at(.55,.965,t9)):0;
  const push9=j9?at(0,.26,t9)*(1-at(.33,.91,t9)):0;
  const lead9=girl?1:-1;
  if(w9){
   const loose9=1-w9;
   o={...o,grip:(o.grip||0)*loose9,tuck:(o.tuck||0)*loose9,rail:(o.rail||0)*loose9,
      lean:(o.lean||0)*loose9,swish:(o.swish||0)*loose9,heel:(o.heel||0)*loose9,
      turn:(o.turn||0)*(1-.65*w9),settle:(o.settle||0)*loose9};
  }
  const pace=(o.d||0)/scale,walk=(o.m||0)*(1-w9),still=1-walk,cy=tau*(pace/1.244+.026);
  const sprint=walk*(o.run||0);
  const counter=cos(cy-.168),osc=sin(cy-.168),tick=time*2.36+seed,breath=sin(tick),sigh=cos(tick*.77);
  const turn=(o.turn??0),sit=o.sit||0,lean=o.lean||0,rail=o.rail||0,wait=o.waiting??0;
  const slouch=(girl?.019:-.015)*still+.007*sigh+.024*walk*osc;
  const look=(o.look??0)+.016*sin(time*1.78+seed);
  const bones=new Array(19),feet=[];
  const crouch=(o.crouch||0)+.063*sin(PI*sit);
  // A smooth cadence envelope keeps the pelvis from snapping to the foot
  // on alternating contacts. The plan below still checks actual stair heights.
  const cadence=mix(.86-.0255*cos(2*cy-.072),.856-.024*cos(2*cy-1.053),sprint);
  const hips=[slouch*(1-.9*sit)+.013*turn, .003+lean*.042+rail*.022-.068*sin(sit*PI)-.014*sit,
     mix(mix(.895,cadence,walk)-.006*abs(turn)-.006*rail-crouch+.0019*breath,.512+(o.seatHeight||0),sit)];
  if(w9){
   hips[1]-=.054*load9;
   hips[2]-=(.105-.036*run9)*load9;
  }
  const hrot=rot(-.086*turn+.078*counter*walk,.028-.067*sit,slouch*.73);
  const plans=[-1,1].map(side=>{
   const phase=((cy/tau+(side<0?.5:0))%1+1)%1, contact=.548-.241*sprint,air=max(0,(phase-contact)/(1-contact)),lift=sin(PI*air);
   const reach=.341+.016*sprint;
   // Cubic Hermite swing. The sole has the same backward velocity immediately
   // before and after contact, so the supporting foot does not jerk in place.
   const slope=-2*reach*(1-contact)/contact;
   const stride=phase<contact?reach-2*reach*phase/contact:-reach+2*reach*ease(air)+slope*air*(air-1)*(2*air-1)*(1.-2.38*sprint*air*(1.-air));
   const casual=side*(girl?.064:-.07)+.007*seed;
   const leading9=side===lead9;
   let fore=mix(mix(casual,stride,walk),side>0?.477:.385,sit);
   if(w9)fore+=tuck9*(leading9?.062+.132*run9:-.114-.137*run9);
   let up=(.075*lift+.01*sin(PI*air*2))*walk+sprint*lift*(.153+.093*sin(1.76*PI*air+.093)+.132*air*air*air);
   if(w9)up+=tuck9*(leading9?.089+.110*run9:.069+.086*run9);
   let swivel=0;
   if(o.spin>0&&o.spin<1){
    // Shuffle the two feet in turn. A planted shoe stays in the world frame.
    const theta=o.spin,step=side<0?[0,.4,.8]:[.2,.6],sizes=side<0?[.29,.413,.297]:[.49,.51];
    let plant=0;
    for(let i=0;i<step.length;i++){
     let flight=at(step[i],step[i]+.20,theta);
     plant+=sizes[i]*flight;
     up+=.049*sin(PI*flight)
    }
    swivel=(plant-theta)*PI
   }
   const heel=(o.heel||0)*+(side===(o.heelSide??1));
   const r=phase/contact;
   const rocking=phase<contact?.18*(1-at(0,.254,r))-.43*at(.653,1,r):mix(-.43,.18,ease(air))-.157*sin(2*PI*air);
   const toe=rocking*walk-.61*heel-.528*sprint*lift*(1-air)
      -air9*(leading9?.20+.09*run9:.41+.225*run9)-.081*push9;
   // The outsole plane is the support function of the shoe, including its toe rocker.
   let support=0,track=0;
   for(let [y,z]of profileSole){const dz=-(.077+(z-.077)*cos(toe)+y*sin(toe));if(dz>support){support=dz;track=y}}
   let sole=[side*mix(.11+(girl?-.012:.014),.086,walk)+.019*sit*side,fore-.141*heel,up+support-.001+(o.stepZ?.[side>0?1:0]||0)*(1-air9)];
   if(swivel)sole=rotate(rz(swivel),sole);
   let ankle=sum(sole,[0,0,.077]);
   return {sole,ankle,up,track,swivel,toe}
  });
  // The rest mesh has 439.5/388.5 mm thigh/shin lengths. Respect both leg
  // limits by lowering the hips at heel strike rather than stretching a knee.
  const thigh=.43953,shin=.38852;
  for(let k=0;k<2;k++){
   const d=rotate(hrot,sub(anchors[k?7:4],hip)),ankle=plans[k].ankle;
   const lateral=(ankle[0]-hips[0]-d[0])**2+(ankle[1]-hips[1]-d[1])**2;
   const reach=ankle[2]-d[2]+sqrt(max(.015,(thigh+shin-.00196)**2-lateral));
   const h=max(0,.022-abs(hips[2]-reach));
   hips[2]=min(hips[2],reach)-h*h/.088
  }
  bones[0]=pivot(hrot,hip,hips);
  const spineQ=rot(-turn*.336-.128*counter*walk+.017*sigh+wait*.047,-.042-.072*walk-.09*sit-.064*rail-.008*breath-lean*.106-.228*load9-(.018+.112*run9)*air9,-slouch*.88+.042*turn+.01*breath);
  bones[1]=pivot(spineQ,hip,hips);
  const headPos=point(bones[1],headPivot);headPos[2]-=.009;
  const headQ=prod(spineQ,rot(-turn*.85-look-.017*sin(tick*.663)+.048*counter*walk,.046+walk*.06+sit*.056+(o.nod||0)+.0067*sigh+.025*rail+.013*sin(tick*1.07)-.011*walk*cos(cy*2-.19)+.144*load9+.067*push9,-.054*turn+.018*breath));
  bones[2]=pivot(headQ,headPivot,headPos);
  const bounce=walk*.018*(.5-.5*cos(2*cy-.65))+(o.settle||0)
     +.014*tuck9-.009*push9-.006*load9;
  bones[3]=chain(bones[1],pivot(rot(-.04*sin(cy-.71)*walk,.028*walk*sin(2*cy-.63)+.008*sigh+.17*sit,.031*walk*sin(cy-.62)+.014*turn),packPivot,sum(packPivot,[.01*walk*sin(cy-.55),-.004-.12*bounce,bounce])));
  bones[16]=chain(bones[2],pivot(rot(.142*walk*sin(cy-.88)+.087*sigh+(o.swish||0),-.161-(winter?.354:0)-max(0,o.nod||0)-.141*walk-.032*(sit+rail)+.121*walk*cos(2*cy-.88)+.04*breath-.147*abs(turn)-.228*tuck9+.069*push9-.108*load9,-.048*sigh-.419*turn-.34*(o.look||0)),[0,-.094,1.62]));
  for(let side of [-1,1]){
   let j=side<0?4:7,hipJ=anchors[j],kneeJ=anchors[j+1],ankleJ=anchors[j+2];
   const {sole,ankle,up,track,swivel,toe}=plans[side<0?0:1];
   const h=point(bones[0],hipJ);
   const knee=hinge(h,ankle,[side*.094,1,.173],thigh,shin);
   bones[j]=bone(hipJ,kneeJ,h,knee);bones[j+1]=bone(kneeJ,ankleJ,knee,ankle);
   bones[j+2]=pivot(rot(swivel-.115*side*still-.036*side*walk, toe),ankleJ,ankle);
   feet.push([sole[0],sole[1]+.74*track,up]);
   // The arm is solved from the wrist. Holding a strap never rotates the whole sleeve as a rod.
   j=side<0?10:13;
   const corr=girl?.96:1,sh0=mul(anchors[j],1),el0=anchors[j+1],wr0=[.283*side*corr,.059,.834];
   let sh=point(bones[1],sh0);
   sh[0]+=side*((winter?.008:0)-(girl?.008:0)+.013*sit);
   const isFront=side===(o.gripSide??(girl?1:-1));
   const grip=isFront?(o.grip??0):0;
   let tuck=!isFront?(o.tuck||0):0;
   let wave=(o.hand??1)===side?(o.wave||0):0;
   let restArm=(o.railSide??-1)===side?rail:0;
   const sw=-side*walk*cos(cy-.236);
   let wr=[side*(.238*corr+(winter?.029:.008)+.014*walk+.006*sin(tick*.66+side)),.066+.016*sigh+sw*.249,
           .844+abs(sw)*.083+.005*breath+.008*side*slouch];
   const pump=-side*cos(cy-.72);
   if(sprint>0)wr=lerp(wr,[side*(.208-.049*pump),.201+.269*pump,1.142+.181*pump],sprint);
   wr=lerp(wr,[side*.14,.273,.755],sit);
   wr=lerp(wr,[side*(.182*corr+(winter?.008:0)),winter?.181:.158,1.224+.006*breath+.013*wait],grip);
   wr=lerp(wr,[side*(.402+.051*sin(time*8.09)),.258,1.565+.012*breath+.013*cos(time*7.61)],wave);
   wr=lerp(wr,[side*.467,.174,.943],restArm);
   wr=lerp(wr,[side*(winter?.164:.149)*corr,winter?.084:.071,1.017],tuck);
   if(w9){
    const drive9=side===lead9?-1:1;
    const swing9=drive9*run9;
    const airborne9=[side*(.307+.041*tuck9-.034*swing9+(winter?.022:0)),
      .077+.216*push9+swing9*.251,
      .922+.269*push9+(.121+.043*push9)*swing9];
    const brace9=[side*(.281+(winter?.033:0)),(t9<.5?-.234:.142)+swing9*.091,t9<.5?.964:.899];
    const arm9=at(0,.286,t9)*(1-at(.71,1,t9));
    wr=lerp(wr,lerp(brace9,airborne9,arm9),w9);
   }
   let goal=point(bones[1],wr);
   const seatPalm=o.palmSide===side;
   if(sit>0){
    const seatOffset=o.seatHeight||0;
    const support=seatPalm?[side*.335,.116,.439+seatOffset]:[side*(girl?.133:.151),girl?.301:.313,.602+seatOffset*.41];
    goal=lerp(goal,support,sit*(1-grip))
   }
   if(restArm&&o.railTarget)goal=lerp(goal,o.railTarget,restArm);
   if(o.reach&&o.reach[side]){let aim=o.reach[side];goal=lerp(goal,aim,aim[3]??1)}
   let diff=sub(goal,sh);if(hypot(...diff)>.574)goal=sum(sh,mul(unit(diff),.574));
   const pole=rotate(spineQ,[side*(.36+.67*wave+.21*grip+.035*tuck+.69*sit),-.94-.091*sw,-.094-.727*sprint-2.65*grip-1.86*wave-.73*restArm-.714*push9]);
   const el=hinge(sh,goal,pole,.284,.296);
   const hi=bone(sh0,el0,sh,el,side*(-.13*grip-.08*wave));
   const low=bone(el0,wr0,el,goal,side*(.27*grip+.29*restArm));
   bones[j]=hi;bones[j+1]=low;
    let pal=prod(low.q,rot(side*.338,.024,-.011*side));
   pal=slerp(pal,prod(rot(side*(seatPalm?-.285:.135),seatPalm?1.371:1.403),rz(side*1.447)),sit);
   pal=slerp(pal,prod(spineQ,rot(side*1.583,2.365,.043*side)),grip);
   pal=slerp(pal,prod(spineQ,rot(side*.894,PI-.163,.29*sin(time*8.09-.414))),wave);
   pal=slerp(pal,prod(spineQ,rot(-side*.88,1.19,-side*.115)),restArm);
   pal=slerp(pal,prod(spineQ,rot(0,-.507,.674*side)),tuck);
   bones[j+2]=pivot(pal,wr0,goal);
   const knuck=[wr0[0]-.005*side,.059,.763];
    bones[side<0?17:18]=chain(bones[j+2],pivot(ry(side*(.063+.632*grip+.082*walk+.815*sprint-.397*wave-.066*restArm+.231*air9)),knuck));
  }
  const blink=(((time+seed*.834)%3.991+3.991)%3.991);
  const glance=.083*Math.tanh(sin(tick*.83)*5)+.076*Math.tanh(sin(.442*tick-.4)*7);
  const gaze=(o.eyes??(.741*turn+look+glance+.047*sin(.39*tick-.1)));
  return {id,bones,feet,scale,smile:o.smile??(.106+.046*sigh),oldMark:!!((id&8)||o.oldMark),sit,seatHeight:o.seatHeight||0,wave:(o.wave||0)*(o.hand??1),blink:o.portrait?0:at(.0,.069,blink)*(1-at(.081,.176,blink)),eyes:Math.tanh(gaze)};
 }
 function flatten(mesh){
  const out=new Float32Array(19*8);
  mesh.bones.forEach(({q,d},i)=>{out.set(q,i*8);out.set(prod([...mul(d,.5),0],q),i*8+4)});
  return out
 }
 return {solve,flatten,anchors,parents,names,point,rot,rotate};
})();
function pose(frame,id,p,yaw,opts={}){
 let performer=StageRig.solve(id,frame.time,opts);
 // The mesh uses the ballistic height in metres, independent of rig scale.
 // The soft body shadow stays at the actual floor. Shoe contact occlusion
 // uses world foot height so it disappears progressively on lift-off.
 const lift9=opts.jump9?Math.max(0,opts.jump9.height||0):0;
 performer.p=lift9?[p[0],p[1],p[2]+lift9]:p;performer.yaw=yaw;performer.data=StageRig.flatten(performer);
 (frame.actors??=[]).push(performer);
 if(!frame.ground)frame.ground=new Float32Array(8);
 if(!frame.soles)frame.soles=new Float32Array(16);
 let h=(frame.actors.length-1)*8;
 for(let j=0;j<2;j++){
  let [u,v,z]=performer.feet[j],x=u*performer.scale,y=(v+.041)*performer.scale;
  frame.soles.set([p[0]+Math.cos(yaw)*x+Math.sin(yaw)*y,p[1]+Math.cos(yaw)*y-Math.sin(yaw)*x,performer.p[2]+z*performer.scale,yaw],h+4*j)
 }
 frame.ground.set([...p,1/(1+2.2*lift9)],frame.ground[3]?4:0);
 return performer
}
if(typeof module!=='undefined'&&module.exports)module.exports=StageRig;
'use strict';
// The two anatomical meshes are loaded only for a character shot. Seven packed vertex streams.
const Tailoring=(()=>{
 const meshCache=new Map;
 let source,lookSource;
 function lookAtlas(){
  if(!lookSource)lookSource=new Promise(resolve=>{
   const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>{lookSource=null;resolve(null)};
   im.src='a/portrait8/face.webp'
  });
  return lookSource
 }
 // English-ring crest on the tracksuit. The winter coat has a red stitch.
 function crest(){
  if(source)return source;
  return source=new Promise(resolve=>{
   const i=new Image();
   i.onload=()=>{
    try {
     const c=document.createElement('canvas');c.width=c.height=256;
     c.getContext('2d').drawImage(i,169,128,302,302,0,0,256,256);resolve(c)
    }catch(_){resolve(null)}
   };
   i.onerror=()=>resolve(null);i.src='a/crest-r7.jpeg'
  })
 }
 function unpack(u){
  const data=fflate.gunzipSync(u),dv=new DataView(data.buffer,data.byteOffset);
  if(dv.getUint32(0)!==0x48593033)throw new Error('人物文件版本不同');
  const v=dv.getUint32(4,true),n=dv.getUint32(8,true);
  let offset=12;
  const field=(type,k)=>{let a=new type(data.buffer,data.byteOffset+offset,v*k);offset+=a.byteLength;return a};
  let streams=[field(Int16Array,3),field(Int8Array,3),field(Uint8Array,4),field(Uint8Array,3),field(Int8Array,3),field(Int8Array,3),field(Int8Array,3)];
  if(offset+n*3!==data.length)throw Error('人物数据不全，请重新打开');
  let ix=new Uint32Array(n);
  for(let i=0,q=0;i<n;i++){
   let k=data[offset+i]|data[offset+n+i]<<8|data[offset+n*2+i]<<16;
   q+=(k>>>1)^-(k&1);ix[i]=q;
  }
  return {streams,ix}
 }
 async function fetchOne(f){
  if(!meshCache.has(f)){
   const run=async()=>{
    let r=await fetch('a/'+(f?'girl':'boy')+'-r7.dat?v=8');
    if(!r.ok)throw Error('人物没有加载完成');
    return unpack(new Uint8Array(await r.arrayBuffer()))
   };
   meshCache.set(f,run().catch(e=>{meshCache.delete(f);throw e}))
  }
  return meshCache.get(f)
 }
 const vtx=`
 precision highp float;
 attribute vec3 pos,nn,joints,pad,blink,lens;
 attribute vec4 diffuse;
 uniform mat4 vp;
 uniform vec4 bone[38],root,hlook;
 uniform vec3 action;
 uniform float wardrobe,isGirl,smile;
 // Optional only. Apply after unpacking v and before skinning, using a 0..1 expression strength.
// The new head bind is (0, .016, 1.609).
float huayiStroke(vec2 samplePoint, vec2 center, vec2 reach){
    vec2 q=(samplePoint-center)/reach;
    float t=max(1.-dot(q,q),0.);
    return t*t;
}
vec3 huayiSmile(vec3 vertex,float strength){
    vec3 p=1000.*(vertex-vec3(0.,.016,1.609));
    vec2 v=vec2(abs(p.x),p.z);
    float lip=huayiStroke(v,vec2(22.,-50.),vec2(21.,22.));
    float cheek=huayiStroke(v,vec2(36.,-19.),vec2(25.,30.));
    float eye=huayiStroke(v,vec2(33.,3.),vec2(19.,9.));
    float brow=huayiStroke(v,vec2(23.,29.),vec2(21.,11.));
    vec3 delta=vec3(p.x*.081*lip,-1.12*lip+1.55*cheek,2.64*lip+1.93*cheek+.71*eye+.92*brow);
    return vertex+delta*(.001*clamp((p.y-48.)*.055,0.,1.)*strength);
}

 varying vec3 N;
 varying vec3 tint0;
 varying vec3 wp,local;
 varying vec3 atlas;
 varying float kind;
 vec3 spin(vec4 q,vec3 p){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
 void main(){
  float m=diffuse.w;atlas=vec3(0.);
  float cold=float(abs(wardrobe-2.)<.1);
  if((m>12.5&&m<19.5&&cold<.5)||(m>19.5&&cold>.5)){
   gl_Position=vec4(2.,2.,2.,1.);N=vec3(0.,0.,1.);tint0=wp=local=vec3(0.);kind=0.;return;
  }
  bool head=abs(m-10.)<.3;
  vec3 v=pos/16000.+(head?vec3(0.):cold*pad/3000.)+blink*hlook.z/8000.+lens*hlook.w/40000.;
  if(abs(m-24.)<.1)v.z-=.005;
  if(head){
   vec3 k=pad+127.;
   vec2 uv=k.xy+256.*vec2(mod(k.z,4.),mod(floor(k.z*.25),4.));
   atlas=vec3((uv+vec2(887.*(1.-isGirl),0.))/vec2(1774.,887.),floor(k.z/16.));
  }
  bool tail=(abs(m-1.)<.2||(m>12.5&&m<15.5)||abs(m-20.)<.25||abs(m-25.)<.25)
    &&v.z<1.127&&abs(v.x)<.24;
  if(tail){
   v.z-=cold*.053*(1.-smoothstep(.84,1.119,v.z));
   v.z+=action.x*cold*(1.-smoothstep(.787,1.071,v.z))*(.057-.023*smoothstep(-.11,.07,v.y));
   v.x*=1.+action.x*(1.-smoothstep(.86,1.015,v.z))*.057;
   v.y*=1.+action.x*(1.-smoothstep(.86,1.015,v.z))*.045;
  }
  bool trouser=(m<.25||abs(m-5.)<.4||abs(m-4.)<.4)&&v.z>.698;
  if(trouser)v.x*=1.-(.071+.062*action.x)*smoothstep(.789,.956,v.z);
  if(abs(m-11.)<.25&&v.z<1.246&&v.y>-.158)v.x*=1.-.049*action.x*smoothstep(.13,.175,abs(v.x));
  if(abs(m-7.)<.3&&v.z<.778){
   float spread=max(0.,action.z*sign(v.x));
   float tip=1.-smoothstep(.69,.777,v.z);
   v.y+=(v.y-.059)*.609*spread*tip;
   v.x+=.016*sign(v.x)*tip*spread;
  }
  if(abs(m-10.)<.5&&smile>0.)v=huayiSmile(v,smile);
  int i=int(joints.x+.25)*2, j=int(joints.y+.25)*2;
  vec4 a=bone[i],b=bone[j];
  float t=joints.z/255.;
  float flip=dot(a,b)<0.?-1.:1.;
  vec4 q=mix(a,flip*b,t),d=mix(bone[i+1],bone[j+1]*flip,t);
  if(trouser){
   // The waistband stays on the pelvis when the thigh swings forward.
   float belt=smoothstep(.774,.955,v.z)*(1.-.282*action.x);
   q=mix(q,bone[0],belt);d=mix(d,bone[1],belt);
  }
  if(tail&&v.z<.989){
   // Split the hem weight between the thighs while keeping the placket continuous.
   float s=smoothstep(-.091,.091,v.x);
   vec4 h=mix(bone[8],bone[14],s),k=mix(bone[9],bone[15],s);
   float pull=(1.-smoothstep(.817,.973,v.z))*(.193+.558*cold+.195*action.x*(1.-cold));
   float front=smoothstep(-.047,.061,v.y);
   pull*=mix(1.,.14+front,action.x);
   q=mix(q,h,pull);d=mix(d,k,pull);
  }
  float s=inversesqrt(max(.00001,dot(q,q)));q*=s;d*=s;
  vec3 p=spin(q,v)+2.*(q.w*d.xyz-d.w*q.xyz+cross(q.xyz,d.xyz));
  if(tail&&action.x>.62)p.z=max(p.z,.427+action.y-1.7*(1.-action.x));
  if(trouser){
   p.z-=.014*action.x*smoothstep(.728,.914,v.z);
   p.y+=.003*action.x*smoothstep(.875,1.003,v.z);
  }
  if(!head){
   float fit=.929-.036*isGirl;
   p.x*=mix(1.,fit,smoothstep(.08,.75,v.z)*(1.-smoothstep(1.44,1.515,v.z)));
   p.y*=mix(1.,.97-.023*isGirl,smoothstep(.72,.98,v.z)*(1.-smoothstep(1.42,1.52,v.z)));
  }
  mat2 yaw=mat2(hlook.x,-hlook.y,hlook.y,hlook.x);
  vec3 n=spin(q,nn/127.);
  local=v;N=normalize(vec3(yaw*n.xy,n.z));
  wp=root.xyz+vec3(yaw*p.xy,p.z)*root.w;
  vec3 color=diffuse.xyz/255.;
  vec3 navy=vec3(.114,.161,.252),slate=vec3(.153,.173,.238);
  vec3 red=vec3(.766,.085,.119);
  vec3 sleeve=wardrobe<.5?vec3(.143,.163,.239):wardrobe<1.5?red:wardrobe<2.5?navy:vec3(.108,.141,.217);
  if(abs(m-3.)<.35||abs(m-22.)<.35)color*=sleeve;
  if(abs(m-5.)<.35)color*=slate;
  if(abs(m-13.)<.38||abs(m-17.)<.38)color*=navy;
  if(abs(m-21.)<.38)color*=abs(wardrobe-1.)<.1?vec3(.087,.113,.186):red;
  tint0=color;kind=m;
  gl_Position=vp*vec4(wp,1.);
 }`;
 const px=`precision highp float;
 varying vec3 N,tint0,wp,local;varying float kind;
 uniform vec3 eye,light;
 uniform float dark,flurry,isGirl,wardrobe;
 varying vec3 atlas;
 uniform sampler2D crestMap,faceMap;
 uniform float hasPortrait;
 uniform float oldMark;
 float rand(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float band(float x,float width,float aa){return 1.-smoothstep(width-aa,width+aa,abs(fract(x+.5)-.5));}
 vec3 tartan(vec3 p,float aa){
  // Bias-cut red, indigo, gold and ivory checks on the inside of the hood.
  vec2 uv=vec2(p.x+.502*p.y+.31*p.z,p.z-.61*p.y-.21*p.x)*16.31;
  float blue=band(uv.x,.135,aa)+band(uv.y,.135,aa);
  float pearl=band(uv.x+.068,.016,aa)+band(uv.x-.068,.016,aa)+band(uv.y+.068,.016,aa)+band(uv.y-.068,.016,aa);
  float black=band(uv.x+.387,.035,aa)+band(uv.y-.421,.035,aa);
  vec3 ink=mix(vec3(.854,.093,.129),vec3(.103,.106,.19),clamp(blue*.794,0.,1.));
  ink=mix(ink,vec3(.168,.051,.091),min(.76,black*.44));
  ink=mix(ink,vec3(.952,.884,.743),min(.933,pearl*.695));
  return mix(ink,vec3(.634,.138,.205),smoothstep(.084,.337,aa)*.85);
 }
 void main(){
  vec3 n=normalize(N);
  vec3 ray=normalize(eye-wp);
  if(kind>12.5&&dot(n,ray)<0.)n=-n;
  vec3 L=normalize(light);
  vec3 halfv=normalize(ray+L);
  float cosV=clamp(abs(dot(n,ray)),0.,1.);
  float kd=dot(n,L);
  float up=n.z*.5+.5;
  float key=clamp((kd+.28)/1.22,0.,1.);
  float face=float(abs(kind-10.)<.28);
  float pack=float(abs(kind-11.)<.28);
  float boots=float(abs(kind-12.)<.28);
  float hair=face*float(abs(atlas.z-1.)<.24);
  float skin=face*(1.-hair)+float(abs(kind-7.)<.31);
  vec3 albedo=tint0;
  float shell=float(abs(wardrobe-2.)<.1);
  float aa=clamp(length(eye-wp)*.0074,.015,.318);
  if(abs(kind-14.)<.3)albedo*=tartan(local,aa)*vec3(.914,.887,.895);
  vec3 autumnKnit=mix(vec3(.247,.263,.32),vec3(.847,.806,.728),isGirl);
  vec3 winterKnit=mix(vec3(.169,.162,.182),vec3(.872,.81,.747),isGirl);
  vec3 jersey=mix(autumnKnit,winterKnit,shell);
  float rib=sin(local.x*1106.+local.z*441.)*cos(local.z*398.+local.x*58.);
  float hem=local.z-1.469-local.x*local.x*2.34;
  jersey*=(.93-.035*rib-.019*cos(local.z*1165.))*(1.-.24*exp(-abs(hem)*514.));
  jersey*=.924+.076*cos(local.x*41.);
  if(abs(kind-7.)<.21&&local.z<1.10){
   float across=local.y-.059;
   float hand=1.-smoothstep(.784,.824,local.z);
   float bend=.014*cos(across*50.-.15);
   float knuckles=pow(.5+.5*cos((across-.0275)*337.8),1.25);
   float bones=knuckles*exp(-pow(abs(local.z-.77+bend)*36.,2.));
   float tendons=(.5+.5*cos((across-.03+(local.z-.78)*.12)*328.))*exp(-abs(local.z-.792)*49.);
   albedo*=vec3(.881,.815,.829)*(.907+.091*hand);
   albedo*=.949+.061*tendons+.113*bones;
   albedo-=vec3(.013,.045,.041)*hand*(1.-knuckles);
  }
  if(abs(kind-16.)<.32||abs(kind-24.)<.32)albedo*=jersey;
  if(abs(kind-1.)<.01){
   vec3 navy=vec3(.114,.161,.252),white=wardrobe>2.5?vec3(.954,.946,.914):vec3(.933,.901,.861);
   vec3 jacket=mix(white,navy,shell);
   vec3 sleeve=wardrobe<.5?vec3(.143,.163,.239):wardrobe<1.5?vec3(.766,.085,.119):wardrobe<2.5?navy:vec3(.108,.141,.217);
   float xs=(isGirl>.5?.937:1.)*(1.+shell*.082);
   float x=abs(local.x)/xs;
   float d=x-.208+(local.z-1.272)*.694;
   albedo*=mix(jacket,sleeve,smoothstep(-.0014,.0014,d))*(.952+.048*smoothstep(.916,.922,local.z));
   albedo*=1.-.171*exp(-abs(d)*255.)*(1.-shell);
   if(local.y>.025){
    float v=local.z-mix(1.413,1.346,shell)-x*mix(.559,1.024,shell);
    albedo=mix(albedo,jersey,smoothstep(-.002,.002,v));
    float badgeX=mix(-.066,-.065,shell)*xs;
    float badgeZ=mix(1.311,1.317,shell);
    vec2 p=local.xz-vec2(badgeX,badgeZ);
    p.x*=1.067;p.y-=.038*p.x;
    float dia=mix(.054,.063,shell);
    vec2 uv=.5-p/dia;
    float radius=length(p)/dia;
    if(shell>.5){
     vec2 s=abs(p);float red=max(s.x-.00094,s.y-.0085);
     red=min(red,max(s.x-.0029,abs(s.y-.004)-.0011));
     red=min(red,max(s.x-.00197,s.y-.00089));
     albedo=mix(albedo,vec3(.862,.075,.092),1.-smoothstep(-.00048,.00062,red));
    }else{
     // A sewn, off-white twill disk, with the local English-ring school seal.
     vec3 printColor=texture2D(crestMap,uv).rgb;
     vec3 badge=printColor*vec3(.925,.924,.902);
     badge=mix(badge,vec3(.046,.104,.256),smoothstep(.481,.509,radius));
     albedo*=1.-.248*exp(-abs(radius-.533)*46.);
     albedo=mix(albedo,badge,1.-smoothstep(.512-aa*.316,.513+aa*.316,radius));
    }
   }
  }
  float hairline=smoothstep(1.597,1.679,local.z)*face;
  float cloth=float((kind>.8&&kind<6.9)||(kind>12.5&&abs(kind-15.)>.4&&kind<24.5));
  vec3 graze=normalize(vec3(-.91,.42,.52));
  if(face>0.&&skin>.01){
    // Fractional colour across the cheekbones, plus the shadow under the fringe.
    vec3 q=(local-vec3(0.,.016,1.609))*1000.;
    float front=smoothstep(35.,70.,q.y);
    vec2 cheek=(vec2(abs(q.x),q.z)-vec2(43.,-22.))/vec2(25.,16.);
    vec2 lip=(vec2(q.x,q.z)-vec2(0.,-49.))/vec2(22.,8.);
    float fringe=hairline*front;
    albedo*=1.-fringe*skin*.156;
    albedo+=skin*front*vec3(.049,-.013,-.014)*exp(-dot(cheek,cheek));
    albedo+=skin*front*vec3(.011,-.043,-.032)*exp(-dot(lip,lip));
  }
  if(face>.5&&hasPortrait>.5){
    vec3 q=(local-vec3(0.,.016,1.609))*1000.;
    vec3 tex=texture2D(faceMap,atlas.xy).rgb;
    if(hair>.5){
      float a=(1.-smoothstep(.169,.31,tex.r))*smoothstep(21.,81.,q.y)*smoothstep(-12.,31.,q.z);
      albedo=mix(albedo,tex*vec3(1.08,1.06,1.074),a*.52);
      float comb=mix(q.x+.21*q.z+1.1*sin(q.z*.084+q.x*.022),q.z+q.y*.37+sin(q.y*.15)*1.4,isGirl*smoothstep(44.,72.,abs(q.x)));
      float filaments=.032*sin(comb*4.1)+.043*sin(comb*2.56)+.031*cos(comb*1.13);
      float sheen=pow(max(0.,1.-abs(local.z-1.686+.01*sin(q.x*.078))*46.),2.);
      albedo=albedo*(.961+filaments)+sheen*vec3(.026,.024,.019);
    }else if(atlas.z>5.5){
      albedo*=1.079;
    }else{
      float factor=smoothstep(33.,67.,q.y)*(1.-smoothstep(54.,71.,abs(q.x)));
      float chin=smoothstep(-100.,-79.,q.z);
      float boundary=abs(q.x)+.67*max(0.,-q.z-58.);
      factor*=chin*(1.-smoothstep(48.,64.,boundary));
      vec2 fromeye=(vec2(abs(q.x),q.z)-vec2(32.,11.))/vec2(19.3,7.9);
      factor*=smoothstep(.76,1.26,length(fromeye));
      float lip=float(abs(atlas.z-3.)<.3);
      if(abs(atlas.z-2.)<.26)factor*=.26;
      if(abs(atlas.z-4.)<.26)factor*=.84;
      if(atlas.z>4.7){factor=0.;albedo*=vec3(.953,.859,.831);}
      float temple=smoothstep(27.,62.,q.z);
      factor*=1.-(1.-smoothstep(.13,.32,tex.r))*(1.-lip)*smoothstep(24.,49.,abs(q.x))*temple;
      vec3 c=tex*mix(vec3(1.09,1.066,1.065),vec3(1.094,1.088,1.069),isGirl);
      albedo=mix(albedo,c,clamp(factor*.922,0.,.985));
      float lid=1.-smoothstep(.96,1.76,length(fromeye));
      albedo*=vec3(1.)-lid*vec3(.057,.093,.11);
    }
  }
  float lamplight=clamp(dot(n,graze)*.55+.45,0.,1.);
  float rim=pow(1.-cosV,3.42);
  float sh=pow(clamp(dot(n,halfv),0.,1.),mix(16.,29.,hair));
  vec3 cool=mix(vec3(.621,.674,.765),vec3(.468,.532,.696),dark);
  vec3 keyc=mix(vec3(.463,.408,.331),vec3(.432,.324,.236),dark);
  float cotton=cloth*(1.-shell);
  vec3 col=albedo*(cool*(.795+up*.346)+keyc*key+skin*.031);
  col+=albedo*skin*vec3(.043,.029,.023)*smoothstep(.03,.72,up);
  col+=albedo*cloth*.016;
  col+=albedo*pack*dark*vec3(.158,.103,.035);
  float acol=pow(1.-cosV,2.56)*pow(lamplight,1.341);
  float metal=float(abs(kind-15.)<.32||abs(kind-25.)<.32);
  col+=sh*(mix(.041,.071,hair)+.284*metal)*(1.-.61*cloth)*(1.-skin*.56)*mix(vec3(1.,.982,.951),vec3(.97,.682,.396),dark);
  col+=(.019+.056*dark)*up*sh*(1.-.62*cotton)*vec3(1.,.783,.611);
  col+=rim*(.48+.52*up)*vec3(.108,.132,.18)*(1.-skin*.48);
  col+=vec3(1.,.657,.345)*(acol*(.173+.789*dark)+dark*pow(lamplight,6.)*(.058+pack*.029));
  float fibre=rand(floor(local*781.));
  col+=vec3(.016,.016,.019)*(fibre-.48)*(1.-skin*.77);
  col+=vec3(.054,.033,.022)*hair*pow(lamplight,2.5)*(.74+.26*sin(local.z*559.+local.x*238.));
  float edge=pow(clamp(1.-cosV,0.,1.),2.55)*pow(clamp(dot(n,normalize(vec3(-.79,-.45,.43)))*.55+.45,0.,1.),2.);
  col+=edge*vec3(.33,.185,.089)*(.42+hair*.89+dark*.45);
  col=mix(col,col/(1.+max(col-vec3(.802),vec3(0.))*.53),skin);
  // Sparse snow crystals on upward folds, stable in cloth space.
  float dust=flurry*(1.-boots)*smoothstep(.45,.88,n.z)*smoothstep(1.18,1.39,local.z);
  float speck=smoothstep(.898,.961,rand(floor(local*176.)))*dust;
  col=mix(col,vec3(.792,.838,.934),speck*.631);
  col*=.823+.177*smoothstep(.01,.405,local.z);
  col-=cloth*cotton*vec3(.023,.025,.021)*smoothstep(.42,.92,col.b);
  col=mix(col,vec3(.233,.301,.461),.028*dark);
  gl_FragColor=vec4(clamp(col,0.,1.),1.);
 }`;
 class Wardrobe{
  constructor(gl,live=false){
   this.gl=gl;this.cache=[];this.active=null;this.full=live;
   const g=gl,web2=typeof g.createVertexArray==='function';this.v2=web2;
   if(!web2&&!g.getExtension('OES_element_index_uint'))throw Error('设备不支持完整人物');
   const link=this.program=g.createProgram();
   function compile(src,k){
    let s=g.createShader(k);
    if(web2){
     src='#version 300 es\n'+src.replaceAll('attribute','in').replaceAll('varying',k===g.VERTEX_SHADER?'out':'in').replaceAll('texture2D(', 'texture(');
     if(k===g.FRAGMENT_SHADER)src=src.replace('void main()', 'layout(location=0) out vec4 ink;\n'+(live?'layout(location=1) out vec4 normalPass;\n':'')+'void main()').replace('gl_FragColor=vec4(clamp(col,0.,1.),1.);','ink=vec4(clamp(col,0.,1.),'+(live?'0.':'1.')+');'+(live?'normalPass=vec4(n*.5+.5,1.);':''))
    }
    g.shaderSource(s,src);g.compileShader(s);
    if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error('人物材质 '+g.getShaderInfoLog(s));
    g.attachShader(link,s);g.deleteShader(s)
   }
   compile(vtx,g.VERTEX_SHADER);compile(px,g.FRAGMENT_SHADER);
   g.linkProgram(link);
   if(!g.getProgramParameter(link,g.LINK_STATUS))throw Error('人物图层 '+g.getProgramInfoLog(link));
   this.attr=['pos','nn','diffuse','joints','pad','blink','lens'].map(k=>g.getAttribLocation(link,k));
   this.slot=web2?12:0;
   this.u={};for(let k of ['vp','bone','root','hlook','wardrobe','isGirl','eye','light','dark','flurry','smile','crestMap','oldMark','action','faceMap','hasPortrait'])this.u[k]=g.getUniformLocation(link,k==='bone'?'bone[0]':k);
  }
  async ensure(ids=[2,6]){
   const unique=[...new Set(ids.map(id=>id&4?1:0))];
   const [badge,portrait]=await Promise.all([crest(),lookAtlas(),...unique.map(fetchOne)]);
   if(portrait&&!this.portrait){
    const g=this.gl;this.portrait=g.createTexture();g.activeTexture(g.TEXTURE0+this.slot+1);g.bindTexture(g.TEXTURE_2D,this.portrait);
    const unflip=g.getParameter(g.UNPACK_FLIP_Y_WEBGL);
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);
    g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,portrait);
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,unflip);
    for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,this.v2?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(this.v2)g.generateMipmap(g.TEXTURE_2D)
   }
   if(!this.crest){
    const g=this.gl;
    this.crest=g.createTexture();g.activeTexture(g.TEXTURE0+this.slot);g.bindTexture(g.TEXTURE_2D,this.crest);
    if(badge)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,badge);
    else g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([194,203,210,255]));
    for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
    g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.generateMipmap(g.TEXTURE_2D);
   }
   for(let f of unique){
    if(this.cache[f])continue;
    const {streams,ix}=await fetchOne(f),g=this.gl;
    if(this.cache[f])continue;
    let item={buf:[],len:ix.length};if(this.v2){item.vao=g.createVertexArray();g.bindVertexArray(item.vao)}
    for(let j=0;j<streams.length;j++){
     let b=g.createBuffer();item.buf.push(b);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,streams[j],g.STATIC_DRAW)
    }
    item.ix=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,item.ix);g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix,g.STATIC_DRAW);
    this.bind(item);if(this.v2)g.bindVertexArray(null);this.cache[f]=item
   }
   return this
  }
  bind(item){
   const g=this.gl;
   this.attr.forEach((a,i)=>{if(a<0)return;g.bindBuffer(g.ARRAY_BUFFER,item.buf[i]);g.enableVertexAttribArray(a);g.vertexAttribPointer(a,i===2?4:3,i===0?g.SHORT:i===2||i===3?g.UNSIGNED_BYTE:g.BYTE,false,0,0)});
   g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,item.ix)
  }
  actors(frame,cam){
   let g=this.gl,U=this.u;
   g.useProgram(this.program);
   g.activeTexture(g.TEXTURE0+this.slot);g.bindTexture(g.TEXTURE_2D,this.crest);g.uniform1i(U.crestMap,this.slot);
   g.activeTexture(g.TEXTURE0+this.slot+1);g.bindTexture(g.TEXTURE_2D,this.portrait||this.crest);g.uniform1i(U.faceMap,this.slot+1);
   g.uniform1f(U.hasPortrait,this.portrait?1:0);
   g.uniformMatrix4fv(U.vp,false,cam.vp);g.uniform3fv(U.eye,cam.p);
   g.uniform3fv(U.light,frame.sun||[-.574,-.653,.441]);g.uniform1f(U.dark,frame.night||0);g.uniform1f(U.flurry,frame.snow??1);
   for(let model of frame.actors||[]){
    const {id,yaw,p,scale,blink,eyes,data}=model;
    const f=id&4?1:0,what=this.cache[f];if(!what)continue;
    if(this.v2)g.bindVertexArray(what.vao);else this.bind(what);
    g.uniform4fv(U.bone,data);g.uniform4f(U.root,p[0],p[1],p[2],scale);
    g.uniform4f(U.hlook,Math.cos(yaw),Math.sin(yaw),blink,(1.-blink)*eyes);
    g.uniform1f(U.wardrobe,id===3?0:id&3);g.uniform1f(U.isGirl,f);g.uniform1f(U.smile,model.smile||0);
    g.uniform1f(U.oldMark,model.oldMark?1:0);
    g.uniform3f(U.action,model.sit||0,model.seatHeight||0,model.wave||0);
    g.drawElements(g.TRIANGLES,what.len,g.UNSIGNED_INT,0)
   }
   if(this.v2)g.bindVertexArray(null)
  }
 }
 return {Wardrobe,fetchOne};
})();
class Students{
 constructor(r){this.r=r;this.gl=r.gl;this.r.students=this}
 async ensure(ids){if(!this.rig)this.rig=new Tailoring.Wardrobe(this.gl,true);await this.rig.ensure(ids);return this}
 draw(){}
 compose(frame,cam){
  if(!frame.actors?.length||!this.rig)return;
  const g=this.gl,r=this.r,{w,h}=r.target;
  if(r.inDeferred){
   g.bindFramebuffer(g.READ_FRAMEBUFFER,r.geom.f);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,r.target.f);
   g.blitFramebuffer(0,0,w,h,0,0,w,h,g.DEPTH_BUFFER_BIT,g.NEAREST);
   g.bindFramebuffer(g.FRAMEBUFFER,r.target.f)
  }
  g.enable(g.DEPTH_TEST);g.depthMask(true);g.disable(g.BLEND);g.disable(g.CULL_FACE);
  this.rig.actors(frame,cam)
 }
}
class MiniStage{
 constructor(){
  let c=this.canvas=document.createElement('canvas'),o={alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:false,powerPreference:'low-power'};
  let g=this.g=c.getContext('webgl2',o)||c.getContext('webgl',o);
  if(!g)throw Error('当前没有立体图形加速');
  this.rig=new Tailoring.Wardrobe(g,false);g.enable(g.DEPTH_TEST)
 }
 async ensure(ids){await this.rig.ensure(ids);return this}
 draw(frame,w,h){
  let c=this.canvas,g=this.g;
  if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  this.rig.actors(frame,camera(frame.cam,w,h));if(g.isContextLost())throw Error('图像缓存不足');
  return c
 }
}
