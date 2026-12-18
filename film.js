'use strict';
// 26 beats. Four cameras share a continuous performance, including the foot phases.
const FILM_LENGTH=12.48,BEAT=.48;
const interp=(a,b,t)=>lerp(a,b,smooth(t));
const paceAt=(a,b,t)=>smooth((t-a)/(b-a));
const pulseAt=(t,a,b,c,d)=>paceAt(a,b,t)*(1-paceAt(c,d,t));
function ramp(st){return Math.min(st.depth-.146,5.389)}
function schoolStage(nav,mark,st){
 let place=SCHOOL[mark.i],ref=place.key;
 if(ref==='boya'&&dist2(mark.p,BY.p)<5.9){
  const mid=[-144.49,64.611,.174],a=RAIL_YAW;
  let p=[-144.833,64.291,.174],q=loc(mid,a,.731,-.135);
  st={key:ref,ref:'rail',p,q,sign:1,mid,a,depth:6.38,off:0,lane:[]};
  for(let j=0;j<=19;j++)st.lane.push(loc(q,a,.063*j,-.29*j))
 }
 if(ref==='pavilion'&&dist2(mark.p,place.p)<6){
  const hint=mark.card?.kind==='seat'?mark.card.p:mark.card?.camera?.p;
  const near=hint&&Math.abs(hint[0]-PAVILION.x)<2.6&&Math.abs(hint[1]-PAVILION.y)<4.7;
  const edge=near&&hint[0]<PAVILION.x?-1:1,row=near?clamp(Math.round((hint[1]-PAVILION.y)/3.241),-1,1):0;
  let p=benchPlan(edge,row,edge*.553).p,q=benchPlan(edge,row,-edge*.553).p,a=edge*PI/2;
  st={key:ref,ref:'bench',p,q,sign:1,mid:V.mix(p,q,.5),a,depth:3.24,off:0,lane:[]};
  for(let j=0;j<=9;j++)st.lane.push(loc(q,a,.012*j,-.29*j))
 }
 return st
}
function filmPlan(nav,mark,guest){
 let st=schoolStage(nav,mark,stageFor(nav,mark));
 if(!st)return null;
 return finishPlan(st,mark,guest)
}
function finishPlan(st,mark,guest){
 let place=SCHOOL[mark.i],lane=stageLane(st),steps=foots(lane),path=mark.path||[];
 let route=path.length>1?path:[{...mark,t:0},{...mark,t:6}];
 let tracks=foots(route);
 let beg=route[0].t,end=route.at(-1).t;
 const tlast=tracks.at(-1)?.t;
 if(tlast!=null){end=Math.min(end,tlast+.43);beg=Math.max(beg,end-2.6)}
 return {st,mark,guest,place,lane,steps,route,tracks,beg,end}
}
function meetWorld(mark,cam,t){
 let preset=mark.card?WINTER_LIGHT[mark.card.sky]:{night:mark.night??SCHOOL[mark.i].night,snow:1};
 return worldFrame(cam,t,preset.night,preset.snow)
}
function posedPair(plan,t){
 const {st,mark,guest,lane}=plan;
 const {a,sign,ref,p,q}=st,bench=ref==='bench',rail=ref==='rail';
 const turn=paceAt(1.02,2.374,t),relax=paceAt(6.36,8.974,t);
 const notice=Math.sin(PI*turn),nod=Math.sin(2*PI*paceAt(4.22,5.15,t));
 const wrist=paceAt(3.321,4.274,t),sink=bench?paceAt(5.909,7.482,t):0;
 const bring=paceAt(3.148,4.014,t),settle=Math.sin(PI*bring);
 const traceLen=.29*Math.max(0,lane.length-1);
 const length=Math.min(rail?4.584:bench?2.554:3.982,Math.max(.0,st.depth-.689),traceLen);
 // Constant walking tempo through most of the approach; brake on the final two steps.
 let raw=clamp(t/3.947);
 const finish=clamp((raw-.755)/.245),part=(Math.min(.755,raw)+.245*(finish-.5*finish*finish))/.8775;
 const moved=length*part,remain=Math.max(0,length-moved);
 const v=way(lane,6*(1-remain/Math.max(.0001,traceLen)));
 const gait=Math.min(1,length/2.274)*(1-paceAt(3.12,4.17,t));
 let root=v.p,personYaw=a+sign*((rail?-.182:0)-.58*paceAt(2.75,4.487,t)+.615*relax);
 let hostYaw=a-(rail?.32:0)+sign*(rail?0:.294*turn-.229*relax);
 let first={
  turn:sign*((rail?.27:.074)+(rail?1.091:1.023)*turn-(rail?1.121:.914)*relax+.017*Math.sin(t*1.987)),
  look:sign*(.135*notice+.078*turn-.072*relax),swish:-sign*.267*Math.sin(2*PI*turn),
  grip:1,gripSide:sign,tuck:rail?0:.97,nod:-.016+.081*notice-.127*nod,smile:.147+.556*paceAt(1.94,2.68,t)-.467*relax,
  waiting:.654+.2*Math.sin(t*1.8),lean:.129
 };
 if(rail)Object.assign(first,{rail:1,railSide:-1,railTarget:winterCuff(mark.id,p,hostYaw)});
 let second={
  m:gait,d:moved,turn:-sign*(.092+.358*paceAt(1.38,3.48,t)-.342*relax+.023*Math.sin(t*1.465)),
  grip:wrist,gripSide:-sign,tuck:paceAt(4.117,5.096,t)*.987,nod:.029*settle-.097*Math.sin(2*PI*paceAt(4.643,5.552,t)),
  lean:.374*settle,settle:.017*Math.sin((t-3.5)*13)*pulseAt(t,3.5,3.78,3.968,4.631),
  heel:.853*pulseAt(t,3.484,4.144,4.629,5.539),heelSide:sign,smile:.18+.425*paceAt(3.62,4.712,t)-.317*relax
 };
 if(bench){
  const chair=id=>.506/(id&4?.938:1)+.114-.512;
  hostYaw=-a;
  first={...first,sit:1,palmSide:1,seatHeight:chair(mark.id),turn:-.112-.977*turn+.567*relax,grip:0,tuck:0,lean:.342,look:-.096*notice};
  let spin=paceAt(4.208,5.964,t);
  personYaw=a-PI*spin;
  root=loc(root,a,.062*Math.sin(PI*spin),-.35*paceAt(2.49,3.965,t)*(1-sink));
  second={...second,spin,palmSide:-1,grip:wrist*(1-paceAt(5.21,5.974,t))+.985*paceAt(8.42,9.674,t),heel:.547*pulseAt(t,4.35,4.984,5.02,5.785),tuck:0,sit:sink,seatHeight:chair(guest.id),turn:-.546*bring+1.296*spin-.326*relax,lean:.752*Math.sin(PI*sink),nod:-.23*Math.sin(PI*sink),settle:.017*Math.sin(t*10)*pulseAt(t,7.25,7.5,7.77,8.37)}
 }
 let waitingPos=p;
 if(bench){
  let slide=paceAt(2.26,3.52,t);
  waitingPos=loc(p,a,.258*(1-slide),0,.017*Math.sin(PI*slide));
  first.lean+=.398*Math.sin(PI*slide);first.nod-=.127*Math.sin(PI*slide);
  first.turn+=.112*Math.sin(PI*slide);
 }
 return {first:{id:mark.id,p:waitingPos,yaw:hostYaw,opts:first},second:{id:guest.id,p:root,yaw:personYaw,opts:second},trailTime:6*(1-remain/Math.max(.0001,traceLen)),sink}
}
function pairLens(plan,t,aspect,fig,portrait=false){
 const {st,place}=plan,{p,q,mid,a,sign,ref}=st;
 const seat=ref==='bench',rail=ref==='rail',wide=aspect>1.2;
 const h1=(fig.first.id&4?.938:1),top=seat?1.24:1.605*h1;
 const make=(eye,to,half,focus=0,blur=.000269)=>{
  const d=V.len(V.sub(eye,to));
  return {p:eye,at:to,fixH:true,fov:clamp(2*Math.atan(half/d)/d2r,7,102),focus:focus||d,aperture:blur}
 };
 const task=['balcony','focus','class','west','stairs','lunch','stand'].includes(place.key)||st.depth<4.16;
 const dl=task?Math.min(2.32,ramp(st)):ramp(st);
 if(!portrait&&t<.96){
  const k=paceAt(0,.96,t);
  const d=Math.min(2.469,dl*.86);
  const eye=loc(p,a,sign*(.086+.131*k),-d,top+.155);
  const target=loc(p,a,sign*(.232+.087*k),0,top-.238);
  return make(eye,target,Math.max(.644,.651*aspect),d,.00385)
 }
 if(!portrait&&t<1.982){
  const k=paceAt(.96,1.982,t),b=fig.second.p;
  const d=clamp(dl*.366,.821,1.514);
  return make(loc(b,a,sign*(.124+.122*k),-d,.289+k*.154),loc(b,a,0,.079,.362+.104*k),Math.max(.458,.472*aspect),d,.00336)
 }
 if(!portrait&&t<3.453){
  const k=paceAt(1.982,3.453,t),d=Math.min(dl*.89,2.463);
  const eye=loc(p,a,sign*(task?.318:.746+.267*k)*clamp(d/2.26),-(task?d*.72:d),top+.061);
  return make(eye,loc(p,a,sign*.119,.025,top-.119),Math.max(.359,.376*aspect),0,.0063)
 }
 if(!portrait&&rail&&t>=4.61&&t<6.62){
  // Cross the railing on a match cut to the other student's answering nod.
  let k=paceAt(4.61,6.62,t),g=fig.second,h=g.id&4?.938:1;
  let eye=loc(g.p,a,-1.618-.116*k,1.209-.108*k,1.568*h+.034);
  const target=loc(g.p,a,-.133,.031,1.477*h+.018*k);
  return make(eye,target,Math.max(.442,.419*aspect),0,.0062)
 }
 if(!portrait&&t<6.62){
  const k=paceAt(3.453,6.62,t);
  const d=Math.min(dl,3.526+.426*k);
  const eye=loc(mid,a,sign*(task?.0:.274-.253*k),-d,seat?1.381:1.506);
  const target=loc(mid,a,rail?.156:0,0,seat?1.122:1.259-.08*k);
  return make(eye,target,Math.max(rail?1.19:seat?1.149:1.024,(seat?.94:.867)*aspect),d,.00281)
 }
 const k=portrait?1:1-(1-paceAt(6.62,12.452,t))**1.46;
 let d=Math.min(dl,lerp(3.956,rail?5.497:5.285,k));
 let dx=sign*(seat?-.102:rail?-.553:task?.0:.148)*(1-k);
 let halfHeight=seat?1.232:rail?1.26:1.264;
 let v=seat?.704:rail?1.137:1.069;
 if(['hua','sign','behind','gate','arch'].includes(place.key)){halfHeight+=.392;v+=.292}
 let half=Math.max(rail?1.191:seat?1.105:1.028,halfHeight*aspect)*(portrait?1:rail?lerp(.994,1.217,k):lerp(.972,1.056,k));
 let eye=loc(mid,a,dx,-d,seat?1.009:rail?(portrait?1.336:1.213+.876*k):1.422);
 return make(eye,loc(mid,a,rail?.096:0,.048,v+.035*k),half,d,portrait?.00158:.00186)
}
function filmScene(plan,t,aspect=.5625,portrait=false){
 const fig=posedPair(plan,t),q=meetWorld(plan.mark,pairLens(plan,t,aspect,fig,portrait),t+81.947);
 for(const actor of [fig.first,fig.second])pose(q,actor.id,actor.p,actor.yaw,actor.opts);
 inkTrail(q,[...plan.tracks.slice(-12),...plan.steps.filter(s=>s.t<=fig.trailTime)],t);
 q.filmPrint=1;q.strength=q.snow*.797;
 return q
}
function crane(st,h=1,aspect=.5625,key=''){
 const {a,mid,sign}=st;
 const short=st.depth<3.45;
 let u=1-(1-clamp(h))**2;
 const sky=key==='hua'||key==='behind'||key==='sign'||key==='arch';
 const lakeside=key==='boya'||key==='couplet'||key==='gate';
 const relative=short?.32:1;
 const d=lerp(Math.min(2.207,ramp(st)*.79),ramp(st),u);
 const shift=sign*relative*(.188-.237*u);
 let half=lerp(.979,1.389,u)*Math.max(1,Math.min(1.92,aspect/.78));
 let y=lerp(1.179,1.178+(sky?.302:lakeside?.186:.097),u);
 const boost=short?.12:.275;
 const hh=lerp(1.423,1.455+boost,u);
 const pos=loc(mid,a,shift,-d,hh);
 const aim=loc(mid,a,0,0,y);
 const fov=2*Math.atan(half/d)/d2r;
 return {p:pos,at:aim,fov,fixH:true,focus:d,aperture:.00014}
}
function groupFrame(nav,mark,guest,aspect=1.507){
 const plan=fittedPlan(mark,guest,nav);
 return filmScene(plan,plan.st.ref==='bench'?8.284:4.352,aspect,true)
}
function coverShot(nav,t,o={}){
 const a=arrival(BY,nav),yaw=a.yaw;
 let p=a.p;
 const k=o.desk;
 const angle=o.rot??.0, d=o.d??(k?5.88:6.62);
 const z=o.z??(k?1.475:1.523),x=o.x??(k?.26:-.506);
 const pos=loc(p,yaw,x,-d,z);
 const to=loc(p,yaw,o.tx??(k?-1.71:-.194),0,o.aim??(k?1.239:1.674));
 const cam={p:pos,at:to,fov:o.fov??(k?61:46),focus:d,aperture:.000112};
 const q=worldFrame(cam,t,o.night??.969);
 pose(q,o.id??6,p,yaw+angle,{turn:o.turn??.542,wave:o.wave??.0});
 let path=[{p:loc(p,yaw,-.87,-6.4),t:0},{p:loc(p,yaw,-.21,-1.631),t:4.28},{p,t:6}];
 inkTrail(q,foots(path),8);
 return q
}
