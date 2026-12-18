/* 情系华一 · optional keepsakes. No external origins or account required. */
;(() => {
'use strict';
const places={"hua":["红「華」",1.5,-23.8,1.62],"behind":["文化墙",-11.2,-10.68,1.59],"plaza":["厚德广场",5.0,58.0,1.74],"balcony":["三楼走廊",57.178,44.765,9.152],"focus":["三楼栏杆",60.633,45.31,9.147],"east":["一号楼湖畔",57.926,35.178,1.703],"stairs":["楼梯间",44.34,52.889,7.367],"class":["临湖教室",59.099,48.318,9.103],"west":["四号楼走廊",-52.045,45.293,12.766],"pool":["湖岸木台",41.88,-7.71,1.727],"court":["小广场",-79.61,63.199,1.681],"science":["科教中心",-2.117,106.234,1.742],"art":["艺术中心",1.061,160.58,1.679],"dial":["石书与日晷",6.629,255.737,1.653],"pavilion":["知行亭",-165.416,75.141,1.858],"couplet":["亭前",-164.437,62.977,1.652],"boya":["博雅湖",-141.67,63.69,1.725],"arch":["白石桥",-174.8871,101.8094,2.138],"sail":["白帆水榭",-156.492,38.512,1.907],"office":["行政楼",-123.3032,157.5604,1.687],"library":["图书馆",126.3185,134.5197,1.709],"earth":["地理园",-113.24,190.032,1.647],"gate":["南门",-0.94,-124.516,1.751],"sign":["校名石",-11.846,-112.304,1.491],"avenue":["棕榈树道",13.53,-79.624,1.689],"walkin":["南门内",11.546,-105.017,1.758],"field":["蓝跑道",169.9232,135.4955,1.694],"stand":["西看台",180.0617,75.2889,6.653],"goal":["足球场",244.0204,85.0441,1.761],"ball":["篮球场",82.4596,-58.7876,1.746],"gym":["体育馆",196.3214,35.0358,1.789],"path":["石板路",122.8666,-70.7693,1.744],"meal":["饮食中心",272.7021,7.1674,1.713],"lunch":["一楼餐厅",299.23,4.6112,2.621],"dorm":["学生公寓",242.5485,-55.9966,1.674]};
const games=['pillar','weather','ticket','ear','market'];
const scenes={boya:'博雅湖',balcony:'三楼走廊',gate:'南门'};
const paper='#fbf8ee',ink='#173745',verm='#a5412f',soft='#556f74';
const serif='"Noto Serif SC","Songti SC","STSong","SimSun",serif';
const sans='"PingFang SC","Microsoft YaHei",sans-serif';
const clamp=(n,a,b)=>Math.max(a,Math.min(n,b));
const oneOf=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function groupName(s){
 if(typeof s!=='string'||s.length>18)return '';
 s=s.replace(/\s+/g,'');
 return /^(?:\d{2}|(?:19|20)\d{2})级[1-9]\d{0,2}班$/.test(s)?s:'';
}
// Invitations are value objects. Never accept arbitrary artwork, prose or URLs.
function parse(payload){
 let a=payload;
 try{
  if(typeof a==='string'&&a.length<320)a=JSON.parse(a);
  if(!a||typeof a!=='object'||Array.isArray(a)||!games.includes(a.kind)||a.v!==1)return null;
  const {kind,v}=a;
  const bit=n=>n===0||n===1;
  if(kind==='pillar')return {kind,v};
  if(kind==='ear'&&Number.isInteger(a.clip)&&a.clip>=0&&a.clip<3)return {kind,v,clip:a.clip};
  if(kind==='weather'&&typeof a.place==='string'&&oneOf(scenes,a.place)&&bit(a.light)&&bit(a.joined)&&Number.isInteger(a.cut)&&a.cut>=15&&a.cut<=85){
   return {kind,v,place:a.place,light:a.light,cut:a.cut,joined:a.joined};
  }
  if(kind==='market'&&Array.isArray(a.items)&&a.items.length===3&&new Set(a.items).size===3&&[...a.items].every(k=>Number.isInteger(k)&&k>=0&&k<6)&&Number.isInteger(a.round)&&a.round>=0&&a.round<=9999&&(!a.group||groupName(a.group))){
   return {kind,v,items:[...a.items],round:a.round,group:groupName(a.group)};
  }
 }catch(_){}
 return null;
}
const imageLoader=url=>new Promise((resolve,reject)=>{
 const img=new Image();
 img.onload=()=>resolve(img);
 img.onerror=()=>reject(new Error('asset unavailable'));
 img.src=url;
});
let markCache;
function getMark(){
 if(!markCache)markCache=imageLoader('a/title-navy.png').catch(()=>{markCache=null;return null});
 return markCache;
}
function canvas(w,h){
 const c=document.createElement('canvas');
 c.width=w;c.height=h;
 return c;
}
function text(g,str,x,y,size,color=ink,face=sans,weight=500,align='left',maxW=4000){
 g.font=weight+' '+size+'px '+face;g.textAlign=align;g.textBaseline='alphabetic';
 g.fillStyle=color;g.fillText(str,x,y,maxW);
}
function fill(g,x,y,w,h,color){
 g.fillStyle=color;g.fillRect(x,y,w,h);
}
function rect(g,x,y,w,h,r,color){
 g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);
 g.fillStyle=color;g.fill();
}
function circle(g,x,y,r,color){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);
 if(color){g.fillStyle=color;g.fill()}
}
function cover(g,img,x,y,w,h){
 const sw=img.naturalWidth||img.width,sh=img.naturalHeight||img.height,s=Math.max(w/sw,h/sh);
 g.drawImage(img,(sw-w/s)/2,(sh-h/s)/2,w/s,h/s,x,y,w,h);
}
function imprint(g,img,x,y,w){
 if(img)g.drawImage(img,x,y,w,w*img.naturalHeight/img.naturalWidth);
 else text(g,'情系华一',x,y+w*.24,w*.22,ink,serif,600);
}
function mountedCard(img,mark,title,caption){
 const c=canvas(1656,1274),g=c.getContext('2d');
 fill(g,0,0,c.width,c.height,paper);cover(g,img,50,50,1556,1037);
 text(g,title,60,1185,53,ink,serif,600,'left',1180);
 text(g,caption,62,1238,30,soft);
 imprint(g,mark,1335,1145,255);
 return c;
}
let current=null;
function close(){
 if(!current)return;
 const u=current;current=null;u.closed=true;
 for(const stop of u.cleanups){try{stop()}catch(_){}}
 clearTimeout(u.noticeTimer);
 u.root.remove();
 if(u.focus&&u.focus.isConnected&&u.focus.focus)u.focus.focus({preventScroll:true});
 if(typeof u.opts.onClose==='function')u.opts.onClose();
}
function btn(key,label,cls='',extra=''){
 return '<button type="button" class="hm-btn '+cls+'" data-hm="'+key+'" '+extra+'>'+label+'</button>';
}
function shareButton(u,label){
 return typeof u.opts.invite==='function'?btn('share',label,'hm-invite'):'';
}
function panel(u,tag,title,stage,control,actions){
 const root=u.root=document.createElement('div');
 root.id='hyMemories';
 root.className='hm-'+u.kind;
 root.setAttribute('role','dialog');root.setAttribute('aria-modal','true');root.setAttribute('aria-labelledby','hm-title');
 root.innerHTML='<section class="hm-card" tabindex="-1"><div class="hm-heading"><div class="hm-tag">'+tag+'</div><h2 id="hm-title">'+title+'</h2></div>'+
   '<div class="hm-stage">'+stage+'</div><div class="hm-controls">'+control+'</div><div class="hm-actions">'+actions+'</div>'+
   '<button type="button" data-hm="close" aria-label="回到校园" class="hm-close"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="m5 5 14 14m0-14L5 19"/></svg></button></section>'+
   '<div role="status" class="hm-notice" hidden></div>';
 const q=u.q=s=>root.querySelector(s);
 u.all=s=>Array.from(root.querySelectorAll(s));
 u.b=k=>q('[data-hm="'+k+'"]');
 u.on=(k,fn)=>{const el=u.b(k);if(el)el.onclick=fn};
 u.on('close',close);
 const notice=q('.hm-notice');
 u.toast=msg=>{
  if(u.closed)return;
  if(typeof u.opts.toast==='function'){try{u.opts.toast(msg)}catch(_){}}
  notice.textContent=msg;notice.hidden=false;
  clearTimeout(u.noticeTimer);u.noticeTimer=setTimeout(()=>{notice.hidden=true},3000);
 };
 u.share=(values,title)=>{
  const info=parse({kind:u.kind,v:1,...values});
  if(info&&typeof u.opts.invite==='function'){
   try{Promise.resolve(u.opts.invite(info,title)).catch(()=>u.toast('没能生成邀请，请再试一次。'))}
   catch(_){u.toast('没能生成邀请，请再试一次。')}
  }
 };
 u.done=(extra={})=>{
  if(!u.completed&&!u.closed&&typeof u.opts.onComplete==='function'){
   u.completed=true;
   try{u.opts.onComplete(u.kind,extra)}catch(_){}
  }
 };
 u.save=async(make,name)=>{
  if(u.saving||u.closed)return;
  u.saving=true;
  try{
   const art=await make(await getMark());
   if(!art||u.closed)return;
   const fileName='情系华一·'+name+'.jpg';
   if(typeof u.opts.save==='function')await u.opts.save(art,fileName);
   else openPreview(u,art,fileName);
  }catch(_){u.toast('图片没能保存，请再试一次。')}
  finally{u.saving=false}
 };
 root.addEventListener('click',e=>{if(e.target===root)close()});
 root.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   e.preventDefault();const dismiss=q('[data-hm="dismiss"]');
   if(dismiss)dismiss.click();else close();
  }else if(e.key==='Tab'){
   const wrap=q('.hm-preview')||root;
   const el=Array.from(wrap.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href]')).filter(b=>b.getClientRects().length);
   if(!el.length)return;
   const first=el[0],last=el[el.length-1],at=document.activeElement;
   if(!el.includes(at)||(e.shiftKey?at===first:at===last)){e.preventDefault();(e.shiftKey?last:first).focus()}
  }
 });
 for(const event of ['keydown','keyup','keypress','mousedown','mouseup','click','dblclick','pointerdown','pointerup','pointermove','pointercancel','touchstart','touchend','touchmove','wheel']){
  root.addEventListener(event,e=>e.stopPropagation(),{passive:true});
 }
 document.body.appendChild(root);
 q('.hm-card').focus({preventScroll:true});
 getMark();
}
function openPreview(u,art,name){
 const holder=document.createElement('div'),preview=new Image();
 holder.className='hm-preview';
 holder.innerHTML='<div class="hm-print"><div class="hm-photo-scroll"></div><div>长按图片保存，或点下方下载</div><div class="hm-line">'+btn('zoom','放大')+'<a class="hm-btn hm-main" download="'+name+'">下载图片</a>'+btn('dismiss','返回')+'</div></div>';
 preview.alt=name;preview.src=art.toDataURL('image/jpeg',.96);
 holder.querySelector('a').href=preview.src;
 const surface=holder.querySelector('.hm-photo-scroll');surface.appendChild(preview);
 const before=document.activeElement;
 u.root.appendChild(holder);
 u.on('zoom',()=>{
  const zoom=surface.classList.toggle('hm-zoom');
  u.b('zoom').textContent=zoom?'缩小':'放大';
  if(zoom){
   surface.scrollLeft=(surface.scrollWidth-surface.clientWidth)/2;
   surface.scrollTop=(surface.scrollHeight-surface.clientHeight)/2;
  }
 });
 u.on('dismiss',()=>{holder.remove();if(before&&before.focus)before.focus({preventScroll:true})});
 holder.onclick=e=>{if(e.target===holder)u.b('dismiss').click()};
 u.b('dismiss').focus({preventScroll:true});
}
function backdrop(u,stage,working,errorRetry){
 let state=stage.querySelector('.hm-loading');
 if(!state){
  state=document.createElement('div');state.className='hm-loading';state.setAttribute('role','status');stage.appendChild(state);
 }
 state.hidden=!working&&!errorRetry;
 state.innerHTML=errorRetry?'画面没能载入。'+btn('retry','重试'):working?'正在取景…':'';
 if(errorRetry)state.querySelector('button').onclick=errorRetry;
}
function setUse(u,key,enabled){
 const b=u.b(key);if(b)b.disabled=!enabled;
}
function setHide(u,key,hidden){
 const b=u.b(key);if(b)b.hidden=hidden;
}
function listen(u,el,event,action){
 el.addEventListener(event,action);
 u.cleanups.push(()=>el.removeEventListener(event,action));
}
function watchSize(u,el,onResize){
 if(typeof ResizeObserver==='function'){
  const observer=new ResizeObserver(onResize);
  observer.observe(el);
  u.cleanups.push(()=>observer.disconnect());
 }else listen(u,window,'resize',onResize);
 onResize();
}


