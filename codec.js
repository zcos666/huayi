'use strict';
/* The invitation travels with the recipient. No identifier or network lookup.
   Version 1. Angles are wrapped at pi, distance in 1/64 m, trail every .3 s.
   The small checksum detects incomplete or corrupted links. It is not encryption. */
const ByteText=new TextEncoder(),ReadText=new TextDecoder('utf-8',{fatal:true});
const tidy=(s,n)=>Array.from(String(s||'').replace(/[\x00-\x1f\x7f-\x9f\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,' ').replace(/\s+/gu,' ').trim()).slice(0,n).join('');
const MARK_LIMITS=[10,28,38,10];
const idOK=i=>Number.isInteger(i)&&i>=0&&i<8;
const randomKey=()=>{const v=new Uint16Array(1);if(window.crypto?.getRandomValues){crypto.getRandomValues(v);return v[0]}return Math.trunc(Math.random()*65536)};
function checksum(data){
 let r=0x6b73;
 for(let byte of data){
  r^=byte<<8;
  for(let bit=0;bit<8;bit++)r=(r<<1^(r&32768?0x1021:0))&65535;
 }
 return r
}
const angByte=x=>Math.round(angle(x)*256/TAU)&255;
const angleFrom=b=>angle(b*TAU/256);
const toSigned=b=>b>127?b-256:b;
const identityOf=person=>person?.name||'老同学';
function getAnchor(i){return ZONES[i].anchor}
function atRest(p,i){let pt=getAnchor(i).p;return V.len(V.sub(p,pt))<.024}
function littleTrail(history,last){
 if(!history?.length)return [];
 let prev=last.p.map(n=>Math.round(n*64)),out=[];
 for(let j=1;j<=20;j++){
  const frame=way(history,6-j*.3);if(!frame)break;
  const pt=frame.p.map(n=>Math.round(n*64));
  const dif=pt.map((x,i)=>x-prev[i]);
  if(dif.some(u=>u< -127||u>127))break;
  out.push([...dif,angByte(frame.yaw),Math.round(clamp(frame.tilt,-1.47,1.47)*85)]);
  prev=pt
 }
 while(out.length>1){
  const a=out.at(-1),b=out.at(-2);
  if(a[0]||a[1]||a[2]||a[3]!==b[3]||a[4]!==b[4])break;
  out.pop()
 }
 if(out.every(t=>!t[0]&&!t[1]&&!t[2]&&t[3]===angByte(last.yaw)&&t[4]===Math.round(clamp(last.tilt,-1.47,1.47)*85)))return [];
 return out
}
function packMark(mark,guest=null){
 let buf=[];
 function p8(k){buf.push(k&255)}
 function p16(k){p8(k);p8(k>>8)}
 function label(s,n){let b=ByteText.encode(tidy(s,MARK_LIMITS[n]));p8(b.length);buf.push(...b)}
 const fixed=atRest(mark.p,mark.i),site=getAnchor(mark.i);
 const defaultLook=Math.abs(angle(mark.yaw-site.yaw))<.0001&&Math.abs(mark.tilt-site.tilt)<.0001;
 if(!idOK(mark.id)||(guest&&!idOK(guest.id)))throw Error('请选择校服');
 let flags=mark.id|(guest?8:0)|(fixed?16:0)|(defaultLook?32:0);
 p8(0x61);p8(flags|(mark.card?64:0));p8(mark.i);p16(mark.seed??randomKey());
 if(!fixed)mark.p.forEach(n=>p16(Math.round(n*64)));
 if(!defaultLook){p16(Math.round(angle(mark.yaw)*65536/TAU));p8(Math.round(clamp(mark.tilt,-1.47,1.47)*85))}
 label(mark.name,0);label(mark.hint,1);label(mark.note,2);
 const trail=littleTrail(mark.path,mark);
 p8(trail.length);for(let pt of trail)pt.forEach(p8);
 if(guest){p8(guest.id);label(guest.name,3)}
 if(mark.card){
  const c=mark.card,m=c.camera,[yaw,pitch]=facing(m);
  const h=c.actor!=null;
  p8((c.sky&3)|(m.fixH?4:0)|(h?8:0));m.p.forEach(x=>p16(Math.round(x*64)));
  p16(Math.round(angle(yaw)*65536/TAU));p16(Math.round(pitch*10000));
  p16(Math.round(m.fov*128));p8(Math.round(clamp(m.roll||0,-.502,.502)*250));
  p16(Math.round(c.ratio*4096));
  for(let x of [c.x,c.y,c.w])p16(Math.round(clamp(x)*65535));
  if(h){
    p8(c.actor|(c.choice<<3)|(['ground','rail','seat','balcony'].indexOf(c.kind)<<5));
    c.p.forEach(x=>p16(Math.round(x*64)));p16(Math.round(angle(c.yaw)*65536/TAU));p16(Math.round((c.time%1024)*64))
  }
 }
 p16(checksum(buf));
 if(buf.length>46&&typeof fflate!=='undefined'){
  const z=fflate.deflateSync(Uint8Array.from(buf),{level:8});
  if(z.length+3<buf.length)buf=[0x62,buf.length&255,buf.length>>8,...z]
 }
 return btoa(String.fromCharCode(...buf)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')
}
function unpackMark(code,replay=false){
 try{
  if(typeof code!=='string'||code.length<14||code.length>734||!/^[A-Za-z0-9_-]+$/.test(code))return null;
  let bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  if(bytes[0]===0x62){
   let length=bytes[1]+256*bytes[2];
   if(length<11||length>525||typeof fflate==='undefined')return null;
   bytes=fflate.inflateSync(bytes.subarray(3),{out:new Uint8Array(length+1)});
   if(bytes.length!==length)return null
  }
  if(bytes.length<11||checksum(bytes.subarray(0,-2))!==(bytes[bytes.length-2]|bytes[bytes.length-1]<<8))return null;
  let i=0;
  const read=()=>{if(i>=bytes.length-2)throw Error('cut');return bytes[i++]};
  const r16=()=>read()|(read()<<8);
  const s16=()=>r16()<<16>>16;
  const label=n=>{const L=read();if(L>4*MARK_LIMITS[n]||L+i>bytes.length-2)throw Error('cut');
   let raw=ReadText.decode(bytes.subarray(i,i+L));i+=L;return tidy(raw,MARK_LIMITS[n])};
  if(read()!==0x61)return null;
  let g=read(),k=read(),seed=r16();
  if(k>=SCHOOL.length||g>>7||Boolean(g&8)!==replay)return null;
  let site=getAnchor(k);
  let p=g&16?site.p.slice():Array.from({length:3},()=>s16()/64);
  if(p[2]<-1.21||p[2]>24||p[0]<-320||p[0]>470||p[1]<-330||p[1]>334||dist2(p,site.p)>244)return null;
  let yaw=g&32?site.yaw:s16()*TAU/65536;
  let tilt=g&32?site.tilt:toSigned(read())/85;
  let name=label(0),hint=label(1),note=label(2);
  let path=[{p:p.slice(),yaw,tilt,t:6}],N=read();
  if(N>20)return null;
  for(let j=1;j<=N;j++){
   const a=path[0],v=Array.from({length:3},()=>toSigned(read())/64);
   if(Math.hypot(...v)>2.03||Math.abs(v[2])>.86)return null;
   const w=V.add(a.p,v);
   path.unshift({p:w,yaw:angleFrom(read()),tilt:toSigned(read())/85,t:6-j*.3})
  }
  const guest=replay?{id:read(),name:label(3)}:null;
  let card=null;
  if(g&64){
    let tag=read(),v=Array.from({length:3},()=>s16()/64),yaw=s16()*TAU/65536,pitch=s16()/10000,f=r16()/128,roll=toSigned(read())/250,ratio=r16()/4096;
    const inside=p=>p[0]>=-322&&p[0]<=486&&p[1]>=-343&&p[1]<=351&&p[2]>=-4&&p[2]<268;
    if(!inside(v)||Math.abs(pitch)>1.581||tag>15||f<4.5||f>138||ratio<.18||ratio>6.5)return null;
    card={sky:tag&3,camera:{...gaze(v,yaw,pitch,f,roll),fixH:!!(tag&4)},ratio,x:r16()/65535,y:r16()/65535,w:r16()/65535};
    if(card.w<.012)return null;
    if(tag&8){
     let m=read();
     card.actor=m&7;card.choice=(m>>3)&3;card.kind=['ground','rail','seat','balcony'][(m>>5)&3];
     card.p=Array.from({length:3},()=>s16()/64);card.yaw=s16()*TAU/65536;card.time=r16()/64;
     if(!inside(card.p)||card.choice>2)return null;
    }
  }
  if((guest&&!idOK(guest.id))||i!==bytes.length-2)return null;
  return {mark:{p,yaw,tilt,i:k,id:g&7,seed,name,hint,note,path,card},guest}
 }catch{return null}
}
function stampURL(mark,guest=null){
 const uri=new URL('./',location.href);
 uri.searchParams.set(guest?'r':'m',packMark(mark,guest));return uri.href
}
function linkInfo(uri=location.href){
 const search=new URL(uri).searchParams;
 const replay=search.has('r');
 if(!replay&&!search.has('m'))return {};
 const code=search.get(replay?'r':'m');
 return unpackMark(code,replay)||{broken:true}
}
class Trace{
 constructor(){this.clear()}
 clear(){this.samples=[];this.wall=-1}
 capture(time,p,yaw,tilt,force=false){
  let elapsed=time;
  const last=this.samples.at(-1);
  if(last){
   if(time<this.wall||dist2(last.p,p)>1.96)this.clear();
   else{
    const dt=time-this.wall;
    if(!force&&dt<.096)return;
    // Waiting to compose the invitation must not erase the walk here.
    if(V.len(V.sub(last.p,p))<.0034&&Math.abs(angle(last.yaw-yaw))<.002&&Math.abs(last.tilt-tilt)<.002)return;
    elapsed=last.t+clamp(dt,.013,.325)
   }
  }
  this.wall=time;
  this.samples.push({p:p.slice(),yaw,tilt,t:elapsed});
  while(this.samples.length>2&&this.samples[1].t<elapsed-6.1)this.samples.shift()
 }
 end(){
  const s=this.samples;if(!s.length)return [];
  let now=s.at(-1).t;
  const time=Math.max(now-6,s[0].t);
  const all=[{...way(s,time),t:time},...s.filter(x=>x.t>time)];
  return all.map(x=>({...x,t:6+x.t-now}))
 }
}
// Card links describe a virtual camera and a crop, never a screenshot or the local ticket.
const cardRatio=736/432;
function clampCrop(c){
 let w=clamp(c.w,.01,Math.min(1,cardRatio/c.ratio)),h=w*c.ratio/cardRatio;
 c.x=clamp(c.x,w/2,1-w/2);c.y=clamp(c.y,h/2,1-h/2);c.w=w;
 return {x:c.x-w/2,y:c.y-h/2,w,h}
}
function cluePhoto(img,c,level=0){
 const src={...c,w:level===0?c.w:level===1?c.w*1.667:1};
 const {x,y,w,h}=clampCrop(src);
 const z=document.createElement('canvas');z.width=736;z.height=432;
 z.getContext('2d').drawImage(img,x*img.width,y*img.height,w*img.width,h*img.height,0,0,z.width,z.height);
 return z
}
function cardFrame(card){
 const preset=WINTER_LIGHT[card.sky],q=worldFrame(card.camera,card.time||24.71,preset.night,preset.snow);
 if(card.actor!=null){
  let stage={p:card.p,a:card.yaw,key:'',kind:card.kind,depth:5.1,sign:1,z:0,side:1};
  let d=singleScene(stage,card.choice,card.actor,q.time,card.ratio);
  d.poseP=card.p;d.yaw=card.yaw;
  if(d.params.rail)d.params.railTarget=winterCuff(card.actor,card.p,card.yaw);
  appearance(q,d)
 }
 return q
}
