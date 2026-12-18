'use strict';
const game={
 phase:'home',flow:'send',mode:'lite',spot:BY,engine:null,engineLoad:null,engineFailed:false,
 guest:{id:6,name:''},self:{id:2,name:'',hint:'',note:''},mark:null,plan:null,showcase:false,
 picture:null,hints:0,visited:new Set(),key:0,page:0,ready:false,poster:null,
 aim:new SnowLens(),trail:new Trace(),keys:new Set(),x:0,y:0,lock:false,anim:0,
 movie:null,editing:false,link:'',phone:smallScreen(),noGPU:false,modePref:recall('mode')||'auto'
};
const ROOT=document.documentElement;
const esc=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const action=(name,txt,cls='',icon='',params='')=>'<button type="button" class="'+cls+'" data-do="'+name+'" '+params+'>'+(icon?ico(icon):'')+txt+'</button>';
const round=(name,icon,label,cls='')=>action(name,ico(icon),'round '+cls,'','aria-label="'+esc(label)+'" title="'+esc(label)+'"');
const quiet=()=>round('sound',sound.on?'volume':'mute',sound.on?'关闭声音':'开启声音','audio');
const logo='<div class="wordmark"><img src="a/title.png" alt="情系华一" draggable="false"></div>';
const openingLabel='<div class="school">'+schoolMark+'<span>华师一附中</span></div>';
const topHelp=()=>quiet()+round('help','help','怎么玩');
const baseHref=()=>location.origin+location.pathname;
const byId=(i,fn)=>{const a=$(i);if(a)fn(a)};
const uniformList=[2,0,3,6,5,7];
const who=id=>({2:'男生冬装',6:'女生冬装',0:'男生蓝白',5:'女生红白',3:'男生白款',7:'女生白款'})[id]||'校服';
let toastKey,returnTo=null,closeHook=null;
function say(msg,delay=2570){
 clearTimeout(toastKey);let t=$('toast');
 t.textContent=msg;t.classList.toggle('on',!!msg);
 if(msg)toastKey=setTimeout(()=>t.classList.remove('on'),delay);
}
function topbar(left='',right=''){
 $('bar').innerHTML='<div class="startbar">'+left+'</div><div class="endbar">'+right+'</div>';
 show('bar',!!(left||right))
}
function closeSheet(run=true){
 if($('sheet').hidden)return;
 show('sheet',false);if(run&&closeHook===readDraft)readDraft();$('panel').innerHTML='';
 let cb=closeHook;closeHook=null;
 if(!game.lock)releaseKeys();
 if(returnTo&&document.body.contains(returnTo))returnTo.focus({preventScroll:true});
 returnTo=null;
 if(run&&cb&&cb!==readDraft)cb()
}
function modal(label,content,cls='',onClose=null){
 if($('sheet').hidden)returnTo=document.activeElement;
 const p=$('panel');
 releaseKeys();closeHook=onClose;
 p.className='paper '+cls;p.setAttribute('aria-label',label);
 p.innerHTML='<div class="panel-head"><h2>'+esc(label)+'</h2>'+round('dismiss','close','关闭','ink')+'</div>'+content;
 show('sheet',true);p.scrollTop=0;p.focus({preventScroll:true})
}
function paint(name,body,left='',right=''){
 closeSheet(false);releaseKeys();clearTimeout(game.tipClock);
 game.phase=name;ROOT.dataset.view=name;
 const move=name==='walk'||name==='approach';
 if(!move){haltWalk();game.key++;game.ready=false;}
 if(name!=='film')stopMovie();
 $('screen').innerHTML=body;
 topbar(left,right);
 show('screen',name!=='film');show('cinema',name==='film');
 show('view',move);
 show('curtain',false);
 snowfall(!move&&name!=='film'&&name!=='result');
 if(!move&&!['film','result'].includes(name))sound.ambience(name==='home'?0:.143);
 say('')
}
function swapURI(href){
 try{if(location.href!==href)history.replaceState(null,'',href)}catch{}
}
function home(){location.replace('./')}
function walkOn(){
 const m=game.mark,s=m?SCHOOL[m.i]:game.spot;
 if(!m){location.replace('./');return}
 if(m.card){
  let v=m.card,cam=v.camera,[y,p]=facing(cam);
  const pack=[...cam.p,y,p,cam.fov,cam.roll||0,v.sky,+!!cam.fixH].map(x=>Math.round(x*10000)/10000).join(',');
  location.replace('./?view='+s.key+'~'+pack);return
 }
 location.replace('./#look='+s.key+'&w='+(s.night>.54?2:0))
}
function individual(){location.replace('./#look=balcony&w=0')}
function help(){
 let pref=game.modePref;
 modal('情系华一','<div class="helptext"><p>在华一的雪里，约一位老同学见面。你们不用同时在线。</p><h3>'+ico('mail')+'留一封邀请</h3><p>选一个地方，转到你喜欢的角度，点「在这里等人」。可以写点只有你们懂的提示，再复制链接发给同学。</p><h3>'+ico('compass')+'找到老同学</h3><p>从教学楼出发，拖动画面看四周。点地图去别处看看，想不起来可以看提示。找到脚印后，点一下往前走。</p><h3>'+ico('walk')+'想沿着路走？</h3><p>选「自由走动」就能用摇杆，或用键盘 W A S D 移动，拖动转头。全景模式用地图换地点，更省流量。</p></div><div class="seg choices">'+['auto','lite','real'].map((v,i)=>action('pref', ['自动选择','全景模式','自由走动'][i],v===pref?'active':'','','data-pref="'+v+'" aria-pressed="'+(v===pref)+'"')).join('')+'</div><p class="fine gap">校友创作，校园为艺术还原。角色、校服及铃声为创作设计。只记录游戏里的位置和最后几秒的动作。拿到邀请链接的人能看到留言，请用昵称。</p><p class="fine credits">地图参考 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>　<a href="credits.txt" target="_blank" rel="noreferrer">素材与开源许可</a></p>','explain');
}
function identity(person){
 return '<div class="identity"><button type="button" class="face" data-do="outfit" aria-label="换校服"><img alt="" src="a/u/'+person.id+'-2.webp"><span>'+ico('pen',14)+'</span></button><label class="nick"><span>你的昵称</span><input id="nick" placeholder="老同学" type="text" autocomplete="off" maxlength="10" value="'+esc(person.name)+'"></label>'+action('outfit','换校服','change')+'</div><div id="outfits" hidden></div>'
}
function chooseClothes(){
 const node=$('outfits');if(!node)return;
 const person=game.phase==='letter'?game.guest:game.self;
 const open=node.hidden;
 show(node,open);
 if(!open)return;
 node.innerHTML='<div class="uniform-eras"><span>那年的冬装</span><span>那年的校服</span><span>现在的校服</span></div><div class="uniforms">'+uniformList.map(i=>'<button data-do="look" data-look="'+i+'" type="button" aria-label="'+who(i)+'" aria-pressed="'+(i===person.id)+'"><img src="a/u/'+i+'-2.webp" alt=""><span>'+who(i)+'</span></button>').join('')+'</div>';
 node.scrollIntoView({block:'nearest',behavior:prefersCalm?'instant':'smooth'})
}
function pickLook(id){
 let person=game.phase==='letter'?game.guest:game.self;
 person.id=id;
 let icon=document.querySelector('.identity .face img');
 if(icon){icon.src='a/u/'+id+'-2.webp';icon.parentNode.title=who(id)}
 show('outfits',false);
}
function readIdentity(p){if($('nick'))p.name=tidy($('nick').value,10)}
function demo(){
 const z=ZONES[0];let path=stageLane(z.st);
 path=path.map(v=>({...v,p:V.add(v.p,V.sub(z.st.p,z.st.q)),yaw:z.anchor.yaw,tilt:z.anchor.tilt}));
 const m={...z.anchor,id:6,seed:934,name:'老同学',hint:'晚饭后，常趴在红栏杆上看对面的亭子。',note:'找到了。下次回去，我们再绕着湖走一圈。',path};
 m.hint=tidy(m.hint,28);
 letter(m,true)
}
async function locatePicture(mark,exact=false){
 const spot=SCHOOL[mark.i];
 if(mark.card&&exact&&game.engine){
  let {r}=game.engine;
  const c=mark.card,ratio=c.ratio,W=Math.round(1210*Math.min(1,ratio)),H=Math.round(W/ratio);
  const q=cardFrame(c);
  r.size(W,H);r.draw(q);
  const photo=made(W,H);photo.getContext('2d').drawImage(r.canvas,0,0);photo.sourceCard=true;game.hasExact=true;return photo
 }
 let lens=game.aim;
 if(exact&&game.engine&&!game.engine.r.gl.isContextLost()){
  try{
   const {r,nav}=game.engine,p=groundPoint(nav,mark.p,.193);
   if(p){
    const q=worldFrame(sight({...mark,p}),9,spot.night);r.size(856,542);r.draw(q);
    let c=made(856,542);c.getContext('2d').drawImage(r.canvas,0,0);return c
   }
  }catch{}
 }
 if(atRest(mark.p,mark.i)&&Math.abs(angle(mark.yaw-ZONES[mark.i].anchor.yaw))<.021&&Math.abs(mark.tilt-ZONES[mark.i].anchor.tilt)<.023)return await preload(asset(spot));
 if(lens.key!==spot.key){
  lens=new SnowLens();await lens.load(spot)
 }
 return plateOf(lens,mark)
}
function smallPic(src,cls=''){
 return '<img class="'+cls+'" alt="留给你的校园一角" draggable="false" src="'+src.toDataURL('image/jpeg',.91)+'">'
}
function letter(mark,preview=false,keep=false){
 game.flow='find';game.mark=mark;game.showcase=preview;game.editing=false;game.visited=new Set();game.hints=0;game.lastDistance=null;game.hasExact=false;
 game.guest={id:(mark.id&3)>=2?(mark.id^4):mark.id&4?0:5,name:''};
 if(!keep)game.picture=null;
 if(!preview)swapURI(stampURL(mark));
 document.title='情系华一';
 const msg=preview?'同学邀请':'情系华一　·　同学邀请';
 const html='<div class="middle"><div class="paper receive"><div class="letterhead"><span>'+ico('mail',19)+msg+'</span><span>'+esc(identityOf(mark))+' 留</span></div><h1>我在华一等你。</h1><div id="crop" class="crop"><span>正在冲洗照片…</span></div><p class="memory">'+esc(getClue(mark))+'</p>'+identity(game.guest)+action('depart','从三楼出发','inkbtn full','shoe')+action('individual','先自己逛逛','soloWalk')+'</div></div>';
 paint('letter',html,round('home','house','首页'),topHelp());
 const put=pic=>{if(game.phase==='letter'&&game.mark===mark){if(pic.sourceCard||!game.hasExact){game.picture=pic}else return;const box=$('crop');if(box)box.innerHTML=smallPic(detail(pic,mark))}};
 if(keep&&game.picture)put(game.picture);
 else locatePicture(mark,false).then(put).catch(()=>preload(asset(SCHOOL[mark.i])).then(put).catch(()=>{byId('crop',n=>n.textContent='照片加载失败，先按提示找找吧。')}));
 if(canAuto3D()||!atRest(mark.p,mark.i)&&game.modePref!=='lite'&&(!navigator.deviceMemory||navigator.deviceMemory>=4)&&!navigator.connection?.saveData)armEngine().then(async en=>{
  if(!en||game.phase!=='letter'||game.mark!==mark)return;
  if(mark.card||!atRest(mark.p,mark.i))put(await locatePicture(mark,true))
 }).catch(()=>{});
}
function noCard(){
 paint('letter','<div class="middle"><div class="paper receive broken"><h1>邀请链接没带全</h1><p>请让同学重新复制完整链接，或长按邀请卡识别二维码。</p>'+action('home','回到华一','inkbtn full')+'</div></div>',openingLabel,topHelp())
}
function readDraft(){
 const p=game.self;readIdentity(p);
 if($('hintText'))p.hint=tidy($('hintText').value,28);
 if($('afterText'))p.note=tidy($('afterText').value,38)
}
function signInvitation(revise=false){
 if(!revise&&!game.ready)return;
 let mark=revise?game.mark:takeMark();
 if(!mark)return;
 game.draft=mark;
 let spot=SCHOOL[mark.i],d=game.self;
 let form='<div class="clue-preview"><div id="draftPic" class="crop"></div><p><strong>'+esc(spot.title)+'</strong><br>同学先看到这一角，找到了才能读到留言。</p></div>';
 form+=identity(d)+'<label class="field"><span>留个提示 <small>选填</small></span><textarea id="hintText" rows="2" maxlength="28" placeholder="'+esc(spot.hint)+'">'+esc(d.hint)+'</textarea></label><label class="field"><span>见面后再说 <small>选填</small></span><textarea id="afterText" rows="2" maxlength="38" placeholder="下次，真的回去走走吧。">'+esc(d.note)+'</textarea></label><p class="fine">有链接的人都能玩。请用昵称，别写隐私。</p>'+action('make','生成邀请','inkbtn full','mail','id="makeBtn"');
 modal('在这里等一个人',form,'composer',readDraft);
 if(!revise)game.picture=null;
 const job=game.picture?Promise.resolve(game.picture):locatePicture(mark,game.mode==='real');
 game.draftReady=job.then(pic=>{
  if(game.draft!==mark)return;
  game.picture=pic;
  byId('draftPic',n=>n.innerHTML=smallPic(detail(pic,mark)))
 }).catch(()=>{say('照片还没加载好，可以稍后再试。')})
}
async function confirmInvite(){
 if(game.busy)return;
 game.busy=true;
 readDraft();const m={...game.draft,...game.self};
 const code=packMark(m),clean=unpackMark(code);
 if(!clean){game.busy=false;say('请重新选一个落脚处');return}
 await game.draftReady;
 if(!$('makeBtn')){game.busy=false;return}
 const link=stampURL(clean.mark);
 game.busy=false;
 if(isWeixin){
  try{
   sessionStorage.setItem('deliver.once',JSON.stringify([code,Date.now()]));
   if(sessionStorage.getItem('deliver.once')){location.assign(link);return}
  }catch{}
 }
 deliver(clean.mark,game.picture)
}
async function deliver(mark,picture){
 game.flow='send';game.mark=mark;game.self={id:mark.id,name:mark.name,hint:mark.hint,note:mark.note};
 game.link=stampURL(mark);game.poster=null;game.showcase=false;
 swapURI(game.link);document.title='情系华一';
 paint('send','<div class="middle"><div class="send-content"><div class="letter-post" id="sentPoster"><div class="boot">正在写邀请…</div></div><p class="saveTip">长按邀请卡保存，或把链接发给同学</p><div class="rail">'+action('copy','复制邀请链接','primary','copy')+action('share',isWeixin?'放大扫码':'分享','secondary',isWeixin?'image':'share')+'</div><div class="plain-row">'+action('revise','改一改','plain')+action('try','我也来找找','plain')+action('choose','另选地点','plain')+'</div></div></div>',round('home','house','回到首页'),topHelp());
 const expected=game.link;
 try{
  const full=picture||await locatePicture(mark,!!game.engine);
  if(game.phase!=='send'||expected!==game.link)return;
  game.picture=full;
  const post=await postcard(mark,detail(full,mark),expected);
  if(game.phase!=='send'||expected!==game.link)return;
  game.poster=post;
  $('sentPoster').innerHTML='<img alt="情系华一邀请卡，长按可以保存" id="inviteCard" draggable="false" src="'+post.toDataURL('image/png')+'">'+action('savepost','保存邀请卡','savePost','image');
  sound.play('chime',.62)
 }catch(e){if($('sentPoster'))$('sentPoster').innerHTML='<div class="miniletter"><h2>我在华一等你。</h2><p>'+esc(getClue(mark))+'</p>'+action('retryCard','重新生成图片','plain')+'</div>'}
}
function shareHelp(href,copied=false){
 let big=typeof qrcode==='function'?'<img class="scanLarge" src="'+codeImage(href,953).toDataURL()+'" alt="长按识别二维码">':'';
 modal(copied?'链接已复制':'发给同学',big+'<p class="instruct">'+(copied?'粘贴到微信聊天里，也可以请身边的同学直接扫码。':'请同学扫一扫。想发给别人，也可以长按链接复制。')+'</p><textarea id="manualLink" readonly rows="4" aria-label="完整链接">'+esc(href)+'</textarea>'+action('copy',copied?'再复制一次':'复制链接','inkbtn full','copy'),'miniModal');
 const field=$('manualLink');field.onclick=()=>field.select();if(!copied)field.select()
}
async function sendOut(native=false){
 const href=game.link;if(!href)return;
 if(native&&isWeixin){shareHelp(href,false);return}
 if(native&&navigator.share){
  try{await navigator.share({title:game.phase==='send'?'我在华一等你':'情系华一 · 我们的重逢',url:href});return}
  catch(e){if(e.name==='AbortError')return}
 }
 const ok=await clipboard(href);
 if(!ok||native)shareHelp(href,ok);
 else{if($('manualLink'))closeSheet();say('已复制链接，去微信粘贴给同学吧。')}
}
function savePost(){
 if(!game.poster)return;
 if(isWeixin){say('请长按图片，选择「保存图片」。');return}
 game.poster.toBlob(blob=>{if(blob)download(blob,'情系华一 · '+(game.phase==='send'?'邀请':'重逢')+'.png')})
}
function setPref(name){
 game.modePref=name;remember('mode',name);closeSheet();
 if(game.phase==='walk')switchMode(name==='real'||name==='auto'&&canAuto3D()?'real':'lite');
 else say('已选择'+({auto:'自动模式',lite:'全景模式',real:'自由走动'})[name])
}
function goBackHome(){
 if(game.phase==='home')return;
 if(['walk','approach'].includes(game.phase)&&game.flow==='find'&&!game.showcase){
  letter(game.mark,false,true);return
 }
 home()
}
function begin(){
 let info=linkInfo();
 if(info.broken){noCard();return}
 if(!info.mark){home();return}
 if(info.guest){game.mark=info.mark;game.guest=info.guest;game.flow='find';game.showcase=false;startFilm(true);return}
 try{
  const [code,time]=JSON.parse(sessionStorage.getItem('deliver.once')||'[]');
  sessionStorage.removeItem('deliver.once');
  if(Date.now()-time<1000*150&&code===new URL(location.href).searchParams.get('m')){
   deliver(info.mark,null);return
  }
 }catch{}
 letter(info.mark)
}
const actions={
 walkOn,individual,home:goBackHome,help,dismiss:()=>closeSheet(),sound:()=>{
  sound.switch();
  document.querySelectorAll('.audio').forEach(btn=>btn.outerHTML=quiet());
  if(sound.on&&game.phase==='film')resumeSong();
  if(sound.on&&game.phase==='home')sound.ambience(.29);
  say(sound.on?'声音已开启':'已静音',1300)
 },
 pref:b=>setPref(b.dataset.pref),demo,outfit:chooseClothes,look:b=>pickLook(+b.dataset.look),
 choose:()=>{game.flow='send';game.showcase=false;sound.play('paper',.52);openAtlas(true)},
 depart:()=>{readIdentity(game.guest);startVisit(atKey('balcony'),'find')},
 write:()=>signInvitation(),revise:()=>signInvitation(true),make:confirmInvite,
 retryCard:()=>deliver(game.mark,game.picture),try:()=>letter(game.mark,false,true),savepost:savePost,
 copy:()=>sendOut(),share:()=>sendOut(true),
 ...exploreActions,...filmActions
};
function runAction(b){
 const h=actions[b.dataset.do];if(h)Promise.resolve().then(()=>h(b)).catch(e=>{console.error(e);say('这一步没完成，请再试一次。')})
}
document.addEventListener('click',e=>{
 if(e.target===$('sheet')){closeSheet();return}
 const b=e.target.closest('[data-do]');if(!b||b.disabled)return;
 sound.unlock();runAction(b)
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!$('sheet').hidden){e.preventDefault();closeSheet();return}
 if(e.key==='Tab'&&!$('sheet').hidden){
  let els=Array.from($('panel').querySelectorAll('button,a,input,textarea')).filter(v=>!v.disabled&&v.getClientRects().length);
  if(els.length&&(e.shiftKey&&(document.activeElement===els[0]||document.activeElement===$('panel'))||!e.shiftKey&&document.activeElement===els.at(-1))){
   e.preventDefault();(e.shiftKey?els.at(-1):els[0]).focus()
  }
 }
});
window.addEventListener('resize',()=>{if(game.phase==='walk')game.dirty=true});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(game.phase==='film'&&game.roll)pauseFilm();
  sound.stopAll();releaseKeys()
 }else if(sound.on&&sound.level){sound.unlock();sound.ambience(sound.level)}
});
window.addEventListener('pagehide',()=>sound.stopAll());
window.addEventListener('blur',()=>releaseKeys());
begin();