function paperCard(mark,tag,headline){
 const c=canvas(1080,1440),g=c.getContext('2d');
 fill(g,0,0,c.width,c.height,paper);
 imprint(g,mark,54,44,230);
 text(g,tag,1020,96,30,verm,sans,500,'right');
 fill(g,55,150,970,2,'#bdc6bd');fill(g,55,1309,970,2,'#bdc6bd');
 text(g,headline,54,273,68,ink,serif,600,'left',970);
 text(g,'华中师大一附中',55,1387,32,ink,serif,600);
 text(g,'设计　21 级 22 班 张宇轩',1025,1386,27,soft,sans,500,'right');
 return {c,g};
}
function pillar(u){
 const lines=['博学广闻知行合一','雅量高致才德宜双'],picked=[-1,-1];
 const plaques=lines.map((line,j)=>'<div class="hm-plaque" role="group" aria-label="'+(j?'左':'右')+'柱">'+
  [...line].map((x,i)=>'<button type="button" data-column="'+j+'" data-index="'+i+'" aria-label="'+(j?'左柱':'右柱')+x+'" aria-pressed="false">'+x+'</button>').join('')+'</div>').join('');
 panel(u,'知行亭　/　藏字谜','亭里藏着一座湖',
  '<div class="hm-pavilion"><img alt="雪夜的知行亭" draggable="false">'+plaques+'</div>',
  '<div class="hm-answer"><span>右</span><span>左</span>湖</div><p class="hm-line-msg" role="status"></p>'+
  '<div class="hm-line">'+btn('tip','给个提示','hm-lite')+btn('reset','重选','hm-lite')+'</div>',
  btn('photo','留一张亭前照','hm-main','hidden')+btn('quiz','保存谜面')+shareButton(u,'考考同桌'));
 const q=u.q,frame=q('.hm-pavilion'),image=q('.hm-pavilion img'),plates=u.all('.hm-plaque'),status=q('.hm-line-msg');
 const answers=u.all('.hm-answer span');
 let solved=false,ready=false;
 function align(){
  const w=frame.clientWidth,h=frame.clientHeight,raw=Math.max(w,h*832/542),margin=clamp(w/2-raw*.469,w-raw,0);
  image.style.width=raw+'px';image.style.left=margin+'px';
  plates.forEach((col,i)=>{
   const pad=col.offsetWidth/2+5;
   col.style.left=clamp(margin+raw*(i?.2135:.7245),pad,w-pad)+'px';
  });
 }
 watchSize(u,frame,align);
 const retry=()=>{
  backdrop(u,frame,true);
  image.onload=()=>{if(u.closed)return;ready=true;backdrop(u,frame,false);align();update()};
  image.onerror=()=>{if(!u.closed)backdrop(u,frame,false,retry)};
  image.src='a/k/couplet.webp';
 };
 function update(){
  const pair=picked.map((k,j)=>lines[j][k]||'');
  solved=pair.join('')==='博雅';
  q('.hm-answer').classList.toggle('hm-solved',solved);
  answers.forEach((el,i)=>{
   el.textContent=pair[i]||(i?'左':'右');
   el.classList.toggle('hm-picked',!!pair[i]);
  });
  u.all('[data-column]').forEach(b=>b.setAttribute('aria-pressed',String(picked[+b.dataset.column]===+b.dataset.index)));
  status.textContent=solved?'猜对了。两根柱子最上面的字，正好是「博雅」。':
    pair.every(Boolean)?'还差一点。按右、左的顺序读，换个字试试。':
    pair[0]?'再从左柱选一个字。':pair[1]?'再从右柱选一个字。':'先右后左，各点一个字，拼出湖名。';
  setUse(u,'quiz',ready);setHide(u,'photo',!solved);setHide(u,'tip',solved);
  if(solved)u.done({places:['couplet','boya']});
 }
 frame.onclick=e=>{
  const glyph=e.target.closest('button[data-column]');
  if(!glyph||!ready)return;
  const j=+glyph.dataset.column,k=+glyph.dataset.index;
  picked[j]=picked[j]===k?-1:k;update();
 };
 u.on('reset',()=>{picked.fill(-1);update()});
 u.on('tip',()=>{status.textContent='抬头看看两根柱子。先读右边的第一个字，再读左边的。'});
 function print(mark,answer){
  const {c,g}=paperCard(mark,answer?'知行亭　/　博雅湖':'知行亭　/　留给同桌的题',answer?'湖的名字，原来就写在亭上。':'这座亭子里，藏着一座湖。');
  g.drawImage(image,55,343,970,632);
  text(g,answer?'博学广闻知行合一　　雅量高致才德宜双':'从右柱、左柱各取一个字。你还记得湖名吗？',540,1061,38,ink,sans,500,'center',960);
  g.strokeStyle=verm;g.lineWidth=3;
  [346,484].forEach((x,i)=>{
   g.strokeRect(x,1111,110,115);
   if(answer)text(g,lines[i][0],x+55,1195,76,verm,serif,600,'center');
   text(g,i?'左柱':'右柱',x+55,1269,24,soft,sans,400,'center');
  });
  text(g,'湖',684,1195,76,ink,serif,600,'center');
  return c;
 }
 u.on('quiz',()=>u.save(mark=>print(mark,false),'知行亭的谜面'));
 u.on('photo',()=>u.save(mark=>print(mark,true),'博雅湖与知行亭'));
 u.on('share',()=>u.share({},'知行亭里藏着一座湖，你还记得它叫什么吗？'));
 update();retry();
}


