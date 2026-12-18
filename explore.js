'use strict';
const REGIONS=['湖边','教学区','广场与校门','运动场','生活区'];
const MAP_POINTS=[['pavilion','知行亭',17,35],['balcony','一号楼',49,38],['hua','红「華」',39,54],['gate','南门',35,74],['field','跑道',69,24],['dorm','公寓',75,75],['science','科教中心',31,13],['meal','食堂',82,55]];
const atSelected=()=>game.mode==='real'?nearSite(game.engine.walker.p):game.spot;
const atlasNames=['常去','湖边','教学','广场','运动','生活'];
function openAtlas(picking=false){
 game.picking=picking;game.atlas=-1;game.mapOpen=false;
 let back=game.phase;
 modal(picking?'想在哪儿等？':'去哪里看看？',
  '<div class="mapPane"><div id="mapWrap" hidden><div class="mapCanvas"><img src="a/map.webp" alt="示意地图">'+MAP_POINTS.map(([k,name,x,y])=>action('spot',name,'map_pin','','data-key="'+k+'" style="left:'+x+'%;top:'+y+'%"')).join('')+'<i id="you"></i></div><div class="mapcredit">地图参考 © OpenStreetMap contributors</div></div></div>'+
  '<nav class="filters">'+atlasNames.map((cap,i)=>action('filter',cap,'','','data-i="'+(i-1)+'"')).join('')+'</nav><div id="places" class="grid"></div><div class="atlasFoot">'+action('openMap','看地图','inkText','map','id="showMap"')+'<span id="placeCount">35 个地点</span></div>','atlas',()=>{if(back==='walk'){game.dirty=true;game.last=performance.now()}});
 fillAtlas(-1)
}
function fillAtlas(k){
 game.atlas=k;
 const choices=k<0?SCHOOL.slice(0,9):SCHOOL.filter(p=>p.group===k);
 document.querySelectorAll('[data-do="filter"]').forEach(v=>v.setAttribute('aria-pressed',+v.dataset.i===k));
 const current=!game.picking&&game.phase==='walk'?atSelected():null;
 $('places').innerHTML=choices.map(p=>{
  const here=current===p,ok=game.visited.has(p.i)&&!game.picking&&game.flow==='find';
  return action('spot','<img alt="" src="'+asset(p)+'" draggable="false"><span>'+esc(p.title)+'</span>'+(here?'<b>在这里</b>':ok?'<b>来过</b>':''),'place'+(here?' here':''),'','data-key="'+p.key+'"')
 }).join('');
 $('places').scrollTop=0;
 $('placeCount').textContent=k<0?'共 35 个地点，按区域查看':REGIONS[k]+' · '+choices.length+' 个地点'
}
function toggleMap(){
 const map=$('mapWrap');game.mapOpen=!game.mapOpen;
 show(map,game.mapOpen);
 $('showMap').innerHTML=ico(game.mapOpen?'image':'map')+(game.mapOpen?'收起地图':'看地图');
 $('panel').classList.toggle('withmap',game.mapOpen);
 let cur=!game.picking&&game.phase==='walk'?walkPose().p:null;
 show('you',!!cur);
 if(cur){$('you').style.left=(cur[0]+299)/770*100+'%';$('you').style.top=(308-cur[1])/584*100+'%'}
}
function placeChosen(key){
 let s=atKey(key);if(!s)return;
 let pick=game.picking;closeSheet(false);
 if(pick){
  game.mark=null;game.hints=0;game.self={...game.self,hint:'',note:''};game.visited=new Set();game.lastDistance=null;
  swapURI(baseHref());startVisit(s,'send')
 }else startVisit(s,game.flow,true)
}
function canAuto3D(){
 if(game.noGPU||game.engineFailed||game.modePref==='lite')return false;
 if(game.modePref==='real')return true;
 return !navigator.connection?.saveData&&(!navigator.deviceMemory||navigator.deviceMemory>1)
}
async function armEngine(retry=false){
 if(game.engine&&!game.engine.r.gl.isContextLost())return game.engine;
 if(game.engineLoad)return game.engineLoad;
 if(game.engineFailed&&!retry)return null;
 game.engineLoad=(async()=>{
  try{
   if(!window.fflate)await script('vendor/zip.js');
   await script('engine.js');
   let c=$('real');
   const en=await mountCampus(c,game.phone||isWeixin);
   if(en.r.compact){en.r.fast=1;en.r.smooth=false}
   if(en.r.gl.isContextLost())throw Error('图形加速暂不可用');
   game.engine=en;game.engineFailed=false;
   c.onwebglcontextlost=e=>{
    e.preventDefault();game.engineFailed=true;game.engine=null;
    if(game.phase==='walk')switchMode('lite');
    say('已切到全景模式，游戏可以继续。')
   };
   return en
  }catch(e){console.warn('切换到全景',e.message);game.engineFailed=true;return null}
 })();
 try{return await game.engineLoad}finally{game.engineLoad=null}
}
function releaseKeys(){
 game.keys.clear();game.x=game.y=0;game.drag=null;game.pad=null;
 byId('knob',kn=>kn.style.transform='');byId('joy',x=>x.classList.remove('held'))
}
function haltWalk(){cancelAnimationFrame(game.anim);game.anim=0;releaseKeys()}
function walkPose(){
 if(game.mode==='real'&&game.engine?.walker){
  const w=game.engine.walker;
  return {p:w.p.slice(),yaw:angle(w.yaw),tilt:w.pitch,i:nearSite(w.p).i}
 }
 return {...game.lite}
}
function distanceTo(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1],4.4*(a[2]-b[2]))}
function canMeet(){
 if(game.flow!=='find'||!game.mark||!game.ready)return false;
 let m=game.mark,v=walkPose(),place=SCHOOL[m.i];
 if(game.mode==='lite')return v.i===m.i;
 const d=dist2(m.p,v.p),same=Math.abs(m.p[2]-v.p[2])<1.42;
 const outside=!['pavilion','class','balcony','focus','west','lunch','stairs'].includes(place.key);
 const around=d<(outside?6.94:3.7);
 return (same&&around)||(m.i===v.i&&d<17.1&&same)
}
function guideHere(){
 if(game.flow!=='find'||!game.ready)return false;
 return game.spot.i===game.mark.i&&!canMeet()
}
function guideText(n){
 const spot=SCHOOL[game.mark.i];
 if(n===0)return getClue(game.mark);
 if(n===1)return '我在'+REGIONS[spot.group]+'这一带。';
 if(n===2)return spot.help;
 return '就在'+spot.title+'，跟着雪地里的脚印过来。'
}
async function peek(){
 let m=game.mark,n=game.hints;
 if(!m)return;
 const buttons=n<3?action('unlock',['再给一点提示','看看周围','告诉我在哪儿'][n],'inkbtn full','bulb')+action('guide','带我到附近','soloWalk'):action('guide','带我到附近','inkbtn full','shoe');
 modal('留给你的线索','<div class="peekPic crop" id="peekPhoto"></div><p class="memory">'+esc(guideText(n))+'</p><div class="smalldots">'+[0,1,2,3].map(i=>'<button type="button" aria-label="第'+(i+1)+'条线索" aria-current="'+(n===i)+'" data-do="clue" data-clue="'+i+'" '+(i>game.unlocked?'disabled':'')+'></button>').join('')+'</div>'+buttons+action('atlas','打开校园地图','under','map'),'peek');
 try{
  const pic=game.picture||await locatePicture(m,false);
  if(game.phase==='walk'&&game.mark===m&&$('peekPhoto'))$('peekPhoto').innerHTML=smallPic(detail(pic,m,Math.min(2,n)))
 }catch{}
}
function placeHUD(){
 let send=game.flow==='send',real=game.mode==='real',spot=game.spot;
 topbar(round('home','house',send?'首页':'回到邀请')+action('atlas','<span id="location">'+esc(spot.title)+'</span>','placeNow','pin'),
  quiet()+round('help','help','怎么玩'));
 let k=action('mode',real?'全景模式':'自由走动','chip modeBtn',real?'globe':'walk','id="modeBtn"');
 let goal=send?action('write','在这里等人','primary ticket','mail','id="commit" disabled'):action('peek','看线索','primary ticket','bulb','id="commit" disabled');
 $('screen').innerHTML='<div id="status" role="status" class="status" hidden></div><div class="switcher">'+k+'</div><div id="nearTag" hidden>'+ico('shoe')+'<span>这里有一串脚印</span></div><div id="joy" class="joy" aria-label="移动摇杆" '+(real?'':'hidden')+'><span id="knob"></span></div><div class="hud"><div id="prompt" class="prompt">正在走进校园…</div><div class="rail">'+action('atlas','地图','secondary','map')+goal+'</div></div><div id="pending" hidden><i></i> 正在加载立体校园</div>';
 wirePad();game.hudKey=''
}
function setWalkTip(text,ms=0){
 clearTimeout(game.tipClock);
 if(!$('prompt'))return;
 $('prompt').textContent=text;
 if(ms)game.tipClock=setTimeout(()=>setWalkTip(basePrompt()),ms)
}
function basePrompt(){
 if(game.foundNear)return '脚印还在，跟过去看看。';
 if(guideHere())return '已经到附近了，跟着脚印走。';
 if(game.mode==='lite')return game.flow==='send'?'拖动看四周，停在喜欢的角度':'拖动看四周，点地图换地方';
 return game.phone?'左手移动，右手拖动转头':'拖动转头　·　W A S D 行走　·　M 地图'
}
function markReady(){
 let s=walkPose(),gameSpot=SCHOOL[s.i],near=canMeet(),guide=guideHere(),can=near||guide;
 let state=(game.mode+gameSpot.key+near+guide+game.ready);
 if(game.hudKey===state||!$('commit'))return;
 game.hudKey=state;game.foundNear=can;
 $('location').textContent=gameSpot.title;
 let goal=$('commit');goal.disabled=!game.ready;
 if(game.flow==='find'){
  goal.dataset.do=can?'near':'peek';
  goal.innerHTML=ico(can?'shoe':'bulb')+(can?'跟上脚印':'看线索');
  show('nearTag',can);
  if(can&&game.ready){
   sound.play('found',.52);setWalkTip(basePrompt())
  }else if(game.ready)setWalkTip(basePrompt())
 }
}
function visitMessage(relocated=false){
 let tip=basePrompt(),m=game.mark;
 if(game.flow==='find'&&m){
  let dist=distanceTo(walkPose().p,m.p);
  if(!game.foundNear&&relocated){
   const prev=game.lastDistance;
   if(game.visited.has(game.spot.i))tip='刚才来过这里，再看看别处吧。';
   else if(prev!=null&&prev-dist>4)tip='比刚才更近了。';
   else if(prev!=null&&dist-prev>4)tip='好像越走越远了。';
   else tip='这里没有脚印。';
   if(game.visited.size>=3)tip+=' 点「看线索」再问一句。'
  }else if(!relocated&&!game.foundNear)tip=guideText(game.hints);
  game.lastDistance=dist;game.visited.add(game.spot.i)
 }
 setWalkTip(tip,relocated?3270:4690)
}
function materialize(en,spot,carry){
 const w=en.walker;w.go(spot);
 const anchor=getAnchor(spot.i);
 w.p=anchor.p.slice();w.height=w.p[2]+HEAD;w.eyeOffset=0;w.fly=false;
 w.yaw=carry?.yaw??anchor.yaw;w.pitch=carry?.tilt??anchor.tilt;w.fov=spot.fov||73;
 game.quality=game.phone?.68:.889;
 game.trail.clear();game.plan=game.mark?fittedPlan(game.mark,game.guest,en.nav):null;
 game.steps=game.plan?foots(game.plan.mark.path||[]):[];
 if(game.plan&&game.steps.length<2)game.steps=game.plan.steps;
 game.mode='real';game.dirty=true;game.last=performance.now();game.frameTs=0
}
async function setWalkView(real,spot,my,retained=false,manual=false){
 if(real&&game.engine){materialize(game.engine,spot,game.lite);renderWalk(0,performance.now(),true)}
 else{
  game.mode='lite';game.dirty=true;
  if(game.aim.key!==spot.key){
   const view=new SnowLens();
   try{await view.load(spot)}
   catch(e){
    if(game.key!==my)return;
    $('prompt').textContent='没能载入场景。请点地图重试。';say('检查网络后再试一次。');
    if(!$('modeBtn'))return;
    return
   }
   if(game.key!==my)return;
   game.aim=view
  }
  renderWalk(0,performance.now(),true)
 }
 if(game.key!==my||game.phase!=='walk')return;
 const active=game.mode==='real';
 show('real',active);show('pano',!active);show('near',false);
 snowfall(!active&&!['class','lunch','stairs'].includes(spot.key));
 game.ready=true;game.lock=false;
 placeHUD();markReady();visitMessage(retained);
 game.last=performance.now();cancelAnimationFrame(game.anim);
 game.anim=requestAnimationFrame(walkLoop);
 if(active&&manual)say(game.phone?'左下角摇杆可以走动':'按 W A S D 走动，拖动鼠标转头。',2370)
}
async function startVisit(spot,flow,retained=false){
 const previous=game.mode;
 haltWalk();
 game.flow=flow;game.spot=spot;game.lock=false;game.ready=false;game.pending=false;game.foundNear=false;game.badFPS=0;
 game.lite={...getAnchor(spot.i),p:getAnchor(spot.i).p.slice()};
 game.trail.clear();game.mode=game.engine&&(retained?previous==='real':canAuto3D())?'real':'lite';
 const my=++game.key;
 if(!retained){
  game.unlocked=0;game.hints=0;game.visited.clear();
  sound.play('bell',.708);sound.prepare('shoe','found','chime');sound.ambience(.326);
  if(flow==='find')sound.prepare('meet')
 }else sound.play('paper',.54);
 paint('walk','');placeHUD();
 show('near',false);show('real',false);show('pano',false);
 $('view').style.backgroundImage='url("'+asset(spot)+'")';
 await setWalkView(game.mode==='real',spot,my,retained);
 if(my!==game.key||game.phase!=='walk')return;
 if((!retained&&(canAuto3D()||flow==='find'&&!atRest(game.mark.p,game.mark.i)&&game.modePref!=='lite'&&(game.engine||game.engineLoad))||retained&&game.modePref==='real')&&game.mode!=='real')switchMode('real',false)
}
async function switchMode(want,manual=true){
 if(game.phase!=='walk')return;
 let is3=want==='real';
 if(manual){game.modePref=want;remember('mode',want)}
 if(!is3&&game.mode==='lite'){show('pending',false);game.pending=false;return}
 if(is3&&game.mode==='real')return;
 const my=game.key;
 if(is3){
  if(game.pending&&manual){game.pending=false;show('pending',false);game.modePref='lite';remember('mode','lite');return}
  game.pending=true;
  show('pending',true);
  let en=await armEngine(manual);
  if(my!==game.key||game.phase!=='walk')return;
  show('pending',false);
  if(!game.pending||game.modePref==='lite')return;
  game.pending=false;
  if(!en){say('这台设备暂时用不了自由走动，继续玩全景。');return}
  while(game.key===my&&game.phase==='walk'&&(!$('sheet').hidden||game.drag||game.pad))await pauseFor(125);
  if(my!==game.key||game.phase!=='walk'||game.modePref==='lite')return;
  releaseKeys();haltWalk();game.ready=false;
  try{await setWalkView(true,game.spot,my,false,manual);return}
  catch(e){console.warn(e);game.engineFailed=true;game.mode='lite'}
 }
 const v=walkPose(),spot=SCHOOL[v.i];
 game.spot=spot;game.lite={...getAnchor(spot.i),yaw:v.yaw,tilt:v.tilt};
 haltWalk();game.ready=false;
 await setWalkView(false,spot,my,false,manual)
}
function takeMark(){
 let v=walkPose();
 if(game.mode==='real'){
  if(!groundPoint(game.engine.nav,v.p,.218)||!stageFor(game.engine.nav,v)){
   say('这里站不下两个人，往宽一点的地方走两步吧。',3470);return null
  }
  game.engine.walker.stop()
 }
 game.trail.capture(nowSeconds(),v.p,v.yaw,v.tilt,true);
 return {...v,seed:randomKey(),path:game.trail.end()}
}
function renderWalk(dt,now,force=false){
 const real=game.mode==='real'&&!!game.engine;
 let a=game.keys;
 const press=(k,b)=>+(a.has(k)||a.has(b));
 if(!real){
  let q=game.lite;
  let dx=(press('ArrowRight','KeyD')-press('ArrowLeft','KeyA'))*dt*1.32,dy=(press('ArrowUp','KeyW')-press('ArrowDown','KeyS'))*dt*.946;
  if(dx||dy){q.yaw+=dx;q.tilt=clamp(q.tilt+dy,-1.21,1.13);game.dirty=true}
  if(game.dirty||force){
   let [w,h]=resolution(game.drag||dx||dy?(game.phone?.505:.67):1);
   const cam=sight(q);cam.fov=clamp(cam.fov*1.07,67,88);
   game.aim.draw($('pano'),cam,w,h);game.dirty=false;
   if(dx||dy)game.dirty=true
  }
  if(game.flow==='send')game.trail.capture(now*.001,q.p,q.yaw,q.tilt);
  return
 }
 const {walker:w,r}=game.engine;
 let x=game.x+press('KeyD','KeyD')-press('KeyA','KeyA');
 let y=game.y+press('KeyW','ArrowUp')-press('KeyS','ArrowDown');
 w.turn((press('ArrowRight','KeyL')-press('ArrowLeft','KeyJ'))*dt*1.51,(press('KeyI','KeyI')-press('KeyK','KeyK'))*dt*1.12);
 let run=a.has('ShiftLeft')||a.has('ShiftRight')||Math.hypot(game.x,game.y)>.961;
 w.tick(dt,{x,y,run},()=>sound.step());
 if(game.flow==='send')game.trail.capture(now*.001,w.p,w.yaw,w.pitch);
 let t=now*.001,frame=game.mark?meetWorld(game.mark,w.view(),t):worldFrame(w.view(),t,game.spot.night);
 frame.feet=w.steps;frame.steps=Math.min(w.stepCount,16);
 if(game.flow==='find'&&game.plan){
  const {mark,st}=game.plan,distance=distanceTo(w.p,st.p);
  if(distance<39){
   inkTrail(frame,game.steps,t);
   if(distance>.538){
    const model=posedPair(game.plan,1.24+1.774*smooth((7.4-distance)/5.1)).first;
    pose(frame,model.id,model.p,model.yaw,model.opts)
   }
  }
 }
 let [ww,hh]=resolution(game.quality);r.size(ww,hh);r.draw(frame);
 markReady()
}
function walkLoop(now){
 if(game.phase!=='walk'||!game.ready)return;
 game.anim=requestAnimationFrame(walkLoop);
 const diff=now-game.last;game.last=now;
 if(!$('sheet').hidden||document.hidden)return;
 if(now-game.frameTs<(game.mode==='real'?1000/(game.phone?29:48):15))return;
 const dt=clamp((now-(game.frameTs||now))*.001,.001,.113);
 game.frameTs=now;
 if(game.mode==='real'){
  if(diff>68){game.badFPS++;if(game.badFPS>=5){game.quality=Math.max(.496,game.quality*.838);game.badFPS=0}}
  else game.badFPS=Math.max(0,game.badFPS-1)
 }
 try{renderWalk(dt,now)}catch(e){
  console.warn('全景模式',e.message);
  if(game.mode==='real')switchMode('lite',false)
 }
}
function wirePad(){
 let j=$('joy');if(!j)return;
 const pos=e=>{
  let r=j.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
  let l=Math.max(1,Math.hypot(x,y)/(r.width*.326));x/=l;y/=l;
  game.x=x/(r.width*.326);game.y=-y/(r.width*.326);
  byId('knob',n=>n.style.transform='translate('+x+'px,'+y+'px)')
 };
 j.onpointerdown=e=>{
  e.preventDefault();e.stopPropagation();j.setPointerCapture(e.pointerId);game.pad=e.pointerId;j.classList.add('held');pos(e)
 };
 j.onpointermove=e=>{if(game.pad===e.pointerId)pos(e)};
 j.onpointerup=j.onpointercancel=j.onlostpointercapture=e=>{
  if(game.pad===e.pointerId){game.x=0;game.y=0;game.pad=null;j.classList.remove('held');byId('knob',n=>n.style.transform='')}
 }
}
function installMovement(){
 const v=$('view');
 v.onpointerdown=e=>{
  if(game.phase!=='walk'||!game.ready||game.drag||e.button>0)return;
  if(!sound.ctx)sound.unlock();e.preventDefault();v.setPointerCapture(e.pointerId);
  game.drag={x:e.clientX,y:e.clientY,id:e.pointerId};v.classList.add('grip')
 };
 v.onpointermove=e=>{
  const d=game.drag;if(d?.id!==e.pointerId||game.phase!=='walk')return;
  const k=clamp(1.617/Math.min(innerWidth,innerHeight),.00154,.00674);
  let dx=(d.x-e.clientX)*k,dy=(e.clientY-d.y)*k;
  d.x=e.clientX;d.y=e.clientY;
  if(game.mode==='real'&&game.engine)game.engine.walker.turn(dx,dy);
  else{game.lite.yaw+=dx;game.lite.tilt=clamp(game.lite.tilt+dy,-1.24,1.173)}
  game.dirty=true
 };
 v.onpointerup=v.onpointercancel=v.onlostpointercapture=e=>{
  if(game.drag?.id===e.pointerId){game.drag=null;game.dirty=true;v.classList.remove('grip')}
 };
 window.addEventListener('keydown',e=>{
  if(!$('sheet').hidden||game.phase!=='walk'||e.altKey||e.ctrlKey||e.metaKey)return;
  if(!e.repeat&&e.code==='KeyM'){e.preventDefault();openAtlas(false);return}
  if(!e.repeat&&e.code==='KeyH'&&game.flow==='find'){e.preventDefault();peek();return}
  if(/^Arrow|^Key[ASDWIKJL]$|^Shift/.test(e.code)){e.preventDefault();game.keys.add(e.code)}
 });
 window.addEventListener('keyup',e=>{game.keys.delete(e.code);game.dirty=true})
}
const exploreActions={
 atlas:()=>openAtlas(false),filter:b=>fillAtlas(+b.dataset.i),spot:b=>placeChosen(b.dataset.key),openMap:toggleMap,
 mode:()=>switchMode(game.mode==='real'?'lite':'real'),
 peek,unlock:()=>{game.hints=Math.min(3,game.hints+1);game.unlocked=Math.max(game.unlocked,game.hints);sound.play('paper',.49);peek()},
 clue:b=>{game.hints=+b.dataset.clue;peek()},
 guide:()=>{closeSheet(false);startVisit(SCHOOL[game.mark.i],'find',true)},
 near:()=>beginApproach()
};
installMovement();
