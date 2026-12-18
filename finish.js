'use strict';
function approachView(plan,t,k){
 const {st,mark}=plan,actor=posedPair(plan,.1+k*.89).first;
 const d=lerp(ramp(st),Math.min(ramp(st),2.72),smooth(k));
 const h=st.ref==='bench'?.93:1.158;
 const eye=loc(st.p,st.a,st.sign*.231,-d,h+.245+.026*Math.sin(k*17));
 let cam={p:eye,at:loc(st.p,st.a,.023,0,h),fov:62-7*k,focus:d};
 let q=meetWorld(mark,cam,t);
 pose(q,actor.id,actor.p,actor.yaw,actor.opts);
 inkTrail(q,plan.tracks.length>2?plan.tracks:plan.steps,t);
 return q
}
function stopApproach(){cancelAnimationFrame(game.approachId);game.approachId=0}
async function beginApproach(){
 if(game.phase!=='walk'||!game.ready||(!canMeet()&&!guideHere()))return;
 const en=game.mode==='real'?game.engine:null,mark=game.mark;
 const plan=fittedPlan(mark,game.guest,en?.nav);
 haltWalk();
 paint('approach','<div class="waitNear"><p class="prompt">正走到脚印旁…</p></div>',round('backWalk','close','回到校园'),quiet());
 const key=++game.key;game.lock=false;
 show('real',false);show('pano',false);show('near',false);snowfall(false);
 $('view').style.backgroundImage='url("'+asset(SCHOOL[mark.i],'j')+'")';
 try{
  let plate=game.picture||await locatePicture(mark,!!en);
  let light=await new LightCast(fittedPlan(mark,game.guest),plate).ready();
  if(key!==game.key||game.phase!=='approach')return;
  game.light=light;game.plan=plan;game.movie=new Movie(mark,game.guest,en?.r||null,light,plan);
  if(en){show('real',true)}else show('near',true);
  $('screen').innerHTML='<div class="waitNear"><p>'+esc(identityOf(mark))+' 在前面等你。</p>'+action('join','走过去','primary ticket','shoe','id="join"')+'</div>';
  game.walkBegin=0;game.footPhase=-1;game.aStart=performance.now();
  let prev=-1e3;
  function approachLoop(now){
   if(game.phase!=='approach'||game.key!==key)return;
   const t=now*.001;
   const p=game.walkBegin?clamp((now-game.walkBegin)/(prefersCalm?624:2172)):0;
   if(p>=1){startFilm(false);return}
   if(game.walkBegin&&Math.floor(p*5)>game.footPhase){game.footPhase=Math.floor(p*5);sound.step()}
   if(now-prev>33){
    prev=now;
    const [w,h]=resolution(game.phone?.736:.879);
    if(en&&!en.r.gl.isContextLost()){
     en.r.size(w,h);en.r.draw(approachView(plan,t,p))
    }else{
     show('near',true);show('real',false);
     let n=$('near');setSize(n,w,h);light.frame(n.getContext('2d'),t,w,h,p)
    }
   }
   game.approachId=requestAnimationFrame(approachLoop)
  }
  game.approachId=requestAnimationFrame(approachLoop)
 }catch(e){
  if(game.phase==='approach')$('screen').innerHTML='<div class="waitNear"><p>重逢画面没有加载好</p>'+action('backWalk','回到校园','primary')+'</div>';
  console.warn('合影加载失败',e)
 }
}
function walkTowards(){
 if(game.phase!=='approach'||game.walkBegin)return;
 game.walkBegin=performance.now();$('screen').innerHTML='';
 topbar('','');sound.ambience(.103)
}
function backToMap(){
 stopApproach();game.movie=null;
 return startVisit(game.spot,'find',true)
}
function stopMovie(){
 cancelAnimationFrame(game.reelRAF);game.reelRAF=0;game.roll=false;sound.stop('meet',.106);
 if(game.phase!=='approach')stopApproach()
}
function playbackButtons(paused){
 $('controls').innerHTML='<div class="filmHead">'+quiet()+action('end','看合影','skip')+'</div><div class="filmTouch" data-do="'+(paused?'resume':'pause')+'" role="button" tabindex="0" aria-label="'+(paused?'播放':'暂停')+'">'+(paused?'<span class="playSeal">'+ico('play',31)+'</span>':'')+'</div><div id="pace"><div></div></div>';
 const area=document.querySelector('.filmTouch');area.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();area.click()}}
}
async function startFilm(external=false){
 stopApproach();stopMovie();
 let mark=game.mark,guest=game.guest;
 const already=game.movie;
 if(!already||external){
  paint('letter','<div class="middle"><div class="paper receive reentry"><div class="letterhead">'+ico('video')+' 重逢短片</div><h1>情系华一</h1><p class="memory">'+esc(jointNames(mark,guest))+'</p><div class="crop"><img alt="" src="'+asset(SCHOOL[mark.i],'j')+'"></div><p class="fine gap">华师一附中 · '+esc(SCHOOL[mark.i].title)+'</p>'+action('playShared','正在准备…','inkbtn full','play','disabled id="playShared"')+'</div></div>',round('home','house','首页'),quiet());
  document.title='情系华一';
  let page=game.key;
  try{
   const warm=canAuto3D()?armEngine():Promise.resolve(null);
   const light=await new LightCast(fittedPlan(mark,guest),await locatePicture(mark,false)).ready();
   await Promise.race([warm,pauseFor(3700)]);
   if(game.key!==page)return;
   game.light=light;
   game.movie=new Movie(mark,guest,null,light,light.plan);game.mode='lite';
   $('playShared').disabled=false;$('playShared').innerHTML=ico('play')+'播放短片';
   if(canAuto3D()||!atRest(mark.p,mark.i)&&!game.noGPU&&game.modePref!=='lite'){
    armEngine().then(en=>{
     if(en&&game.phase==='letter'&&game.key===page&&game.movie){
      let pl=fittedPlan(mark,guest,en.nav);
      game.movie=new Movie(mark,guest,en.r,light,pl);game.mode='real'
     }
    })
   }
  }catch{
   byId('playShared',q=>{q.disabled=false;q.dataset.do='reloadFilm';q.innerHTML='重新载入'})
  }
  return
 }
 game.link=stampURL(mark,guest);
 if(!game.showcase)swapURI(game.link);
 paint('film','');sound.ambience(0);sound.stop('found');sound.stop('shoe');sound.prepare('meet');
 game.elapsed=0;game.movie.render($('movie'),0,540,960);
 playMovie()
}
function resumeSong(){
 if(game.roll)sound.play('meet',.829,false,game.elapsed)
}
function playMovie(){
 if(game.phase!=='film'||game.roll)return;
 game.roll=true;playbackButtons(false);
 let base=performance.now()-game.elapsed*1000,prev=-1e6;
 resumeSong();const W=game.phone?486:630,H=W*16/9;
 function tick(ts){
  if(!game.roll||game.phase!=='film')return;
  const dt=clamp((ts-base)*.001,0,FILM_LENGTH);game.elapsed=dt;
  if(dt>=FILM_LENGTH){result();return}
  if(ts-prev>=32.3){
   prev=ts;
   try{game.movie.render($('movie'),dt,W,H)}
   catch(e){
    if(game.movie.real){game.movie.real=null;game.movie.render($('movie'),dt,W,H)}
    else throw e
   }
   byId('pace',p=>p.firstChild.style.transform='scaleX('+(dt/FILM_LENGTH)+')')
  }
  game.reelRAF=requestAnimationFrame(tick)
 }
 game.reelRAF=requestAnimationFrame(tick)
}
function pauseFilm(){
 if(game.phase!=='film'||!game.roll)return;
 stopMovie();playbackButtons(true);byId('pace',p=>p.firstChild.style.transform='scaleX('+(game.elapsed/FILM_LENGTH)+')')
}
async function result(){
 if(!game.movie)return;
 stopMovie();game.poster=null;
 game.link=stampURL(game.mark,game.guest);
 if(!game.showcase)swapURI(game.link);
 const tag=game.showcase?'试玩合影':'重逢合影';
 paint('result','<div class="middle"><div class="send-content endcontent"><div id="conclusion" class="letter-post"><div class="boot">正在冲洗合影…</div></div><p class="saveTip">长按保存'+tag+' · 识别图中二维码重看短片</p><div class="rail">'+action('export','保存短片','secondary','video')+action('walkOn','从这里继续走','primary ticket','shoe')+'</div><div class="plain-row">'+action('replay','再看一遍','plain')+action('copy','复制短片链接','plain')+action('savepost','保存合影','plain')+'</div></div></div>',round('home','house','回到首页'),quiet());
 document.title='情系华一';
 sound.ambience(.213);let key=game.key;
 try{
  const photo=await game.movie.snap(game.engine?.nav);
  let post=await postcard(game.mark,photo,game.link,game.guest);
  if(game.key!==key||!$('conclusion'))return;
  game.poster=post;
  $('conclusion').innerHTML='<img id="album" alt="你们的重逢合影" draggable="false" src="'+post.toDataURL('image/png')+'">';
  $('conclusion').onclick=()=>galleryView(post)
 }catch(e){
  if($('conclusion'))$('conclusion').innerHTML=action('end','重新冲洗合影','primary')
 }
}
function galleryView(post){
 if(!post||game.poster!==post)return;
 modal('重逢合影','<img alt="重逢合影，可长按保存" class="albumlarge" src="'+post.toDataURL('image/png')+'">'+action('savepost','保存图片','inkbtn full','image'),'zoomCard')
}
function resetForInvitation(){
 let {id,name}=game.guest;
 home();game.self={id,name,hint:'',note:''};
 openAtlas(true)
}
function mp4Ready(blob){
 const canSend=typeof File!=='undefined'&&navigator.canShare&&navigator.canShare({files:[new File([blob],'huayi.mp4',{type:'video/mp4'})]});
 game.latestVideo={link:game.link,blob};
 let url=URL.createObjectURL(blob);
 modal('短片做好了','<div class="videoBox"><video id="savedMovie" controls playsinline webkit-playsinline preload="metadata" src="'+url+'#t=0.05"></video></div><p class="fine gap">MP4　·　12.48 秒　·　'+(blob.size/1048576).toFixed(1)+' MB</p>'+action('getmp4','下载 MP4','inkbtn full','video')+(canSend?action('sendmp4','存到手机或发给同学','under','share'):'')+'<p class="fine gap">'+(isWeixin?'如果微信没有弹出下载，请复制短片链接，用系统浏览器打开后保存。':'也可以复制短片链接，在别的设备上打开。')+'</p>'+action('copy','复制短片链接','under','copy'),'videoModal',()=>URL.revokeObjectURL(url))
}
async function composeMP4(){
 if(!game.movie||game.encoding)return;
 if(game.latestVideo?.link===game.link){mp4Ready(game.latestVideo.blob);return}
 const controller=new AbortController();game.encoding=controller;
 let cancel=()=>{controller.abort();game.encoding=null};
 modal('保存短片','<p class="instruct">正在把这次重逢合成视频。请让这个页面留在前台。</p><progress id="encodeBar" max="1" value="0"></progress><p id="percent">0%</p>'+action('dismiss','取消','under'),'miniModal',cancel);
 sound.ambience(0);
 try{
  let movie=game.movie;
  const blob=await encodeMovie(movie,controller.signal,f=>{
   byId('encodeBar',b=>b.value=f);byId('percent',n=>n.textContent=Math.round(f*100)+'%')
  });
  if(controller.signal.aborted)return;
  closeSheet(false);mp4Ready(blob)
 }catch(e){
  if(!controller.signal.aborted){
   console.warn('保存短片',e);
   modal('暂时无法合成','<p class="instruct">请把短片链接复制到系统浏览器打开，或保存带二维码的合影。你们的重逢可以随时再看。</p>'+action('copy','复制短片链接','inkbtn full','copy')+action('savepost','保存合影','under','image'),'miniModal')
  }
 }finally{if(game.encoding===controller)game.encoding=null}
}
const filmActions={
 backWalk:backToMap,join:walkTowards,playShared:()=>startFilm(false),reloadFilm:()=>startFilm(true),pause:pauseFilm,resume:playMovie,
 end:result,replay:()=>startFilm(false),new:resetForInvitation,export:composeMP4,
 getmp4:()=>{if(game.latestVideo)download(game.latestVideo.blob,'情系华一 · 华一重逢.mp4')},
 sendmp4:async()=>{try{await navigator.share({files:[new File([game.latestVideo.blob],'情系华一.mp4',{type:'video/mp4'})]})}catch(e){if(e.name!=='AbortError')say('可以点「下载 MP4」保存')}}
};