function weather(u){
 const p=u.payload;
 let spot=p?p.place:oneOf(scenes,u.opts.place)?u.opts.place:'boya';
 let left=p?p.light:1,cut=p?p.cut:50,mode=p?p.joined?'done':'half':'edit',fromFriend=!!p;
 const labels=['初雪','晴日'];
 const tabs=Object.keys(scenes).map(k=>btn(k,scenes[k], 'hm-chip','aria-pressed="false"')).join('');
 panel(u,'同一机位　/　晴雪合照','分你一半晴天',
  '<div class="hm-slide"><canvas width="1536" height="1024" role="img" aria-label="同一角度的晴天和雪景"></canvas>'+
   '<div class="hm-handle" aria-hidden="true"><span>‹　›</span></div><span class="hm-left"></span><span class="hm-right"></span>'+
   '<input aria-label="晴雪分界线" type="range" min="0" max="100" step="1" value="50"></div>',
  '<div class="hm-tabs" role="group" aria-label="拍摄地点">'+tabs+'</div>'+
  '<p class="hm-line-msg" role="status"></p><label class="hm-offset" hidden>上移<input type="range" min="-50" max="50" step="1" value="0" aria-label="上下调整右半张照片">下移</label>'+
  '<div class="hm-line">'+btn('flip','左右互换','hm-lite')+btn('half','先拍左边','hm-lite')+btn('edit','重新取景','hm-lite')+btn('align','帮我对齐','hm-lite','hidden')+'</div>',
  btn('finish','补上另一半','hm-main')+btn('save','保存合照','hm-main')+shareButton(u,'邀同学来补另一半'));
 const q=u.q,frame=q('.hm-slide'),c=frame.querySelector('canvas'),g=c.getContext('2d'),r=q('.hm-slide input');
 let imgs=null,token=0,delta=0,drag=null;
 const offset=q('.hm-offset input');
 function adjust(n){
  const proposed=clamp(Math.round(n),-50,50);
  delta=Math.abs(proposed)<=5?0:proposed;offset.value=delta;
  const msg=delta?'上下拖动右半张，让两边的景物连起来。':'对齐了！现在可以拼成一张。';
  if(q('.hm-line-msg').textContent!==msg)q('.hm-line-msg').textContent=msg;
  frame.classList.toggle('hm-aligned',!delta);
  offset.setAttribute('aria-valuetext',delta===0?'已对齐':(delta>0?'偏下':'偏上')+Math.abs(delta));
  setUse(u,'finish',!delta);setUse(u,'align',!!delta);draw();
 }
 offset.oninput=()=>adjust(+offset.value);
 c.addEventListener('pointerdown',e=>{
  if(mode!=='align'||!imgs||drag)return;
  drag={id:e.pointerId,y:e.clientY,delta};
  try{c.setPointerCapture(e.pointerId)}catch(_){}
 });
 c.addEventListener('pointermove',e=>{
  if(mode!=='align'||!drag||drag.id!==e.pointerId)return;
  adjust(drag.delta+(e.clientY-drag.y)*340/c.clientHeight);
 });
 for(const type of ['pointerup','pointercancel','lostpointercapture'])c.addEventListener(type,e=>{if(drag&&drag.id===e.pointerId)drag=null});
 u.on('align',()=>adjust(0));
 function draw(){
  const partial=mode==='half';
  r.value=cut;
  r.setAttribute('aria-valuetext',labels[left]+'占 '+cut+'%，'+labels[1-left]+'占 '+(100-cut)+'%');
  frame.style.setProperty('--cut',cut+'%');
  q('.hm-left').textContent=labels[left];q('.hm-right').textContent=partial?'待补':labels[1-left];
  q('.hm-left').hidden=cut<21;q('.hm-right').hidden=cut>79;
  if(!imgs)return;
  const x=Math.round(c.width*cut/100);
  if(mode==='align'){
   const w=c.width,h=c.height,hz=.15*h,wz=.15*w;
   g.drawImage(imgs[left],-wz,-hz,w+2*wz,h+2*hz);
   g.save();g.beginPath();g.rect(x,0,w-x,h);g.clip();
   g.drawImage(imgs[1-left],-wz,-hz+h*delta/340,w+2*wz,h+2*hz);g.restore();
   return;
  }
  g.drawImage(imgs[left],0,0,c.width,c.height);
  if(partial){
   fill(g,x,0,c.width-x,c.height,'#eae7dd');
   g.save();g.beginPath();g.rect(x,0,c.width-x,c.height);g.clip();
   g.strokeStyle='#a4bab6';g.lineWidth=3;
   for(let i=x-1100;i<c.width;i+=62){
    g.beginPath();g.moveTo(i,0);g.lineTo(i+1024,1024);g.stroke();
   }
   g.restore();
   const cx=(c.width+x)/2;
   circle(g,cx,512,82,paper);circle(g,cx,512,72,ink);
   fill(g,cx-32,508,64,8,paper);fill(g,cx-4,480,8,64,paper);
  }else{
   const other=imgs[1-left],srcW=other.naturalWidth;
   const u=x/c.width;
   g.drawImage(other,u*srcW,0,srcW*(1-u),other.naturalHeight,x,0,c.width-x,c.height);
  }
 }
 function controls(){
  const edit=mode==='edit',half=mode==='half',finish=mode==='done',align=mode==='align';
  q('.hm-tag').textContent=scenes[spot]+'　/　晴雪合照';
  q('#hm-title').textContent=edit?'分你一半'+(left?'晴天':'初雪'):half?'还差一半'+(left?'初雪':'晴天'):align?'把两半风景接起来':'两种天气，一张合照';
  q('.hm-tabs').hidden=!edit;
  for(const k of Object.keys(scenes))u.b(k).setAttribute('aria-pressed',String(spot===k));
  setHide(u,'flip',!edit);setHide(u,'half',!edit);setHide(u,'edit',edit);
  setHide(u,'finish',!half&&!align);setHide(u,'save',half||align);setHide(u,'share',align||half&&fromFriend);
  setHide(u,'align',!align);q('.hm-offset').hidden=!align;
  if(u.b('share'))u.b('share').textContent=finish?fromFriend?'发回这张合照':'分享这张合照':'邀同学补另一半';
  u.b('finish').textContent=align?'拼成合照':'补上'+labels[1-left];
  for(const key of ['save','finish','half','share'])setUse(u,key,!!imgs);
  r.disabled=!edit||!imgs;
  frame.classList.toggle('hm-fixed',!edit);
  frame.classList.toggle('hm-half',half);
  frame.classList.toggle('hm-aligning',align);
  frame.classList.remove('hm-aligned');
  if(align){adjust(left?37:-37);return}
  q('.hm-line-msg').textContent=edit?'拖动中线，给同学留半张。':
   half?(fromFriend?'同学留了左边的'+labels[left]+'。':'左边的'+labels[left]+'已经拍好。')+'补上右边的'+labels[1-left]+'，就能拼成一张合照。':
   (fromFriend?'两半接上了。':'拍好了。')+'左边是'+labels[left]+'，右边是'+labels[1-left]+'。';
  draw();
 }
 async function load(){
  const id=++token;imgs=null;controls();backdrop(u,frame,true);
  try{
   const pair=await Promise.all([0,1].map(k=>imageLoader('a/keepsakes/'+spot+'-'+k+'.jpg')));
   if(id!==token||u.closed)return;
   imgs=pair;backdrop(u,frame,false);controls();
  }catch(_){if(id===token&&!u.closed)backdrop(u,frame,false,load)}
 }
 for(const k of Object.keys(scenes))u.on(k,()=>{if(k!==spot&&mode==='edit'){spot=k;load()}});
 r.oninput=()=>{cut=clamp(+r.value,15,85);draw()};
 u.on('flip',()=>{left=1-left;controls()});
 u.on('half',()=>{if(imgs){mode='half';controls()}});
 u.on('edit',()=>{mode='edit';fromFriend=false;controls()});
 function join(){
  if(!imgs)return;
  if(mode==='half'){mode='align';controls();return}
  if(mode!=='align'||delta)return;
  mode='done';controls();u.done({place:spot,joined:fromFriend});
 }
 u.on('finish',join);
 frame.addEventListener('click',e=>{if(mode==='half'&&e.target===c)join()});
 u.on('share',()=>{
  if(!imgs)return;
  const joined=mode==='done'?1:0;
  if(!joined){mode='half';controls()}
  u.share({place:spot,cut,light:left,joined},joined?scenes[spot]+'，我们的晴雪合照':'我在'+scenes[spot]+'留了半张'+labels[left]+'，另一半交给你了');
 });
 u.on('save',()=>{
  if(!imgs||mode==='half'||mode==='align')return;
  const frozen=canvas(c.width,c.height);frozen.getContext('2d').drawImage(c,0,0);
  const caption='华师一附中　/　'+scenes[spot]+'　　 '+labels[left]+'  ·  '+labels[1-left];
  const title='分你一半'+(left?'晴天。':'初雪。');
  u.save(mark=>mountedCard(frozen,mark,title,caption),scenes[spot]+'·晴雪合照');
  u.done({place:spot,joined:fromFriend});
 });
 load();
}


