'use strict';
const SCHOOL = [
 // id, map title, a first memory, a more helpful clue, group, image light
 ['boya','博雅湖边','风吹皱了脚边的灯。','隔着一湖水，能看见一座亮灯的亭子。',0,.945],
 ['balcony','一号楼三楼','铃响了，我习惯站在这儿。','手边是白栏杆，红「華」在楼下。',1,.41],
 ['pavilion','知行亭','这儿的长凳，还能再坐一个人。','木梁上挂着对联，脚下就是博雅湖。',0,.923],
 ['hua','红「華」','抬头就能望见它。','不管从哪一面看，都是同一个字。',2,.78],
 ['arch','白石桥','走到最高处，先别下去。','石栏两头都能通到岸上。',0,.26],
 ['class','临湖教室','窗边那个座位还空着。','讲台上的粉笔灰，黑板上的字。',1,.751],
 ['field','蓝色跑道','最后一圈，慢点跑。','红蓝相间的弧线，弯过一片绿茵。',3,.26],
 ['gate','南大门','有一次出发，我们都没回头。','进校前总会看到这排金色的大字。',2,.615],
 ['meal','饮食中心','一下课就往这儿跑。','我在吃饭的楼外面等你。',4,.86],
 ['library','图书馆','在这里说话要轻一点。','纸页翻动的声音，比脚步还清楚。',1,.26],
 ['plaza','厚德广场','这里最怕赶上集合。','从红「華」往科教中心走，最大的那片空地。',2,.58],
 ['pool','湖岸木台','楼下还有一栋倒过来的楼。','木台贴着水面，能看见一号楼的倒影。',0,.41],
 ['ball','篮球场','再进一个球，就回去。','篮筐旁边，雪地上有一串脚印。',3,.382],
 ['dorm','学生公寓','快熄灯了，再聊五分钟。','下晚自习后，大家往这里走。',4,.927],
 ['sail','白帆水榭','风一直在吹，船却没有动。','湖岸边有一片白色的帆。',0,.55],
 ['west','四号楼走廊','从这边看，学校像翻了个面。','隔着广场，看向一号楼的走廊。',1,.32],
 ['avenue','棕榈树道','雪落在扇子一样的叶片上。','校门里面，沿路站着两排棕榈。',2,.46],
 ['stand','西看台','我坐在高一点的地方给你加油。','面前是跑道和球场。',3,.78],
 ['couplet','亭前对联','我记得这儿有两行金字。','站在亭子正前方，能把对联读完。',0,.87],
 ['east','一号楼湖畔','教室的窗就在身后。','下楼后，顺着一号楼外的水岸走。',0,.293],
 ['stairs','楼梯间','下课时，这里的声音最大。','一级一级，在教室和地面之间。',1,.565],
 ['court','楼间小广场','穿过连廊，就看见这一片天。','在四号楼和五号楼之间。',1,.612],
 ['science','科教中心','这里的窗户排得很整齐。','往厚德广场北边看。',1,.61],
 ['art','艺术中心','排练结束，天快黑了。','聚光灯和幕布，就在这座楼里。',1,.51],
 ['dial','石书与日晷','不用表，也能看时间。','一本石书旁边，太阳留下刻度。',2,.31],
 ['office','行政楼','长大以后，才又来到这里。','在行政楼的树下找一找。',1,.48],
 ['earth','地理园','走几步，就能绕地球一圈。','蓝色的星球就在园子里。',2,.25],
 ['goal','足球场','这回该你守门了。','跑道里面，球门旁边。',3,.324],
 ['gym','体育馆','进了这扇门，雨雪都不耽误。','操场南边，能在室内打球的地方。',3,.45],
 ['path','石板路','每一步都踩在方格上。','球场和体育馆之间的那条路。',3,.49],
 ['lunch','一楼餐厅','不加葱，多一点芝麻酱。','吃饭的楼里，我在一楼。',4,.69],
 ['behind','文化墙','背靠着刻在石头上的一行字。','绕到「華」字的侧面。',2,.61],
 ['sign','校名石','从这里再读一遍母校的名字。','比南大门更近一点，贴近那排金字。',2,.62],
 ['walkin','进校门','门外是武汉，门里是三年。','从南门再往前走几步。',2,.57],
 ['focus','栏杆之间','两根柱子之间，夹着一小片红。','在一号楼三楼，换一根柱子看广场。',1,.72]
].map(([key,title,hint,help,group,night],i)=>({...POSITIONS.find(t=>t.key===key),title,hint,help,group,night,i}));
Object.assign(SCHOOL.find(o=>o.key==='east'),{p:[56.86,37.81,1.692]});
Object.assign(SCHOOL.find(o=>o.key==='stand'),{p:[179.065,74.819,6.551]});
Object.assign(SCHOOL.find(o=>o.key==='class'),{p:[58.83,50.21,9.162]});
const atKey=key=>SCHOOL.find(x=>x.key===key);
const BY=atKey('boya');
const towards=a=>[Math.sin(a),Math.cos(a),0],along=a=>[Math.cos(a),-Math.sin(a),0];
const bearing=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]),angle=a=>mod(a+PI,TAU)-PI;
function loc(p,yaw,x,y,h=0){return [p[0]+Math.cos(yaw)*x+Math.sin(yaw)*y,p[1]-Math.sin(yaw)*x+Math.cos(yaw)*y,p[2]+h]}
function nearSite(p){
 let found=BY,least=1e9;
 for(const spot of SCHOOL){
  let d=Math.hypot(p[0]-spot.p[0],p[1]-spot.p[1],(p[2]-spot.p[2]+HEAD)*3.2);
  if(d<least){least=d;found=spot}
 }
 return found;
}
function dist2(p,q){return Math.hypot(p[0]-q[0],p[1]-q[1])}
function arrival(spot,nav){
 let p=nav.landing(spot.p,true,false);
 if(!p)return null;
 let [yaw,tilt]=facing(spot);
 return {p,yaw,tilt:clamp(tilt,-.65,.49),i:spot.i}
}
function groundPoint(nav,p,r=BODY){
 let h=nav.height(...p);
 if(!Number.isFinite(h)||nav.hit(p[0],p[1],h,r)!==-1)return null;
 return [p[0],p[1],h];
}
function corridor(nav,a,b,r=BODY){
 const n=Math.ceil(V.len(V.sub(b,a))/.118);
 let q=a;
 for(let i=1;i<=n;i++){
  let t=V.mix(a,b,i/n);
  q=groundPoint(nav,[t[0],t[1],q[2]],r);
  if(!q)return null
 }
 return q;
}
function eyeLine(nav,a,b,r=.14){
 let n=Math.ceil(V.len(V.sub(a,b))/.128);
 for(let i=1;i<=n;i++){
  const [x,y,z]=V.mix(a,b,i/n);
  if(nav.hit(x,y,z-1.123,r)!==-1)return false
 }
 return true;
}
// A stage is fitted to the two visitors, rather than moving a camera
// through the next wall. Both shoe soles need support on the same level.
function stageFor(nav,mark){
 const {p,yaw}=mark;
 let best=null,top=-1e5;
 for(let off of [0,.28,-.28,.64,-.64,1.01,-1.01,1.48,-1.48,1.96,-1.96,2.5,-2.5,PI]){
  let a=yaw+off;
  for(let sign of [1,-1]){
   let side=loc(p,a,sign*.774,-.13);
   let q=corridor(nav,p,side,.232);
   if(!q||Math.abs(q[2]-p[2])>.165)continue;
   const mid=V.mix(q,p,.5);
   let goal=loc(mid,a,0,0,1.19);
   let depth=0;
   for(let d of [1.8,2.5,3.15,4.1,5.2,6.45,7.8]){
    if(!eyeLine(nav,goal,loc(mid,a,0,-d,1.48),.17))break;
    depth=d;
   }
   if(depth<1.79)continue;
   let lane=[];
   for(let i=0;i<=22;i++){
    let z=lane.at(-1)?.[2]??q[2];
    let step=loc(q,a,sign*.045*i/5,-i*.29);
    let floor=groundPoint(nav,[step[0],step[1],z],.234);
    if(!floor||Math.abs(floor[2]-z)>.13)break;
    lane.push(floor)
   }
   let score=Math.min(4.1,depth)*1.36+Math.min(lane.length,12)*.184-Math.abs(off)*2.975;
   if(p[0]>43&&p[0]<102.82&&p[1]>44.3&&p[1]<46.62&&p[2]>3&&Math.abs(off)<.07&&yaw<-2.03&&yaw>-2.63&&depth>=1.8)score+=6;
   if(Math.abs(p[0]-179.065)<.35&&Math.abs(p[1]-74.819)<.5&&sign===1)score-=1.9;
   if(score>top){top=score;best={p,q,mid,a,sign,depth,lane,off}}
  }
  if(best&&top>7.72)break
 }
 return best
}
function inkTrail(q,seq,time,follow=false){
 if(!seq||!seq.length)return;
 let ink=q.traces=new Float32Array(28*4),last=0;
 for(let i=0;i<seq.length&&i<28;i++){
  let s=seq[i];
  if(!follow||s.t<=time){
   ink.set([s.p[0],s.p[1],s.p[2],s.yaw],4*last);last++
  }
 }
 q.trackCount=last
}
function foots(path){
 let seq=[],rem=.04;
 for(let j=1;j<path.length;j++){
  let start=path[j-1],end=path[j],L=dist2(start.p,end.p),a=bearing(start.p,end.p);
  if(L<.005)continue;
  while(rem<=L){
   let x=rem/L,side=(seq.length%2?1:-1);
   seq.push({p:loc(V.mix(start.p,end.p,x),a,.101*side,0),yaw:a+side*.094,t:lerp(start.t,end.t,x)});
   rem+=.53
  }
  rem-=L;
 }
 return seq.slice(-28)
}
function stageLane(st){
 let a=st.lane.slice().reverse();
 return a.map((p,i)=>({p,yaw:st.a,tilt:-.16,t:i*6/Math.max(1,a.length-1)}))
}
function way(seq,t){
 if(!seq?.length)return;
 if(t<=seq[0].t)return seq[0];
 for(let i=1;i<seq.length;i++){
  let v=seq[i],prev=seq[i-1];
  if(t>v.t)continue;
  let r=clamp((t-prev.t)/Math.max(.001,v.t-prev.t));
  return {p:V.mix(prev.p,v.p,r),yaw:prev.yaw+angle(v.yaw-prev.yaw)*r,tilt:lerp(prev.tilt,v.tilt,r),t}
 }
 return seq[seq.length-1]
}
function worldFrame(cam,time,night=.814,snow=1){
 return {cam,snow,time,night,wet:snow,wind:.72,grade:.976,exposure:1.073,props:[],strength:snow*.974}
}
function momentCamera(st,wave=0,wide=0,side=0,close=0,aim=.0){
 let d=lerp(Math.min(5.07+wide,st.depth-.1),Math.min(st.depth*.78,2.72),close);
 const q=loc(st.mid,st.a,side*st.sign,-d,1.492+.08*wave);
 const at=loc(st.mid,st.a,.0,.0,1.16+close*.17+aim);
 let fov=clamp(2*Math.atan((2.59+wide*.245-close*.95)/d)/d2r,39,112);
 return {p:q,at,fov,aperture:.00015,focus:d}
}
function tableau(nav,spot,t,opt={}){
 let mark=arrival(spot,nav),st=stageFor(nav,mark);
 const {a,p,q,mid,sign}=st;
 let cam=opt.cam||momentCamera(st,0,opt.wide||0,opt.side||0,opt.close||0,opt.aim||0);
 let frame=worldFrame(cam,t,opt.night??spot.night);
 pose(frame,opt.aid??6,p,a,{turn:sign*.147});
 if(!opt.alone)pose(frame,opt.bid??2,q,a,{turn:-sign*.188,wave:opt.wave||0});
 return frame
}
async function mountCampus(canvas,compact=false){
 const r=new CampusRenderer(canvas);r.compact=compact;
 let w=await r.init();r.smooth=true;
 r.props=new Students(r);await r.students.ensure();const walker=new Walker(w);
 return {r,w,walker,nav:walker.nav}
}
// Coordinates and touch points measured on the lake rail and stone benches of this campus.
const PAVILION={x:-164.673,y:73.831,z:.321};
const RAIL_YAW=-1.187941313;
const WINTER_LIGHT=Object.freeze([{night:0,snow:1},{night:0,snow:0},{night:1,snow:1},{night:.725,snow:0}]);
const schoolLooks=['蓝白校服','红白校服','深色冬装','白色校服'];
function coatTitle(id){return (id&4?'女生 · ':'男生 · ')+schoolLooks[id&3]}
function winterCuff(id,p,yaw){
 const s=id&4?.938:1,dx=(-145.145-p[0]),dy=-.358;
 return [(dx*Math.cos(yaw)-dy*Math.sin(yaw))/s,(dx*Math.sin(yaw)+dy*Math.cos(yaw))/s,(1.011-p[2])/s]
}
function benchPlan(side=1,row=0,offset=0){
 const {x,y,z}=PAVILION;
 return {p:[x+1.953*side,y+3.241*row+offset,z],yaw:-side*PI/2}
}
function singleStage(g){
 let cam=g.frame.cam,key=g.key,nav=g.walker.nav,[yaw,tilt]=facing(cam),f=nav.landing(cam.p,true);
 if(g.act?.id==='seat'&&!g.act.sail||key==='pavilion'&&dist2(cam.p,[-164.67,73.83])<7.6){
   let row=g.act?.row??clamp(Math.round((cam.p[1]-73.831)/3.241),-1,1),side=g.act?.side??1;
   return {kind:'seat',key:'pavilion',a:side*PI/2-.45,side,z:row,...benchPlan(side,row,.069),depth:2.853}
 }
 if(key==='boya'&&dist2(cam.p,BY.p)<6.4){
  return {kind:'rail',key,a:RAIL_YAW,p:[-144.833,64.291,.174],depth:5.47,sign:1}
 }
 if(key==='balcony'&&dist2(cam.p,[57.178,44.765])<3.9){
  return {kind:'balcony',key,a:-2.245,p:[57.35,44.794,7.552],depth:2.23,sign:-1}
 }
 if(!f||Math.abs(f[2]+HEAD-cam.p[2])>3.65)return null;
 let pos=groundPoint(nav,f,.283)||f;
 // Prefer the original bearing. At the edge of a path a small sideways adjustment
 // is better than putting the tripod through a wall or over the back of the room.
 let best=0,stage=null;
 for(const off of [0,-.28,.28,.58,-.58,.94,-.94,1.28,-1.28,-1.57,1.57,-2,2,-2.48,2.48,PI]){
  const a=yaw+off;
  let forward=0;
  for(let s of [.48,.91,1.4,1.922]){
   let floor=corridor(nav,pos,loc(pos,a,0,s),.25);
   if(!floor||Math.abs(floor[2]-pos[2])>.034)break;
   forward=s
  }
  const p=groundPoint(nav,loc(pos,a,0,forward),.214)||pos;
  const target=loc(p,a,0,0,1.081);
  let depth=0;
  for(let d of [1.04,1.44,1.82,2.1,2.6,3.342,4.28,5.12]){
    if(!eyeLine(nav,target,loc(p,a,.04,-d,1.286),.10))break;
    depth=d
  }
  if(!depth)continue;
  let score=Math.min(3.41,depth)-.878*Math.abs(off);
  if(score>best){best=score;stage={p,a,key,kind:'ground',sign:1,depth}}
  if(off===0&&depth>3.3)break
 }
 return stage
}
function singleScene(stage,choice,id,t,ratio,o={}){
 const {a,p,kind,depth}=stage;
 const wide=ratio>1.2,face=choice===1,lookBack=choice===2;
 let poseP=p,yaw=a,params={},cam,camA=a+(o.x||0),up=o.y||0;
 let half=0,dist=0,h=0,x=0,z=0;
 const girl=(id&4)!==0,stature=girl?.938:1;
 const still=t*.783+(girl?1.266:0);
 const sweep=.063*Math.sin(still),breath=.016*Math.cos(still);
 if(kind==='seat'){
  const edge=stage.side||1;
  const row=stage.z;
  poseP=benchPlan(edge,row,.132).p;yaw=-PI/2*edge;
  let b=face?0:lookBack?-.839:.483;
  let az=1.571*edge+b+(o.x||0);
  dist=face?2.474:2.977;h=face?1.246:1.069;
  camA=az;z=face?.855:.802;half=face?.985:1.052;
  x=face?0:ratio<.9?-.036:-.144;
  params={sit:1,palmSide:girl?-1:1,seatHeight:(.506/stature+.114)-.512,grip:face?.92:.0,turn:face?-.045+sweep:lookBack?-.64+sweep:.54+sweep,nod:lookBack?-.11+breath:breath,lean:.4,smile:face?.62:.236};
 }else{
  const rail=kind==='rail',porch=kind==='balcony';
  dist=Math.min(depth-.088,face?4.059:5.16);
  h=face?1.32:1.341;
  x=(wide?.321:.121)*(face?-1:1);
  half=face?1.169:1.202;z=face?1.012:1.021;
  let swing=face?(girl?-.442:.423):lookBack?.043:(girl?.564:-.384);
  yaw=a+(face?PI:0)+swing;
  params={grip:face?1:lookBack?.96:.0,tuck:face?.97:lookBack?.982:0,
   turn:(face?(girl?.256:-.22):lookBack?.054:girl?.902:-.985)+sweep,look:.016,
   heel:face?.146:lookBack?0:.286,smile:face?.686:.36,nod:breath+.008};
  if(rail&&!face){
   yaw=a-.32;
   params={rail:1,grip:1,gripSide:1,tuck:0,turn:(lookBack?.331:1.347)+sweep,look:.097,nod:breath,swish:.104*Math.sin(still-.427),railTarget:winterCuff(id,poseP,yaw),smile:lookBack?.13:.615};
   x=wide?.36:.153;half=1.255;h=1.347;z=1.113;
  }
  if(porch){
   const targetH=7.55;
   poseP=[57.298,44.65,targetH];
   dist=2.265;x=wide?.28:.174;h=1.34;half=face?1.224:1.231;
   if(!face){yaw=-2.795;params={turn:lookBack?.392:1.342,grip:1,tuck:.984,smile:.328,heel:.166}}
  }
 }
 // Shoot for the shorter edge. The extra height on portrait phones stays above the hair
 // and below the soles, leaving room to operate the shutter without hiding a face.
 half*=clamp(ratio,.669,2.75);
 if(ratio<.79)z+=.036;
 if(stage.key==="hua"){z+=.193;half*=1.243;x=-.39}
 let eye=loc(poseP,camA,.027,-dist,h),center=loc(poseP,camA,x,0,z+up*.95);
 let fov=2*Math.atan(half/dist)/d2r;
 cam={p:eye,at:center,fov,fixH:true,focus:dist,aperture:face?.00414:.00212};
 return {cam,poseP,yaw,params,id}
}
function appearance(q,desc){
 const {id,poseP,yaw,params}=desc;
 pose(q,id,poseP,yaw,params);
 q.exposure=1.053;q.grade=.979;
}
