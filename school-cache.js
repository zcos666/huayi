// Cache only this game's public static files. Never store an invite URL,
// a document query, a third-party request, a video range or a user's drawing.
'use strict';
const BASE = new URL(self.registration.scope);
const PREFIX = 'huayi-7-visit-' + BASE.pathname + '-';
const CORE = PREFIX + 'e97895d6655443a-cover', SEEN = PREFIX + 'photos-v2';
const Home = BASE.href, Program = new URL('campus7.js?v=7dc661e18e80e0',BASE).href, Hero = new URL('a/front7.webp?v=13eaf4a2a4de3c',BASE).href;
const shell = [Home,Program,Hero];
const io = (url,mode='default') => fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',cache:mode,mode:'same-origin'});
function ok(res) {return res.status===200 && res.type==='basic' && !res.redirected}
async function storeShell(){
 const c=await caches.open(CORE);
 await Promise.all(shell.map(async url=>{
  const r=await io(url,url===Home?'no-cache':'force-cache');
  if(!ok(r))throw Error('unavailable');
  if(url===Home&&!(await r.clone().text()).includes(new URL(Program).search))throw Error('version');
  await c.put(url,r)
 }))
}
self.addEventListener('install',e=>{e.waitUntil(storeShell().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CORE&&k!==SEEN).map(k=>caches.delete(k)));
  await self.clients.claim()
 })())
});
async function fallback(req,home) {
 try {
  const c=await caches.open(CORE), prev=await c.match(home);
  if(prev)return prev
 }catch{}
 return fetch(req)
}
async function page(req){
 // Read the current release whenever possible. Never return a stale shell on explicit ?fresh=1 / ?_r= reloads.
 const u=new URL(req.url);
 const forceFresh=u.searchParams.has('fresh')||u.searchParams.has('_r');
 const request=fetch(req,{cache:forceFresh?'reload':'no-cache'});
 if(forceFresh)return request.catch(()=>fallback(req,Home));
 request.catch(()=>{});
 let timeout;
 try{
  const res=await Promise.race([request,new Promise(resolve=>{timeout=setTimeout(resolve,5500)})]);
  if(res&&ok(res))return res;
  const c=await caches.open(CORE);
  return (await c.match(Home)) || res || await request
 }catch{
  return fallback(req,Home)
 }finally{clearTimeout(timeout)}
}
let writes=0;
async function remember(key,response){
 const size=Number(response.headers.get('Content-Length')||0);
 if(size>1500000)return;
 const c=await caches.open(SEEN);
 try{
  await c.put(key,response.clone());
 }catch{
  const entries=await c.keys();
  for(const old of entries.slice(0,Math.max(24,Math.ceil(entries.length/3))))await c.delete(old);
  try{await c.put(key,response)}catch{return}
 }
 // Bounded by entry count; a photo is typically 30–260 KiB.
 if(writes++%8===0) {
  const entries=await c.keys();
  for(const old of entries.slice(0,-112))await c.delete(old)
 }
}
async function reuse(req,pending){
 let c,cached;
 try{
  c=await caches.open(SEEN);cached=await c.match(req.url);
  if(cached)return cached
 }catch{}
 const r=await fetch(req);
 const ct=(r.headers.get('Content-Type')||'').toLowerCase();
 if(ok(r)&&(!ct||/^image\/|^application\/octet-stream\b/.test(ct)))pending.task=remember(req.url,r.clone()).catch(()=>{});
 return r
}
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||r.headers.has('range')||r.cache==='only-if-cached')return;
 const u=new URL(r.url);
 if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
 const leaf=u.pathname.slice(BASE.pathname.length);
 if(r.mode==='navigate'&&(leaf===''||leaf==='index.html')){e.respondWith(page(r));return}
 if(r.cache==='reload'||r.cache==='no-store')return;
 if(r.url===Program||r.url===Hero){e.respondWith(fallback(r,r.url));return}
 if(!/^a\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(?:webp|jpe?g|png)$/.test(leaf)||r.destination!=='image')return;
 if(u.search&&!/^\?v=[a-f0-9]{1,24}$/.test(u.search))return;
 const pending={},op=reuse(r,pending);
 e.respondWith(op);e.waitUntil(op.then(()=>pending.task,()=>{}))
});