const placeEntries=Object.entries(places);
function nearby(p,maxDistance=12){
 let best=null;
 for(const [id,[name,x,y,z]] of placeEntries){
  const d=Math.hypot(p[0]-x,p[1]-y,(p[2]-z)*1.45);
  if(d<maxDistance){maxDistance=d;best={name,id,d}}
 }
 return best;
}
// The journey only includes walked spans. Break points and scene cuts have zero length.
function journey(track){
 const points=[],distances=[],starts=[];
 let d=0,previous=null;
 if(Array.isArray(track))for(const p of track){
  if(!Array.isArray(p)||p.length<3||![p[0],p[1],p[2]].every(Number.isFinite)||p[0]<-299||p[0]>471||p[1]<-276||p[1]>308||p[2]<-60||p[2]>140){
   previous=null;continue;
  }
  const step=previous?Math.hypot(p[0]-previous[0],p[1]-previous[1],p[2]-previous[2]):Infinity;
  if(step<.001)continue;
  if(step>22){
   previous=p;continue;
  }
  if(!points.length||points[points.length-1]!==previous){
   starts.push(true);points.push(previous);distances.push(d);
  }
  d+=step;points.push(p);distances.push(d);starts.push(false);previous=p;
 }
 return {points,distances,starts,d};
}
function subJourney(t,start,end){
 const pts=[];
 if(start<=0&&end>=1)return t;
 const low=t.d*start,high=t.d*end;
 for(let i=1;i<t.points.length;i++){
  const a=t.distances[i-1],b=t.distances[i];
  if(t.starts[i]||b<=low||a>=high)continue;
  const first=t.points[i-1],last=t.points[i];
  const at=f=>first.slice(0,3).map((n,k)=>n+(last[k]-n)*(f-a)/(b-a));
  if(t.starts[i-1]||!pts.length){
   if(pts.length)pts.push(null);
   pts.push(low>a?at(low):first);
  }
  pts.push(high<b?at(high):last);
 }
 return journey(pts);
}
function walkArt(t,bg,mark){
 const {points,distances,starts,d}=t;
 const beginning=nearby(points[0]),end=nearby(points[points.length-1]);
 const title=beginning&&end&&beginning.id===end.id?beginning.name+'附近':(beginning?beginning.name:'起点')+'  →  '+(end?end.name:'终点');
 const boxW=1043,boxH=676,bgCache=canvas(boxW,boxH),flat=bgCache.getContext('2d');
 let loX=Infinity,hiX=-Infinity,loY=Infinity,hiY=-Infinity;
 for(const p of points){loX=Math.min(loX,p[0]);hiX=Math.max(hiX,p[0]);loY=Math.min(loY,p[1]);hiY=Math.max(hiY,p[1])}
 const cx=(hiX+loX)/2,cy=(hiY+loY)/2;
 const scale=Math.min(boxW/(hiX-loX+66),boxH/(hiY-loY+58));
 const X=x=>boxW/2+(x-cx)*scale,Y=y=>boxH/2+(cy-y)*scale;
 const plot=points.map(p=>[X(p[0]),Y(p[1])]);
 function map(g,x,y,ppm){
  g.drawImage(bg,x-299*ppm,y-308*ppm,770*ppm,584*ppm);
 }
 fill(flat,0,0,boxW,boxH,'#ebe9dc');
 map(flat,X(0),Y(0),scale);fill(flat,0,0,boxW,boxH,'rgba(255,249,234,.14)');
 const tags=[],used=new Set();
 function label(i,name,id){
  if(id&&used.has(id))return;
  const [x,y]=plot[i],w=Array.from(name).length*27+32;
  if(tags.some(r=>Math.hypot(x-r.x,y-r.y)<48))return;
  for(const [dx,dy] of [[0,-53],[0,53],[65,-49],[-65,-49],[-65,49],[65,49]]){
   const tx=clamp(x+dx,w/2+7,boxW-w/2-7),ty=clamp(y+dy,32,boxH-32);
   if(Math.abs(tx-x)<w/2+8&&Math.abs(ty-y)<32)continue;
   if(tags.some(r=>Math.abs(tx-r.tx)<(r.w+w)/2+12&&Math.abs(ty-r.ty)<59||Math.abs(tx-r.x)<w/2+10&&Math.abs(ty-r.y)<40||Math.abs(x-r.tx)<r.w/2+10&&Math.abs(y-r.ty)<40))continue;
   tags.push({i,x,y,tx,ty,w,name});if(id)used.add(id);break;
  }
 }
 label(0,beginning?beginning.name:'起点',beginning&&beginning.id);
 label(points.length-1,end?end.name:'终点',end&&end.id);
 let lastD=-Infinity;
 for(let i=1;i<points.length-1&&tags.length<7;i++){
  if(distances[i]-lastD<4)continue;
  lastD=distances[i];const p=nearby(points[i],7);
  if(p)label(i,p.name,p.id);
 }
 function marker(g,x,y,bearing,r){
  g.save();g.translate(x,y);g.rotate(bearing);
  circle(g,0,0,r*1.15,'#fffeef');circle(g,0,0,r,verm);
  g.fillStyle='#fffef6';g.beginPath();g.moveTo(0,-r*.84);g.lineTo(r*.52,r*.57);
  g.lineTo(0,r*.29);g.lineTo(-r*.52,r*.57);g.closePath();g.fill();g.restore();
 }
 function paint(c,f,shot){
  const g=c.getContext('2d'),done=f>=1,point=f*d;
  let l=1,r=distances.length-1;
  while(l<r){const m=(l+r)>>1;if(distances[m]<point)l=m+1;else r=m}
  let seg=l;while(starts[seg]&&seg<points.length-1)seg++;
  const s=points[seg-1],e=points[seg],mix=clamp((point-distances[seg-1])/(distances[seg]-distances[seg-1]),0,1);
  const px=s[0]*(1-mix)+e[0]*mix,py=s[1]*(1-mix)+e[1]*mix;
  const angle=Math.atan2(e[0]-s[0],e[1]-s[1]);
  g.save();
  fill(g,0,0,1472,972,paper);fill(g,1126,0,346,972,'#f0ebdf');
  g.strokeStyle='#adad98';g.lineWidth=2;g.setLineDash([7,10]);g.beginPath();g.moveTo(1126,0);g.lineTo(1126,972);g.stroke();g.setLineDash([]);
  for(const yy of [0,972])circle(g,1126,yy,22,'#233c47');
  text(g,title,46,111,60,ink,serif,600,'left',730);imprint(g,mark,817,51,259);
  g.save();g.translate(42,167);g.drawImage(bgCache,0,0);g.beginPath();g.rect(0,0,boxW,boxH);g.clip();
  g.lineJoin='round';g.lineCap='round';g.beginPath();
  for(let i=0;i<seg;i++){
   const p=plot[i];if(starts[i])g.moveTo(p[0],p[1]);else g.lineTo(p[0],p[1]);
  }
  g.lineTo(X(px),Y(py));
  for(const [color,width] of [['#fffcf4',19],['#af412f',10]]){g.strokeStyle=color;g.lineWidth=width;g.stroke()}
  for(const t of tags){
   if(distances[t.i]>point+.0001)continue;
   const {x,y,tx,ty,w,name}=t;
   circle(g,x,y,16,paper);circle(g,x,y,11,verm);
   rect(g,tx-w/2,ty-24,w,48,7,ink);
   text(g,name,tx,ty+10,27,paper,sans,500,'center');
  }
  if(!done)marker(g,X(px),Y(py),angle,21);
  else if(!tags.some(t=>t.i===points.length-1)){circle(g,X(px),Y(py),16,paper);circle(g,X(px),Y(py),11,verm)}
  g.restore();
  text(g,'华一校园　/　返校足迹',44,904,31,ink,serif,600);
  text(g,'设计　21 级 22 班 张宇轩',44,943,23,soft);
  text(g,'布局参考 © OpenStreetMap contributors · ODbL',1084,907,22,soft,sans,400,'right');
  text(g,'openstreetmap.org/copyright',1084,942,21,soft,sans,400,'right');
  text(g,'华中师大一附中',1299,84,30,ink,serif,500,'center');
  text(g,'返 校 纪 念 票',1299,139,32,verm,sans,600,'center');
  g.save();circle(g,1299,336,130,'#e2e5de');g.clip();
  if(done&&shot)cover(g,shot,1169,206,260,260);
  else{
   const ppm=3.2;
   map(g,1299-px*ppm,336+py*ppm,ppm);marker(g,1299,336,angle,23);
  }
  g.restore();
  text(g,done?'这段路共走了':'已经走了',1299,555,28,soft,sans,400,'center');
  text(g,String(Math.round(point)),1299,665,96,ink,serif,600,'center',302);
  text(g,'米   /   游戏内',1299,713,27,ink,sans,400,'center');
  g.strokeStyle=verm;g.lineWidth=3;g.translate(1299,844);g.rotate(-.12);
  g.beginPath();g.ellipse(0,0,113,54,0,0,Math.PI*2);g.stroke();g.lineWidth=1.25;g.beginPath();g.ellipse(0,0,106,47,0,0,Math.PI*2);g.stroke();
  text(g,done?'到 此 一 游':'在 路 上',0,11,29,verm,serif,600,'center');g.restore();
 }
 return {paint,title,photo:end&&end.id};
}
function ticket(u){
 const t=journey(u.opts.track);
 if(t.d<.95){
  panel(u,'华一校园　/　返校纪念票','先去走一走',
   '<div class="hm-ticket-zero"><img src="a/map.webp" alt="校园俯视图"><span>脚印从第一步开始</span></div>',
   '<p>还没有足够的脚印。回到校园走几步，再来领一张属于你的纪念票。</p>',
   btn('walk','回到校园','hm-main'));
  u.on('walk',close);return;
 }
 panel(u,'华一校园　/　返校纪念票','今天走过的路',
  '<div class="hm-paper"><canvas width="1472" height="972" role="img" aria-label="校园地图与实际行走路线"></canvas></div>'+
  '<div class="hm-playbar">'+btn('play','回放')+'<input type="range" aria-label="回放进度" min="0" max="1000" value="1000"><output></output></div>',
  '<p class="hm-walk-title" aria-live="polite"></p>'+
  '<div class="hm-trim" hidden><label>起点<input type="range" aria-label="选取起点" min="0" max="1000" value="0"><output></output></label><label>终点<input type="range" aria-label="选取终点" min="0" max="1000" value="1000"><output></output></label></div>'+
  '<div class="hm-line">'+btn('inspect','看大图','hm-lite')+btn('trim','截取一段','hm-lite')+btn('all','恢复全程','hm-lite','hidden')+'</div>',
  btn('save','保存纪念票','hm-main'));
 const q=u.q,stage=q('.hm-paper'),c=q('.hm-paper canvas'),range=q('.hm-playbar input');
 const [start,end]=u.all('.hm-trim input'),[low,high]=u.all('.hm-trim output');
 let route=t,model,bg,mark,shot=null,anim=0,playing=false,serial=0,trimAnimation=0;
 const photos=new Map();
 function pause(){
  cancelAnimationFrame(anim);playing=false;u.b('play').textContent='回放';
 }
 u.cleanups.push(()=>{pause();cancelAnimationFrame(trimAnimation)});
 listen(u,document,'visibilitychange',()=>{if(document.hidden)pause()});
 function scrub(f){
  const d=Math.round(route.d),p=Math.round(f*route.d);
  range.value=Math.round(f*1000);range.setAttribute('aria-valuetext',p+' 米，共 '+d+' 米');
  q('.hm-playbar output').textContent=p+' / '+d+' 米';
  if(model)model.paint(c,f,shot);
 }
 function update(){
  cancelAnimationFrame(trimAnimation);trimAnimation=0;
  const token=++serial;pause();
  route=subJourney(t,+start.value/1000,+end.value/1000);
  if(!route.d){route=t;start.value=0;end.value=1000}
  low.textContent=Math.round(t.d*start.value/1000)+' 米';high.textContent=Math.round(t.d*end.value/1000)+' 米';
  setHide(u,'all',+start.value===0&&+end.value===1000);shot=null;
  model=walkArt(route,bg,mark);
  const k=model.photo;
  if(k){
   if(photos.has(k))shot=photos.get(k);
   else imageLoader('a/k/'+k+'.webp').then(pic=>{
    if(u.closed)return;
    photos.set(k,pic);if(token!==serial)return;
    shot=pic;if(!playing&&+range.value===1000)scrub(1);
   }).catch(()=>{});
  }
  q('.hm-walk-title').textContent=model.title;
  scrub(1);
 }
 function change(e){
  pause();const gap=Math.min(1000,Math.max(2,Math.ceil(1000/t.d)));
  if(e.target===start)start.value=Math.min(+start.value,+end.value-gap);
  else end.value=Math.max(+end.value,+start.value+gap);
  if(!trimAnimation)trimAnimation=requestAnimationFrame(update);
 }
 start.oninput=end.oninput=change;
 range.oninput=()=>{pause();scrub(+range.value/1000)};
 u.on('play',()=>{
  if(playing){pause();return}
  playing=true;u.b('play').textContent='暂停';
  const origin=+range.value>=999?0:+range.value/1000,duration=clamp(route.d*27,3600,14500),begin=performance.now();
  let last=0;
  function frame(now){
   if(!playing||u.closed)return;
   const f=clamp(origin+(now-begin)/duration,0,1);
   if(now-last>=33||f>=1){scrub(f);last=now}
   if(f>=1)pause();else anim=requestAnimationFrame(frame);
  }
  anim=requestAnimationFrame(frame);
 });
 u.on('trim',()=>{
  pause();const box=q('.hm-trim');box.hidden=!box.hidden;
  u.b('trim').textContent=box.hidden?'截取一段':'收起';
 });
 u.on('all',()=>{start.value=0;end.value=1000;update()});
 u.on('inspect',()=>{
  if(trimAnimation)update();
  pause();
  const large=canvas(1472,972);model.paint(large,1,shot);
  openPreview(u,large,'情系华一·返校纪念票.jpg');
 });
 u.on('save',()=>{
  if(trimAnimation)update();
  const art=canvas(1472,972);model.paint(art,1,shot);
  u.save(()=>art,'返校纪念票');u.done({meters:Math.round(route.d)});
 });
 async function load(){
  backdrop(u,stage,true);
  for(const key of ['play','trim','inspect','save'])setUse(u,key,false);
  range.disabled=true;
  try{
   [bg,mark]=await Promise.all([imageLoader('a/map.webp'),getMark()]);if(u.closed)return;
   update();backdrop(u,stage,false);
   for(const key of ['play','trim','inspect','save'])setUse(u,key,true);
   range.disabled=false;setHide(u,'trim',t.d<2);
  }catch(_){if(!u.closed)backdrop(u,stage,false,load)}
 }
 load();
}


