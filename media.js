'use strict';
const audioFiles={bell:'bell.mp3',found:'found.mp3',shoe:'shoe.mp3',water:'water.mp3',paper:'paper.mp3',chime:'chime.mp3',meet:'meet.m4a',wind:'wind.mp3'};
function recall(pref){try{return localStorage.getItem('h1.'+pref)}catch{return null}}
function remember(pref,val){try{localStorage.setItem('h1.'+pref,val)}catch{}}
class CampusSound{
 constructor(){
  this.on=recall('sound')!=='0';
  this.ctx=null;this.cache={};this.playing={};this.level=0;this.lastStep=0
 }
 unlock(){
  if(!this.on)return;
  try{
   if(!this.ctx){
    const C=window.AudioContext||window.webkitAudioContext;
    if(C){this.ctx=new C();this.bus=this.ctx.createGain();this.bus.connect(this.ctx.destination)}
   }
   if(this.ctx){
    this.ctx.resume().catch(()=>{});this.bus.gain.value=1;
    if(this.level&&!this.playing.wind)this.ambience(this.level)
   }
  }catch{}
 }
 switch(){
  this.on=!this.on;remember('sound',this.on?'1':'0');
  if(!this.on){this.stopAll();if(this.bus)this.bus.gain.value=0}
  else{this.unlock();if(this.level)this.ambience(this.level)}
 }
 file(name){
  if(!this.ctx)return Promise.reject(Error());
  if(!this.cache[name]){
   const promise=fetch('a/'+audioFiles[name]).then(v=>v.arrayBuffer()).then(b=>new Promise((ok,no)=>this.ctx.decodeAudioData(b,ok,no)));
   this.cache[name]=promise.catch(e=>{delete this.cache[name];throw e})
  }
  return this.cache[name]
 }
 prepare(...names){if(this.ctx)for(const n of names)this.file(n).catch(()=>{})}
 stop(name,fade=0){
  const r=this.playing[name];if(!r)return;
  delete this.playing[name];
  if(r.s){
   let t=this.ctx.currentTime;
   if(fade){r.g.gain.cancelScheduledValues(t);r.g.gain.setValueAtTime(r.g.gain.value,t);r.g.gain.linearRampToValueAtTime(0,t+fade)}
   try{r.s.stop(t+fade)}catch{}
  }
  if(r.el){r.el.pause();r.el.src=''}
 }
 stopAll(){for(let k of Object.keys(this.playing))this.stop(k)}
 async play(name,volume=.8,loop=false,offset=0,rate=1){
  this.stop(name,.076);
  if(!this.on||document.hidden)return;
  let ref={};this.playing[name]=ref;
  const start=nowSeconds();
  try{
   let sound=await this.file(name);
   if(this.playing[name]!==ref||!this.on)return;
   let c=this.ctx,s=c.createBufferSource(),g=c.createGain();
   ref.s=s;ref.g=g;s.buffer=sound;s.loop=loop;s.playbackRate.value=rate;
   g.gain.value=volume;s.connect(g);g.connect(this.bus);
   s.onended=()=>{if(this.playing[name]===ref)delete this.playing[name]};
   let at=offset+(name==='meet'?nowSeconds()-start:0);
   if(at<sound.duration)s.start(0,at)
  }catch{
   if(this.playing[name]!==ref||!this.on)return;
   let el=new Audio('a/'+audioFiles[name]);ref.el=el;el.loop=loop;el.volume=volume;
   if(offset)el.currentTime=offset;
   el.play().catch(()=>{})
  }
 }
 step(){
  let n=nowSeconds();if(n-this.lastStep<.233)return;
  this.lastStep=n;this.play('shoe',.373,false,0,.94+Math.random()*.14)
 }
 ambience(volume){
  this.level=volume;
  if(!volume){this.stop('wind',.29);return}
  let r=this.playing.wind;
  if(r?.g)r.g.gain.setTargetAtTime(volume,this.ctx.currentTime,.18);
  else if(!r&&this.ctx&&this.on)this.play('wind',volume,true)
 }
}
const sound=new CampusSound();
function codeImage(href,size=504){
 const c=made(size,size),ctx=c.getContext('2d');
 const qr=qrcode(0,'M');qr.addData(href,'Byte');qr.make();
 const n=qr.getModuleCount(),r=Math.floor(size/(n+8)),gap=Math.floor((size-n*r)/2);
 ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);
 ctx.fillStyle='#132636';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect(gap+x*r,gap+y*r,r,r);
 return c
}
function oneLine(ctx,msg,width,sz,font=STAMP_FONT,weight=500){
 ctx.font=weight+' '+sz+'px '+font;
 while(sz>12&&ctx.measureText(msg).width>width)ctx.font=weight+' '+(--sz)+'px '+font;
 return sz
}
function blockText(ctx,text,x,y,width,px,lh,max,style=STAMP_FONT,weight=500){
 ctx.font=weight+' '+px+'px '+style;
 let rows=textRows(ctx,text,width,max);
 for(let [i,row]of rows.entries())ctx.fillText(row,x,y+i*lh);
 return rows.length*lh
}
function jointNames(mark,guest){return (mark.name||'老同学')+'  和  '+(guest.name||'我')}
function getClue(mark){return mark.hint||SCHOOL[mark.i].hint}
async function postcard(mark,shot,link,guest=null){
 await script('vendor/qr.js');
 const qr=codeImage(link,link.length>222?444:398);
 const W=1080,H=1512,c=made(W,H),ctx=c.getContext('2d');
 let r=seeded(931);
 ctx.fillStyle='#fcf9ef';ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#af80540d';
 for(let i=0;i<72000;i++)ctx.fillRect(r()*W,r()*H,r()*2.24,r()*1.68);
 ctx.textBaseline='alphabetic';ctx.fillStyle='#31495c';ctx.textAlign='left';
 const crest=await preload('icon.png').catch(()=>null);
 if(crest){
  ctx.save();ctx.beginPath();ctx.arc(96,72,36,0,Math.PI*2);ctx.clip();
  ctx.fillStyle='#fff';ctx.fillRect(60,36,72,72);ctx.drawImage(crest,60,36,72,72);ctx.restore()
 }
 ctx.font='500 34px '+STAMP_FONT;ctx.fillText('华师一附中    ·    汤逊湖校区',crest?154:64,85);
 ctx.textAlign='right';ctx.font='500 32px '+STAMP_FONT;ctx.fillText(guest?'情系华一 · 重逢':'情系华一',1007,85);
 ctx.strokeStyle='#adbec3';ctx.lineWidth=1.8;ctx.strokeRect(54,130,972,629);
 fitDraw(ctx,shot,65,141,950,607,.5,.593);
 ctx.textAlign='left';
 ctx.fillStyle='#20384b';
 let title=guest?'这次，我们又见面了。':'我在华一等你。';
 ctx.font='600 75px '+STAMP_FONT;ctx.fillText(title,64,869);
 const note=guest?(mark.note||'那天说好再见，今天算数了。'):getClue(mark);
 let px=guest?41:45;
 ctx.fillStyle='#344f61';blockText(ctx,note,69,950,939,px,59,2);
 ctx.beginPath();ctx.setLineDash([6,10]);ctx.moveTo(67,1055);ctx.lineTo(1011,1055);ctx.stroke();ctx.setLineDash([]);
 ctx.drawImage(qr,1048-qr.width,Math.round(1281-qr.height/2));ctx.fillStyle='#24394d';
 let sig=guest?jointNames(mark,guest):identityOf(mark);
 oneLine(ctx,sig,511,55);ctx.fillText(sig,67,1198);
 ctx.fillStyle='#995347';
 let end=guest?SCHOOL[mark.i].title+' · '+(mark.card?['初雪','晴日','灯雪','晚霞'][mark.card.sky]:'雪后'):'你还找得到我吗？';
 ctx.font='500 39px '+STAMP_FONT;ctx.fillText(end,70,1292);
 ctx.fillStyle='#536876';ctx.font='500 33px '+U_FONT;ctx.fillText(guest?'识别右侧二维码，重看短片':'识别右侧二维码，来找我',69,1421);
 return c
}
function movieLabels(cx,W,H,t,mark,guest){
 const f=t/BEAT;
 cx.save();cx.scale(W/720,H/1280);
 cx.fillStyle='#fff9e9';cx.textAlign='center';cx.textBaseline='middle';
 cx.shadowColor='rgba(9,17,30,.65)';cx.shadowBlur=11;cx.shadowOffsetY=2;
 const text=(txt,y,sz,weight=500,face=STAMP_FONT,width=608)=>{
  cx.fillStyle='#fffaf1';oneLine(cx,txt,width,sz,face,weight);cx.fillText(txt,360,y)
 };
 if(f<4){
  shading(cx,720,1280,.261,.622);
  cx.globalAlpha=smooth(f*2)*(1-smooth((f-3.54)*2.1));
  text('华师一附中',982,28,500,U_FONT);
  text('情系华一',1063,52,600)
 }else if(f<12){
  shading(cx,720,1280,.089,.192)
 }else if(f<16){
  shading(cx,720,1280,.253,.427);
  cx.globalAlpha=smooth((f-12)*2)*(1-smooth((f-15.38)*1.64));
  text('找到你了。',1031,47,600)
 }else{
  shading(cx,720,1280,.48,.627);
  cx.globalAlpha=smooth((f-16)*1.064);
  const sentence=mark.note||'下次，真的回去走走吧。';
  cx.font='500 39px '+STAMP_FONT;
  let lines=textRows(cx,sentence,606,3);
  for(let i=0;i<lines.length;i++)text(lines[i],188+(i-(lines.length-1)*.5)*59,39,500);
  cx.globalAlpha*=smooth((f-16.89)*.842);
  text(jointNames(mark,guest),1044,46,600);
  text('华师一附中    ·    '+SCHOOL[mark.i].title,1102,27,500,U_FONT)
 }
 cx.restore()
}
class Movie{
 constructor(mark,guest,renderer,light,plan){
  this.mark=mark;this.guest=guest;this.real=renderer;this.light=light;this.plan=plan
 }
 render(c,t,W,H,mode=true){
  setSize(c,W,H);
  let ctx=c.getContext('2d',{alpha:false});
  if(this.real&&mode&&!this.real.gl.isContextLost()){
   const q=filmScene(this.plan,t,W/H);
   this.real.size(W,H);this.real.draw(q);
   ctx.drawImage(this.real.canvas,0,0,W,H)
  }else this.light.frame(ctx,t,W,H);
  movieLabels(ctx,W,H,t,this.mark,this.guest);
  return c
 }
 async snap(nav){
  const c=made(1320,880),cx=c.getContext('2d');
  if(this.real&&nav&&!this.real.gl.isContextLost()){
   const q=groupFrame(nav,this.mark,this.guest,1.5);
   this.real.size(1320,880);
   for(let [i,j] of [[0,0],[.26,-.38],[-.395,.247],[.32,.284]].entries()){
    q.jitter=j;this.real.draw(q);cx.globalAlpha=1/(i+1);cx.drawImage(this.real.canvas,0,0);
   }
   cx.globalAlpha=1
  }else{
   const big=made(1360,1660);
   this.light.frame(big.getContext('2d'),11.03,1360,1660);
   fitDraw(cx,big,0,0,1320,880,.5,.66)
  }
  return c
 }
}
async function chooseEncoder(width,height){
 if(!window.VideoEncoder||!window.VideoFrame||!window.isSecureContext)return null;
 for(let codec of ['avc1.42001f','avc1.4d001f','avc1.640020']){
  try{
   const cfg={codec,width,height,bitrate:width>=720?4660000:2870000,framerate:25,latencyMode:'realtime',avc:{format:'avc'}};
   if((await VideoEncoder.isConfigSupported(cfg)).supported)return cfg
  }catch{}
 }
 return null
}
function insertAudio(mux,adts){
 let ptr=0,packet=0;
 const config={decoderConfig:{codec:'mp4a.40.2',sampleRate:48000,numberOfChannels:2,description:new Uint8Array([0x11,0x90])}};
 const time=i=>Math.round(i*1024e6/48000);
 while(ptr+7<=adts.length){
  if(adts[ptr]!==255||(adts[ptr+1]&240)!==240)throw Error('电影配乐不完整');
  const l=((adts[ptr+3]&3)<<11)|(adts[ptr+4]<<3)|(adts[ptr+5]>>5);
  if(l<8||ptr+l>adts.length)throw Error('电影配乐读取失败');
  const pos=ptr+((adts[ptr+1]&1)?7:9);
  if(packet&&time(packet-1)<FILM_LENGTH*1e6){
   const duration=Math.min(time(packet),FILM_LENGTH*1e6)-time(packet-1);
   mux.addAudioChunkRaw(adts.slice(pos,ptr+l),'key',time(packet-1),duration,packet===1?config:undefined)
  }
  ptr+=l;packet++
 }
 if(packet<584)throw Error('电影配乐没有加载完')
}
async function encodeMovie(movie,signal,progress){
 const W=smallScreen()?540:720,H=W*16/9,c=made(W,H);
 const cfg=await chooseEncoder(W,H);
 const check=()=>{if(signal.aborted)throw new DOMException('取消','AbortError')};
 await script('vendor/mux.js');
 const response=await fetch('a/meet.aac');
 if(!response.ok)throw Error('配乐没有加载好');
 const data=new Uint8Array(await response.arrayBuffer());
 check();
 let mux=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:W,height:H,frameRate:25},audio:{codec:'aac',sampleRate:48000,numberOfChannels:2},fastStart:'in-memory',firstTimestampBehavior:'offset'});
 let count=Math.round(FILM_LENGTH*25),fault=null;
 insertAudio(mux,data);
 if(!cfg){
  await wasmMovie(movie,c,mux,W,H,check,progress);
 }else{
  let enc=new VideoEncoder({output:(chunk,meta)=>{try{mux.addVideoChunk(chunk,meta)}catch(e){fault=e}},error:e=>{fault=e}});
  try{
   enc.configure(cfg);
   for(let j=0;j<count;j++){
    check();if(fault)throw fault;
    while(enc.encodeQueueSize>5){check();if(fault)throw fault;await pauseFor(8)}
    movie.render(c,j/25,W,H);
    let frame=new VideoFrame(c,{timestamp:j*40000,duration:40000});
    try{enc.encode(frame,{keyFrame:j%48===0})}finally{frame.close()}
    if(j%3===0){progress(j/count);await pauseFor(0)}
   }
   await enc.flush();if(fault)throw fault
  }finally{if(enc.state!=='closed')enc.close()}
 }
 check();mux.finalize();progress(1);
 return new Blob([mux.target.buffer],{type:'video/mp4'})
}
async function wasmMovie(movie,canvas,mux,w,h,check,progress){
 await script('encoder.js');return softwareEncode(movie,canvas,mux,w,h,check,progress)
}
function download(blob,name){
 let a=document.createElement('a'),u=URL.createObjectURL(blob);
 a.href=u;a.download=name;a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(u),1000*80)
}
async function clipboard(str){
 try{await navigator.clipboard.writeText(str);return true}catch{}
 let q=document.createElement('textarea');q.value=str;q.setAttribute('readonly','');q.style.cssText='position:fixed;top:0;opacity:.01;width:18px;height:18px;';document.body.appendChild(q);
 let ok=false;try{q.select();q.setSelectionRange(0,q.value.length);ok=document.execCommand('copy')}catch{}
 q.remove();return ok
}