const waves={"ball":[1,2,3,3,86,49,31,13,8,5,4,3,3,3,3,3,15,89,44,25,11,8,7,9,15,12,5,4,4,100,53,34,16,8,6,4,3,3,3,3,67,58,29,17,8,5,4,3,3,3,82,48,34,17,9,6,4,4,4,94,52,39,20,16,16,9,6,4,3,69,70,36,19,10,7,4,3,3,2,1],"boya":[3,6,9,10,9,14,13,9,14,13,14,13,13,14,13,12,14,72,60,39,35,23,16,15,13,10,11,14,10,11,13,10,8,7,7,8,8,8,10,9,8,9,9,9,49,100,65,44,36,25,23,18,23,17,13,12,13,13,13,13,13,12,13,10,11,13,13,10,11,12,10,9,11,8,10,7,8,7,8,2],"lunch":[2,6,9,9,10,90,96,72,76,54,42,31,27,21,84,90,85,73,58,58,48,36,27,22,20,17,15,77,86,85,79,67,62,46,38,30,23,19,18,58,98,91,78,67,54,41,31,25,22,69,94,62,46,37,31,25,51,97,86,82,74,64,49,35,26,21,21,19,51,100,88,80,68,55,40,30,23,19,13,5]};
const clips=[
 ['ball','篮球场','沉沉的声音反复弹起，中间夹着两声鞋底摩擦的尖响。','篮球落地，球鞋突然刹住。'],
 ['boya','博雅湖','近处两下扑通，声音散得很快。远处还有鸟叫。','石子落水，岸边还有鸟鸣。'],
 ['lunch','餐厅','先有件重东西被放下，接着是清脆的碰撞，像有人拿勺子刮了几下碗沿。','餐盘搁在桌上，勺子碰了碗边。']
];
function ear(u){
 const buttons=clips.map(([id,name])=>btn(id,name,'hm-chip','aria-pressed="false"')).join('');
 panel(u,'三秒盲听　/　猜地点','闭上眼，你在哪儿？',
  '<div class="hm-audio"><div class="hm-photo"></div><div class="hm-mix"><div class="hm-count"></div>'+
   '<canvas width="768" height="132" aria-hidden="true"></canvas>'+btn('listen','听三秒','hm-listen')+'</div></div>',
  '<div class="hm-tabs" role="group" aria-label="猜地点">'+buttons+'</div><p class="hm-line-msg" role="status"></p><p class="hm-clue" hidden></p>',
  btn('hint','看文字线索')+btn('next','下一段','hm-main','hidden')+btn('save','保存照片','', 'hidden')+shareButton(u,'考考同桌'));
 const q=u.q,audio=new Audio(),cv=q('.hm-audio canvas'),g=cv.getContext('2d');
 const status=q('.hm-line-msg'),clue=q('.hm-clue'),frame=q('.hm-audio');
 audio.preload='none';audio.volume=.8;
 const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l14 9-14 9z"/></svg>';
 const stopIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h5v16H5zm9 0h5v16h-5z"/></svg>';
 let order=[],n=0,heard=false,solved=false,attempts=0,score=0,turn=0,raf=0,playing=false;
 const index=()=>order[n],clip=()=>clips[index()];
 function wave(f){
  const amps=waves[clip()[0]],w=cv.width,h=cv.height;
  g.clearRect(0,0,w,h);
  for(let i=0;i<amps.length;i++){
   const column=(.08+.9*Math.pow(amps[i]/100,.65))*(h-5),x=(i+.5)*w/amps.length;
   g.lineWidth=4.7;g.lineCap='round';g.strokeStyle=i/amps.length<f?'#ffcf84':'#f4f7f1c9';
   g.beginPath();g.moveTo(x,(h-column)/2);g.lineTo(x,(h+column)/2);g.stroke();
  }
 }
 function progress(){
  if(!playing||u.closed)return;
  wave(audio.currentTime/3);
  raf=requestAnimationFrame(progress);
 }
 function pause(){
  ++turn;playing=false;cancelAnimationFrame(raf);audio.pause();
  u.b('listen').innerHTML=playIcon+(heard?'再听一遍':'听三秒');
 }
 u.cleanups.push(()=>{pause();audio.onended=null;audio.removeAttribute('src');audio.load()});
 listen(u,document,'visibilitychange',()=>{if(document.hidden)pause()});
 audio.onended=()=>{pause();wave(1)};
 function question(){
  heard=solved=false;attempts=0;pause();wave(0);
  frame.classList.remove('hm-reveal');q('.hm-photo').style.backgroundImage='';
  clue.hidden=true;setHide(u,'hint',false);setHide(u,'next',true);setHide(u,'save',true);
  q('.hm-count').textContent='第 '+(n+1)+' 段　/　共 3 段';
  status.textContent='听一听，再选一个地方。';
  for(const [id] of clips){const b=u.b(id);b.disabled=false;b.removeAttribute('data-answer');b.setAttribute('aria-pressed','false')}
 }
 function begin(invite){
  const last=order[2];order=[0,1,2];n=score=0;
  for(let i=2;i>0;i--){const k=Math.floor(Math.random()*(i+1));[order[i],order[k]]=[order[k],order[i]]}
  if(invite){const j=order.indexOf(invite.clip);[order[0],order[j]]=[order[j],order[0]]}
  else if(order[0]===last)order.push(order.shift());
  question();
 }
 u.on('listen',async()=>{
  if(playing){pause();return}
  const token=++turn;
  playing=true;
  audio.src='a/keepsakes/'+clip()[0]+'.mp3';
  u.b('listen').innerHTML=stopIcon+'停止播放';
  wave(0);
  try{
   const active=audio.play();if(active)await active;
   if(token!==turn||u.closed)return;
   heard=true;progress();
   if(!solved)status.textContent='听出来了吗？选一个地方试试。';
  }catch(_){
   if(token!==turn||u.closed)return;
   pause();status.textContent='暂时放不出声音。可以再点一次，或看文字线索。';
  }
 });
 u.on('hint',()=>{
  clue.textContent=clip()[2];clue.hidden=false;setHide(u,'hint',true);
  status.textContent='读完这条线索，你猜是哪里？';
 });
 for(const [id] of clips)u.on(id,()=>{
  if(solved)return;
  if(!heard&&clue.hidden){status.textContent='先点「听三秒」，也可以看文字线索。';return}
  const [key,name,,explain]=clip(),b=u.b(id),right=id===key;
  attempts++;b.dataset.answer=right?'yes':'no';b.setAttribute('aria-pressed','true');
  if(!right){b.disabled=true;status.textContent='再听听，换个地方试试。';return}
  pause();solved=true;wave(1);if(attempts===1)score++;
  clue.hidden=true;setHide(u,'hint',true);setHide(u,'next',false);setHide(u,'save',false);
  u.b('next').textContent=n<2?'下一段':'再来一轮';
  for(const [k] of clips)u.b(k).disabled=k!==id;
  frame.classList.add('hm-reveal');
  q('.hm-photo').style.backgroundImage='url("a/k/'+key+'.webp")';
  q('.hm-count').textContent='猜对了　/　'+name;
  status.textContent=explain+(n===2?' 这轮有 '+score+' 段一次猜中。':'');
  if(n===2)u.done({score});
 });
 u.on('next',()=>{if(n===2)begin();else{n++;question()}});
 u.on('share',()=>{pause();u.share({clip:index()},'给你三秒钟，听听我在华一的哪儿')});
 u.on('save',()=>{
  pause();
  const [key,name,,explain]=clip();
  u.save(async mark=>{
   const img=await imageLoader('a/k/'+key+'.webp');
   const c=mountedCard(img,mark,explain,'华师一附中　/　'+name+'　　　 校园声音　·　3 秒');
   const ctx=c.getContext('2d'),amps=waves[key];
   const gradient=ctx.createLinearGradient(0,752,0,1087);
   gradient.addColorStop(0,'rgba(13,31,44,0)');gradient.addColorStop(1,'rgba(13,31,44,.8)');
   fill(ctx,50,752,1556,335,gradient);ctx.lineCap='round';ctx.lineWidth=7;
   for(let i=0;i<amps.length;i++){
    const v=7+78*Math.pow(amps[i]/100,.7),x=130+(i+.5)*1396/amps.length;
    ctx.strokeStyle=i<amps.length*.66?'#ffdf98':'#f7f2df';
    ctx.beginPath();ctx.moveTo(x,952-v);ctx.lineTo(x,952+v);ctx.stroke();
   }
   return c;
  },name+'·声音卡');
 });
 begin(u.payload);
}


const goods=[
 ['错题本','最后一页没写题，画的是同桌。','<g transform="rotate(-9 80 64)"><path d="M35 13H127V120H35Z" fill="#eddfc2"/><path d="M35 116H127V120H35Z" fill="#977761"/><rect x="33" y="10" width="94" height="104" rx="4" fill="#55787a"/><path d="M44 10V114M121 10V114" stroke="#25484c" opacity=".65"/><rect x="57" y="27" width="53" height="52" rx="2" fill="#f7f1db"/><text x="83" y="49" text-anchor="middle" font-size="13" fill="#354e57" font-family="serif">错题本</text><path d="M65 57H102M65 68H102" stroke="#8ca09f"/><path d="M50 88H114" stroke="#cee3d8" opacity=".55"/><path d="M100 114V126L105 121L110 126V114" fill="#b7533a"/></g>'],
 ['号码布','最后一棒跑完，别针还别在上面。','<g transform="rotate(7 80 64)"><rect x="15" y="24" width="130" height="87" rx="4" fill="#fdf8e8" stroke="#beab86"/><rect x="20" y="29" width="120" height="77" rx="3" stroke="#b09776" stroke-dasharray="3 3" fill="none"/><path d="M21 30H139V46H21Z" fill="#b15038"/><text x="80" y="42" text-anchor="middle" font-size="10" fill="#fff6d6">校 运 动 会</text><text x="80" y="91" font-weight="600" text-anchor="middle" font-size="45" font-family="Georgia,serif" fill="#ad442f">2122</text><path d="M23 29L43 19Q51 19 46 24L27 33Z M119 23L138 29Q143 33 138 35L116 27Z" stroke="#687b7b" stroke-width="2" fill="#d3d3bd"/></g>'],
 ['纸飞机','写了一句悄悄话，折进去就看不见了。','<g transform="rotate(-8 80 65)"><path d="M8 53L152 17L70 88Z" fill="#e5e8df" stroke="#91a5a3"/><path d="M50 73L152 17L65 114Z" fill="#92b1ba" stroke="#6d949e"/><path d="M65 114L72 87L152 17Z" fill="#73929d"/><path d="M152 17L64 80L113 108Z" fill="#faf7e6" stroke="#9caba7"/><path d="M37 58L86 44M82 83L106 96" stroke="#a5bcc9" stroke-width="2"/><path d="M103 78q-3-9 4-4q8-3 4 5l-6 4Z" fill="#be543e"/></g>'],
 ['桂花书签','那天从行政楼前经过，书里夹了一小枝秋天。','<g transform="rotate(12 80 65)"><path d="M51 121V23Q80-6 109 23V121L80 110Z" fill="#325a50"/><path d="M57 113V29Q80 2 103 29V113L80 103Z" fill="none" stroke="#d5b97c"/><circle cx="80" cy="21" r="4" fill="#efdfb7"/><path d="M80 20Q72 0 94 2L115 9" fill="none" stroke="#b65f42" stroke-width="3"/><path d="M62 98Q78 90 90 44" fill="none" stroke="#dcbc6e" stroke-width="2"/><path d="M78 80Q68 52 64 63Q60 75 78 80M82 71Q110 61 97 59Q83 56 82 71" fill="#aec68d"/><g fill="#ebba50"><circle cx="80" cy="52" r="6"/><circle cx="93" cy="49" r="6"/><circle cx="85" cy="42" r="6"/><circle cx="76" cy="42" r="4"/></g></g>'],
 ['湖边速写','亭子画歪了，水里的倒影倒是很直。','<g transform="rotate(-8 80 65)"><rect x="16" y="21" width="129" height="93" rx="2" fill="#fffaea" stroke="#baaa98"/><path d="M24 29H137V96H24Z" fill="#c9dce0"/><path d="M24 69Q42 49 65 61T137 50V96H24Z" fill="#829885"/><path d="M24 73H137V96H24Z" fill="#698f9c"/><path d="M48 68H116V74H48Z" fill="#ddc6a3"/><path d="M57 68V47M103 69V47M78 68V47" stroke="#96563b" stroke-width="4"/><path d="M44 50L63 37H101L118 50Z" fill="#b55d3a"/><path d="M39 83H92M64 89H121M100 80H112" stroke="#d9ded9" stroke-width="2"/><path d="M100 104H132" stroke="#b57454" stroke-width="2"/></g>'],
 ['旧饭票','今天不用跑了，热干面给你留了一碗。','<g transform="rotate(9 80 65)"><path d="M17 26H143V61Q132 68 143 75V106H17V75Q28 68 17 61Z" fill="#eadcb8" stroke="#a78e69"/><path d="M115 27V103" stroke="#ae8461" stroke-dasharray="3 4"/><path d="M30 35H108V96H30Z" fill="none" stroke="#9c6c50"/><text x="69" y="56" text-anchor="middle" font-size="13" fill="#8e573e">热 干 面</text><text x="69" y="84" text-anchor="middle" font-family="serif" font-size="23" fill="#ad3f2c">壹碗</text><circle cx="106" cy="82" r="15" fill="none" stroke="#c9613c" stroke-width="2"/><path d="M125 38v17m6-17v10m0 23v26m-6-20v20" stroke="#9b7d56" stroke-width="2"/></g>']];
function market(u){
 const fresh=()=>({kind:'market',v:1,items:[0,1,2],round:0,group:groupName(u.opts.className)});
 const storageKey='huayi.stall.r7';
 let last=null;
 try{
  const saved=parse(sessionStorage.getItem(storageKey));
  if(saved&&saved.kind==='market')last=saved;
 }catch(_){}
 const original=u.payload||last||fresh();
 let table=[...original.items],bag=goods.map((_,i)=>i).filter(i=>!table.includes(i)),take=-1,give=-1;
 let round=original.round,group=original.group,locked=!!u.payload;
 const state=()=>({kind:'market',v:1,items:[...table],round,group});
 const remember=()=>{if(!locked)try{sessionStorage.setItem(storageKey,JSON.stringify(state()))}catch(_){}};
 panel(u,'厚德广场　/　班级义卖','用一件旧物换一件',
  '<div class="hm-stall"><div class="hm-awning"></div><div class="hm-shop-sign"><strong></strong><span></span></div>'+
   '<div class="hm-table" role="group" aria-label="摊位上的旧物"></div>'+
   '<p class="hm-story" role="status"></p></div>',
  '<div class="hm-baghead"><strong>我的书包</strong>'+btn('name','写上班号','hm-lite')+'</div>'+
  '<div class="hm-group" hidden><label><input aria-label="入学年份" inputmode="numeric" type="text" maxlength="4" autocomplete="off" placeholder="21">级</label>'+
   '<label><input aria-label="班号" inputmode="numeric" type="text" maxlength="3" autocomplete="off" placeholder="22">班</label>'+btn('set','确定')+btn('cancel','取消','hm-lite')+'</div>'+
  '<div class="hm-bag" role="group" aria-label="书包里的旧物"></div>'+
  '<div class="hm-line">'+btn('trade','交换','hm-main','disabled')+btn('reset','重新摆摊','hm-lite')+'</div>',
  btn('save','保存摊位照')+shareButton(u,'传给同学'));
 const q=u.q,form=q('.hm-group'),[year,num]=u.all('.hm-group input');
 const name=id=>'「'+goods[id][0]+'」';
 const drawItem=(id,i,where)=>{
  const [title,,art]=goods[id];
  return '<button type="button" class="hm-item" data-'+where+'="'+i+'" aria-pressed="false"><svg width="160" height="130" viewBox="0 0 160 130" aria-hidden="true">'+art+'</svg><span>'+title+'</span></button>';
 };
 function update(msg){
  const available=take>=0&&give>=0;
  q('.hm-shop-sign strong').textContent=group?group+'旧物摊':'华一旧物摊';
  q('.hm-shop-sign span').textContent=round?'已经交换 '+round+' 次':'厚德广场　/　返校日';
  u.b('name').textContent=group?'改班号':'写上班号';setHide(u,'name',locked);
  u.b('trade').textContent=available?'用'+goods[bag[give]][0]+'换'+goods[table[take]][0]:'交换';
  setUse(u,'trade',available&&round<9999);setUse(u,'save',round>0||!!group);
  q('.hm-story').textContent=msg||(take>=0?goods[table[take]][1]+(give<0?' 再从书包里挑一件。':''):
   give>=0?goods[bag[give]][1]+' 再从摊位上挑一件。':'从摊上挑一件，再从书包里留一件。');
  u.all('[data-table]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.table===take)));
  u.all('[data-bag]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.bag===give)));
 }
 function redraw(msg){
  q('.hm-table').innerHTML=table.map((id,i)=>drawItem(id,i,'table')).join('');
  q('.hm-bag').innerHTML=bag.map((id,i)=>drawItem(id,i,'bag')).join('');
  update(msg);
 }
 q('.hm-table').onclick=e=>{
  const b=e.target.closest('button[data-table]');
  if(!b)return;
  take=take===+b.dataset.table?-1:+b.dataset.table;update();
 };
 q('.hm-bag').onclick=e=>{
  const b=e.target.closest('button[data-bag]');
  if(!b)return;
  give=give===+b.dataset.bag?-1:+b.dataset.bag;update();
 };
 u.on('name',()=>{
  if(locked)return;
  if(!form.hidden){form.hidden=true;return}
  const parts=group.match(/\d+/g)||['',''];
  year.value=parts[0];num.value=parts[1];form.hidden=false;year.focus();
 });
 u.on('cancel',()=>{form.hidden=true;u.b('name').focus()});
 u.on('set',()=>{
  if(locked)return;
  const y=year.value.trim(),n=num.value.trim();
  const value=groupName(y+'级'+n+'班');
  if(!value&&(y||n)){u.toast('填入学年份和班号，如 21 级 22 班。');return}
  group=value;form.hidden=true;remember();update();u.b('name').focus();
 });
 form.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();u.b('set').click()}};
 u.on('trade',()=>{
  if(take<0||give<0||round>=9999)return;
  const old=table[take],put=bag[give];
  table[take]=put;bag[give]=old;round++;take=give=-1;
  remember();
  redraw('你带走了'+name(old)+'，给下一位同学留了'+name(put)+'。');
  u.done({round});
 });
 u.on('reset',()=>{
  const base=fresh();group=locked?base.group:group;locked=false;table=base.items;bag=[3,4,5];
  round=0;take=give=-1;form.hidden=true;remember();redraw();
 });
 u.on('share',()=>u.share(state(),(group||'华一')+'旧物摊，下一件你来换'));
 u.on('save',()=>{
  const {items,round,group}=state(),title=(group||'华一')+'旧物摊';
  u.save(async mark=>{
   const {c,g}=paperCard(mark,'厚德广场　/　班级义卖',title);
   const [bg,...pictures]=await Promise.all([imageLoader('a/k/plaza.webp'),...items.map(id=>imageLoader('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="520" viewBox="0 0 160 130">'+goods[id][2]+'</svg>')))]);
   cover(g,bg,55,340,970,632);fill(g,55,340,970,632,'#183a4991');
   for(let i=0;i<20;i++)fill(g,55+i*48.5,340,48.8,47,i%2?'#eadbbd':'#ac4e38');
   for(let i=0;i<items.length;i++){
    g.save();g.translate(234+306*i,683);g.rotate((i-1)*.067);
    g.shadowColor='#10223299';g.shadowBlur=19;g.shadowOffsetY=11;
    fill(g,-130,-159,260,318,paper);g.shadowColor='transparent';g.drawImage(pictures[i],-120,-125,240,195);
    text(g,goods[items[i]][0],0,120,36,ink,serif,600,'center');g.restore();
   }
   text(g,'用一件回忆，换一件回忆。',540,1109,50,ink,serif,600,'center');
   text(g,round?'第 '+round+' 次交换，下一件留给你。':'今天开张，第一件由你来换。',540,1206,32,soft,sans,400,'center');
   return c;
  },title);
 });
 redraw(locked?'同学把摊位传到你手里了。挑一件带走，再留一件。':'');
}


const renderers={pillar,weather,ticket,ear,market};
function open(kind,opts={}){
 if(!games.includes(kind)||!document.body)return false;
 if(!opts||typeof opts!=='object')opts={};
 const payload=parse(opts.payload);
 if(opts.payload!=null&&(!payload||payload.kind!==kind))return false;
 close();
 const u={kind,opts,payload,cleanups:[],closed:false,completed:false,focus:document.activeElement};
 current=u;
 try{renderers[kind](u);return true}
 catch(e){if(current===u){if(u.root)close();else current=null}throw e}
}
window.HYMemories=Object.freeze({open,close,active:()=>!!current,parse});
})();

