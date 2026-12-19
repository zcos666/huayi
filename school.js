'use strict';
const MOVIE="a/intro-land.mp4";
const OPUS="a/score.mp3";
const COVER="a/cover.jpg";
const AUDIO={"铃":"a/bell.mp3","水":"a/water.mp3","灯":"a/chime.mp3","书":"a/paper.mp3","重逢":"a/found.mp3","晚风":"a/wind.mp3"};
const ROUTES={"door":[[59.099,48.318,7.567],[59.157,48.363,7.567],[59.157,45.669,7.564],[57.178,45.669,7.564],[57.178,44.765,7.564]],"stair":[[57.178,44.765,7.564],[57.178,45.78,7.564],[46.649,45.78,7.564],[46.649,53.38,5.729],[44.351,53.38,5.729],[44.351,45.78,3.909],[46.649,45.78,3.909],[46.649,53.38,2.089],[44.351,53.38,2.089],[44.351,45.78,0.269],[45.44,45.78,0.269],[45.44,40.365,0.092],[57.926,35.178,0.092]],"west":[[-52.045,45.293,11.204],[-52.12,45.78,11.204],[-44.351,45.78,11.204],[-44.351,53.38,9.369],[-46.649,53.38,9.369],[-46.649,45.78,7.549],[-44.351,45.78,7.549],[-44.351,53.38,5.729],[-46.649,53.38,5.729],[-46.649,45.78,3.909],[-44.351,45.78,3.909],[-44.351,53.38,2.089],[-46.649,53.38,2.089],[-46.649,45.78,0.269],[-45.5,45.78,0.269],[-45.5,40.327,0.092]],"center":[[57.926,35.178,0.092],[48.841,35.499,0.092],[31.74,33.284,0.092],[31.18,23.8,0.092],[34.351,6.298,0.092],[33.41,-8.209,0.092],[1.5,-23.8,0.092]],"approach":[[-0.94,-124.516,0.092],[-11.846,-112.304,0.092],[10.319,-106.584,0.092],[11.546,-105.017,0.092],[13.53,-79.624,0.092],[11.385,-45.304,0.092],[10.67,-44.589,0.092],[7.095,-41.729,0.092],[4.95,-31.004,0.092],[1.5,-23.8,0.092]],"gallery":[[1.5,-23.8,0.092],[-25.4,-18.67,0.092],[-32.55,-0.08,0.092],[-33.784,15,0.092],[-35.183,35.344,0.092],[-88.808,33.914,0.092],[-89.523,34.629,0.092],[-93.334,35.366,0.092],[-110.91,35.048,0.092],[-126.64,55.783,0.092],[-126.95,57.299,0.092],[-141.67,63.69,0.174]],"bridge":[[-141.67,63.69,0.174],[-135.421,66.217,0.174],[-131.637,95.45,0.092],[-157.73,102.97,0.092],[-161.057,102.856,0.092],[-174.8871,101.8094,0.6053],[-179.263,101.527,0.092],[-179.263,85.797,0.092],[-181.365,80.632,0.092],[-174.93,72.052,0.092],[-173.691,71.685,0.092],[-164.437,62.977,0.092],[-165.416,75.141,0.321]],"lakeside":[[-156.492,38.512,0.334],[-167.183,41.557,0.297],[-169.328,42.272,0.092],[-181.421,50.281,0.092],[-180.706,52.426,0.092],[-174.986,58.861,0.092],[-172.126,67.441,0.092],[-171.594,68.686,0.092],[-164.437,62.977,0.092],[-165.416,75.141,0.321]],"cafeteria":[[272.7021,7.1674,0.092],[299.23,4.6112,1.021]],"stadium":[[180.0617,75.2889,4.951],[182.9217,99.5989,0.092],[169.9232,135.4955,0.092],[244.0204,85.0441,0.092]],"hall":[[5,58,0.092],[4.285,93.75,0.092],[-2.117,106.234,0.092],[0.85,158.612,0.092],[1.061,160.58,0.092]]};
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s)),el=id=>document.getElementById(id);
const GLYPHS={
 sphere:'<path d="M2 6q10 4 20 0v12q-10-4-20 0ZM9 8v8m6-8v8M2 12h20"/>',
 screen:'<path d="M2 3h20M3.5 4v13h17V4M12 17v4M7 22l5-3 5 3"/><path d="m10 7 5 3-5 3z" fill="currentColor"/>',
 mark:'<img class="huayi-crest" alt="华中师范大学第一附属中学校徽" width="48" height="48" style="display:block;width:100%;height:100%;object-fit:contain;box-sizing:border-box;box-shadow:0 0 0 1.15px #fff,0 1px 6px #0b22394a;background:#fff;border-radius:50%" src="icon.png">',
 compass:'<path d="m12 2 5.2 18L12 16l-5.2 4L12 2Z" fill="currentColor" stroke-width=".9"/><path d="m12 3 0 12 4.4 4Z" fill="#526774" stroke="none"/>',
 play:'<path fill="currentColor" d="m6.5 4.2 12 7.8-12 7.8z"/>',
 audio:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM15.4 8.2a5.6 5.6 0 0 1 0 7.6M18.6 5a10 10 0 0 1 0 14"/>',
 quiet:'<path d="M11 4 5.5 9H2v6h3.5l5.5 5ZM16 9l6 6m0-6-6 6"/>',
 full:'<path d="M9 4H4v5m11-5h5v5M9 20H4v-5m11 5h5v-5"/>',
 small:'<path d="M9 4v5H4m11-5v5h5M9 20v-5H4m11 5v-5h5"/>',
 question:'<circle cx="12" cy="12" r="9.4"/><path d="M9.3 9a2.7 2.7 0 0 1 5.4 0c0 2.1-2.7 2.4-2.7 4.4M12 17h.01" stroke-width="1.9"/>',
 pin:'<path d="M12 22C11 20.6 4 14.2 4 9.9a8 8 0 0 1 16 0C20 14.2 13 20.6 12 22Z"/><circle cx="12" cy="10" r="2.83"/>',
 go:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 next:'<path d="m5.5 6 9 6-9 6zm13.3 0v12"/>',
 hold:'<path d="M8 5v14m8-14v14" stroke-width="3.1"/>',
 down:'<path d="m5 9 7 7 7-7"/>',up:'<path d="m5 15 7-7 7 7"/>',
 flake:'<path d="M12 2v20M3.34 7 20.66 17m0-10L3.34 17M9 3.3l3 3 3-3M9 20.7l3-3 3 3M3.3 10.5l4.05-1.13-1.1-4.01m14.46 8.14-4 1.12 1.03 4.05m-14.4-5.15 4 1.13-1.04 4m14.4-8.15-4.05-1.14 1.12-4.01"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
 gold:'<path d="M2 16h20M5 20h14M3.7 6.5l2 2m12.6 0 2-2M12 2v3M6 16a6 6 0 0 1 12 0"/>',
 night:'<path d="M19.75 15.05A9.1 9.1 0 0 1 9 4.27 8.81 8.81 0 1 0 19.75 15.05Z"/><path d="M18 2v7m-3.5-3.5h7"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zm6-2v16m6-14v16"/>',
 camera:'<path d="M5 7h2l2-3h6l2 3h2q3 0 3 3v8q0 2-2 2H4q-2 0-2-2v-8q0-3 3-3Z"/><circle cx="12" cy="13" r="4"/>',
 grid:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M9 4v16m6-16v16M2 9h20m0 6H2"/>',
 zoom:'<circle cx="10.7" cy="10.7" r="7.4"/><path d="M16 16l5 5M7.65 10.7h6.1m-3.05-3.05v6.1"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',back:'<path d="M9 6 3 12l6 6m-6-6h18"/>',
 close:'<path d="m5 5 14 14M19 5 5 19"/>',
 trail:'<circle cx="5" cy="18.5" r="2.3"/><circle cx="18.5" cy="5" r="2.3"/><path d="M7.4 18.5H17a3.25 3.25 0 0 0 0-6.5H8a3.5 3.5 0 0 1 0-7h8.1"/>',
 seal:'<path d="M9 11 8 6a4 4 0 1 1 8 0l-1 5 5 3v3H4v-3Zm-5 10h16"/>',
 fly:'<path d="m2 11 20-8-9 19-2.5-8.5Zm8.5 2.5L22 3"/>',
 run:'<circle cx="15" cy="4" r="2"/><path d="m4 11 3-4 5 .5 3 5 5 .5M12 8l-3.5 6L15 17l-1.5 5M9 14l-4 4-3-1"/>',
 bell:'<path d="M6 10q0-6 6-6t6 6v4l2 3H4l2-3Zm4 10q2 3 4 0M12 2v2"/>',
 red:'<path d="M4 6h16M8 3v6m8-6v6M5 11h14M3 15h18m-9-5v12M6 19h12m-9-8v4m6-4v4"/>',
 ripple:'<path d="M2 16c1.4-1.3 3.7-1.4 5.2 0s3.4 1.4 4.8 0 3.8-1.4 5.2 0 3.4 1.4 4.8 0M2 20q2-2 5 0t5 0 5 0 5 0M12 2c-8 9 0 13 2.8 8.5C16.1 8.2 14 5 12 2Z"/>',
 seat:'<path d="m2 10 10-7 10 7M3 11h18M5 11v9m14-9v9M2 21h20M9 11v9m6-9v9M7 6h10"/>',
 meal:'<path d="M2 11h20q-2 8-10 8t-10-8Zm6 10h8M8 11 19 3m-6 8 8-5M5 3c-2 2 2 3 0 5"/>',
 save:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
 home:'<path d="m2 11 10-8 10 8M5 9v12h14V9M10 21v-7h4v7"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>'
};
GLYPHS.race=GLYPHS.run;
GLYPHS.snow=GLYPHS.flake;
function icon(k){if(k==='mark')return GLYPHS.mark;return '<svg aria-hidden="true" viewBox="0 0 24 24">'+GLYPHS[k]+'</svg>'}
function ico(k){return '<i class="ico">'+icon(k)+'</i>'}
function setIcon(q,k){q.innerHTML=icon(k)}
function icons(){for(const v of $$('[data-i]'))v.innerHTML=icon(v.dataset.i)}
function shouldType(ev){return ['INPUT','TEXTAREA','SELECT'].includes(ev.target.tagName)}
function clockText(s){return String(Math.floor(s/60)).padStart(2,'0')+'′'+(s%60).toFixed(2).padStart(5,'0')+'″'}
function niceName(key,w){
 return ({balcony:'一号楼 · 三楼',class:'临湖教室',west:'四号楼 · 四楼',behind:'文化墙',boya:'博雅湖',pavilion:'知行亭',arch:'白石桥',couplet:'知行亭前',stairs:'一号楼 · 楼梯间',focus:'栏杆之间',field:'蓝跑道',goal:'足球场',walkin:'南门内侧'})[key]||w.spot[key]?.name||'校园'
}
function svgPrint(logo){
 const c=document.createElement('canvas');c.width=1024;c.height=348;
 const ctx=c.getContext('2d');ctx.drawImage(logo,0,0,1024,348);return c
}
// 16 bars, 125 beats/min, exactly 12 frames per beat. One set of camera transforms
// feeds Blender's timeline, the offline movie and the interactive real-time version.
const CIN={fps:25,beats:64,spb:.48,duration:30.72};
function filmmaking(world){
 const poses=world.spot;
 function c(p,at,fov=64,roll=0,focus=0,aperture=0){
  return {p,at,fov,roll:roll*d2r,focus:focus||V.len(V.sub(at,p)),aperture}
 }
 function blend(a,b,t){
  const nt=(key,v)=>lerp(a[key]??v,b[key]??v,t);
  return {p:V.mix(a.p,b.p,t),at:V.mix(a.at,b.at,t),fov:nt('fov',65),roll:nt('roll',0),focus:nt('focus',8),aperture:nt('aperture',0)}
 }
 // Hermite timing. Endpoint arguments are tangents, as a ratio of average speed.
 function ramp(t,a,b){return t*(a+t*(3-2*a-b+t*(a+b-2)))}
 function localTrack(x,y,h){
  let [cx,cy,a]=world.params.stadium;
  return [cx+x*Math.cos(a)-y*Math.sin(a),cy+x*Math.sin(a)+y*Math.cos(a),h]
 }
 let cuts=[];
 const shot=(end,key,title,a,b,s=1,n=0,start=.84,tail=.91,more=null)=>{
  cuts.push({start:cuts.at(-1)?.end||0,end,key,title,a,b,s,n,u0:start,u1:tail,more})
 };
 const track=localTrack;
 shot(5,'ripples','01 倒影',
  c([52.01,-.19,-.144],[0,-.317,-6.924],21.3,-1.33,49,.0011),
  c([49.808,3.877,.796],[0,.24,4.18],25.9,.0,48,.0008),1,.193,.24,.32,
  (q,t)=>{q.rings=[46.001,1.882,1.349*t*2.4,.663*(1.-t)];q.strength=.35+.65*t});
 shot(9,'mark','02 这个字',
  c([10.714,-16.4,3.137],[0,0,5.719],43.5,-2.63,19,.0017),
  c([.228,-18.62,8.516],[0,2.218,5.134],54,.16,22,.0009),1,.20,.66,1.41);
 shot(15,'return','03 回到华一',
  c([-148.59,-209,152],[41,37,7],88,3.4),c([-57.2,-188,153],[35,40,6],88,.11),.961,.22,1.21,.64,(q,t)=>{q.snow=1.-smooth((t-.144)/.582);q.strength=q.snow*.428;q.night=.2-q.snow*.183});
 shot(18,'gate','04 汤逊湖北路',
  c([-15.428,-111.212,1.04],[-2.368,-104.13,1.59],76,-1.3,12,.0022),
  c([-7.486,-115.433,1.601],[.514,-103.26,1.313],82,.62,11,.001),0,.13,.95,.81);
 shot(21,'palms','05 穿过南门',
  c([12.707,-85.7,2.8],[3.686,-23.421,9.11],74,3.3),
  c([12.81,-34.644,3.157],[1.93,3.926,5.508],75,-1.4),0,0,1.24,.82);
 shot(24,'science','06 科教中心',
  c([19.967,91.876,2.017],[-4.767,145,14.634],71,-1),
  c([3.639,109.159,4.517],[0,138.097,14.174],89,-3),0,.11,.77,1.44);
 shot(27,'track','07 蓝跑道',
  c(track(-40.412,36,.498),track(-38.8,-26,5.94),85,-3.5),
  c(track(-42.321,-2.81,1.657),track(-38.44,-42.13,5.262),85,.0),0,.18,.68,1.41);
 shot(30,'court','08 内庭',
  c([-94.371,60.273,1.827],[-42.45,64.631,4.723],76,2.32),
  c([-66.7,63.427,8.014],[-40.317,65.017,6.714],75,-2.8),0,.18,1.25,.96);
 shot(33,'overlake','09 向西到湖边',
  c([-110.215,22.264,77],[-148.226,62.217,0],74,-6),
  c([-129.201,42.327,58],[-163.418,75.421,2.43],76,5),0,.27,1.,.774);
 shot(36,'bridge','10 白石桥',
  c([-182.127,101.192,2.454],[-162.8,102.934,2.03],81,-.33),
  c([-171.065,101.993,2.334],[-161.231,102.911,1.348],78,1.341),0,.282,1.03,.69);
 // One smooth lens move, two seasons matched at the music downbeat.
 shot(40,'boya','11 博雅湖',
  c([-148.778,60.63,.435],[-164.413,73.417,1.886],50,-.831,17,.0011),
  c([-148.73,71.01,.876],[-164.423,73.622,1.981],53,.0,16,.0015),0,.461,.88,.824,
  (q,t)=>{q.snow=smooth((t-.441)/.15);q.night=.46+.54*smooth((t-.276)/.66);q.wet=q.snow});
 shot(44,'pavilion','12 知行亭',
  c([-165.14,61.727,1.197],[-164.673,70.41,2.142],71,.08,7,.001),
  c([-164.691,67.197,1.891],[-164.673,73.81,2.425],84,.0,2,.0017),1,.963,.783,1.14);
 shot(47,'paper','13 返校',
  c([60.011,48.109,8.866],[60.464,48.042,8.366],42.46,.83,.634,.0042),
  c([60.212,48.354,8.838],[60.455,48.022,8.374],43.7,-6,.607,.0064),1,.95,.91,.861);
 shot(51,'lesson','14 下课铃',
  c([59.23,48.406,8.704],[67.314,50.594,9.141],57,-.634,8.44,.00187),
  c([59.282,50.391,9.094],[67.54,50.901,9.272],49,.0,8.411,.00127),1,.776,.782,.838);
 shot(55,'snow','15 走廊',
  c([51.712,45.466,8.747],[58.216,44.143,8.482],58,1.26,1.925,.003),
  c([56.725,45.114,8.972],[62.16,43.146,8.52],58,.0,4.726,.0016),1,.291,.711,1.235);
 shot(59,'chime','16 春雪',
  c([-7.731,-26.716,54.712],[-6.045,101.315,5.11],86,-2.15),
  c([9.705,16.61,44.363],[3.374,129.87,5.34],83,1.825),1,.635,.971,.774);
 shot(64,'balcony','17 三楼，交给你',
  c([60.851,45.958,9.034],[4.804,-5.112,1.791],66,-1.023,59,.0003),
  poses.balcony,1,0,1.263,0);
 function scene(sec){
  let b=clamp(sec/CIN.spb+1e-8,0,CIN.beats),cut=cuts.find(r=>b<r.end)||cuts.at(-1);
  let t=clamp((b-cut.start)/(cut.end-cut.start)),s=ramp(t,cut.u0,cut.u1);
  let cam=blend(cut.a,cut.b,s);
  let q={cam,snow:cut.s,night:cut.n,time:sec+20,chapter:cut.key,director:true,local:t};
  if(cut.more)cut.more(q,t,s);
  return q
 }
 function at(k,t=.5){
  let g=cuts.find(r=>r.key===k);return scene(lerp(g.start,g.end,clamp(t,0,.99999))*CIN.spb)
 }
 return {scene,cuts,blend,c,ramp,at,track};
}
// Dedicated 9:16 opening. Preserve the rhythm and last camera position of the
// wide master. A few locations need a different camera path as well as a lens.
function uprightFilm(film){
 const {c,blend,ramp}=film;
 function scene(sec){
  let q=film.scene(sec),k=q.chapter,t=q.local,a=q.cam;
  let x={ripples:1.19,mark:1.184,return:1.109,palms:1.046,science:1.205,track:1.05,court:1.108,overlake:1.08,bridge:1.03,boya:1.256,pavilion:1.253,paper:1.493,lesson:1.272,snow:1.202,chime:1.076};
  a.fov*=x[k]||1;
  if(k==='gate'){
   q.cam=blend(c([-12.841,-117.153,1.114],[-.872,-103.8,1.923],98,-1.41,19,.00151),c([-.458,-122.31,2.316],[.074,-103.14,2.16],98.6,.713,19,.0012),ramp(t,.91,1.069))
  }
  if(k==='return'){
   a.p[2]+=23.615;
   a.at[2]+=14.672;
  }
  if(k==='boya')a.at[2]=1.889;
  if(k==='balcony'){
   a.fov+=9*(1.-smooth(t));
   a.at[0]-=5.379*(1-smooth(t))
  }
  return q
 }
 return {scene}
}
const PRESETS=[{id:'snow',label:'初雪',snow:1,night:0},{id:'sun',label:'晴日',snow:0,night:0},{id:'evening',label:'灯雪',snow:1,night:1},{id:'gold',label:'晚霞',snow:0,night:.725}];
const LIST=[
 ['最想回去的地方','balcony','class','hua','boya','pavilion','gate'],
 ['博雅湖畔','couplet','arch','sail','pavilion','boya','earth','office'],
 ['教学区','east','stairs','focus','west','court','plaza','science','art','dial','library'],
 ['操场和生活区','field','stand','goal','ball','gym','path','meal','lunch','dorm'],
 ['从南门进来','gate','sign','walkin','avenue','behind','pool'],
 ['空中取景','bird','waterline']
];
const HINTS={balcony:'三楼的栏杆外，正好能看见湖和红色的「華」。',class:'从后门进来。桌上放了两张返校卡。',hua:'沿文化墙绕一圈，换个方向看看这个字。',pavilion:'走到亭内坐下，等湖面上的灯亮起来。',boya:'站在红栏杆旁，投颗石子试试。',field:'沿着蓝跑道跑一圈，试试自己的节奏。',sail:'沿水边的石板路走一走。',gate:'汤逊湖北路特 1 号，欢迎回家。',dorm:'等到晚自习，看看哪些窗口亮着。',stairs:'顺着折返的楼梯，可以从一层走到四层。',lunch:'穿过餐桌，往前就是热干面窗口。',meal:'进门上台阶，沿中间的过道找到热干面。',arch:'走过桥顶，左边是湖岸小路。',bird:'拖动看四周，向上飞可以看见校园的全貌。',waterline:'贴着水面，等风吹过倒影。',court:'从教学楼中间的小广场望向连廊。'};
const WALKS=[
 ['door','从教室走到栏杆','class','balcony'],
 ['stair','下楼去湖边','balcony','east'],
 ['center','绕到「華」字正面','east','hua'],
 ['gallery','从广场去博雅湖','hua','boya'],
 ['bridge','过白石桥到知行亭','boya','pavilion'],
 ['approach','从南门走进学校','gate','hua'],
 ['lakeside','绕湖去亭子','sail','pavilion'],
 ['hall','穿过科教中心','plaza','art'],
 ['west','从四楼下楼','west',''],
 ['cafeteria','走进一楼餐厅','meal','lunch'],
 ['stadium','从看台到草坪','stand','goal']
];
const AROUND=[
 {id:'bell',key:'class',at:'临湖教室',label:'下课铃',help:'教室后门',what:'听下课铃'},
 {id:'red',key:'hua',at:'華字雕塑',label:'红「華」',help:'文化墙前',what:'绕着「華」看一圈'},
 {id:'ripple',key:'boya',at:'博雅湖',label:'涟漪',help:'红色栏杆边',what:'投一颗石子'},
 {id:'seat',key:'pavilion',at:'知行亭',label:'一盏灯',help:'亭子里',what:'坐下看湖'},
 {id:'race',key:'field',at:'蓝跑道',label:'终点线',help:'西看台前',what:'跑一圈'},
 {id:'meal',key:'lunch',at:'一楼餐厅',label:'热干面',help:'食堂正中间的窗口',what:'来一碗热干面'},
 {id:'night',key:'dorm',at:'学生公寓',label:'晚自习',help:'宿舍楼下',what:'等到晚自习'}
];
function approachAngle(a,b,mix){return a+(mod(b-a+PI,TAU)-PI)*mix}
function fromSpot(k){
 return WALKS.findIndex(v=>v[2]===k)
}
// Resolve every ramp on the same geometry as keyboard motion. Interpolate arc
// length afterwards, never a straight line between floors.
class GuideWalk{
 constructor(idx,avatar,onFoot){
  this.i=idx;this.entry=WALKS[idx];
  const ps=ROUTES[this.entry[0]];
  this.path=[];this.distance=0;this.m=0;this.foot=onFoot;this.avatar=avatar;
  this.paused=false;this.speed=1;this.cursor=0;this.done=false;
  const nav=avatar.nav;
  let p=ps[0].slice();this.path.push([0,...p]);
  for(let i=1;i<ps.length;i++){
   const q=ps[i],a=p.slice(),length=Math.hypot(q[0]-a[0],q[1]-a[1]),n=Math.ceil(length/.068);
   for(let j=1;j<=n;j++){
    const x=lerp(a[0],q[0],j/n),y=lerp(a[1],q[1],j/n);
    if(!nav.try(p,x,y,false))throw Error('路线中断 '+this.entry[0]+' / '+i);
    this.distance+=length/n;
    this.path.push([this.distance,...p])
   }
  }
  this.heel=0;this.lookX=this.lookY=0;this.age=0;
  let cam=avatar.world.spot[this.entry[2]];avatar.go(cam);this.cam=cam;
  const [yaw,pitch]=facing(cam);this.yaw=yaw;this.pitch=pitch;
 }
 sample(m){
  const pts=this.path;
  if(m<=0)return pts[0].slice(1);
  if(m>=this.distance)return pts.at(-1).slice(1);
  let lo=0,hi=pts.length-1;
  while(hi>lo+1){let j=(lo+hi)>>1;if(pts[j][0]<m)lo=j;else hi=j}
  return V.mix(pts[lo].slice(1),pts[hi].slice(1),(m-pts[lo][0])/(pts[hi][0]-pts[lo][0]))
 }
 turn(x,y){this.lookX=clamp(this.lookX+x,-2.66,2.66);this.lookY=clamp(this.lookY+y,-.99,1.08);this.looked=this.age}
 update(dt){
  if(!this.paused){
   this.age+=dt;
   if(this.age>(this.looked||0)+1.75){this.lookX*=Math.exp(-3*dt);this.lookY*=Math.exp(-3*dt)}
  }
  let x=this.m,nav=this.avatar.nav,a=this.sample(x),b=this.sample(x+.43),c=this.sample(x+1.18);
  const grade=(b[2]-a[2])/.43;
  let k=V.sub(b,a),l=V.sub(c,b),turn=V.dot(V.norm(k),V.norm(l));
  if(!this.paused){
   const sp=(this.entry[0]==='door'?1.68:this.entry[0]==='stair'||this.entry[0]==='west'?2.46:3.71)*this.speed;
   const v=sp*clamp(.478+turn*.541,.364,1)*(1-.76*Math.min(.52,Math.abs(grade)))*smooth(this.age/.541);
   this.m=Math.min(this.distance,this.m+v*dt)
  }
  let rest=this.distance-this.m,last=this.avatar.world.spot[this.entry[3]];
  let dst=this.sample(this.m+.968),left=this.sample(this.m-.276);
  let vec=V.sub(dst,left);
  let pitch=clamp(.72*Math.atan2(vec[2],Math.hypot(vec[0],vec[1]))-.08,-.58,.312);
  let yaw=Math.atan2(vec[0],vec[1]),fov=76;
  if(last&&rest<1.636){
   const u=smooth(1.-rest/1.636);const [y,p]=facing(last);yaw=approachAngle(yaw,y,u);pitch=lerp(pitch,p,u);fov=lerp(76,last.fov,u)
  }
  const e=1.-Math.exp(-dt*(this.m<1.2?6.7:8.3));
  this.yaw=approachAngle(this.yaw,yaw,e);this.pitch=lerp(this.pitch,pitch,e);
  a=this.sample(this.m);this.avatar.p=a;this.avatar.yaw=this.yaw+this.lookX;this.avatar.pitch=clamp(this.pitch+this.lookY,-1.38,1.38);
  const level=nav.height(...a);
  if(this.m>.44+this.heel*.971){
   this.foot(a,this.heel%2,false,nav.level);this.heel++
  }
  const strength=this.paused||this.avatar.steady10?0:smooth(rest/.669);
  this.avatar.height=lerp(this.avatar.height,a[2]+HEAD+.017*Math.sin(this.m*6.44)*strength,1-Math.exp(-dt*13));
  this.avatar.fov=lerp(this.avatar.fov,fov,e);this.avatar.still=false;
  this.cam=this.avatar.view();
  if(rest<.0001&&!this.paused){
   this.endTime??=this.age;
   if(this.age-this.endTime>.971){this.done=true;if(last)this.avatar.go(last)}
  }
  return this.cam;
 }
}
// Two straights plus semicircles on lane 1. Distance is measured along the path.
class TrackRun{
 constructor(film){
  this.film=film;this.straight=84.39;this.r=(400-2*this.straight)/TAU;
  this.length=2*this.straight+TAU*this.r;
  this.m=0;this.time=-2.42;this.speed=0;this.stamina=.1;this.last=-3;this.cadence=0;this.finished=false;
  this.cam=this.view();
 }
 tap(){
  if(this.time<-.21||this.finished)return;
  let gap=this.time-this.last;
  if(gap<.125)return;
  this.stamina=clamp(this.stamina+((gap>.216&&gap<.494)?.239:.085));this.last=this.time;this.cadence++;
 }
 lane(m,h){
  const r=this.r,l=this.straight,b=l*.5;
  let x,y,t=mod(m,this.length);
  if(t<l){x=-r;y=b-t}
  else if(t<l+PI*r){let a=(t-l)/r+PI;x=r*Math.cos(a);y=-b+r*Math.sin(a)}
  else if(t<2*l+PI*r){x=r;y=-b+(t-l-PI*r)}
  else{let a=(t-2*l-PI*r)/r;x=r*Math.cos(a);y=b+r*Math.sin(a)}
  return this.film.track(x,y,h)
 }
 view(){
  const f=this.speed/9.42;
  return {p:this.lane(this.m,1.674+f*.0311*Math.sin(3.107*this.m)),at:this.lane(this.m+9.13,1.501),roll:.0081*f*Math.sin(1.554*this.m),fov:75+f*12.66}
 }
 tick(dt,sound){
  if(this.finished)return;
  let b=this.time;this.time+=dt;
  if(Math.floor(b)<Math.floor(this.time))if(this.time<1)sound.tone(this.time<0?504:883,this.time<0?458:1055,this.time<0?.376:.841,.171)
  if(this.time<0)return;
  this.stamina*=Math.exp(-dt*.483);
  this.speed=lerp(this.speed,5.1+this.stamina*4.81,1-Math.exp(-dt*3.3));
  let step=Math.floor(this.m/1.964);
  this.m=Math.min(this.length,this.m+this.speed*dt);this.cam=this.view();
  if(Math.floor(this.m/1.964)>step)sound.step(this.cam.p,step%2,true,'跑道');
  if(this.m>=this.length){this.finished=true;sound.fx('重逢')}
 }
}
// Small, interactive scene props use the same depth, light, shadow queries and
// mirrored water pass as the permanent architecture. They are built once on load.
class Geometer{
 constructor(ids){this.arr=[];this.ids=ids;this.rnd=seeded(44799)}
 tri(a,b,c,m,tone=1,normal=null){
  const n=normal||V.norm(V.cross(V.sub(b,a),V.sub(c,a)));
  const h=[...n.map(x=>127+127*x),this.ids[m][0],tone*185];
  for(let p of [a,b,c])this.arr.push(...p,...h)
 }
 q(a,b,c,d,m,tone=1){this.tri(a,b,c,m,tone);this.tri(a,c,d,m,tone)}
 tube(p,q,r,m,k=9,end=r,tone=1){
  let dir=V.norm(V.sub(q,p)),v=V.norm(V.cross(dir,Math.abs(dir[2])>.91?[0,1,0]:Z)),u=V.cross(dir,v);
  const pt=(a,b,i)=>V.add(a,V.add(V.mul(v,b*Math.sin(i*TAU/k)),V.mul(u,b*Math.cos(i*TAU/k))));
  for(let i=0;i<k;i++){
   let a=pt(p,r,i),b=pt(p,r,i+1),c=pt(q,end,i+1),d=pt(q,end,i);
   this.q(a,b,c,d,m,tone);this.tri(p,a,b,m,tone);this.tri(q,c,d,m,tone)
  }
 }
 blob(p,size,m,detail=12,tone=1){
  let h=Math.round(detail*.628);
  const pt=(i,j)=>{let a=i*TAU/detail,b=j*PI/h;return V.add(p,[size[0]*Math.sin(b)*Math.cos(a),size[1]*Math.sin(b)*Math.sin(a),size[2]*Math.cos(b)])};
  for(let i=0;i<detail;i++)for(let j=0;j<h;j++)this.q(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),m,tone)
 }
 strip(pts,r,m,k=6,tone=1){
  for(let j=1;j<pts.length;j++)this.tube(pts[j-1],pts[j],r,m,k,r,tone);
 }
}
function noodles(o){
 const r=o.rnd;
 // Rolled lip of a school cafeteria tray. A bowl on a ceramic foot ring.
 const rPt=(a,b,z)=>[Math.cos(a)*b,Math.sin(a)*b,z];
 const tray=(rad,h,t)=>{
  let i=Math.floor(t/8),u=i*PI*.5+mod(t,8)*PI/14;
  return [(i===0||i===3?.191:-.191)+rad*Math.cos(u),(i<2?.128:-.128)+rad*Math.sin(u),h]
 };
 for(let i=0;i<32;i++){
  const j=(i+1)%32;
  o.tri([0,0,.006],tray(.029,.006,i),tray(.029,.006,j),'maple',.91);
  for(let [a,b,c,d,m] of [[.028,.006,.035,.016,'wood'],[.035,.016,.04,.017,'maple'],[.040,.017,.041,.002,'wood']])
   o.q(tray(a,b,i),tray(c,d,i),tray(c,d,j),tray(a,b,j),m)
 }
 for(let j=0;j<30;j++){
  const x=(r()-.5)*.371,y=(r()-.5)*.241;
  o.q([x,y,.0068],[x+.015,y,.0068],[x+.028,y+.00047,.0068],[x+.003,y+.00045,.0068],'wood',.99)
 }
 const profile=[
  [.059,.006,'bluegray'],[.0615,.008,'porcelain'],[.061,.014,'marine'],[.063,.017,'porcelain'],[.078,.022,'porcelain'],
  [.094,.034,'porcelain'],[.105,.045,'porcelain'],[.109,.049,'marine'],[.110,.050,'porcelain'],[.112,.053,'marine'],
  [.116,.059,'porcelain'],[.122,.072,'porcelain'],[.126,.087,'porcelain'],[.128,.097,'marine'],[.129,.099,'porcelain'],
  [.1297,.104,'denim'],[.1298,.1061,'porcelain'],[.128,.107,'paper'],[.126,.1069,'porcelain'],[.1244,.101,'porcelain'],[.121,.084,'milk'],[.113,.067,'porcelain']
 ];
 for(let i=0;i<80;i++){
  let a=i*TAU/80,b=a+TAU/80;
  for(let j=1;j<profile.length;j++){
   let [r0,z0,m]=profile[j-1],[r1,z1]=profile[j];
   o.q(rPt(a,r0,z0),rPt(b,r0,z0),rPt(b,r1,z1),rPt(a,r1,z1),m)
  }
  let u=(a+b)*.5;
  if(i%2===0)o.tri(rPt(a,.1215,.069),rPt(b,.1215,.069),rPt(u,.1259,.083),'marine',.946)
  o.tri([0,0,.088],rPt(a,.121,.088),rPt(b,.121,.088),'oak',.716)
 }
 // Sesame-dressed noodles. Parallel transported rings give continuous strands.
 const top=(x,y)=>.088+.047*Math.pow(Math.max(0,1.-(x*x+y*y)/.0144),.624);
 o.blob([0,0,.087],[.118,.118,.045],'maple',31,.712);
 for(let j=0;j<179;j++){
  const a=TAU*r(),b=.013+.027*r(),radius=Math.sqrt(r())*(.119-b),phi=r()*TAU;
  const x=Math.sin(phi)*radius,y=Math.cos(phi)*radius;
  const pick=['elm','maple','pencil','maple','pencil','lakepost','elm','maple','wood','pencil'][j%10];
  const tint=.812+r()*.302,rad=.00152+r()*.00064,offset=.004*(j/179-.16);
  let ring=null;
  for(let i=0;i<=16;i++){
   let ang=a+i*.372,u=x+b*Math.cos(ang),v=y+(.92+.08*Math.sin(j))*b*Math.sin(ang);
   let z=top(u,v)+offset+.0041*Math.sin(i*.408+j);
   let next=[];
   for(let k=0;k<5;k++){
    let l=TAU*k/5,s=rad*Math.cos(l);
    next.push([u+s*Math.cos(ang),v+s*Math.sin(ang),z+rad*Math.sin(l)])
   }
   if(ring)for(let k=0;k<5;k++){
    let l=(k+1)%5;
    o.q(ring[k],next[k],next[l],ring[l],pick,tint*(k===3?.649:1))
   }
   ring=next
  }
 }
 // Chopped scallions, pickles, chilli, sesame seeds and a few drops of sauce.
 for(let j=0;j<164;j++){
  let angle=r()*TAU,b=Math.sqrt(r())*(j%3?.067:.098),x=b*Math.cos(angle),y=b*Math.sin(angle);
  let z=top(x,y)+r()*.006+.002;
  const mat=['jade','greenmat','emerald','wood','brick','ruby','umber','oak','vermilion','greenmat','jade','wood'][j%12];
  let w=.002+r()*.0022;
  const g=r()*6.28;
  if(j%4===1){
   for(let k=0;k<7;k++){
    const coord=(a,t)=>[x+w*t*Math.cos(a*TAU/7),y+w*t*Math.sin(a*TAU/7),z+w*Math.sin(g)*t*Math.cos(a*TAU/7)];
    o.q(coord(k,1.33),coord(k+1,1.33),coord(k+1,.67),coord(k,.67),mat,1.16)
   }
  }else o.tube([x,y,z],[x+.006*Math.sin(g),y+.006*Math.cos(g),z+.002],w,mat,5,w,.774+r()*.41)
 }
 for(let j=0;j<109;j++){
  let a=r()*TAU,b=Math.sqrt(r())*.084,x=b*Math.cos(a),y=b*Math.sin(a),z=top(x,y)+.005+r()*.005;
  o.tube([x,y,z],[x+.0028,y+r()*.003,z+.001],.00085,j%6?'creamline':'ink',4,.0006,1.05)
 }
 // Bamboo chopsticks rest flat across the far edge, above the rim.
 for(let i=0;i<2;i++){
  const point=t=>[-.132+t*.301,.073+.043*t+.011*i,.112+.0009*t];
  o.tube(point(0),point(1),.00265,'elm',12,.0042,.92);
  for(let t of [.72,.754,.784,.98])o.tube(point(t),point(t+.011),.00443,'ruby',11,.00444)
 }
}
class ActionProps{
 constructor(r,more={}){
  this.gl=r.gl;this.mesh={};this.r=r;
  this.list=[];
  let bank={bowl:noodles,pebble:g=>g.blob([0,0,0],[.026,.037,.023],'rock',12),
   drop:g=>g.blob([0,0,0],[.019,.015,.034],'pearl',6),
   ...more};
  for(let [name,maker]of Object.entries(bank)){
   const b=new Geometer(r.world.materials);
   maker(b);this.mesh[name]=this.upload(b.arr)
  }
 }
 upload(tris){
  const g=this.gl,v=g.createVertexArray();g.bindVertexArray(v);
  const a=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,a);g.bufferData(g.ARRAY_BUFFER,new Float32Array(tris),g.STATIC_DRAW);
  for(const [idx,ct,off] of [[0,3,0],[1,4,12],[2,1,28]]){g.enableVertexAttribArray(idx);g.vertexAttribPointer(idx,ct,g.FLOAT,false,32,off)}
  g.bindVertexArray(null);return {v,a,count:tris.length/8}
 }
 draw(prog){
  if(!this.list.length)return;
  const g=this.gl;
  if(prog.u.stage)g.uniform1f(prog.u.stage.loc,-1);
  for(const [name,p,a=0,s=1,h=s,t=1]of this.list){
   const m=this.mesh[name];if(!m||s<.001)continue;
   g.bindVertexArray(m.v);
   g.vertexAttrib4f(3,p[0],p[1],p[2],a);g.vertexAttrib4f(4,s,h,t,0);
   g.drawArrays(g.TRIANGLES,0,m.count)
  }
  g.bindVertexArray(null)
 }
}
function foodpoint(world,x,y,z){
 const m=world.act.find(v=>v[0]==='meal');
 const a=-1.8856;
 return [m[1]+x*Math.cos(a)-(y-16.203)*Math.sin(a),m[2]+x*Math.sin(a)+(y-16.203)*Math.cos(a),z]
}
function stone(q,world,time){
 const aim=world.params.ripple,age=time-.75;
 if(age<0){
  let r=camera(q.cam,16,9);
  const start=V.add(q.cam.p,V.add(V.mul(r.r,.351),V.mul(r.dir,.742)));
  start[2]-=.161;
  const u=clamp(time/.75),at=V.mix(start,aim,u);
  at[2]+=u*(1.-u)*4.21;
  q.props.push(['pebble',at,u*14,1.26])
 }else{
  q.rings=[aim[0],aim[1],age*1.55,1.-smooth(age/3.5)];
  const rand=seeded(2347);
  for(let i=0;i<22;i++){
   const a=i*2.4,d=age*(.428+rand()*1.54),z=age*(2.+rand()*2.2-4.9*age);
   if(z<.0)continue;
   q.props.push(['drop',[aim[0]+d*Math.cos(a),aim[1]+d*Math.sin(a),aim[2]+z],a,.7+.654*rand()])
  }
 }
}
class SoundHouse{
 constructor(){
  this.on=true;this.ready=false;this.room=0;this.playing=false;
  this.loops={};this.stems={};this.mixReady=null;
  this.effectAt=0;this.nextBird=0;
 }
 init(){
  if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;
  if(this.ctx){this.ctx.resume().catch(()=>{});return this.mixReady}
  if(!window.AudioContext&&!window.webkitAudioContext)return;
  let c=this.ctx=new (window.AudioContext||window.webkitAudioContext)();
  this.master=c.createGain();this.master.gain.value=this.on?.77:0;
  let limiter=c.createDynamicsCompressor();limiter.threshold.value=-8;limiter.knee.value=11;limiter.ratio.value=4;
  this.master.connect(limiter).connect(c.destination);
  this.place=c.createGain();this.place.gain.value=.0;this.place.connect(this.master);
  this.wind=this.colour(3.61,332,'lowpass',.0);
  this.trees=this.colour(5.629,2491,'bandpass',.0);
  this.lake=this.colour(3.187,718,'bandpass',.0);
  this.mixReady=Promise.all(Object.entries(AUDIO).map(async([k,data])=>{
   try{this.stems[k]=await c.decodeAudioData(await (await fetch(data)).arrayBuffer())}catch(e){}
  })).then(()=>{
   this.ready=true;
   this.music=this.play('晚风',this.scoreGain??.274,0,1,true,this.place);
   return true
  });
  return this.mixReady
 }
 colour(sec,f,t,v){
  const c=this.ctx,n=c.createBuffer(2,Math.ceil(c.sampleRate*sec),c.sampleRate),s=c.createBufferSource();
  const rand=seeded(f+721);
  for(let i=0;i<2;i++){let a=n.getChannelData(i);for(let j=0;j<a.length;j++)a[j]=rand()*2-1}
  let g=c.createGain(),b=c.createBiquadFilter();b.type=t;b.frequency.value=f;b.Q.value=.54;
  g.gain.value=v;s.buffer=n;s.loop=true;s.connect(b).connect(g).connect(this.place);s.start();
  return {s,g,b}
 }
 fade(p,v,t=.21){
  if(!p||!this.ctx)return;p.setTargetAtTime(v,this.ctx.currentTime,t)
 }
 mix(v){
  this.playing=v>.01;
  this.fade(this.place?.gain,v,.321)
 }
 set(v){
  this.on=!!v;if(v)this.init();
  this.fade(this.master?.gain,this.on?.77:0,.044)
 }
 play(k,vol=.73,delay=0,rate=1,loop=false,out=this.master){
  if(!this.ctx||!this.stems[k])return;
  const c=this.ctx,s=c.createBufferSource(),g=c.createGain();
  s.buffer=this.stems[k];s.playbackRate.value=rate;g.gain.value=vol;
  s.loop=loop;s.connect(g).connect(out);s.start(c.currentTime+delay);
  return {s,g}
 }
 fx(k,vol=.81,delay=0,rate=1){
  if(!this.on)return;
  if(!this.ready){this.init()?.then(()=>this.play(k,vol,delay,rate));return}
  this.play(k,vol,delay,rate)
 }
 tone(f,end,dur,vol=.025,delay=0,timbre='sine',pan=0){
  if(!this.ctx||!this.on)return;
  const c=this.ctx,a=c.currentTime+delay;
  let s=c.createOscillator(),g=c.createGain(),p=c.createStereoPanner();
  s.type=timbre;s.frequency.setValueAtTime(f,a);s.frequency.exponentialRampToValueAtTime(end,a+dur*.76);
  g.gain.setValueAtTime(.000001,a);g.gain.linearRampToValueAtTime(vol,a+Math.min(.022,dur*.19));g.gain.exponentialRampToValueAtTime(.000001,a+dur);
  p.pan.value=pan;s.connect(g).connect(p).connect(this.master);s.start(a);s.stop(a+dur+.032)
 }
 burst(freq,len,v,delay=0,pan=0){
  if(!this.ctx||!this.on)return;
  const c=this.ctx,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),p=c.createStereoPanner();
  const a=c.currentTime+delay;
  s.buffer=this.trees.s.buffer;f.frequency.value=freq;f.type='bandpass';f.Q.value=.635;
  g.gain.setValueAtTime(.0001,a);g.gain.linearRampToValueAtTime(v,a+.008);g.gain.exponentialRampToValueAtTime(.0001,a+len);
  p.pan.value=pan;s.connect(f).connect(g).connect(p).connect(this.master);s.start(a,.113+Math.random()*3);s.stop(a+len+.03)
 }
 click(){this.tone(837,1136,.086,.026);this.burst(2770,.072,.049)}
 shutter(){
  this.burst(3910,.093,.38);this.burst(1202,.074,.268,.053);
  this.tone(796,261,.079,.052,.005,'triangle')
 }
 step(p,foot,run,level){
  if(!this.playing||!this.on||!this.ctx)return;
  const r=this.underRoof||!!level,pan=foot?.179:-.179;
  let f=145+(foot?44:0)+Math.random()*27;
  this.burst(f,r?.183:.243,.29+(run?.125:0),0,pan);
  this.burst(r?1594:2762,.218,r?.046:.054+.052*this.snow,.017,pan);
  if(this.snow>.39&&!r)for(let i=0;i<3;i++)this.burst(1240+Math.random()*3110,.087,.05,.03+i*.027,pan);
  this.tone(r?106:84,46,.173,r?.043:.026,.0,'sine',pan)
 }
 tick(p,n,s,sec){
  if(!this.ctx||!this.playing||sec<this.effectAt)return;
  this.effectAt=sec+.211;
  const water=Math.min(1,Math.max(0,1.-Math.min(Math.hypot(p[0]+151,p[1]-69),Math.hypot(Math.abs(p[0])-55,p[1]-14))/36));
  const cover=(Math.abs(p[0])>42&&Math.abs(p[0])<105&&p[1]>44.24&&p[1]<55.512&&p[2]<14.93)||(p[0]>287&&p[0]<321&&Math.abs(p[1])<18&&p[2]<6);
  this.underRoof=cover;this.snow=s;
  const a=(cover?.397:1)*(.763+.128*Math.sin(sec*1.111)+.09*Math.cos(sec*1.78));
  this.fade(this.wind.g.gain,a*(.094+.069*s),.46);
  this.fade(this.trees.g.gain,a*(.015+.016*(1.-s)),.39);
  this.fade(this.lake.g.gain,water*.041,.52);
  if(sec>this.nextBird&&this.on){
   this.nextBird=sec+5+Math.random()*11;
   if(n<.815&&s<.513&&!cover){
    const pan=(Math.random()-.5)*1.548;
    this.tone(1643,2799,.282,.012,0,'sine',pan);
    this.tone(2321,1877,.178,.009,.161,'sine',pan);
    this.tone(2607,2174,.297,.009,.47,'sine',pan)
   }
  }
 }
}
function frontView(time,aspect=16/9){
 const mobile=aspect<.81||window.innerWidth<=730&&aspect<=1.2;
 const short=Math.max(0,aspect-1.75);
 const h=mobile?6.769:4.523;
 const a=.342+.119*Math.cos(time*.148-.33),d=(mobile?25.11:20.67)+.526*Math.sin(time*.262);
 const p=[Math.sin(a)*d,-Math.cos(a)*d,h+.272*Math.sin(time*.317)];
 const fov=mobile?55:Math.min(86,54+17*short);
 const A=Math.tan(fov*PI/360)*Math.min(1,Math.pow(aspect/1.62,.7));
 const pitch=Math.atan2(5.31-p[2],d)-(mobile?Math.atan(A/aspect*.427):.0214);
 const cam=gaze(p,-a-(mobile?0:Math.atan(A*.43)),pitch,fov,-.0056);
 cam.focus=d;cam.aperture=.00193;
 return {cam,snow:1,night:.803+.016*Math.sin(time*.28),time:time+39,strength:1.215}
}
// The seven visits are optional. Their stamps and results live only in this tab.
class Walkabouts{
 quietTip(){el('playtip').style.opacity=0;this.tipUntil=-1}
 spot(){
  let w=this.world,p=(this.frame.eye||this.frame.cam).p,a=this.walker;
  if(!this.act&&!this.guide&&!this.race&&!this.photo){
   let nearest=null,min=1e4;
   for(let s of w.spots){
    if(s.fly&&!a.fly)continue;
    const d=Math.hypot(s.p[0]-p[0],s.p[1]-p[1],(s.p[2]-p[2])*1.62);
    if(d<min){nearest=s;min=d}
   }
   let key=nearest?.key;
   let story=this.key;
   if(!a.fly){
    const [x,y,z]=p;
    if(Math.abs(x)>43&&Math.abs(x)<104&&y>43.3&&y<55.7&&z>3.35&&min>3)key=x>0?(y<46.87?'balcony':'class'):'west';
    if(min<5.3&&w.spot[story]&&min+.5>=V.len(V.sub(w.spot[story].p,p)))key=story;
   }
   this.key=key||'balcony';
   this.locationName=min>32?(a.fly?'汤逊湖校区上空':'校园漫步'):niceName(this.key,w);
   if(!a.fly&&p[2]>3.6&&['balcony','west','stairs'].includes(this.key)){
    let floor=clamp(Math.round((p[2]-1.65)/3.73)+1,1,4);
    this.locationName=(p[0]<0?'四号楼':'一号楼')+' · '+['一','二','三','四'][floor-1]+'楼'+(this.key==='stairs'?'楼梯':'')
   }
  }
  const label=this.guide?this.guide.entry[1]:this.act?this.act.at:this.locationName;
  if(el('place').textContent!==label)el('place').textContent=label||'校园';
  let mode=this.guide?'带路':this.act?'停留':a.fly?'飞行':'漫步';
  if(el('mode').textContent!==mode)el('mode').textContent=mode;
  el('bearing').style.transform='rotate('+(-facing(this.frame.cam)[0])+'rad)';
  this.cue=null;
  if(!this.act&&!this.guide&&!this.race&&!a.fly&&!this.photo){
   let near=Infinity;
   for(let b of this.visits){
    const d=Math.hypot(b.p[0]-p[0],b.p[1]-p[1]);
    if(d>=near||Math.abs(p[2]-b.p[2])>1.41||d>b.range)continue;
    this.cue=b;near=d
   }
  }
  el('act').hidden=!this.cue;
  if(this.cue&&$('#act span').textContent!==this.cue.what)$('#act span').textContent=this.cue.what;
  this.syncHUD();
 }
 arrivals(){
  let map={red:14.56,bell:3.09,seat:3.91,meal:8.75,race:6.7,night:8.41,ripple:4.2};
  let visits=[];
  for(const b of AROUND){
   let sources=this.world.act.filter(z=>z[0]===b.id);
   if(!sources.length)sources=[[b.id,...this.world.spot[b.key].p]];
   for(let z of sources){
    const sail=b.id==='seat'&&z[2]<47;
    visits.push({...b,at:sail?'白帆水榭':b.at,what:sail?'在水榭坐坐':b.what,p:z.slice(1,4),sail,range:map[b.id]})
   }
  }
  this.visits=visits;
 }
 stamp(a){this.recordStop(a)}
 teleport(key,keep=false){
  if(!this.world.spot[key])return;
  if(this.panel)closeSheet(this);
  this.clearVisits();this.hide(false);this.input.clear(true);
  this.walker.go(this.arrivePoint(key));this.key=key;this.resetFollow();this.updateFlight();
  this.frame={cam:this.walker.view(),time:this.time,snow:this.snow,night:this.night};this.spot();this.quietTip();
  if(!keep)this.reveal(.58,372);
  this.sound.fx('书',.421);this.fresh=true;
 }
 updateFlight(){
  let v=this.walker.fly;document.body.classList.toggle('air',v);
  $('#flight span').textContent=v?'落地':'飞行';
  setIcon($('#flight i'),v?'pin':'fly');
  el('flight').title=v?'落地 R':'飞行 R'
 }
 changeMode(){
  this.clearVisits();this.input.clear(true);this.quietTip();
  this.walker.changeMode();this.updateFlight();
  this.reveal(.27,213);
  if(this.walker.fly)this.message(this.touch?'按右边的箭头升降':'E 上升，Q 下降，按 R 落地',2550)
 }
 clearVisits(){
  if(this.act)this.endAction(false);
  if(this.guide)this.endRoute();
  if(this.race)this.endRun(false);
 }
 direct(i,full=false,speed=1,cut=true){
  if(this.panel)closeSheet(this);
  this.clearVisits();this.input.clear(true);this.hide(false);this.quietTip();
  this.guide=new GuideWalk(i,this.walker,this.foot);this.resetFollow();
  this.key=WALKS[i][2];this.chain=full;this.guide.speed=speed;
  this.updateFlight();
  document.body.classList.add('guiding');el('guide').hidden=false;
  el('trackname').textContent=(full?(i+1)+'/5  ':'')+WALKS[i][1];
  el('guidePlay').textContent='暂停';el('guideSpeed').textContent=speed+' ×';
  el('guideNext').textContent=full&&i===4?'到亭子':full?'下一段':'到终点';
  if(cut)this.reveal(.57,401);
  this.fresh=true
 }
 pauseRoute(){
  let g=this.guide;if(!g)return;
  g.paused=!g.paused;el('guidePlay').textContent=g.paused?'继续':'暂停'
 }
 routeSpeed(){
  let g=this.guide;if(!g)return;
  g.speed=({1:1.6,1.6:2.5,2.5:.72,.72:1})[g.speed]||1;
  el('guideSpeed').textContent=g.speed+' ×'
 }
 nextRoute(skip=true){
  const guide=this.guide;if(!guide)return;
  const a=guide.i;
  if(this.chain&&a<4){this.direct(a+1,true,guide.speed,skip);return}
  if(skip){
   const last=guide.entry[3];
   if(last)this.walker.go(this.arrivePoint(last));
   else{const p=guide.sample(guide.distance);p[2]+=HEAD;this.walker.go(gaze(p,0,0))}
   this.reveal(.46,311)
  }
  this.key=guide.entry[3]||'west';this.endRoute();
  if(guide.entry[3])this.walker.go(this.arrivePoint(guide.entry[3]));
  this.resetFollow();this.saveHere()
 }
 endRoute(){
  this.guide=null;this.chain=false;document.body.classList.remove('guiding');el('guide').hidden=true;
  this.walker.stop();this.input.clear()
 }
 updateRoute(dt){
  const guide=this.guide;let cam=guide.update(dt);
  el('remaining').textContent=Math.ceil(guide.distance-guide.m)+' 米';
  el('line').style.width=(guide.m/guide.distance*100)+'%';
  if(guide.done)this.nextRoute(false);
  return cam
 }
 action(){
  let a=this.cue;if(!a||this.panel||this.act||this.guide||this.photo||this.race)return;
  this.input.clear(true);this.quietTip();
  let w=this.world;
  if(a.id==='race'){
   this.race=new TrackRun(this.film);this.race.visit=a;
   el('run').hidden=false;document.body.classList.add('running');
   el('stride').innerHTML=ico('run')+'<span>按节奏点按加速</span><kbd>空格</kbd>';
   this.reveal(.47,318);return
  }
  el('toast').classList.remove('on');this.act={...a,t:0,x:0,y:0,first:this.frame.cam,done:false};
  document.body.classList.add('actlive');el('leave').hidden=false;
  let caption={seat:'起身',night:'继续走',red:'回到广场',meal:'吃好了',bell:'放下返校卡',ripple:'回到栏杆边'};
  $('#leave span').textContent=caption[a.id]||'返回';
  if(a.id==='bell'){this.sound.chair();this.sound.fx('书',.66);this.sound.fx('铃',.89,.44)}
  if(a.id==='meal'){this.sound.cafe()}
  if(a.id==='ripple')this.lakeside();
  if(a.id==='seat'&&!a.sail)this.takeSeat();if(a.id==='night'||a.id==='seat'){
   if(this.night<.83)this.setWeather(this.snow<.32?3:2,3.27);
   this.sound.fx(a.id==='seat'?'重逢':'灯',.618,.941)
  }
  this.reveal(.614,357)
 }
 endAction(veil=true){
  if(!this.act)return;
  this.act=null;document.body.classList.remove("byLake","benchView");el('leave').hidden=true;document.body.classList.remove('actlive');
  if(veil)this.reveal(.42,286);
  this.input.clear();this.fresh=true
 }
 visit(q,dt){
  let a=this.act,w=this.world;
  let t=a.t+=dt,c;
  const f=(p,at,fov)=>({p,at,fov});
  if(a.id==='bell'){
   let [p,at]=w.params.ticket;
   c=f(V.add(p,[-.052+.066*smooth(t/2),-.048,Math.sin(t*1.22)*.007]),at,50-.4*Math.sin(t))
  }else if(a.id==='red'){
   let u=clamp(t/11),k=.038+TAU*(u-.083*Math.sin(u*TAU)),r=16.71+2.32*Math.cos(k);
   c=f([r*Math.sin(k),-r*Math.cos(k),4.4+4.68*Math.sin(k*.5)**2],[0,0,5.453],54)
  }else if(a.id==='ripple'){
   let u=smooth((t-.1)/.74),v=0;
   c=f([-143.84-.382*u,64.17+.034*u,1.661-.25*u],V.mix(w.params.ripple,[-164.4,73.7,2.05],v),66-u*11+17*v)
  }else if(a.id==='meal'){
   c=this.service(q,t);
  }else if(a.id==='seat'){
   let [p,at]=a.sail?[w.spot.sail.p.slice(),w.spot.sail.at]:w.params.rest;
   c=a.sail?f([p[0],p[1],p[2]+.23*(1-smooth(t/1.116))],at,71):this.restAngle(a);
  }else if(a.id==='night'){
   q.lightTime=t;let p=w.spot.dorm.p;
   c=f(p,V.add(w.spot.dorm.at,[0,0,3.41*smooth(t/2.38)]),70)
  }
  if(c){
   const [y,p]=facing(c);
   q.cam=gaze(c.p,y+a.x,clamp(p+a.y,-1.36,1.38),c.fov);
  }
  if(a.id==='ripple')this.waterPlay(q,t);
  if(!a.done&&t>=({ripple:99999,bell:1.26,red:1.14,night:2.63,seat:2.51,meal:1.82})[a.id]){
   a.done=true;this.stamp(a)
  }
  
 }
 stride(){if(this.race?.finished)this.endRun();else this.race?.tap()}
 updateRace(dt){
  let r=this.race;r.tick(dt,this.sound);
  el('lap').textContent=Math.round(r.m);el('clock').textContent=clockText(Math.max(0,r.time));
  el('runline').style.width=100*r.m/r.length+'%';
  const n=r.time<0?Math.ceil(-r.time):r.time<.61?'跑':r.finished?'到终点了':'';
  if(el('goSignal').textContent!==String(n))el('goSignal').textContent=n;
  if(r.finished&&!r.won){
   r.won=true;this.sound.breath();this.best=Math.min(r.time,this.best||Infinity);
   this.stamp(r.visit);
   el('stride').innerHTML=ico('back')+'<span>回到场边</span>'
  }
  return r.cam
 }
 endRun(veil=true){
  if(!this.race)return;
  el('run').hidden=true;document.body.classList.remove('running');this.race=null;
  if(veil)this.reveal(.54,376);this.input.clear()
 }
}
// Built-in map in local metre coordinates. The viewport is independent of the
// 3D renderer and the player only moves after confirming a destination.
const creditLink='<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap contributors · ODbL</a>';
const qualityNames=['省电','自动','高清','精细'];
function openSheet(g,page,html){
 if(g.panel)g.finishSheet?.();
 const m=el('overlay');
 if(m.hidden)g.lastFocus=document.activeElement;
 g.input.clear(true);g.quietTip();g.panel=page;document.body.dataset.sheet=page;el('toast').classList.remove('on');
 for(const k of ['intro','movieUI','walkUI','common'])el(k).inert=true;
 
 el('panel').className=page;el('inside').innerHTML=html;
 m.hidden=false;el('inside').scrollTop=0;
 el('close').focus({preventScroll:true})
}
function closeSheet(g){
 g.finishSheet?.();
 for(const k of ['intro','movieUI','walkUI','common'])el(k).inert=false;
 
 g.panel='';delete document.body.dataset.sheet;g.refreshMap=null;el('overlay').hidden=true;el('inside').replaceChildren();
 g.input.clear();g.lastFocus?.focus?.({preventScroll:true});g.lastFocus=null;g.fresh=true;
}
function chooseOnMap(g){
 let w=g.world,k=g.key||'balcony';
 const seen=new Set(),entries=LIST.map(([area,...keys])=>'<p>'+area+'</p>'+keys.filter(id=>!seen.has(id)).map(id=>{
  seen.add(id);
  return '<button data-place="'+id+'"><img draggable="false" alt="" src="a/t/'+id+'.webp"><span>'+niceName(id,w)+'</span>'+icon('go')+'</button>'
 }).join('')).join('');
 const major=['balcony','hua','pavilion','gate','field','art','meal','dorm','library'];
 const anchors=['hua','balcony','pavilion','gate','field','art','dorm','meal','office','library','ball','west','science','boya','gym','stand','dial','sail','earth','path','arch','pool','behind','plaza','east','sign','walkin','avenue','court','goal','stairs','couplet','lunch','focus','class'];
 let positions=anchors.map(id=>{
  const a=id==='hua'?[0,0]:id==='gate'?[0,-108.92]:w.spot[id].p;
  return {id,x:(a[0]+299)*2,y:(308-a[1])*2,cap:({balcony:'一号楼',west:'四号楼',court:'小广场',focus:'栏杆',stairs:'楼梯间',east:'湖边',behind:'文化墙',boya:'博雅湖'})[id]||niceName(id,w)}
 });
 let pins=positions.map((v,i)=>'<button class="mpin" data-key="'+v.id+'" '+(major.includes(v.id)?'data-major':'')+' aria-label="'+v.cap+'"><em>'+v.cap+'</em></button>').join('');
 openSheet(g,'map','<div class="atlas"><section class="maplist"><header><h2 id="panelTitle">校园地图</h2><p class="tip"><button id="seeAtlas" class="atlasLink">晴雪对照 · 看全校鸟瞰 ↗</button></p></header><div id="places">'+entries+'</div></section><div id="mapSpace"><div id="mapPaper">'+pins+'<div id="mapPlayer">'+ico('compass')+'</div></div><div id="mapScale"><button id="zoomin" title="放大" aria-label="放大">'+icon('plus')+'</button><button id="zoomout" title="缩小" aria-label="缩小">'+icon('minus')+'</button><button id="zero" title="全校" aria-label="查看全校">'+icon('zoom')+'</button></div><div id="mapPreview"><div><b></b><p></p></div><button id="goto" class="solid">到这里'+ico('go')+'</button></div><div id="mapCredit">'+creditLink+'</div></div></div>');
 let z=0,x=0,y=0,W,H,floor,lastDrag=-300;
 const box=el('mapSpace'),paper=el('mapPaper'),arrow=el('mapPlayer');
 const eye=g.frame.eye||g.frame.cam;
 const pinBtns=$$('.mpin'),places=$$('#places button');
 const placePositions=Object.fromEntries(positions.map(v=>[v.id,v]));
 const jump=()=>g.toAtlas();
 el('seeAtlas').onclick=jump;
 const top=document.createElement('button');top.className='quickCompare';top.innerHTML=ico('map')+'晴雪对照';top.onclick=jump;el('mapSpace').append(top);
 function show(){
  const size=1540*z,high=1168*z;
  x=clamp(x,Math.min((W-size)/2,W-size-12),Math.max((W-size)/2,12));
  y=clamp(y,Math.min((H-high)/2,H-high-105),Math.max((H-high)/2,35));
  Object.assign(paper.style,{width:size+'px',height:high+'px',transform:'translate('+x+'px,'+y+'px)'});
  let [yaw]=facing(eye),px=(eye.p[0]+299)*2*z,py=(308-eye.p[1])*2*z;
  arrow.style.transform='translate('+(px-13)+'px,'+(py-13)+'px) rotate('+yaw+'rad)';
  let placed=[];
  const order=positions.map((_,i)=>i).sort((a,b)=>(positions[b].id===k)-(positions[a].id===k));
  for(let i of order){
   let {x:u,y:v,id,cap}=positions[i],btn=pinBtns[i],w0=cap.length*6.85+13;
   let cx=u*z,cy=v*z,selected=id===k;
   let hit=placed.some(([a,b,c])=>Math.abs(cx-a)<w0+c&&Math.abs(cy-b)<43);
   if(hit&&!selected||!selected&&z<.42&&!major.includes(id)&&!['office','ball','goal'].includes(id)){btn.hidden=true;continue}
   btn.hidden=false;btn.style.left=cx+'px';btn.style.top=cy+'px';
   btn.dataset.current=String(selected);
   placed.push([cx,cy,w0]);

  }
 }
 function reset(){
  W=box.clientWidth;H=box.clientHeight;
  floor=Math.min((W-9)/1494,(H-80)/1102);
  z=Math.max(.21,floor);x=W/2-749*z;y=(H-59)/2-512*z;
  show()
 }
 function zoom(by,cx=W/2,cy=H*.42){
  const old=z;z=clamp(z*by,Math.max(.21,floor),5.7);
  x=cx-(cx-x)*z/old;y=cy-(cy-y)*z/old;show()
 }
 function select(id,center=false,scroll=false){
  k=id;
  for(const b of places)b.dataset.selected=String(b.dataset.place===id);
  $('#mapPreview b').textContent=niceName(k,w);
  $('#mapPreview p').textContent=HINTS[k]||(w.spot[id].fly?'到这里后可自由飞行。':'到了以后，拖动画面看四周。');
  el('goto').setAttribute('aria-label','到这里 · '+niceName(id,w));
  if(center){
   const a=placePositions[k];
   if(a){z=clamp(z,Math.max(.5,floor),4);
    x=W/2-a.x*z;y=H*.412-a.y*z;
   }else reset();
  }
  if(scroll)places.find(b=>b.dataset.place===id)?.scrollIntoView({block:'nearest'});
  show()
 }
 el('goto').onclick=()=>g.teleport(k);
 for(let b of places)b.onclick=()=>select(b.dataset.place,true);
 for(let b of pinBtns)b.onclick=()=>{if(performance.now()-lastDrag>241)select(b.dataset.key,false,true)};
 el('zoomin').onclick=()=>zoom(1.58);
 el('zoomout').onclick=()=>zoom(.6329);
 el('zero').onclick=reset;g.refreshMap=reset;
 box.onwheel=e=>{
  e.preventDefault();let r=box.getBoundingClientRect();
  zoom(Math.exp(-clamp(e.deltaY,-135,135)*.0038),e.clientX-r.left,e.clientY-r.top)
 };
 let touching=new Map(),travel=0;
 function dist(){let [a,b]=[...touching.values()];return Math.hypot(a.x-b.x,a.y-b.y)}
 box.onpointerdown=e=>{
  if(e.target.closest('#mapScale,#mapPreview,#mapCredit'))return;
  if(!touching.size)travel=0;
  touching.set(e.pointerId,{x:e.clientX,y:e.clientY});
  (e.target.closest('button')||box).setPointerCapture(e.pointerId)
 };
 box.onpointermove=e=>{
  let b=touching.get(e.pointerId);if(!b)return;
  let more=touching.size===2,sep=more?dist():1;
  let dx=e.clientX-b.x,dy=e.clientY-b.y;
  travel+=Math.hypot(dx,dy);b.x=e.clientX;b.y=e.clientY;
  if(more&&sep>5){
   let r=box.getBoundingClientRect(),[l,m]=[...touching.values()];
   zoom(dist()/sep,(l.x+m.x)*.5-r.left,(l.y+m.y)*.5-r.top)
  }else if(travel>4){x+=dx;y+=dy;show()}
 };
 box.onpointercancel=box.onpointerup=box.onlostpointercapture=e=>{
  if(touching.delete(e.pointerId)&&travel>9)lastDrag=performance.now()
 };
 reset();select(k);g.connectMap();
}
function guideSheet(g){
 let rows=WALKS.map(([id,label,a,b],i)=>{
  let data=ROUTES[id];
  let length=data.slice(1).reduce((d,v,j)=>d+Math.hypot(v[0]-data[j][0],v[1]-data[j][1]),0);
  return '<button class="rowbtn" data-path="'+i+'">'+ico('trail')+label+'<b>'+Math.round(length)+' 米</b>'+icon('go')+'</button>'
 }).join('');
 openSheet(g,'guide','<article><h2 id="panelTitle">带我走</h2><p class="tip">前五段连起来，刚好从教室走到知行亭。路上能转头、暂停，也能随时接着自己走。</p><div class="actions mainway"><button class="solid" id="allFive">'+ico('play')+'一路走到亭子</button></div>'+rows+'</article>');
 for(const b of $$('[data-path]'))b.onclick=()=>g.direct(+b.dataset.path);
 el('allFive').onclick=()=>g.direct(0,true)
}
class Inputs{
 constructor(g){
  this.g=g;this.keys=new Set();this.drag=null;this.stick=null;this.touchButtons={};this.joy=[0,0];
  const canvas=el('view');
  const bind=(id,fn)=>{el(id).onclick=e=>{e.currentTarget.blur();fn(e)}};
  document.addEventListener('click',e=>{if(e.target.closest('button')&&g.ready&&!['start','straight','stride','snap','act','mute','jump9'].includes(e.target.closest('button').id))g.sound.click()},true);
  window.addEventListener('pointerdown',e=>{
   if(e.pointerType==='touch'&&!g.touch)g.touchLayout(true);
   if(g.ready&&g.sound.on&&g.sound.ctx?.state!=='running')g.sound.init();
   if(['film','tour'].includes(g.page))g.wake()
  },true);
  window.addEventListener('pointermove',e=>{if(['film','tour'].includes(g.page))g.wake()});
  window.addEventListener('keydown',e=>this.key(e));
  window.addEventListener('keyup',e=>{this.keys.delete(e.code);g.extra?.keyup?.(e)});
  window.addEventListener('blur',()=>{this.clear();g.extra?.reset?.()});
  document.addEventListener('visibilitychange',()=>{
   if(document.hidden){
    this.clear(true);g.extra?.reset?.();
    if(g.page==='film'&&!g.paused)g.hold();
    g.sound.ctx?.suspend().catch(()=>{})
   }else{
    if(g.sound.on)g.sound.ctx?.resume().catch(()=>{});
    g.fresh=true
   }
  });
  let landscape10=innerWidth>innerHeight;
  window.addEventListener('resize',()=>{
   const wide=innerWidth>innerHeight;
   if(wide!==landscape10&&g.touch){
    this.clear(true);g.coachLast7='';g.coachAt7=0;
    requestAnimationFrame(()=>{g.sizeSoon=true;g.refreshMap?.();if(g.page==='play')g.hintNext7?.()})
   }
   landscape10=wide;g.sizeSoon=true;g.refreshMap?.();g.fresh=true
  });
  document.addEventListener('fullscreenchange',()=>{
   const is=!!document.fullscreenElement;
   setIcon($('#wide i'),is?'small':'full');el('wide').title=is?'退出全屏 F':'全屏 F';
   el('wide').setAttribute('aria-label',el('wide').title)
  });
  canvas.onpointerdown=e=>{
   if(!g.ready||g.page!=='play'||g.race||g.panel||e.button!==0||this.drag||document.pointerLockElement)return;
   this.drag={id:e.pointerId,x:e.clientX,y:e.clientY,len:0};
   canvas.setPointerCapture(e.pointerId)
  };
  canvas.onpointermove=e=>{
   let a=this.drag;
   if(!a||a.id!==e.pointerId||g.panel||g.page!=='play'||document.pointerLockElement)return;
   let x=e.clientX-a.x,y=e.clientY-a.y;a.x=e.clientX;a.y=e.clientY;
   a.len+=Math.hypot(x,y);
   let k=clamp(2.04/Math.max(390,Math.min(innerWidth,innerHeight)),.00172,.00547);
   if(e.pointerType==='touch'&&!g.walker?.fly&&!g.act&&!g.guide&&!g.currentPlay7){
    const d=Math.hypot(x,y),scale=d?clamp((a.len-3)/d):0;
    const wide=innerWidth>innerHeight;
    this.panX10=(this.panX10||0)+x*k*scale*(wide?.74:.81);
    this.panY10=(this.panY10||0)-y*k*scale*(wide?.55:.655);
    return
   }
   if(e.pointerType!=='mouse')k*=1.18;
   g.turn(x*k,-y*k)
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
   if(this.drag&&this.drag.id===e.pointerId){
    if(e.type==='pointerup'&&this.drag.len<6){if(g.clean)g.hide(false);else g.touchScene(e)}
    this.drag=null
   }
  };
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.ondblclick=()=>{
   if(g.page==='play'&&!g.panel&&!g.touch&&!g.race&&!g.act&&!g.photo&&canvas.requestPointerLock&&!document.pointerLockElement){
    try{canvas.requestPointerLock()?.catch(()=>{})}catch{}
   }
  };
  document.onpointerlockerror=()=>g.message('按住鼠标左键也可以转头');
  document.addEventListener('mousemove',e=>{
   if(document.pointerLockElement===canvas&&g.page==='play'&&!g.panel)g.turn(.00246*e.movementX,-.00246*e.movementY)
  });
  document.addEventListener('pointerlockchange',()=>{
   this.drag=null;if(!document.pointerLockElement)this.unlock=performance.now();else g.message('按 Esc 释放鼠标')
  });
  canvas.onwheel=e=>{
   if(g.page!=='play'||g.panel||g.race)return;
   e.preventDefault();
   if(g.photo)g.zoom(g.lens*Math.exp(-.00189*clamp(e.deltaY,-154,154)));
   else if(g.walker.fly)g.flyScroll=clamp(g.flyScroll-e.deltaY*.197,-84,84)
  };
  let stick=el('stick');
  const push=e=>{
   if(this.stick!==e.pointerId)return;
   let r=stick.getBoundingClientRect();
   let x=e.clientX-r.left-r.width*.5,y=e.clientY-r.top-r.height*.5;
   let h=r.width*.327,k=Math.max(h,Math.hypot(x,y));this.joy=[x/k,-y/k];
   if(g.touch&&!g.walker?.fly){
    const mag=Math.hypot(...this.joy),amount=clamp((mag-.085)/.915);
    this.running10=mag>=(this.running10?.8:.96);
    const speed=this.running10?(.88+.12*amount):amount;
    const scale=mag>0?speed/mag:0;
    this.joy=[this.joy[0]*scale,this.joy[1]*scale]
   }
   $('#stick div').style.transform='translate('+x*h/k+'px,'+y*h/k+'px)';
  };
  stick.onpointerdown=e=>{if(this.stick!==null)return;e.preventDefault();stick.setPointerCapture(e.pointerId);this.stick=e.pointerId;push(e)};
  stick.onpointermove=push;
  stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{if(e.pointerId===this.stick)this.center()};
  for(const id of ['up','down','rush']){
   let b=el(id);
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.touchButtons[id]=true;b.classList.add('active')};
   b.onpointercancel=b.onpointerup=b.onlostpointercapture=()=>{delete this.touchButtons[id];b.classList.remove('active')}
  }
  bind('start',()=>g.beginVisit());
  bind('skip',()=>g.enter());bind('hold',()=>g.hold());
  el('movie').onclick=()=>{if(!g.touch)g.hold();else g.wake()};
  bind('wide',()=>g.full());bind('mute',()=>g.setSound(!g.sound.on));
  bind('info',()=>infoSheet(g));bind('under',()=>closeSheet(g));bind('close',()=>closeSheet(g));
  bind('menu',()=>menuSheet(g));
  bind('atlas',()=>chooseOnMap(g));bind('openmap',()=>g.missionList());
  bind('guidePlay',()=>g.pauseRoute());bind('guideSpeed',()=>g.routeSpeed());bind('guideEnd',()=>g.endRoute());bind('guideNext',()=>g.nextRoute());
  bind('act',()=>g.action());bind('leave',()=>g.endAction());
  bind('stride',()=>g.stride());bind('endRun',()=>g.endRun());
  el('retry').onclick=()=>location.reload()
 }
 center(){this.running10=false;this.stick=null;this.joy=[0,0];$('#stick div').style.transform=''}
 clear(lock=false){
  this.keys.clear();this.drag=null;this.panX10=this.panY10=0;this.center();this.touchButtons={};
  for(const b of $$('.touchball'))b.classList.remove('active');
  this.g.walker?.stop();this.g.flyScroll=0;
  if(lock&&document.pointerLockElement)document.exitPointerLock()
 }
 key(e){
  const g=this.g,k=e.code;
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(g.panel){
   if(e.isComposing||e.keyCode===229)return;
   if(k==='Escape'){e.preventDefault();closeSheet(g);return}
   if(k==='Tab'){
    const focus=$$('#panel button:not([hidden]):not(:disabled),#panel a,#panel select,#panel input').filter(v=>v.getClientRects().length);
    if(document.activeElement===focus.at(-1)&&!e.shiftKey){e.preventDefault();focus[0].focus()}
    else if(document.activeElement===focus[0]&&e.shiftKey){e.preventDefault();focus.at(-1).focus()}
   }
   if(shouldType(e))return;
   if(({map:'KeyM',guide:'KeyG',passport:'KeyB',about:'KeyH'})[g.panel]===k&&!e.repeat)closeSheet(g);
   return
  }
  if(g.page==='home'&&!g.panel&&!e.repeat&&['Enter','Space'].includes(k)&&!e.target.closest?.('button,a')){e.preventDefault();g.beginVisit();return}
  if(!g.ready)return;
  if(g.welcome)return;
  if(g.extra?.key?.(e))return;
  if(shouldType(e)&&k!=='Escape'&&k!=='KeyP'&&k!=='Space')return;
  if(e.target.closest?.('button,a')&&['Enter','Space'].includes(k))return;
  if(k==='Escape'&&performance.now()-(this.unlock??-1000)<170)return;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(k)||k==='Tab'&&g.page==='play')e.preventDefault();
  if(e.repeat)return;
  if(k==='KeyV'){g.setSound(!g.sound.on);return}
  if(k==='KeyF'){g.full();return}
  if(g.page==='tour'){
   g.wake();if(k==='Enter')g.pickUp();else if(k==='Escape')g.home();else if(k==='Space')g.exhibit.playPause();return
  }
  if(g.page==='film'){
   g.wake();
   if(k==='Escape'&&g.series){g.home();return}
   if(k==='Space'||k==='KeyK')g.hold();else if(['Escape','Enter','KeyS'].includes(k))g.enter();return
  }
  if(g.page==='home'){
   if(k==='Enter'||k==='Space')g.beginVisit();return
  }
  if(g.page!=='play')return;
  if(g.race){
   if(k==='Escape')g.endRun();
   else if(k==='Space'||k==='Enter')g.stride();
   return
  }
  if(k==='Escape'){
   if(g.clean)g.hide(false);
   else if(g.photo)g.camera(false);
   else if(g.act)g.endAction();
   else if(g.guide)g.endRoute();
   else menuSheet(g);return
  }
  if(k==='KeyT'){g.setWeather();return}
  if(k==='KeyP'){g.album();return}
  if(k==='Space'&&g.photo){g.snap();return}
  if(!g.photo){
   if(k==='Tab'){g.hide();return}
   if(k==='KeyM'){chooseOnMap(g);return}
   if(k==='KeyB'){g.missionList();return}
   if(k==='KeyH'){g.instructions();return}
   
   if(k==='KeyG'){g.missionList();return}
   if(k==='KeyR'){g.changeMode();return}
   if(k==='Space'&&g.guide){g.pauseRoute();return}
   if(k==='KeyE'&&!g.walker.fly){g.act?g.endAction():g.action();return}
   if(/^Digit[1-6]$/.test(k)){g.teleport(LIST[0][Number(k.at(-1))]);return}
  }
  if(['KeyW','KeyA','KeyS','KeyD','KeyE','KeyQ','ShiftLeft','ShiftRight','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','KeyC'].includes(k)){
   if(g.guide&&!g.photo&&/^Key[WASD]$/.test(k))g.endRoute();
   if(g.act&&!g.photo&&/^Key[WASD]$/.test(k))g.endAction();
   this.keys.add(k)
  }
 }
 read(dt){
  const has=k=>this.keys.has(k)?1:0;
  const t=this.touchButtons;
  if(this.panX10||this.panY10){
   const f=1-Math.exp(-dt*33);
   if(this.g.walker?.fly||this.g.panel||this.g.act||this.g.currentPlay7)this.panX10=this.panY10=0;
   else if(f>0){
    const x=this.panX10||0,y=this.panY10||0;
    const end=Math.abs(x)+Math.abs(y)<.00055;
    this.g.turn(end?x:x*f,end?y:y*f);
    this.panX10=end?0:x*(1-f);this.panY10=end?0:y*(1-f)
   }
  }
  const dx=(has('ArrowRight')-has('ArrowLeft'))*dt*1.58,dy=(has('ArrowUp')-has('ArrowDown'))*dt*1.12;
  if(dx||dy)this.g.turn(dx,dy);
  return {x:clamp(has('KeyD')-has('KeyA')+this.joy[0],-1,1),y:clamp(has('KeyW')-has('KeyS')+this.joy[1],-1,1),
   z:clamp(Math.max(has('KeyE'),has('Space'),t.up?1:0)-Math.max(has('KeyQ'),has('KeyC'),t.down?1:0),-1,1),
   run:!!(has('ShiftLeft')||has('ShiftRight')||t.rush||(this.stick!==null&&(this.g.touch&&!this.g.walker?.fly?this.running10:Math.hypot(...this.joy)>.976))),quiet:this.g.photo||this.g.lowMotion}
 }
}
class Campus extends Walkabouts{
 constructor(){
  super();
  this.time=0;this.ready=false;this.page='home';this.panel='';this.quality=1;
  this.sky=0;this.snow=1;this.night=0;this.turnRate=0;
  this.guide=null;this.act=null;this.race=null;this.photo=false;this.clean=false;
  this.flyScroll=0;this.key='balcony';this.stamps=new Set();
  this.auto=1;this.timer=0;this.judge=0;this.lastTick=0;this.paused=false;
  this.lowMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  icons();this.touchLayout(matchMedia('(pointer:coarse)').matches);
  el('plate').style.backgroundImage='url("'+COVER+'")';
  this.sound=new SoundHouse();this.foot=(...args)=>this.sound.step(...args);
  this.extra=null;
  this.input=new Inputs(this);
  let v=this.video=el('movie');this.clipPath=MOVIE;
  if(this.clipPath)el('movieLink').href=innerWidth/innerHeight<.83?'a/intro-port.mp4':this.clipPath;
  else el('movieLink').hidden=true;
  v.onended=()=>{if(this.page==='film'&&!this.live)this.endOfOpening()};
  v.onerror=()=>{if(this.page==='film')this.realtime()};
  v.onplaying=()=>{if(this.page==='film'&&!this.live)v.classList.add('show')};
  v.oncanplay=()=>{if(this.page==='film'&&!this.live)el('movie').classList.add('show')};
  this.draw=this.draw.bind(this);
  el('view').addEventListener('webglcontextlost',e=>{
   e.preventDefault();this.no3D()
  })
 }
 touchLayout(value){
  this.touch=!!value;document.body.classList.toggle('touch',this.touch)
 }
 async init(){
  try{
   el('loader').style.width='15%';
   if(new URLSearchParams(location.search).get("lite")==="1"||hasNoGraphics()){this.lowView=true;this.no3D();return}
   this.r=new CampusRenderer(el('view'));
   const gl=this.r.gl;
   this.weak=gl.getParameter(gl.MAX_TEXTURE_SIZE)<8192||(navigator.deviceMemory&&navigator.deviceMemory<=3);
   this.r.compact=this.touch||this.weak||/MicroMessenger/i.test(navigator.userAgent);const initialWorld=await this.r.init(label=>{
    el('loader').style.width=label.includes('窗')?'65%':'32%';
    el('loadtext').textContent=label
   });
   if(this.lightMode)return;this.world=initialWorld;this.walker=new Walker(this.world);this.film=filmmaking(this.world);this.upFilm=uprightFilm(this.film);this.arrivals();
   this.r.props=new ActionProps(this.r,{...campusDoorParts(),port:o=>foldedBoat(o,true),starboard:o=>foldedBoat(o,false),ticket:turnCard,lantern:o=>o.blob([0,0,0],[.049,.049,.073],'lamp',12)});clearWaterLane(this.world);this.ensureClass();
   this.auto=this.weak?.48:this.touch?.815:1;
   this.r.smooth=!this.weak;
   this.changeQuality(1);
   el('loader').style.width='88%';el('loadtext').textContent='正在落雪';
   
   this.frame=frontView(0,innerWidth/innerHeight);
   el('loader').style.width='100%';
   document.body.classList.add('loaded');
   
   this.ready=true;
   document.body.classList.add('ready');
   el('start').disabled=false;
   this.dispatch();
   this.wake();this.fresh=true;
   requestAnimationFrame(this.draw)
  }catch(e){if(!this.lightMode)this.failed(e)}
 }
 panorama(){
  if(this.extra)return;
  const k=this.key||'balcony',next='pano.html#look='+k+'&w='+this.sky;
  // A one-use, same-tab handoff between the 3D page and panorama.
  // Names, photos, notes and the two-person experience are never stored.
  try{
   sessionStorage.setItem('huayiWalk:'+location.pathname.replace(/[^/]*$/,''),JSON.stringify({earned:Array.from(this.stamps),time:this.best||0,at:Date.now(),sound:this.sound.on}))
  }catch{
   if(this.stamps.size){window.open(next,'_blank','noopener');return}
  }
  location.href=next
 }
 fromPanorama(){
  const params=new URLSearchParams(location.hash.slice(1));
  const k=params.get('look'),s=Number(params.get('w'));
  if(!this.world.spots.some(loc=>loc.key===k))return;
  try{
   const slot='huayiWalk:'+location.pathname.replace(/[^/]*$/,'');
   const data=JSON.parse(sessionStorage.getItem(slot)||'null');
   sessionStorage.removeItem(slot);
   if(data&&Date.now()-data.at<10800000&&Array.isArray(data.earned)){
    for(const a of AROUND)if(!a.sail&&data.earned.includes(a.id))this.stamps.add(a.id);
    if(data.time>0&&Number.isFinite(data.time))this.best=data.time;
    el('count').textContent=this.stamps.size+'/7';
    if(data.sound===false)this.setSound(false)
   }
  }catch{}
  this.enter(true);
  this.setWeather(Number.isInteger(s)&&s>=0&&s<4?s:0,0);
  this.teleport(k,true);
  this.message('已到'+niceName(k,this.world),1666)
 }
 failed(err){
  if(!this.ready&&!this.lightMode){console.warn('载入轻量全景',String(err));this.no3D();return}
  this.ready=false;this.broken=true;
  if(this.sound.ctx)this.sound.mix(0);
  console.error(err?.stack||String(err));this.video.pause();
  document.body.classList.add('fallback');
  el('noGL').hidden=false;
  el('why').textContent=typeof err==='string'?err:err?.message?.length<142?err.message:'网速慢或设备不支持三维画面时，也可以在全景里转头、切换天气和地点。'
 }
 mode(page){this.page=page;document.body.dataset.page=page}
 message(s,duration=1980){
  el('toast').textContent=s;el('toast').classList.add('on');
  clearTimeout(this.msg);this.msg=setTimeout(()=>el('toast').classList.remove('on'),duration)
 }
 reveal(depth=.47,dur=396){
  const node=el('curtain');node.getAnimations().forEach(a=>a.cancel());
  if(this.lowMotion||!node.animate)return;
  node.animate([{opacity:depth},{opacity:0}],{duration:dur,easing:'ease-out'})
 }
 hide(force){
  this.clean=force??!this.clean;
  document.body.classList.toggle('clean',this.clean);
  if(this.clean)this.message(this.touch?'轻点画面恢复界面':'按 Tab 或 Esc 恢复界面',1395)
 }
 async full(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   else if(document.documentElement.webkitRequestFullscreen)await document.documentElement.webkitRequestFullscreen();
   else this.message('浏览器不支持全屏，可以横过来看')
  }catch{this.message('可以用浏览器自己的全屏功能')}
 }
 setSound(value){
  this.sound.set(value);
  for(let m of [this.video,this.score])if(m)m.muted=!value;
  setIcon($('#mute i'),value?'audio':'quiet');el('mute').title=(value?'静音':'打开声音')+' V';
  el('mute').setAttribute('aria-label',el('mute').title)
 }
 setWeather(i=(this.sky+1)%4,speed=.99){
  let a=PRESETS[i];
  this.sky=i;
  this.weather={a:this.snow,b:this.night,t:0,duration:speed};
  if(speed<=0){this.snow=a.snow;this.night=a.night;this.weather=null}
  for(let v of $$('.weather i'))setIcon(v,a.id==='evening'?'night':a.id);
  $('#weather span').textContent=a.label;
  el('weather2').title=a.label+' · 切换天气';
  if(speed>0){
   this.sound.burst(a.night?1475:2371,.428,.096);
   this.sound.tone(429,a.snow?706:548,.401,.033,.084);
   if(this.photo)this.message(a.label,911)
  }
  this.fresh=true
 }
 stepWeather(dt){
  const w=this.weather;if(!w)return;
  const u=smooth((w.t+=dt)/w.duration),a=PRESETS[this.sky];
  this.snow=lerp(w.a,a.snow,u);this.night=lerp(w.b,a.night,u);if(u===1)this.weather=null
 }
 changeQuality(i){
  this.quality=i;
  this.timer=0;this.judge=0;
  if(i===1)this.auto=this.weak?.56:this.touch?.82:1;
  this.resize();this.fresh=true
 }
 resize(){
  this.sizeSoon=false;
  const aspect=innerWidth/Math.max(1,innerHeight);
  const level=this.quality;
  let bound=[920,1504*this.auto,1920,2560][level];
  let scale=Math.min(Math.min(2.2,devicePixelRatio),bound/Math.max(innerWidth,innerHeight),Math.sqrt((bound*bound*.661)/(Math.max(1,innerWidth*innerHeight))));
  let w=Math.max(2,Math.round(innerWidth*scale/2)*2),h=Math.max(2,Math.round(innerHeight*scale/2)*2);
  let q=[.66,(this.auto<.705||this.touch&&this.auto<.84)?.72:1,1.28,1.91][level];
  if(this.r.quality!==q)this.r.reset(q);
  this.r.size(w,h);
  this.judge=-12;this.timer=0
 }
 rate(dt){
  if(this.quality!==1||this.panel||!(['play','tour'].includes(this.page)||this.page==='film'&&this.live&&!this.paused)||this.photo||this.fresh||dt>.47)return;
  this.judge++;
  if(this.judge>0)this.timer+=dt;
  if(this.judge>=68||this.timer>3.38&&this.judge>10){
   const t=this.timer/this.judge;this.judge=0;this.timer=0;
   const min=this.weak?.407:.49;
   if(t>(this.touch?.040:.054)&&this.auto>min+.041){this.auto=Math.max(min,this.auto*.8);this.sizeSoon=true}
   if(t<(this.touch?.021:.0245)&&(!this.touch||(!this.escort8&&!this.jump9&&!this.input.drag&&this.input.stick===null&&!this.walker?.fly))&&this.auto<.986){this.auto=Math.min(1,this.auto*1.122);this.sizeSoon=true}
  }
 }
 home(){
  this.endFilm();this.exhibit=null;this.series=false;
  this.clearVisits();this.hide(false);this.input.clear(true);
  this.camera(false);this.mode('home');this.sound.mix(.061);this.particles?.();
  this.reveal(.58);this.fresh=true;
 }
 endOfOpening(){this.arriveWithFilm()}
 enter(same=false){
  if(!this.ready){this.earlyStart(same);return}
  el('goLoad').hidden=true;
  this.pending=false;this.onArrival=null;
  this.series=false;this.exhibit=null;
  this.input.clear(true);
  this.endFilm();this.mode('play');this.hide(false);
  if(this.sound.on)this.sound.init();this.sound.mix(1);
  this.walker.go(this.world.spot.gate);this.key='gate';this.updateFlight();
  this.setWeather(0,0);
  if(!same)this.reveal(.6,425);
  this.quietTip();
  
  this.arrival();this.frame=this.interactive(0);this.spot();this.fresh=true;
  this.r.draw(this.frame)
 }
 wake(){document.body.classList.remove('cinemahide');this.woke=performance.now()}
 filmStart(loop=false){
  if(this.page==='film')return;
  this.series=false;this.exhibit=null;$('#skip').innerHTML=(loop?'自己走':'跳过序章')+ico('next');
  this.hide(false);this.clearVisits();this.input.clear(true);
  if(this.sound.on)this.sound.init();this.sound.mix(0);
  el('goLoad').hidden=true;this.pending=false;this.mode('film');this.live=false;this.paused=false;
  this.pausing();this.wake();
  this.rolling=0;this.filmSince=performance.now();
  el('rolltitle').style.opacity=0;$('#rollbar span').style.width='0%';
  const v=this.video;v.muted=!this.sound.on;
  if(!this.clipPath){this.realtime();return}
  const portrait=innerWidth/innerHeight<.83;
  const url=portrait?'a/intro-port.mp4':this.clipPath;
  this.filmPortrait=portrait;v.dataset.format10=portrait?'tall':'wide';
  v.poster=portrait?'a/intro-port-in.jpg':'a/intro-land-in.jpg';
  if(v.getAttribute('src')!==url)v.src=url;
  if(v.error){this.realtime();return}
  try{v.currentTime=0;v.play().catch(()=>{if(!this.paused)this.realtime()})}catch{this.realtime()}
 }
 realtime(){
  if(this.page!=='film'||this.pending)return;
  this.enter(true)
 }
 pausing(){
  setIcon($('#hold i'),this.paused?'play':'hold');
  el('hold').setAttribute('aria-label',this.paused?'继续':'暂停')
 }
 hold(){
  this.paused=!this.paused;this.wake();this.pausing();
  const playing=this.live?this.score:this.video;
  if(this.paused)playing.pause();else{this.filmSince=performance.now();playing.play().catch(()=>this.realtime())}
 }
 endFilm(){
  this.video.pause();this.video.classList.remove('show');
  if(this.score)this.score.pause();this.live=false;this.paused=false;
  this.wake()
 }
 movieFrame(now,dt){
  if(!this.paused&&now-this.woke>2141)document.body.classList.add('cinemahide');
  if(this.live){
   if(!this.paused){
    this.rolling=(!this.score.paused&&this.score.currentTime>.001)?this.score.currentTime:this.rolling+dt;
    if(this.rolling>=CIN.duration-.01){this.endOfOpening();return null}
    const t=this.rolling;
    el('rolltitle').style.opacity=smooth((t-4.32)/.451)*(1-smooth((t-6.68)/.47));
   }
  }else{
   this.rolling=this.video.currentTime;
   
   if(!this.paused&&this.rolling<.02&&now-this.filmSince>6800)this.realtime()
  }
  $('#rollbar span').style.width=clamp(this.rolling/(this.live?CIN.duration:(this.video.duration||15)))*100+'%';
  return this.live&&(!this.paused||this.fresh)?(innerWidth/innerHeight<.83?this.upFilm:this.film).scene(this.rolling):null
 }
 turn(x,y){
  if(this.photo&&this.portrait!=null){this.aimPortrait(x,y);return}const k=this.photo?Math.min(1.36,28/this.lens):1;
  x*=k;y*=k;
  this.turnRate=1;
  if(this.guide)this.guide.turn(x,y);
  else if(this.act){this.act.x+=x;this.act.y=clamp(this.act.y+y,-1.31,1.31)}
  else this.walker.turn(x,y)
 }
 camera(on){if(on)this.album()}
 interactive(dt){
  this.stepWeather(dt);this.passTime(dt);
  const a=this.walker;
  let movement=this.welcome?{}:this.input.read(dt);this.climb7(dt);if(a.fly)movement=this.airMoves8?.(dt,movement)||movement;if(this.climbing7||this.currentPlay7?.lockMovement)movement={};
  let q={snow:this.snow,night:this.night,time:this.time+20,feet:a.steps,steps:a.stepCount,props:[]};
  let fast=0;
  if(this.race){q.cam=this.updateRace(dt);fast=1}
  else if(this.act)this.visit(q,this.photo?0:dt);
  else if(this.guide){q.cam=this.updateRoute(this.photo?0:dt);fast=!!this.guide&&!this.guide?.paused}
  else{
   if(this.stepWalk8?.(dt,movement)){q.cam=a.view();fast=!!this.escort8}else{
   if(a.fly&&Math.abs(this.flyScroll)>.052){
    let n=1-Math.exp(-dt*8);
    a.p[2]=clamp(a.p[2]+this.flyScroll*n,-1.495,245);
    this.flyScroll*=1-n
   }
   const lastGround=a.p.slice();fast=+(a.tick(dt,movement,this.foot)>.004);this.checkDoor?.(lastGround,dt);this.airPhysics8?.(dt,movement,lastGround);}
   q.cam=a.view()
  }
  
  
  this.turnRate=Math.max(0,this.turnRate-dt*6);
  this.afterJump9();this.follow(q,dt);this.jumpCamera9(q);this.environment7?.(q,dt);this.r.fast=(fast||this.turnRate>0)&&this.quality<=1&&!this.photo?1:0;
  return q
 }
 step(sec,now){
  if(this.sizeSoon)this.resize();
  if(this.panel||document.hidden||window.HYMemories?.active?.())return;
  let dt=this.fresh?0:Math.min(.106,sec);
  this.rate(sec);
  this.time+=dt;
  let q;this.r.fast=0;
  if(this.page==='film'){
   q=this.movieFrame(now,sec);
   if(!q)return
  }else if(this.page==='tour')q=this.exhibit.view(dt,now);
  else if(this.page==='play'){
   this.walker.steady10=this.touch||this.lowMotion;
   this.beforeJump9(dt);q=this.interactive(dt);
   this.frame=q;this.spot()
  }else if(this.page==='home')return;
  else q=this.page==='boats'?this.boatFrame(dt):null;
  if(!q)return;
  this.frame=q;
  this.r.draw(q);
  this.sound.tick(q.cam.p,q.night,q.snow,this.time);
  this.fresh=false
 }
 draw(now){
  if(this.broken)return;
  let elapsed=(now-(this.lastTick||now))*.001;
  if(!this.fresh&&this.page==='home'&&elapsed<.0304){requestAnimationFrame(this.draw);return}
  this.lastTick=now;
  try{this.step(elapsed,now)}
  catch(e){this.failed(e);return}
  requestAnimationFrame(this.draw)
 }
}

function hasNoGraphics(){
 try{const c=document.createElement('canvas'),test=c.getContext('webgl2',{antialias:false});if(!test)return true;test.getExtension('WEBGL_lose_context')?.loseContext();return false}catch{return true}
}
function viewURL(g,cam=g.frame.cam,sky=g.sky,key=g.key){
 const [y,p]=facing(cam),pack=[...cam.p,y,p,cam.fov,cam.roll||0,sky,+!!cam.fixH+2*(cam.fly||cam.p[2]>19.7||(cam===g.frame?.cam&&g.walker?.fly)?1:0)].map(x=>Math.round(x*10000)/10000).join(',');
 const data=btoa(key+'~'+pack).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
 return new URL('./?view='+data,location.href).href
}
function sharedView(){
 let raw=new URLSearchParams(location.search).get('view');
 if(!raw||raw.length>175)return null;
 if(!raw.includes('~')){try{raw=atob(raw.replaceAll('-','+').replaceAll('_','/'))}catch{return null}}
 const [key,values]=raw.split('~');if(!POSITIONS.some(t=>t.key===key)||!values)return null;
 let v=values.split(',');if(v.length!==9||!v.every(s=>s.length&&isFinite(+s)))return null;
 let [x,y,z,theta,tilt,f,roll,sky,h]=v.map(Number);
 if(x< -308||x>470||y< -330||y>330||z< -3||z>262||!Number.isInteger(sky)||sky<0||sky>3||f<5||f>135||Math.abs(tilt)>1.574||Math.abs(roll)>.8||!Number.isInteger(h)||h<0||h>3||Math.abs(theta)>6.4)return null;
 return {key,cam:{...gaze([x,y,z],theta,tilt,f,roll),fixH:!!(h&1),fly:!!(h&2)},sky}
}
function snowCurtain(g){
 if(g.lowMotion)return;
 const c=el('snowfall'),ctx=c.getContext('2d');if(!ctx)return;
 let particles=[],last=0,W=0,H=0,run=0;
 const render=ts=>{
  if(g.page!=='home'||g.broken){run=0;return}
  run=requestAnimationFrame(render);
  if(ts-last<32)return;
  const dt=Math.min((ts-last)*.001,.1);last=ts;
  if(W!==innerWidth||H!==innerHeight){
   W=c.width=innerWidth;H=c.height=innerHeight;
   const rand=seeded(12162026);
   particles=Array.from({length:Math.ceil(W*H/7500)},()=>[rand()*W,rand()*H,rand()**2,rand()*9])
  }
  for(let p of particles){
   p[0]=(p[0]+(7+8*Math.sin(ts*.00114+p[3])+p[2]*13)*dt+W)%W;
   p[1]=(p[1]+(13+p[2]*47)*dt)%H;
  }
  ctx.clearRect(0,0,W,H);ctx.fillStyle='#f1f5ff';
  for(let [x,y,r]of particles){ctx.globalAlpha=.18+.52*r;ctx.beginPath();ctx.arc(x,y,.44+r*1.45,0,TAU);ctx.fill()}
 };
 g.particles=()=>{if(!run)run=requestAnimationFrame(render)};g.particles()
}
Object.assign(Campus.prototype,{
 openSchool(){
  el('start').disabled=false;
  this.selfieInit?.();this.installVisit();
  snowCurtain(this);
  this.keepHUD();this.portrait=null;this.footTrace=new Trace();
  let activate=()=>this.keepHUD();
  for(const k of ['pointerdown','keydown','wheel','focusin','pointermove','visibilitychange'])window.addEventListener(k,activate,{passive:true,capture:true});
  if(sharedView()||new URLSearchParams(location.hash.slice(1)).has('look')){
   this.earlyStart(true,'正在回到校园')
  }
 },
 keepHUD(){
  this.whenActive=performance.now();if(this.dim){document.body.classList.remove('idle');this.dim=false}
 },
 passTime(dt){
  const now=performance.now();
  if(this.matchLens){
   const m=this.matchLens,ratio=smooth((now-m.at)/390);
   this.walker.fov=lerp(m.fov,66,ratio);
   if(ratio>=1)this.matchLens=null
  }
  if(this.shareHorizontal&&this.walker.still&&this.walker.place===this.sharedAnchor)this.walker.fov=this.shareHorizontal;
  else this.shareHorizontal=null;
  if(!this.photo&&!this.act&&!this.guide&&!this.walker.fly)this.footTrace.capture(this.time,this.walker.p,this.walker.yaw,this.walker.pitch);
  const still=!(this.panel||this.photo||this.race||this.act||this.guide||this.clean||this.input.drag||this.input.stick||this.input.keys.size||document.pointerLockElement);
  if(!still)this.keepHUD();
  else if(!this.dim&&now-this.whenActive>5200&&this.time>=this.tipUntil){
   this.dim=true;document.body.classList.add('idle')
  }
 },
 dispatch(){
  let v=sharedView(),opts=new URLSearchParams(location.hash.slice(1));
  this.restoreVisit();this.keepHUD();
  if(v){
   this.enter(true);this.jumpToView(v);
   this.hint('拖动画面，从这里接着走。',2440)
  }else if(this.world.spots.some(s=>s.key===opts.get('look')))this.fromPanorama();
  else if(this.pending)this.enter(this.pending.same);
  if(v||opts.has('look')){this.stripLocation();this.keepHUD()}
 },
 stripLocation(){try{history.replaceState(null,'',new URL('./',location.href).pathname)}catch{}},
 jumpToView({key,cam,sky}){
  this.clearVisits();this.input.clear(true);
  this.walker.go({...cam,key});if(Math.hypot(this.walker.p[0]-cam.p[0],this.walker.p[1]-cam.p[1])>.068)this.walker.go({...cam,key,fly:true});this.sharedAnchor=this.walker.place;this.key=key;this.updateFlight();this.setWeather(sky,0);
  if(cam.fixH){const r=innerWidth/innerHeight;
   this.shareHorizontal=2*Math.atan(Math.tan(cam.fov*PI/360)/Math.min(1,(r/1.62)**.7))*180/PI;
  }
  this.quietTip();this.frame=this.interactive(0);this.spot();this.fresh=true;this.r.draw(this.frame)
 },
 saveVisit(){
  try{sessionStorage.setItem('cx1.board',JSON.stringify({stamps:[...this.stamps],best:this.best||0,sound:!!this.sound.on,ts:Date.now()}))}catch{}
 },
 restoreVisit(){
  try{const prev=JSON.parse(sessionStorage.getItem('cx1.board')||'null');
   sessionStorage.removeItem('cx1.board');
   if(!prev||Date.now()-prev.ts>10800000)return;
   for(let a of AROUND)if(prev.stamps.includes(a.id))this.stamps.add(a.id);
   if(prev.best>0)this.best=prev.best;
   if(!prev.sound)this.setSound(false);
   el('count').textContent=this.stamps.size+'/7'
  }catch{}
 },
 toAtlas(){
  this.saveVisit();
  try{sessionStorage.setItem('cx1.here',viewURL(this))}catch{}
  location.assign('atlas.html#spot='+this.key+'&s='+(this.sky%2?1:0.52))
 },
 earlyStart(same,label){
  if(this.lowView){this.panoramaLite();return}
  this.pending={same};el('goLoad').hidden=false;
  el('liteNow').onclick=e=>{e.preventDefault();if(!this.ready){this.no3D();this.keepHUD()}};
  $('#goLoad b').textContent=label||'正在打开南门';
  if(this.page==='film')this.video.pause();
  if(this.sound.on&&navigator.userActivation?.isActive)this.sound.init()
 },
 no3D(){
  this.lowView=true;this.ready=false;this.broken=true;
  if(this.pending||this.page==='play'||this.live){this.panoramaLite();return}
  this.broken=false;
  
  el('start').disabled=false;
  el('playchoices').title='设备未开启三维加速，将以全景模式进校';
  document.body.classList.add('lite')
 },
 panoramaLite(){
  let v=sharedView(),f=new URLSearchParams(location.hash.slice(1)),k=v?.key||f.get('look')||this.key||'balcony';
  let target='pano.html?lite=1#look='+(POSITIONS.some(p=>p.key===k)?k:'balcony')+'&w='+(v?.sky??(Number(f.get('w'))||this.sky));
  if(v){const [y,p]=facing(v.cam);target+='&dir='+Math.round(y*180/PI*10)/10+'&elev='+Math.round(p*180/PI*10)/10}
  location.replace(target)
 },
 arriveWithFilm(){
  if(!this.ready){this.enter(true);return}
  const a=innerWidth/innerHeight,r=this.filmPortrait?9/16:16/9,ratio=x=>Math.min(1,(x/1.62)**.7);
  const first=Math.atan(Math.tan(33*d2r)*ratio(r)*Math.min(1,a/r)/ratio(a))*360/PI;
  if(!this.live&&!this.lowMotion)this.matchLens={at:performance.now(),fov:first};
  this.enter(true);this.keepHUD()
 },
 touchScene(e){
  if(this.panel||this.photo)return;
  if(this.act?.id==='ripple')this.splash?.(e.clientX,e.clientY)
 },

});
Object.assign(Campus.prototype,{
 takeSeat(){
  let a=this.act;
  a.row=clamp(Math.round((this.walker.p[1]-PAVILION.y)/3.241),-1,1);
  a.side=1;a.satAt=a.t;
  el('otherSeat').onclick=()=>{
   if(this.photo||this.panel||this.act!==a)return;
   a.side=-a.side;a.x=a.y=0;a.satAt=a.t;this.reveal(.497,298);this.sound.burst(169,.169,.077);
   $('#otherSeat span').textContent=a.side<0?'坐回湖边':'坐到对面'
  };
  $('#otherSeat span').textContent='坐到对面';
  document.body.classList.add('benchView')
 },
 restAngle(a){
  const {x,y}=PAVILION;
  const f=smooth((a.t-a.satAt)/.941),s=a.side,r=a.row*3.241;
  const p=[x+1.777*s,y+r+.039,1.859-.278*f];
  const look=s===1?[-149.156,66.225+r*.59,.669]:[-178.808,78.122+r*1.19,.852];
  return {p,at:look,fov:71}
 },
 service(q,t){
  const world=this.world;
  let come=smooth((t-.05)/1.277),u=smooth((t-.12)/2.167);
  let y=17.724-.303*come;
  let p=foodpoint(world,.294-.411*u,16.485+.36*u,2.649+.165*u);
  let at=foodpoint(world,0,y,2.424-.217*u);
  const tray=foodpoint(world,0,y,2.153);
  q.props.push(['bowl',tray,-1.8856,1]);q.tray=[tray[0],tray[1],tray[2]+.107,1];
  return {p,at,fov:(innerWidth<innerHeight?69:44)-8.32*u}
 }
});
Object.assign(SoundHouse.prototype,{
 cafe(){
  // Steel counter, tray runner, then the ceramic foot ring and chopsticks.
  this.burst(623,.548,.065,.086,-.24);
  this.burst(1872,.436,.036,.322,.101);
  this.burst(353,.361,.061,.664,.23);
  for(let [lag,g,pan]of [[.197,.419,-.52],[1.05,1,.164],[1.157,.383,.123]]){
   this.burst(520,.114,.167*g,lag,pan);
   for(let [hz,vol,dur]of [[397,.066,.127],[1789,.018,.46],[2522,.012,.267],[3513,.008,.213]]){
    this.tone(hz,hz*.998,dur,vol*g,lag,'sine',pan)
   }
  }
 },
 chair(){
  for(let [hz,delay,vol]of [[136,.68,.088],[294,.811,.074],[162,.921,.108]]){
   this.burst(hz,.312,vol,delay,-.48);
   this.tone(hz*1.4,hz,.207,.013,delay,'triangle',-.46)
  }
 },
 breath(){
  for(let t of [.187,1.226,2.389]){
   this.burst(1108,.54,.061,t);
   this.burst(829,.737,.046,t+.133);
   this.burst(570,.73,.039,t+.462)
  }
 }
});
// The visible splash is the ray intersection on the lake plane, in world metres.
Object.assign(Campus.prototype,{
 lakeside(){
  this.drops=[];this.act.keys=0;
  this.message('点一下湖面，投颗石子',5100);
  document.body.classList.add('byLake')
 },
 splash(x,y){
  let a=this.act;if(!a||a.id!=='ripple')return;
  const cam=camera(this.frame.cam,innerWidth,innerHeight),water=this.world.params.water;
  const ray=V.add(cam.dir,V.add(V.mul(cam.r,(2*x/innerWidth-1)*cam.A),V.mul(cam.u,(1-2*y/innerHeight)*cam.B)));
  const distance=(water-cam.p[2])/ray[2],target=V.add(cam.p,V.mul(ray,distance));
  if(!isFinite(distance)||distance<1.62||distance>20||!this.walker.nav.water.some(f=>f(target[0],target[1]))||this.walker.nav.deck.some(([f])=>f(...target))){
   this.message('往栏杆外的水面点一下',1360);return
  }
  target[2]+=.012;
  const start=V.add(cam.p,V.add(V.mul(cam.r,.259),V.mul(cam.dir,.51)));start[2]-=.171;
  this.drops.push({target,start,when:a.t,fly:clamp(.256+distance*.045,.35,.787),seed:765+37*a.keys++});
  this.drops=this.drops.slice(-4);this.sound.burst(856,.096,.111);
  clearTimeout(this.msg);el('toast').classList.remove('on')
 },
 waterPlay(q,t){
  let a=this.act;
  if(!this.drops?.length||!a)return;
  let rain=q.afterRain=new Float32Array(12),idx=0;
  for(let d of this.drops){
   if(t<d.when)continue;
   let age=t-d.when-d.fly,r=d.target;
   if(age<0){
    let u=clamp(1+age/d.fly),at=V.mix(d.start,r,u);at[2]+=u*(1-u)*3.24;
    q.props.push(['pebble',at,u*14,1.14]);continue
   }
   if(!d.hit){d.hit=true;this.sound.fx('水',.64);a.done=true;this.stamp(a)}
   if(age>=3.62)continue;
   let data=[r[0],r[1],.02+age*1.47,(1-smooth(age/3.62))*.994];
   if(!idx)q.rings=data;else rain.set(data,4*idx-4);idx++;
   if(age>.88)continue;
   let random=seeded(d.seed);
   for(let k=0;k<22;k++){
    let phi=k*2.4,del=age*(.29+random()*1.42),h=age*(1.93+random()*2.18-4.9*age);
    if(h<0)continue;
    q.props.push(['drop',[r[0]+del*Math.cos(phi),r[1]+del*Math.sin(phi),r[2]+h],phi,.91+.82*random()])
   }
  }
 }
});
const wxBrowser=/MicroMessenger/i.test(navigator.userAgent);
const typeSong='"Songti SC","STSong","SimSun","Noto Serif SC",serif';
const typeSans='"PingFang SC","Microsoft YaHei","Noto Sans SC",sans-serif';
const canvasOf=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);return c};
const picOf=url=>new Promise((yes,no)=>{let i=new Image();i.onload=()=>yes(i);i.onerror=no;i.src=url});
const pictureURL=c=>c.toDataURL('image/jpeg',.962);
const safeText=s=>String(s??'').replace(/[<>&"']/g,k=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'})[k]);
const iconLink='<i class="ico"><svg viewBox="0 0 24 24"><path d="M9 15l6-6M8.25 8.4l-4.19 4.2a5.22 5.22 0 1 0 7.38 7.39l4.19-4.2M8.31 8.39l4.23-4.24a5.22 5.22 0 1 1 7.39 7.39l-4.23 4.24"/></svg></i>';
function goDownload(src,title){
 const node=document.createElement('a');node.href=src;node.download=title;document.body.append(node);node.click();node.remove()
}
async function copyURL(text){
 try{await navigator.clipboard.writeText(text);return true}catch{}
 const t=document.createElement('textarea');t.value=text;t.style='position:fixed;left:-600px;top:0;font-size:16px;user-select:text';document.body.append(t);
 try{t.focus();t.select();t.setSelectionRange(0,text.length);return !!document.execCommand('copy')}catch{return false}finally{t.remove()}
}
function writeLabel(ctx,text,x,y,w,px,family=typeSong,bold=500,align='left'){
 ctx.font=bold+' '+px+'px '+family;let size=ctx.measureText(text).width;
 if(size>w){px*=w/size;ctx.font=bold+' '+px+'px '+family}
 ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(text,x,y,w)
}
Object.assign(Campus.prototype,{
 selfieInit(){
  this.modelNo=0;this.verse='';this.prescription=0;
  this.navy=new Image;this.navy.src='a/title-navy.png';
 },
 shareLink(href,ok,back,kind='view'){
  const wx=wxBrowser&&kind==='view',info=kind==='view'?'链接带上了当时的取景和天气，不含题字或人物。':'有链接的人都能打开邀请、看到你的留言。';
  openSheet(this,'shareLocal','<article><h2 id="panelTitle">'+(ok?'链接已复制':kind==='view'?'把这一眼发给同学':'邀请写好了')+'</h2><p>'+(ok?'回到微信，粘贴到聊天里就行。':'长按下方链接，复制到微信聊天里。')+'</p><textarea id="copyBox" rows="3" readonly aria-label="分享链接"></textarea><p class="tip">'+info+'</p><div class="actions"><button id="copyAgain" class="solid">复制链接</button><button id="shareBack">返回</button></div></article>');
  const box=el('copyBox');box.value=href;box.onfocus=()=>box.select();if(!ok){box.focus();box.select()}
  el('shareBack').onclick=back;
  el('copyAgain').onclick=async()=>{let result=await copyURL(href);if(!result){box.focus();box.select()}this.message(result?'已复制':'长按选中文字后复制',1741)}
 }
});
function inviteCode(href,size=504){
 const c=canvasOf(size,size),ctx=c.getContext('2d');
 const qr=qrcode(0,'M');qr.addData(href,'Byte');qr.make();
 const n=qr.getModuleCount(),r=Math.floor(size/(n+8)),gap=Math.floor((size-n*r)/2);
 ctx.fillStyle='#fff';ctx.fillRect(0,0,size,size);
 ctx.fillStyle='#132636';
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(qr.isDark(y,x))ctx.fillRect(gap+x*r,gap+y*r,r,r);
 return c
}
function invitePoster(game,draft,href,photo){
 const canvas=canvasOf(1080,1512),ctx=canvas.getContext('2d'),crest=$('.huayi-crest');
 ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,1080,1512);
 if(game.navy.naturalWidth)ctx.drawImage(game.navy,46,22,307,100);
 ctx.fillStyle='#193648';
 writeLabel(ctx,'汤逊湖校区     /     同学邀请',1016,79,530,33,typeSong,500,'right');
 ctx.drawImage(cluePhoto(photo.canvas,draft.card),62,156,956,561);
 writeLabel(ctx,'还记得这是哪儿吗？',67,841,953,73,typeSong,650);
 let msg=Array.from(draft.hint||SCHOOL[draft.i].hint);
 for(let i=0;i<msg.length;i+=18)writeLabel(ctx,msg.slice(i,i+18).join(''),70,962+58*(i/18),936,44);
 ctx.setLineDash([8,7]);ctx.strokeStyle='#a6b5b8';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(62,1085);ctx.lineTo(1018,1085);ctx.stroke();ctx.setLineDash([]);
 if(crest?.naturalWidth)ctx.drawImage(crest,67,1150,76,76);
 writeLabel(ctx,identityOf(draft),166,1187,412,52,typeSong,650);
 ctx.fillStyle='#a44029';writeLabel(ctx,'我在华一等你。',69,1305,499,48);
 ctx.fillStyle='#4c6573';writeLabel(ctx,'长按识别二维码，来找我',69,1412,510,32,typeSans);
 if(typeof qrcode==='function')ctx.drawImage(inviteCode(href,386),644,1107);
 else writeLabel(ctx,'点开同学的链接，来找我',1000,1304,391,29,typeSans,400,'right');
 return canvas.toDataURL('image/png')
}
function markFor(g,photo){
 let spot=atKey(photo.key)||nearSite(photo.guestPoint),base=getAnchor(spot.i);
 let target=photo.guestPoint;
 const adj=groundPoint(g.walker.nav,target,.206);
 let safe=!g.walker.fly&&adj&&Math.abs(target[2]-adj[2])<.095&&dist2(target,base.p)<21;
 if(safe&&(!stageFor(g.walker.nav,{p:target,yaw:photo.guestYaw})||['boya','pavilion','balcony'].includes(spot.key)&&dist2(target,base.p)<6))safe=false;
 const path=g.footTrace.end();
 if(!path.length||V.len(V.sub(path.at(-1).p,safe?target:base.p))>.44)path.length=0;
 const q=photo.subject,ratio=photo.canvas.width/photo.canvas.height;
 let card={sky:photo.sky,camera:photo.cam,x:q?.59:.5,y:q?(ratio<1?.312:.208):.506,w:Math.min(.51,.83/ratio),ratio};
 if(q)Object.assign(card,{actor:photo.actor,yaw:q.yaw,p:q.poseP,kind:photo.stage.kind,time:photo.time,choice:photo.choice});
 const pos=safe?{p:target,yaw:photo.guestYaw,tilt:photo.guestTilt,i:spot.i}:base;
 return {...pos,card,id:photo.actor??g.lastLook??(photo.sky%2?5:6),seed:randomKey(),name:'',note:'',hint:'',path}
}
Object.assign(Campus.prototype,{
 composeInvite(photo,draft=photo.draft||markFor(this,photo)){
  const card=draft.card;
  photo.draft=draft;
  const looks=[0,10,5,7,14].map(id=>'<option value="'+id+'" '+(draft.id===id?'selected':'')+'>'+coatTitle(id)+'</option>').join('');
  openSheet(this,'writeInvite','<div class="invitation"><div class="clueEditor"><div id="maskPhoto"><img alt="原始取景" draggable="false" id="findPhoto"><div id="cutbox"><i></i><i></i><i></i><i></i></div></div><div class="cutOptions"><span>拖动白框，选照片的一角</span><input type="range" id="cutWidth" min="18" max="86" aria-label="线索范围"></div></div><div class="cardInputs"><h2 id="panelTitle">约同学</h2><p>同学会先看到白框里的一角，再来找你。</p><div class="idRow"><input type="text" id="signature" placeholder="昵称，可不填" maxlength="10" autocomplete="off" aria-label="你的昵称" value="'+safeText(draft.name)+'"><select aria-label="选择你的校服" id="chooseSelf">'+looks+'</select></div><label for="giveHint">给同学一点提示</label><input type="text" id="giveHint" autocomplete="off" maxlength="28" placeholder="'+safeText(SCHOOL[draft.i].hint)+'" value="'+safeText(draft.hint)+'"><label for="whenSeen">见面后再读的话</label><input id="whenSeen" type="text" autocomplete="off" maxlength="38" placeholder="可以先留空" value="'+safeText(draft.note)+'"><p class="readers">邀请链接里会带上昵称、提示和留言。拿到链接的人都能看到，别写私密信息。</p><div class="finishPhoto"><button id="leaveInvite">返回</button><button id="makeClue" class="solid">生成邀请'+ico('go')+'</button></div></div></div>');
  const c=el('maskPhoto'),box=el('cutbox'),s=el('cutWidth');
  el('findPhoto').src=photo.original;
  const max=Math.min(1,cardRatio/card.ratio);
  s.value=100*card.w/max;
  let refresh=()=>{
   const a=clampCrop(card);
   Object.assign(box.style,{width:100*a.w+'%',height:100*a.h+'%',left:100*a.x+'%',top:100*a.y+'%'})
  };
  s.oninput=()=>{card.w=+s.value/100*max;refresh()};
  const cut=e=>{
   let r=c.getBoundingClientRect();card.x=(e.clientX-r.left)/r.width;card.y=(e.clientY-r.top)/r.height;refresh()
  };
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);cut(e)};
  c.onpointermove=e=>{if(c.hasPointerCapture(e.pointerId))cut(e)};
  refresh();
  function save(){
   draft.name=tidy(el('signature').value,10);draft.id=+el('chooseSelf').value;
   draft.hint=tidy(el('giveHint').value,28);draft.note=tidy(el('whenSeen').value,38)
  }
  el('leaveInvite').onclick=()=>{save();menuSheet(this)};
  el('makeClue').onclick=()=>{
   save();
   const href=stampURL(draft);
   if(!linkInfo(href)?.mark){this.message('这个位置不便落脚，回到地图换一处再试。');return}
   this.inviteOut(photo,draft,href)
  }
 },
 inviteOut(photo,draft,href){
  let saved=invitePoster(this,draft,href,photo);
  openSheet(this,'clueReady','<div class="madeClue"><h2 class="sr" id="panelTitle">邀请写好了</h2><img id="inviteSheet" class="keepImage" alt="情系华一 · 同学邀请"><p class="hintline">'+(this.touch?'长按图片保存，或把链接粘贴到微信':'保存邀请卡，或把链接粘贴到微信')+'</p><div class="printopts"><button class="solid" id="copyInvitation">'+iconLink+'复制邀请链接</button><button id="saveClue">'+(wxBrowser?'放大图片':'保存邀请卡')+'</button></div><div class="finishPhoto"><button id="editClue">改一改</button><button id="peekClue">试着找找</button><button id="exitClue">继续走'+ico('go')+'</button></div></div>');
  el('inviteSheet').src=saved;
  el('saveClue').onclick=()=>{
   if(!wxBrowser)goDownload(saved,'情系华一 · 同学邀请.png');
   else{el('inviteSheet').classList.toggle('enlarged');this.message('长按邀请卡，选择「保存图片」')}
  };
  el('copyInvitation').onclick=async()=>{const ok=await copyURL(href);if(this.panel==='clueReady')this.shareLink(href,ok,()=>this.inviteOut(photo,draft,href),'invite')};
  el('editClue').onclick=()=>this.composeInvite(photo,draft);
  el('peekClue').onclick=()=>{this.saveVisit();location.assign(href)};
  el('exitClue').onclick=()=>{closeSheet(this);this.camera(false)}
 }
});
function clearWaterLane(world){
 // Keep the two hulls and their light trails out of the lily beds. Each
 // instanced clump has several LODs which point to the same transform list.
 const done=new Set(),a=[5.571,-3.01,0],dir=V.norm(a);
 for(let m of world.geo)if(m.t?.startsWith('睡莲')&&m.list&&!done.has(m.list)){
  done.add(m.list);
  for(let item of m.list){
   let x=item[0]+157.361,y=item[1]-71.36,along=x*dir[0]+y*dir[1],off=-x*dir[1]+y*dir[0];
   if(along< -1.21||along>7.85||Math.abs(off)>2.43)continue;
   let shift=Math.max(0,1.31+item[4]*1.202-Math.abs(off))*(off<0?-1:1);
   item[0]-=shift*dir[1];item[1]+=shift*dir[0]
  }
 }
}
function foldedBoat(o,cold){
 const ink=cold?'bookblue':'bookred',paper=cold?'mist':'paper';
 const tail=rise=>[rise*.567,0,.227],base=rise=>[rise*.272,0,-.028];
 for(const s of [-1,1]){
  let L=[-.235,.151*s,-.025],R=[.226,.157*s,-.025],a=[0,s*.214,.147];
  o.tri(L,a,R,paper,1.02);
  for(const t of [-1,1]){
   let d=t<0?L:R,e=tail(t);
   let m=[.266*t,.124*s,.165];
   o.tri(d,e,m,paper,s>0?1.08:.925);
   o.tri(d,m,a,paper,t<0?.981:1.098);
   o.tri(d,e,base(t),'creamline',.917);
   // Dyed paper edge along two sides.
   let inner=pt=>V.add(pt,[0,-s*.017,-.019]);
   o.q(a,m,inner(m),inner(a),ink,1.296);o.q(m,e,inner(e),inner(m),ink,1.296);
   o.q(V.add(a,[0,.001*s,0]),V.add(m,[0,.001*s,0]),V.mix(m,d,.103),V.mix(a,d,.103),ink);
   o.q(V.add(m,[0,.001*s,0]),e,V.mix(e,d,.113),V.mix(m,d,.113),ink,1.18);
   o.tube(V.add(a,[0,0,.001]),m,.0033,'gold',6);
   let p=[-.041,.003*s,.381],crease=[-.042,.085*s,.126];
   let end=[t*.294,.001*s,.108];
   o.tri(p,crease,end,paper,t===s?1.21:.924);
   o.tri(end,crease,[.02,0,.087],paper,.831);
   o.tube(p,end,.0027,'creamline',5);
   o.q(d,base(t),[0,0,-.017],a,'paper',.932)
  }
  const p=[-.04,s*.003,.382],f=[-.04,s*.086,.126],m=V.mix(p,f,.461);
  let b=V.add(m,[0,.003*s,0]);
  let x=.029;let h=.022;
  const u=[b[0],b[1]-.009*s,b[2]+.032],v=[b[0],b[1]+.01*s,b[2]-.032];
  o.q(u,[m[0]+x,m[1]+.003*s,m[2]],v,[m[0]-x,m[1]+.003*s,m[2]],ink,1.26)
 }
 // A luminous lantern tucked into the bow.
 const x=.225;
 o.tube([x,0,.135],[x,0,.222],.038,'gold',8,.041);
 o.blob([x,0,.217],[.043,.043,.066],'brass',12);
 o.tube([x,0,.271],[x,0,.282],.032,'brass',8,.018)
}


// A stamp belongs to a place, independent of which angle led to it.
const CAMPUS_STOPS={
 red:{name:'红「華」',key:'balcony',verb:'看向红「華」',hint:'从三楼或广场，点一下红「華」。',to:'看见这个字的人',here:'这里'},
 ripple:{name:'博雅湖',key:'boya',verb:'投一颗石子',hint:'在红栏杆边，往湖里投一颗石子。',to:'站在湖边的人',here:'湖边'},
 seat:{name:'知行亭',key:'pavilion',verb:'坐下看湖',hint:'走进亭子，在长凳上坐一会儿。',to:'坐在这里的人',here:'亭子里'},
 bell:{name:'临湖教室',key:'class',verb:'翻开返校卡',hint:'翻开桌上的返校卡，等下课铃响。',to:'走进教室的人',here:'课桌上'},
 race:{name:'蓝跑道',key:'field',verb:'跑一圈',hint:'沿蓝色跑道跑过 400 米终点线。',to:'跑过终点的人',here:'跑道边'},
 meal:{name:'一楼餐厅',key:'lunch',verb:'接一碗热干面',hint:'到食堂窗口，接一碗热干面。',to:'来吃早饭的人',here:'窗口旁'},
 night:{name:'学生公寓',key:'dorm',verb:'等一盏灯',hint:'在宿舍楼下，等晚自习的灯亮起。',to:'晚自习后回寝的人',here:'灯下'}
};
const campusCodes=Object.keys(CAMPUS_STOPS);
const schoolAuthor='设计者　21级22班张宇轩';
const wearIDs=[2,6,0,5,3,7,10,14];
const readLocal=(key,def)=>{try{const t=localStorage.getItem('hy6.'+key);return t?JSON.parse(t):def}catch{return def}};
const writeLocal=(key,value)=>{try{localStorage.setItem('hy6.'+key,JSON.stringify(value));return true}catch{return false}};
function sameSpot(k){
 if(['balcony','focus','west','hua','behind'].includes(k))return 'red';
 return campusCodes.find(id=>CAMPUS_STOPS[id].key===k)
}
function memories(){
 const raw=readLocal('photos',{}),ok={};
 if(raw&&typeof raw==='object')for(const [id,v] of Object.entries(raw)){
  if(campusCodes.includes(id)&&v&&wearIDs.includes(v.wear)&&[0,1,2,3].includes(v.sky))ok[id]={id,sky:v.sky,wear:v.wear,side:v.side===-1?-1:1,key:id==='red'&&v.key==='hua'?'hua':CAMPUS_STOPS[id].key,ts:Number(v.ts)||1}
 }
 return ok
}
function snapshot(g,id,key){
 let n=Date.now(),sky=g.sky;
 return {id,key:id==='red'&&['hua','behind'].includes(key)?'hua':CAMPUS_STOPS[id].key,wear:g.wear,sky,side:g.act?.side||1,ts:n};
}
function preservePhotos(g){
 g.photos={...memories(),...g.photos};
 for(const id of g.stamps)if(!g.photos[id]&&CAMPUS_STOPS[id])g.photos[id]=snapshot(g,id);
 if(!writeLocal('photos',g.photos)&&!g.warned){g.warned=true;g.message('浏览器没有保存进度，喜欢的照片请先存好。',3500)}
}
function countLabel(g){return g.stamps.size+' / 7'}
function placeFor(g){
 const next=campusCodes.find(id=>!g.stamps.has(id));
 return g.stamps.size>=3?null:next
}
function pageSize(){return Math.max(1,innerWidth)/Math.max(1,innerHeight)}
function pinScreen(b,p,w=22){
 if(!p||p.x<w||p.y<w||p.x>innerWidth-w||p.y>innerHeight-w){b.hidden=true;return false}
 b.hidden=false;b.style.left=p.x.toFixed(1)+'px';b.style.top=p.y.toFixed(1)+'px';return true
}
function eventsFor(list,fn){for(const b of $$(list))b.onclick=()=>fn(b)}
function press(id,fn){let b=el(id);if(b)b.onclick=e=>{b.blur();fn(e)}}
function shortCredit(){return '<p class="signature">'+schoolAuthor+'</p>'}
function ribbon(g){return '<div class="eyeline"><span>返校任务</span><span>'+countLabel(g)+'</span></div>'}
function reqId(bytes){return [...crypto.getRandomValues(new Uint8Array(bytes))].map(b=>b.toString(16).padStart(2,'0')).join('')}
function letterDevice(){
 let seed=readLocal('anon','');
 if(!/^[0-9a-f]{48}$/.test(seed)){seed=reqId(24);if(!writeLocal('anon',seed))return ''}
 return seed
}
function onPaper(g,name,content){
 openSheet(g,name,'<article class="stationPaper">'+content+'</article>');
}
function rule(text,id,extra='',style=''){return '<button id="'+id+'" class="lineAction '+style+'"><span>'+text+'</span><small>'+extra+'</small><i aria-hidden="true">›</i></button>'}
function weWent(id){
 return id==='ripple'?'去博雅湖':id==='seat'?'去知行亭':id==='red'?'看红「華」':id?'去'+CAMPUS_STOPS[id].name:'选返校照'
}
function randomHex(n){return reqId(n)}



// Shoulder camera and full-body performance share the walker's collision path.
// The logical eye (q.eye) is also used for location checks, so moving the camera never awards a stamp.
function inView(cam,p,w=innerWidth,h=innerHeight){
 const a=camera(cam,w,h),v=V.sub(p,a.p),z=V.dot(v,a.dir);
 return z<.025?null:{x:w*.5*(1+V.dot(v,a.r)/z/a.A),y:h*.5*(1-V.dot(v,a.u)/z/a.B),z}
}
function turnCard(o){
 const p=(x,z)=>[x,0,z];
 const rect=(x,y,w,h,c,d=.001)=>o.q([x,d,y],[x+w,d,y],[x+w,d,y+h],[x,d,y+h],c,1.09);
 rect(-.123,0,.246,.155,'paper',0);
 o.q(p(.123,0),p(-.123,0),p(-.123,.155),p(.123,.155),'mist');
 rect(-.11,.118,.216,.006,'bookred',-.002);
 for(let i=0;i<3;i++)rect(-.098,.036+i*.021,.104+.026*(i%2),.003,'bookblue',-.002);
 o.blob([.077,-.003,.056],[.021,.002,.021],'bookred',18);
 rect(.064,.054,.026,.003,'paper',-.006)
}
const handSpace=(p,a,point,scale=1)=>{const d=V.sub(point,p);return [(d[0]*Math.cos(a)-d[1]*Math.sin(a))/scale,(d[0]*Math.sin(a)+d[1]*Math.cos(a))/scale,d[2]/scale]};
function frameLook(cam,h,v){
 const [a,b]=facing(cam);
 return {...cam,...gaze(cam.p,a+h,clamp(b+v,-1.292,1.292),cam.fov,cam.roll||0)}
}
function slipCam(from,to,k){
 if(k>=1)return to;
 let f=facing(from),t=facing(to);
 return {...gaze(V.mix(from.p,to.p,k),approachAngle(f[0],t[0],k),lerp(f[1],t[1],k),lerp(from.fov||68,to.fov||65,k)),fixH:to.fixH}
}
function restBody(id,s=1,row=0,t=5){
 const girl=id&4,weight=smooth((t-.08)/1.15),sit=smooth((t-.24)/1.06),shift=Math.sin(weight*Math.PI),b=benchPlan(s,row,.153);
 const p=loc(b.p,b.yaw,0,.255*(1-weight)),pulse=Math.cos(t*.78)*.05;
 return{p,yaw:b.yaw,opts:{sit,grip:.86*(1-weight),lean:.16+.46*shift+.17*weight,turn:lerp(.08,.68*s,weight)+pulse,nod:.21*shift+.026,look:.1*s,crouch:.098*shift,seatHeight:.506/(girl?.938:1)+.114-.512,palmSide:girl?-1:1,swish:shift*.12,smile:.4}}
}
function throwBody(id,t,a){
 const p=[-144.83,64.289,.174],scale=id&4?.938:1;
 const yaw=RAIL_YAW-.32,phase=(a.castAt==null?-2:t-a.castAt);
 const back=smooth(phase/.27),throwing=smooth((phase-.27)/.267),release=smooth((phase-.53)/.574),after=smooth((phase-.64)/.923);
 const pull=back*(1-throwing),hold=throwing*(1-release),z=(a.aimYaw??RAIL_YAW)-yaw;
 const elbow=V.mix([.201,.112,1.14],[.38,-.217,1.666],back);
 const forward=V.mix(elbow,[.176+.42*Math.sin(z),.49*Math.cos(z),1.59],throwing);
 const wrist=V.mix(forward,[.31,.335,1.116],release);
 const pow=smooth((phase+.02)/.18)*(1-after);
 const opts={rail:1-.31*hold,railSide:-1,railTarget:winterCuff(id,p,yaw),gripSide:1,grip:1-pow,lean:.17+.24*hold,turn:.24-.415*pull+.475*hold+1.016*after,
  look:.076+.21*after,swish:.136*pull-.18*hold,nod:.025+.16*release-.132*after,
  reach:{1:[...wrist,pow]},smile:.25+.47*after};
 return {p,yaw,opts,release:loc(p,yaw,(.19+.445*Math.sin(z))*scale,.545*Math.cos(z)*scale,1.585*scale)}
}
function foodBody(world,id,t){
 const p=foodpoint(world,.012,16.697,1.021),yaw=1.8856;
 const u=smooth((t-.22)/1.313),get=smooth((t-1.31)/.821),h=2.153+.082*get;
 const tray=foodpoint(world,0,17.69-.373*u-.157*get,h),sc=id&4?.938:1;
 const reach={};for(let i of [1,-1])reach[i]=[...handSpace(p,yaw,loc(tray,yaw,.153*i,-.102,.019),sc),.966*u];
 return {p,yaw,opts:{reach,turn:.06-.164*get,lean:.1+.32*u-.11*get,nod:-.16-.102*u,smile:.49},tray}
}
function cardBody(world,id,t){
 const [cam,at]=world.params.ticket,angle=1.411,focus=at.slice(),sc=id&4?.938:1;
 const body=[59.006,49.047,7.567];
 const lift=smooth((t-.053)/1.151),ticket=loc(body,angle,.056,.408,(.825+.354*lift)*sc);
 const reach={};for(let i of [-1,1])reach[i]=[...handSpace(body,angle,loc(ticket,angle,.101*i,-.026,.06),sc),.995];
 return {p:body,yaw:angle,opts:{reach,nod:-.324+.121*lift,lean:.3-.132*lift,turn:.055},ticket,focus,lift}
}
function lookAtBearing(a,b){return Math.atan2(b[0]-a[0],b[1]-a[1])}
function firstBehind(w,a){
 return !w.fly&&w.p[2]>6.9&&w.p[2]<8.33&&w.p[0]>42&&w.p[0]<98&&w.p[1]>43.23&&w.p[1]<46.89
}
function cameraSpace(nav,p,to){
 // Check the boom, rather than just its endpoint, including thin interior walls.
 const length=V.len(V.sub(to,p)),n=Math.max(2,Math.ceil(length/.116));
 for(let j=1;j<=n;j++){
  const a=V.mix(p,to,j/n);
  if(nav.hit(a[0],a[1],a[2]-1.05,.098)!==-1)return Math.max(.07,(j-1)/n);
  // Unlike a player, a camera can also hit the flight immediately overhead.
  if(a[1]>42&&a[1]<57&&Math.abs(a[0])>40&&Math.abs(a[0])<107){
   for(const b of nav.floors.get(nav.key(a[0],a[1]))||nav.empty){
    const x=a[0]-b.x,y=a[1]-b.y,l=-x*b.s+y*b.c;
    if(Math.abs(x*b.c+y*b.s)>b.w+.142||Math.abs(l)>b.h+.142)continue;
    const d=a[2]-lerp(b.b,b.t,clamp(.5+.5*l/b.h));
    if(d>-.496&&d<.476)return Math.max(.07,(j-1)/n)
   }
  }
 }
 return 1
}
function shoulder(g,b,q,dt){
 const w=g.walker,a=g.motion,aspect=pageSize(),narrow=aspect<.85,bal=firstBehind(w),still=!b.moving,school=g.welcome||g.key==='balcony'&&w.still;
 const stairs=Math.abs(b.p[0])>42.68&&Math.abs(b.p[0])<48.46&&b.p[1]>44.33&&b.p[1]<55.32;
 const close=stairs||bal||['stairs','class','west','focus'].includes(g.key)||w.nav.level==='楼梯';
 const [ang,tilt]=facing(q.eye);
 let heading=ang,vertical=clamp(tilt,-1.35,1.28);
 if(g.sharedHold&&still&&!g.input.drag)return q.eye;
 let distance=stairs?1.348:close?2.28:g.race?3.76:3.12;
 const offset=stairs?.342:close?(narrow?.526:.735):(narrow?.658:.934),toLeft=g.cameraSign||1;
 let baseZ=lerp(b.p[2],w.height-HEAD,(!g.race&&!w.still&&Math.abs(w.height-HEAD-b.p[2])<.32)?.49:0);
 let center=[b.p[0],b.p[1],baseZ+1.32];
 const orbit=clamp(vertical,-.99,.922),lift=.362-(Math.sin(orbit)*distance)*.77;
 let want=loc(center,heading,offset*toLeft, -distance*Math.cos(orbit*.87),lift);
 let free=cameraSpace(w.nav,center,want);
 if(free<.63){
  const alternate=loc(center,heading,offset*.188,-distance*Math.cos(orbit*.87),lift);
  const altSpace=cameraSpace(w.nav,center,alternate);
  if(altSpace>free+.197){want=alternate;free=altSpace}
 }
 const near=Math.min(free,lerp(a.free??free,free,1-Math.exp(-dt*6.48)));a.free=near;
 const eye=V.mix(center,want,Math.max(.158,near));
 let shoulderBack=approachAngle(heading,lookAtBearing(eye,center),narrow?.422:.237);
 let pitch=clamp(vertical-.185-.104*(1-near),-1.419,1.365);
 if(school){
  pitch=vertical-(narrow?.156:.147);
  shoulderBack=heading-(narrow?.131:.126);
 }
 let fov=narrow?75:71;
 if(g.race)fov+=Math.min(11,g.race.speed);
 if(close)fov+=stairs?10.6:3.4;
 if(near<.75)fov+=17.1*(1-near);
 let cam=gaze(eye,shoulderBack,pitch,fov,q.eye.roll?.25*q.eye.roll:0);
 if(near<.325){
  let alt=null;
  for(const [dx,dback] of [[.32,.882],[-.31,.894],[.051,.738],[-.309,.549],[.298,.516]]){
   const tight=loc(center,heading,dx,-dback,.417);
   if(cameraSpace(w.nav,center,tight)>.974){alt=gaze(tight,heading-dx*.523,clamp(vertical-.263,-1.45,1.24),dback<.68?99:92);break}
  }
  if(alt)cam=alt;
  else if(near<.226){b.hidden=true;cam=q.eye}
 }
 if(g.key==='class'&&w.still&&Math.hypot(w.p[0]-59.02,w.p[1]-49.75)<2.5){
  const look=facing(q.eye);
  if(Math.abs(look[0]-1.38)<.52){
   b.hidden=false;cam=gaze(loc(b.p,look[0]-.228,.31,-.86,1.774),look[0]-.331,look[1]-.26,88);
  }
 }
 if(g.key==='pavilion'&&w.still&&Math.abs(ang-1.97)<.5){
  b.hidden=false;cam=gaze(loc(b.p,ang,.66,-2.045,1.804),ang-.158,-.196,77)
 }
 if(g.introAt!=null){
  const t=smooth(Math.max((g.time-g.introAt)/.936,(performance.now()-(g.introClock??performance.now()))/921));
  if(t<1){
   const entrance=V.mix(g.world.spot.balcony.p,cam.p,t);
   cam=gaze(entrance,approachAngle(ang,shoulderBack,t),lerp(tilt,pitch,t),lerp(q.eye.fov||66,cam.fov,t));
   if(t<.39)b.hidden=true
  }else g.introAt=null
 }
 return cam
}
Object.assign(Campus.prototype,{
 ensureClass(){
  if(!this.r?.world)return;
  const r=this.r.students||new Students(this.r),id=this.wear;
  const load=r.ensure([id]).then(()=>{
   this.dressed=true;this.fresh=true;
   if(!this.weak)setTimeout(()=>r.ensure([id&4?2:6]).then(()=>{this.bothSuits=true}).catch(()=>{}),1460)
  }).catch(e=>{this.dressed=false;console.warn('校服暂未载入',e)});
  this.suitReady=load
 },
 resetFollow(){
  this.motion={speed:0,m:0,d:0,old:null,rail:0,twist:0,free:1};
  this.sharedHold=false;this.introAt=null
 },
 follow(q,dt){
  if(!this.motion)this.resetFollow();
  const a=this.motion,w=this.walker,id=this.wear;
  q.eye=q.cam;
  if(this.sharedHold&&!this.input.keys.size&&this.input.stick==null&&!this.input.drag&&this.sharedCam&&!this.act&&!this.race&&!this.guide){q.cam=this.sharedCam;this.body=null;return}
  if(w.fly){this.sharedHold=false;this.body=null;return}
  this.sharedHold=false;
  let p=w.p.slice(),yaw=w.yaw,opts={},moving=false,cam=null,b={p,yaw,opts,moving};
  if(this.act){
   let v=this.act,t=v.t,portrait=pageSize()<.84,s=v.side??1;
   if(v.id==='ripple'){
    Object.assign(b,throwBody(id,t,v));
    const p=b.p;
    let play=smooth((t-(v.castAt??999)-.38)/1.24);
    cam={p:loc(p,RAIL_YAW,.783+.147*play,-2.495-.171*play,1.913-.218*play),at:loc(p,RAIL_YAW,.468,2.724,1.064-.468*play),fov:portrait?70:65};
    if(v.lookAt&&this.drops?.length){
     let pt=v.lookAt;
     cam.at=V.mix(cam.at,[pt[0],pt[1],pt[2]+.371],.26*play)
    }
   }else if(v.id==='seat'&&!v.sail){
    Object.assign(b,restBody(id,s,v.row,t-v.satAt));
    const p=b.p,az=s*PI/2-.671*s+.065*Math.sin(t*.41);
    let eye=loc(p,az,-.044,-2.811,1.394+.342*(1-b.opts.sit));
    cam={p:eye,at:loc(p,az,.25*s,.08,.912+.333*(1-b.opts.sit)),fov:portrait?71:65};
   }else if(v.id==='meal'){
    Object.assign(b,foodBody(this.world,id,t));
    q.props=q.props.filter(r=>r[0]!=='bowl');
    q.props.push(['bowl',b.tray,-1.8856,1]);q.tray=[...b.tray.slice(0,2),b.tray[2]+.107,1];
    cam={p:loc(b.p,b.yaw,1.425,-1.319,1.733),at:loc(b.p,b.yaw,.063,.424,1.248),fov:69};
   }else if(v.id==='bell'){
    Object.assign(b,cardBody(this.world,id,t));
    q.props.push(['ticket',b.ticket,-b.yaw+.02-.54*(1-b.lift),1.13,.08+.875*b.lift]);
    cam={p:loc(b.p,b.yaw-1.21,.103,-1.236,1.658),at:loc(b.p,b.yaw-1.21,.182,.135,1.219),fov:82}
   }else if(v.id==='red'){
    let terrace=v.balcony;
    let y=lookAtBearing(p,[0,0]);
    b.yaw=y;
    b.opts={grip:.95,tuck:.8,turn:.157+.177*smooth(t/1.33),nod:terrace?.038:-.117};
    if(terrace){cam=shoulder(this,b,{eye:gaze([p[0],p[1],p[2]+HEAD],y,-.087,72)},dt)}
    else{
     const eye=loc(p,y,.832,-2.472,1.48);
     cam=gaze(eye,y-.138,.104,71)
    }
   }else if(v.id==='night'){
    let y=lookAtBearing(p,this.world.spot.dorm.at);
    b.yaw=y;b.opts={grip:.833,tuck:.457,nod:.212*smooth(t/2.4),turn:.176};
    cam=gaze(loc(p,y,.792,-2.511,1.31),y-.171,-.004+.226*smooth(t/2.44),70)
   }else if(v.sail){b.opts={grip:.75};cam=shoulder(this,b,q,dt)}
   if(cam){
    cam=frameLook(cam,v.x,v.y);
    if(v.first&&!this.lowMotion&&v.t<.36&&!['ripple','bell','meal','seat'].includes(v.id))cam=slipCam(v.first,cam,smooth(v.t/.36))
   }
  }else{
   if(this.race){p=b.p=this.race.lane(this.race.m,.104);yaw=facing(q.eye)[0]}
   const dist=a.old?V.len(V.sub(p,a.old)):0,step=dist<1.47&&dt>.00001?dist:0;
   const velocity=dt>0?step/dt:0;
   const dir=velocity>.127?lookAtBearing(a.old,p):yaw;
   a.speed=lerp(a.speed,velocity,1-Math.exp(-dt*12.5));
   const run=clamp((a.speed-2.61)/2.442),idle=velocity<.101;
   a.m=lerp(a.m,clamp(velocity/.841),1-Math.exp(-dt*(idle?13:19)));
   a.d+=step/(1+run*(.84+clamp((a.speed-5.8)/4.16)*.77));
   let a0=a.yaw??dir;
   a.yaw=approachAngle(a0,dir,1-Math.exp(-dt*(idle?6.412:11.577)));
   a.twist=lerp(a.twist,clamp((approachAngle(a.yaw,dir,1)-a.yaw)*.492,-.637,.637),1-Math.exp(-dt*8));
   a.old=[...p];b.yaw=a.yaw;b.moving=a.m>.138;
   let railWeight=p[0]<-144.53&&p[0]>-145.196&&p[1]>60&&p[1]<68.589&&Math.sin(a.yaw)<-.55?1:0;
   a.rail=lerp(a.rail,railWeight*(1-a.m),1-Math.exp(-dt*5));
   let zOff=this.touch&&this.firstPerson?[0,0]:[-1,1].map((s,i)=>{
    let f=loc(p,a.yaw,s*.11,.284*Math.sin(a.d*TAU/1.244)*s);
    const h=w.nav.height(f[0],f[1],p[2]);return Number.isFinite(h)?clamp(h-p[2],-.16,.16):0
   });
   let d=a.d,m=a.m;
   b.opts={d,m,run,stepZ:zOff,swish:.11*Math.sin(a.d*5-.58)*a.m+run*.087,grip:(id&4?.805:.612)*(1-m*.77)*(1-run),tuck:.346*(1-m),lean:run*.384,turn:a.twist,look:.2*a.twist,nod:-clamp(w.pitch*.42,-.22,.27),
    rail:a.rail,gripSide:1,railSide:-1,railTarget:winterCuff(id,p,b.yaw),settle:a.m*(1-clamp(velocity))*.021};
   if(!this.firstPerson||!this.touch)cam=shoulder(this,b,q,dt)
  }
  if(!this.firstPerson&&this.dressed&&!b.hidden){
   q.cam=cam||q.eye;
   if(this.jump9)b.opts.jump9=this.jump9;pose(q,id,b.p,b.yaw,b.opts);this.body=b;
   q.exposure=1.021;q.actorSight=[b.p[0],b.p[1],b.p[2]+1.005,1]
  }else this.body=null;
  if(!this.weak&&this.bothSuits&&!this.act&&!this.guide&&!this.race&&this.quality>0&&!this.welcome)this.classmate(q);
 },
 classmate(q){
  const [x,y,z]=this.walker.p;
  const paths=[
   [[47.73,45.332,7.552],[69.5,45.332,7.552],7,17],
   [[-143.05,54.87,.174],[-143.047,67.247,.174],3,4],
   [[-14.11,-20.99,.092],[13.227,-21.018,.092],0,10],
   [[-16.6,57.72,.092],[16.3,57.636,.092],7,1],
   [[13.615,-91.45,.092],[13.625,-70.833,.092],6,9],
   [[-165.16,58.3,.092],[-164.79,66.628,.092],2,5]
  ];
  for(let [start,end,c,delay] of paths){
   if(Math.abs(start[2]-z)>1.4||Math.abs(start[0]-x)+Math.abs(start[1]-y)>49)continue;
   const l=V.len(V.sub(start,end)),u=mod((q.time+delay)*1.274/(l+8),2);
   let k=u<=1?u:2-u,v=clamp(k*(l+8)/l-4/l);
   let p=V.mix(start,end,v),gap=Math.hypot(p[0]-x,p[1]-y);
   if(gap<2.094||gap>25)continue;
   let here=inView(q.cam,[p[0],p[1],p[2]+1.1]);
   if(!here||here.x< -72||here.x>innerWidth+72)continue;
   let foot=this.walker.nav.landing([p[0],p[1],p[2]+HEAD],false);
   if(!foot)continue;
   let yaw=lookAtBearing(start,end)+(u>1?PI:0);
   if(gap<4.4)foot=loc(foot,yaw,.41*smooth((4.4-gap)/2.1),0);
   pose(q,c,foot,yaw,{d:k*(l+8),m:Math.min(smooth(v*18),smooth((1-v)*18)),grip:.586,nod:.05,turn:.044});
   return
  }
 }
});



const previousVisit={
 action:Campus.prototype.action,stop:Campus.prototype.endAction,send:Campus.prototype.teleport,turn:Campus.prototype.turn,
 start:Campus.prototype.enter,menu:Campus.prototype.home,walking:Campus.prototype.direct,restore:Campus.prototype.restoreVisit,
 leave:Campus.prototype.endRun,open:Campus.prototype.dispatch,jump:Campus.prototype.jumpToView
};
const savedStop=(key,sky,wear)=>({key,sky,wear});
function usefulPosition(g){
 if(!g.walker||!g.ready)return null;
 let w=g.walker,c=w.view();
 return {key:g.key||'balcony',cam:{p:c.p,at:c.at,fov:c.fov,fly:w.fly},sky:g.sky,
  wear:g.wear,pov:g.firstPerson,quality:g.quality,sound:g.sound.on,best:g.best||0,visited:true,asked:!!g.asked}
}
function arriveNote(g){if(g.roadMap8)return;
 if(g.noteSoon){clearTimeout(g.noteSoon);g.noteSoon=0}
 if(g.stamps.size!==3||g.asked)return;
 g.asked=true;g.saveHere();
 let id=Object.keys(g.photos)[2];
 if(g.hasMemo?.()){g.album(id);return}
 g.letters(id,true)
}
Object.assign(Campus.prototype,{
 installVisit(){
  this.photos=memories();this.stamps=new Set(Object.keys(this.photos));
  this.back=readLocal('walk',{});if(!this.back||typeof this.back!=='object')this.back={};
  this.firstPerson=readLocal("preferEyes",true)!==false;this.wear=canonical8(this.back.wear);
  this.lastLook=this.wear;this.asked=!!this.back.asked||this.stamps.size>3;
  this.visited=!!(this.back.visited||this.stamps.size);this.best=Number(this.back.best)||0;
  if(this.back.sound===false)this.setSound(false);
  this.directVisit=!!(sharedView()||new URLSearchParams(location.hash.slice(1)).has('look'));
  this.restoreVisit();this.resetFollow();this.nextLabel();
  const card=document.createElement('section');card.id='firstBeat';card.hidden=true;card.setAttribute('aria-label','返校任务');
  el('walkUI').appendChild(card);
  press('postage',()=>this.album(this.lastStop));
  press('goOn',()=>this.nextStep());
  press('nextStop',()=>this.nextStep());
  press('huaPin',()=>{if(this.cue?.id==='red')this.action()});
  press('slipPin',()=>{let id=this.slipFor;if(id)this.letters(id)});
  press('pairPin',()=>this.toBoats());
  const store=()=>this.saveHere();
  window.addEventListener('pagehide',store);
  window.addEventListener('visibilitychange',()=>{if(document.hidden)store()});
  window.addEventListener('storage',e=>{
   if(e.key==='hy6.photos'){this.photos={...this.photos,...memories()};for(const k of Object.keys(this.photos))this.stamps.add(k)}
  });
  document.addEventListener('keydown',e=>{
   if(this.welcome&&this.page==='play'&&!this.panel&&['Escape','Enter','Space'].includes(e.code)){
    e.preventDefault();e.stopImmediatePropagation();this.dismissTask(e.code!=='Escape');
   }
  },true);
  this.storeTimer=setInterval(()=>{if(this.page==='play'&&this.ready&&!document.hidden&&!this.welcome)this.saveHere()},3600)
 },
 nextLabel(){
  const b=el('start'),v=this.visited?'接着走':'回华一';
  b.querySelector('span').textContent=v;b.setAttribute('aria-label',v)
 },
 saveHere(){
  if(this.page!=='play'&&this.page!=='boats'||this.welcome||this.directVisit&&!this.visited)return;
  const h=usefulPosition(this);
  if(!h)return;this.back=h;
  writeLocal('walk',h)
 },
 beginVisit(){
  if(this.visited&&!this.playAgain){this.returning=true;this.enter();return}
  this.filmStart()
 },
 arrival(){
  this.resetFollow();this.introAt=null;
  if(this.returning){
   const s=this.back||{},c=s.cam;
   if(c&&[c.p,c.at].every(v=>Array.isArray(v)&&v.length===3&&v.every(Number.isFinite))&&Number.isFinite(c.fov)&&this.world.spot[s.key]){
    this.walker.go({...c,key:s.key});this.key=s.key;this.updateFlight()
   }else if(this.stamps.size){
    let k=Object.values(this.photos).at(-1)?.key;
    if(k&&this.world.spot[k]){this.walker.go(this.world.spot[k]);this.key=k}
   }
   if([0,1,2,3].includes(s.sky))this.setWeather(s.sky,0);
   if([0,1,2,3].includes(s.quality))this.changeQuality(s.quality);

   this.returning=false;
   if(!this.stamps.size&&this.key==='balcony')this.showTask();
   else if(this.stamps.size&&this.stamps.size<3)this.hint('点左上角的地名，看看还能去哪儿。',2980)
  }else if(!this.directVisit){
   this.walker.go(this.arrivePoint('gate'));this.introAt=null;this.introClock=performance.now();
   this.showTask()
  }
  this.visited=true;this.playAgain=false;this.nextLabel();this.updateCount();
  this.directVisit=false;
  if(!this.welcome)this.saveHere()
 },
 restoreVisit(){
  previousVisit.restore.call(this);
  if(this.photos)preservePhotos(this)
 },
 saveVisit(){
  this.saveHere();
  try{sessionStorage.setItem('cx1.board',JSON.stringify({stamps:[...this.stamps],best:this.best||0,sound:!!this.sound.on,ts:Date.now()}))}catch{}
 },
 jumpToView(o){
  // A photograph can sit inside a desk, below eye height or outside a railing.
  // Keep that exact lens for the first view, but put the visitor's feet at the actual stop.
  const {cam,key}=o;
  this.resetFollow();this.sharedHold=true;this.sharedCam=cam;
  const spot=this.world.spot[key],print=cam.fixH&&sameSpot(key)&&!spot.fly&&!cam.fly;
  previousVisit.jump.call(this,print?{...o,cam:this.arrivePoint(key)}:o);
  if(!spot.fly&&!cam.fly&&(this.walker.fly||print)){
   this.walker.go(this.arrivePoint(key));this.key=key;this.updateFlight();
   this.sharedAnchor=this.walker.place;this.shareHorizontal=null;this.matchLens=null;
   this.frame=this.interactive(0);this.spot();this.r.draw(this.frame)
  }
  this.saveHere()
 },
 home(){
  this.saveHere();this.closeWelcoming();this.clearFeedback();this.hideStation();previousVisit.menu.call(this);this.nextLabel()
 },
 replay(){
  if(this.panel)closeSheet(this);
  this.playAgain=true;this.home();this.playAgain=true;this.filmStart()
 },
 showTask(){
  this.welcome=true;
  const c=el('firstBeat');
  c.innerHTML=ribbon(this)+'<h2>下课了，去湖边吗？</h2><p>跟着走一段，或自己看看校园。</p><div class="thread"><b>红「華」</b><i></i><b>博雅湖</b><i></i><b>知行亭</b></div><button id="leadMe" class="inkButton">先找红「華」　<span>→</span></button><button id="justWalk" class="quietBtn">自己逛逛</button>';
  c.hidden=false;document.body.classList.add('tasking');this.clearFeedback();this.hideStation();
  press('leadMe',()=>this.dismissTask(true));press('justWalk',()=>this.dismissTask(false))
 },
 closeWelcoming(){this.welcome=false;el('firstBeat').hidden=true;document.body.classList.remove('tasking')},
 dismissTask(focus=false){
  this.closeWelcoming();this.input.clear();this.saveHere();this.lookingForRed=focus;
  if(focus)this.hint('点一下湖对面的红「華」',4250);
  else this.hint(this.lightMode?'拖动画面看四周，点地图或「附近」换地方。':this.touch?'左手推摇杆，右手拖动画面。点人物能换校服。':'按 W A S D 走路，拖动画面看四周。点人物能换校服。',3910);
  this.keepHUD();this.fresh=true
 },
 clearFeedback(){
  clearTimeout(this.feedback);clearTimeout(this.hintHide);el('momentum').hidden=el('helpTap').hidden=el('nextStop').hidden=true;
  this.showNext=false;this.feedbackActive=false;this.lookingForRed=false
 },
 hideStation(){for(const id of ['slipPin','pairPin','huaPin','nextStop'])el(id).hidden=true;this.slipFor=null},
 updateCount(){
  const b=el('marks'),n=countLabel(this);
  if(b.textContent!==n)b.textContent=n;
  el('openmap').setAttribute('aria-label','返校任务 '+n);
  el('openmap').classList.toggle('made',this.stamps.size>=3)
 },
 hint(txt,wait=2475){
  clearTimeout(this.hintHide);let box=el('helpTap');box.textContent=txt;box.hidden=false;
  this.hintHide=setTimeout(()=>box.hidden=true,wait)
 },
 nextStep(){
  let id=placeFor(this);this.clearFeedback();
  if(!id){this.album();return}
  if(id==='red'){this.teleport('balcony');this.lookingForRed=true;this.hint('点一下湖对面的红「華」',3580);return}
  this.teleport(CAMPUS_STOPS[id].key)
 },
 toStation(id){
  if(!CAMPUS_STOPS[id])return;
  if(this.panel)closeSheet(this);
  if(this.welcome)this.closeWelcoming();
  this.teleport(CAMPUS_STOPS[id].key);
  if(id==='red'){this.lookingForRed=true;this.hint('点一下湖对面的红「華」',3500)}
 },
 arrivePoint(key){
  let c=this.world.spot[key];
  if(key==='balcony')return {...c,p:[56.412,44.494,9.164],at:[0,0,2.769]};
  if(key==='class')return {...c,p:[59.212,49.552,9.167],at:[67.992,51.136,9.04]};
  if(key==='pavilion')return {...c,p:[-164.69,73.97,1.921],at:[-157.915,71.037,1.29]};
  if(key==='boya')return {...c,p:[-144.793,64.292,1.774],at:[-163.811,72.738,1.261]};
  return c
 },
 teleport(k,keep=false){
  if(!this.world.spot[k])return;
  this.closeWelcoming();this.clearFeedback();this.hideStation();
  previousVisit.send.call(this,k,keep);this.saveHere()
 },
 direct(...args){this.closeWelcoming();this.clearFeedback();this.hideStation();previousVisit.walking.apply(this,args)},
 turn(x,y){
  if(this.welcome)return;
  this.sharedHold=false;
  previousVisit.turn.call(this,x,y)
 },
 syncHUD(){
  this.updateCount();
  const a=this.walker,f=this.frame;
  if(this.welcome||this.clean||this.guide||a.fly&&!this.sharedHold||this.race&&!this.race.finished){
   this.hideStation();el('act').hidden=true;return
  }
  let cue=this.cue,k=this.key;
  if(!this.act&&!this.guide&&!this.race&&!a.fly){
   if(firstBehind(a)||k==='focus'||k==='west'&&a.p[2]>4.2){
    cue={...AROUND.find(z=>z.id==='red'),balcony:true,at:this.locationName,p:[...a.p]}
   }else if(!cue){
    const stop=this.world.spot[k],id=sameSpot(k);
    if(id&&stop&&dist2(a.p,stop.p)<3.46&&Math.abs(stop.p[2]-HEAD-a.p[2])<1.19)
     cue={...AROUND.find(z=>z.id===id),p:[...stop.p]}
   }
  }
  this.cue=cue;
  const here=this.act?.id||this.race?.visit?.id||cue?.id,stamped=this.stamps.has(here)&&!this.act?.sail&&!cue?.sail;
  const red=cue?.id==='red'&&!stamped,pt=red?inView(f.cam,[0,0,5.563]):null;
  let pin=el('huaPin'),target=pt&&pt.y>(innerHeight<475?45:81)&&pt.y<innerHeight-(innerHeight<475?58:109)&&pt.x>31&&pt.x<innerWidth-31;
  if(red&&target&&this.lookingForRed)pinScreen(pin,pt,29);else pin.hidden=true;
  const use=!!cue&&!(red&&target&&this.lookingForRed)&&!(stamped&&cue.id==='red'&&cue.balcony);
  const act=el('act');act.hidden=!use||this.feedbackActive;
  if(use){
   const word=cue.sail?'在水榭坐坐':red&&!target?'转向红「華」':CAMPUS_STOPS[cue.id].verb;
   if($('#act span').textContent!==word)$('#act span').textContent=word
  }
  let seat=!cue?.sail&&!this.act?.sail&&here==='seat';
  let mail=el('slipPin'),boats=el('pairPin');
  this.slipFor=stamped?here:null;
  mail.hidden=!stamped||this.feedbackActive&&this.stamps.size<3;
  boats.hidden=!seat||this.feedbackActive;
  if(!mail.hidden)mail.setAttribute('aria-label',CAMPUS_STOPS[here].name+' · 寄明信片');
  let panel=el('nextStop'),canContinue=!this.feedbackActive&&stamped&&!this.guide&&!this.race;
  panel.hidden=!canContinue;
  if(canContinue){
   let word=weWent(placeFor(this))+'　→';if(panel.textContent!==word)panel.textContent=word
  }
  if(this.act?.id==='red'&&this.act.done&&this.act.t>1.515)this.endAction(false);
  if(this.act?.id==='ripple'&&this.act.done&&this.act.t>(this.act.castAt||0)+3.96)this.endAction(false)
 },
 action(){
  if(!this.cue||this.welcome||this.panel||this.act||this.race||this.guide)return;
  this.clearFeedback();this.hideStation();this.lookingForRed=false;
  const a=this.cue;
  if(a.id==='red'){
   const y=lookAtBearing(this.walker.p,[0,0]);
   this.walker.yaw=y;this.walker.pitch=a.balcony?-.087:.146;
   this.motion.yaw=y
  }
  previousVisit.action.call(this);
  if(this.act?.id==='red')$('#leave span').textContent='继续走';
  if(this.act?.id==='ripple')this.toss(null);
  if(this.act?.id==='bell')$('#leave span').textContent='放下返校卡'
 },
 endAction(veil=true){
  if(!this.act)return;
  const id=this.act.id;
  previousVisit.stop.call(this,veil);
  this.resetFollow();
  if(id==='ripple'||id==='seat'||id==='bell')this.saveHere()
 },
 endRun(v=true){previousVisit.leave.call(this,v);this.resetFollow()},
 lakeside(){
  this.drops=[];this.act.keys=0;document.body.classList.add('byLake')
 },
 waterPoint(x,y){
  const cam=camera(this.frame.cam,innerWidth,innerHeight),water=this.world.params.water;
  const dir=V.add(cam.dir,V.add(V.mul(cam.r,(2*x/innerWidth-1)*cam.A),V.mul(cam.u,(1-2*y/innerHeight)*cam.B)));
  const d=(water-cam.p[2])/dir[2],target=V.add(cam.p,V.mul(dir,d));
  const nav=this.walker.nav;
  if(!isFinite(d)||d<1.51||d>29||!nav.water.some(f=>f(target[0],target[1]))||nav.deck.some(([f])=>f(...target)))return null;
  target[2]+=.014;return target
 },
 toss(point){
  let a=this.act;if(!a||a.id!=='ripple'||a.castAt!=null&&a.t-a.castAt<.914)return;
  let target=(point||this.throwTo||this.world.params.ripple).slice();
  this.throwTo=null;
  const mark=throwBody(this.wear,a.t,a);
  const distance=dist2(mark.p,target);
  if(distance>11.75){target=V.mix(mark.p,target,11.75/distance)}
  target[2]=this.world.params.water+.016;
  a.lookAt=target;a.castAt=a.t;a.aimYaw=lookAtBearing(mark.p,target);
  const start=throwBody(this.wear,a.t,a).release;
  this.drops.push({target,start,when:a.t+.516,fly:clamp(.358+dist2(start,target)*.042,.517,.99),seed:732+a.keys++*37});
  this.drops=this.drops.slice(-4);this.sound.burst(721,.092,.058)
 },
 touchScene(e){
  if(this.panel||this.welcome||this.clean)return;
  const x=e.clientX,y=e.clientY,cam=this.frame.cam;
  if(this.cue?.id==='red'){
   const target=inView(cam,[0,0,5.6]);
   if(target&&Math.hypot(target.x-x,(target.y-y)*.75)<Math.max(47,innerWidth*.048,Math.min(165,innerWidth*4.25/target.z))){this.action();return}
  }
  if(this.body){
   let a=inView(cam,loc(this.body.p,0,0,0,this.body.opts.sit?1.22:1.79)),b=inView(cam,this.body.p);
   if(a&&b&&x>Math.min(a.x,b.x)-Math.max(28,(b.y-a.y)*.194)&&x<Math.max(a.x,b.x)+Math.max(28,(b.y-a.y)*.194)&&y>a.y-21&&y<b.y+12){this.changeCoat();return}
  }
  if(this.cue?.id==='ripple'||this.act?.id==='ripple'){
   const target=this.waterPoint(x,y);
   if(target){if(!this.act){this.throwTo=target;this.action()}else this.toss(target)}
   else if(this.act)this.hint('往栏杆外的水面点一下',1540)
  }
 },
 recordStop(a){
  if(!a||a.sail||!CAMPUS_STOPS[a.id])return;
  const id=a.id,old=this.stamps.has(id);if(old)return;
  this.stamps.add(id);this.lastStop=id;
  this.photos[id]=snapshot(this,id,id==='red'&&!a.balcony?'hua':this.key);
  this.updateCount();preservePhotos(this);this.saveHere();
  const n=this.stamps.size;
  this.sound.fx(n===3?'重逢':'灯',n===3?.41:.267,.138);
  this.clearFeedback();this.feedbackActive=true;
  const c=el('momentum');c.hidden=false;
  el('inkMark').textContent=CAMPUS_STOPS[id].name+'　'+countLabel(this);
  el('goOn').textContent=weWent(placeFor(this))+'　→';
  el('thumbNew').src='a/t/'+this.photos[id].key+'.webp';
  requestAnimationFrame(()=>{if(this.lastStop===id)this.makeThumb(id)});
  this.feedback=setTimeout(()=>{c.hidden=true;this.feedbackActive=false;this.fresh=true},n===3?2120:3750);
  if(n===3&&!this.asked)this.noteSoon=setTimeout(()=>this.maybeNote(),2050)
 },
 maybeNote(){
  if(this.asked||this.stamps.size<3)return;
  if(this.page!=='play'||this.panel||document.hidden||this.guide){this.noteSoon=setTimeout(()=>this.maybeNote(),945);return}
  this.clearFeedback();arriveNote(this)
 }
});


function menuSheet(g){
 onPaper(g,'sideMenu','<h2 id="panelTitle">情系华一</h2>'+
  rule('我的返校照','seeMoments',g.stamps.size+' 张')+
  rule('约同学','planVisit')+
  rule('晚言和晚云落','tinyBoats','两只纸船','coupleRow')+
  rule('设置与制作信息','tune')+shortCredit());
 press('seeMoments',()=>g.album());press('tune',()=>infoSheet(g));
 press('planVisit',()=>g.friendInvite());press('tinyBoats',()=>g.toBoats())
}
function picker(title,id,options,choice){
 return '<label class="selectline"><span>'+title+'</span><select id="'+id+'">'+options.map((w,j)=>'<option value="'+j+'"'+(choice===j?' selected':'')+'>'+w+'</option>').join('')+'</select></label>'
}
function infoSheet(g){
 onPaper(g,'preferences','<h2 id="panelTitle">设置与制作信息</h2>'+
  picker('天气','weatherPick',PRESETS.map(s=>s.label),g.sky)+
  picker('视角','viewPick',['肩后看校园','第一人称'],+g.firstPerson)+
  picker('环境声','audioPick',['关','开'],+g.sound.on)+
  (g.lightMode?'<p class="rowHint">轻量全景 · 拖动环顾，点地图换地方。</p>':picker('画质','qualityPick',['流畅','自动','清晰','精细'],g.quality))+
  rule('换校服','dressMe',coatTitle(g.wear))+
  '<details class="explain"><summary>怎么走</summary><p>'+(g.lightMode?'从「附近」走到相邻的地点，拖动看四周。':g.touch?'左手推摇杆，推到底就跑。右手拖动画面看四周。':'按 W A S D 走路，按住 Shift 跑。拖动画面看四周，按 E 做眼前的动作。')+
  '点人物能换校服。点左上角看任务，点地图选地点或让人带路。每次完成一个新动作，都会留下一张返校照。</p>'+
  (g.touch||g.lightMode?'':'<p>M 地图　B 任务　P 返校照　G 带路<br>T 天气　F 全屏　V 声音　Tab 隐藏界面<br>R 飞行或落地　E 上升　Q 下降</p>')+'</details>'+
  '<details class="explain"><summary>关于这座校园</summary><p>华中师范大学第一附属中学 · 汤逊湖校区<br>'+schoolAuthor+'</p><p>为「情系华一」做的一次校友创作。建筑与环境经过美术重建，人物为虚构角色。校服参考历年校园照片，门禁为游戏模拟。</p><p>进度和接力卡保存在当前浏览器。明信片只在本机生成，分享图片前请留意上面的文字。清除网站数据前，记得导出进度。</p><p><a href="credits.txt" target="_blank" rel="noopener noreferrer">制作素材与来源 ↗</a>　'+creditLink+'</p></details>'+
  '<div class="settingsFooter"><button id="showFilm">重看序章</button>'+(document.fullscreenEnabled||document.webkitFullscreenEnabled?'<button id="wideNow">'+(document.fullscreenElement?'退出全屏':'全屏')+'</button>':'')+'<button id="returnDoor">回到首页</button></div>'+shortCredit());
 el('weatherPick').onchange=e=>{g.setWeather(+e.target.value,0);g.saveHere()};
 el('viewPick').onchange=e=>{g.firstPerson=!!+e.target.value;g.fresh=true;g.saveHere()};
 el('audioPick').onchange=e=>{g.setSound(!!+e.target.value);g.saveHere()};
 if(el('qualityPick'))el('qualityPick').onchange=e=>{g.changeQuality(+e.target.value);g.saveHere()};
 press('dressMe',()=>g.changeCoat(true));
 press('showFilm',()=>g.replay());press('wideNow',()=>g.full());
 press('returnDoor',()=>{closeSheet(g);g.home()})
}
Object.assign(Campus.prototype,{
 connectMap(){
  const box=$('.maplist'),nav=document.createElement('nav');
  nav.className='mapOptions';
  nav.innerHTML='<button id="mapRoutes">带我去</button><button id="mapAir">全校鸟瞰</button><button id="mapFly">'+(this.walker.fly?'落地':'飞行')+'</button><button id="mapPan">全景</button>';
  box.insertBefore(nav,el('places'));
  const note=box.querySelector('header .tip');if(note)note.hidden=true;
  press('mapRoutes',()=>guideSheet(this));press('mapAir',()=>{this.closeWelcoming();this.toAtlas()});
  press('mapFly',()=>{closeSheet(this);this.closeWelcoming();this.clearFeedback();this.changeMode()});
  press('mapPan',()=>{this.closeWelcoming();this.saveHere();this.panorama()});
  for(const b of $$('[data-place]')){
   const id=sameSpot(b.dataset.place);
   if(id&&this.stamps.has(id))b.querySelector('span').insertAdjacentHTML('beforeend','<small class="mapTick"> ✓</small>')
  }
 },
 missionList(){
  let more=this.stamps.size>=3,next=placeFor(this);
  const words=more?'还想去哪里走走？':'想去哪儿就去哪儿，完成小事还能留张照片。';
  let rows=campusCodes.map(id=>{
   const a=CAMPUS_STOPS[id],done=this.stamps.has(id);
   return '<div class="stopRow '+(done?'done':next===id?'recommended':'')+'"><button data-spot="'+id+'"><img src="a/t/'+a.key+'.webp" alt=""><span><b>'+a.name+'</b><small>'+a.hint+'</small></span><em>'+(done?'✓':next===id?'去这里':'›')+'</em></button>'+(done?'<div class="stopOptions"><button data-card="'+id+'">看照片</button><button data-slip="'+id+'">寄明信片</button></div>':'')+'</div>'
  }).join('');
  onPaper(this,'missions','<div class="taskHead"><h2 id="panelTitle">返校任务</h2><span>'+countLabel(this)+'</span></div><p class="rowHint">'+words+'</p>'+
   (more?'<button class="inkButton" id="entireAlbum">挑一张返校照</button>':'')+
   '<section class="tripList">'+rows+'</section>'+
   '<p class="rowHint">在到过的地方，点信封就能给下一位寄明信片。</p>');
  eventsFor('[data-spot]',b=>this.toStation(b.dataset.spot));
  eventsFor('[data-card]',b=>this.album(b.dataset.card));
  eventsFor('[data-slip]',b=>this.letters(b.dataset.slip));
  press('entireAlbum',()=>this.album())
 },
 changeCoat(back=false){
  let cards=[0,10,5,7,14].map((id,i)=>'<button data-wear="'+id+'" aria-pressed="'+(id===this.wear)+'"><img src="a/u7/'+id+'-2.webp?v=8" alt=""><b>'+coatTitle(id)+'</b></button>').join('');
  onPaper(this,'clothes','<h2 id="panelTitle">今天穿哪一套？</h2><div class="clothesGrid">'+cards+'</div><p class="rowHint" id="outfitStatus">换好后，下一张返校照就穿这一套。</p><button class="inkButton" id="wearIt">穿这套</button>');
  let which=this.wear;
  eventsFor('[data-wear]',b=>{
   which=+b.dataset.wear;
   for(const k of $$('[data-wear]'))k.setAttribute('aria-pressed',String(k===b));
  });
  press('wearIt',async()=>{
   const b=el('wearIt'),copy=el('outfitStatus');b.disabled=true;b.textContent='换装中…';
   try{
    await (this.r.students||new Students(this.r)).ensure([which]);
    if(!b.isConnected)return;
    this.dressed=true;this.wear=which;this.lastLook=which;this.saveHere();this.fresh=true;
    if(back)infoSheet(this);else closeSheet(this)
   }catch{if(!copy.isConnected)return;copy.textContent='校服暂时没载入。请再试一次。';b.disabled=false;b.textContent='穿这套'}
  })
 },
 friendInvite(){
  if(!this.frame?.cam)return;
  this.clearFeedback();
  try{
   // Invitations have a separate clean clue and recipient. No paper or saved photo enters the URL.
   const frame={...this.frame},cam=frame.cam;
   delete frame.actors;delete frame.soles;delete frame.ground;
   const ratio=clamp(pageSize(),.68,1.88),w=ratio>1?1080:Math.round(980*ratio),h=ratio>1?Math.round(1080/ratio):980;
   let c=this.drawMemory(frame,w,h,1);
   const g=this.walker,photo={canvas:c,name:niceName(this.key,this.world),key:this.key,sky:this.sky,
    weather:PRESETS[this.sky].label,cam:{...cam,p:[...cam.p],at:[...cam.at]},actor:null,subject:null,
    time:this.frame.time,link:viewURL(this,cam),guestPoint:g.p.slice(),guestYaw:g.yaw,guestTilt:g.pitch,
    original:pictureURL(c)};
   this.composeInvite(photo)
  }catch(e){
   console.warn('邀请改用地点卡',e);
   this.saveVisit();
   location.href='./reunion.html?compose=1'
  }
 }
});


// Stored negatives are compact, deterministic records. Rebuilding a print never uses a visitor's later clothes or weather.
const PRINT_W=1440,PRINT_H=1920,PRINT_EDGE=55,PRINT_BH=1662;
function stillShot(g,record,empty=false){
 const id=record.wear,stop=record.id,world=g.world,aspect=(PRINT_W-2*PRINT_EDGE)/PRINT_BH;
 const q={time:32.68,...WINTER_LIGHT[record.sky],props:[],director:true,exposure:1.035,grade:1,strength:.888};
 let desc=null;
 const watch=(p,at,fov,focus=0,aperture=0)=>({p,at,fov,fixH:true,focus,aperture});
 const person=(p,yaw,opts={})=>{desc={p,yaw,opts:{...opts,portrait:true}}};
 const near=(p,yaw,side,back,h,cx,cy,z,width)=>{
  let f=2*Math.atan(.5*width/back)/d2r;
  return watch(loc(p,yaw,side,-back,h),loc(p,yaw,cx,cy,z),f,back,.0012)
 };
 if(stop==='red'&&record.key!=='hua'){
  const p=[56.412,44.494,7.564],yaw=lookAtBearing(p,[0,0]);
  const eye=loc(p,yaw,.576,-2.264,1.679);
  q.cam={...gaze(eye,yaw-.118,-.135,34.33),fixH:true,focus:2.28,aperture:.00026};
  person(p,yaw-.342,{turn:.484,grip:.876,tuck:.817,lean:.148,heel:.123,nod:.016,swish:.06});
  if(empty)q.cam=watch([57.13,44.794,9.109],[.42,-.21,3.44],38.18)
 }else if(stop==='red'){
  const p=[1.087,-23.198,.092],yaw=lookAtBearing(p,[0,0]);
  q.cam={...gaze(loc(p,yaw,.928,-3.282,1.01),yaw-.148,.056,39.3),fixH:true};
  person(p,yaw-.306,{turn:.691,nod:.16,grip:.626,tuck:.338,heel:.17})
 }else if(stop==='ripple'){
  const a=throwBody(id,2.02,{castAt:0}),p=a.p;
  person(p,a.yaw,{...a.opts,turn:1.47,look:.125,swish:.11,nod:.014,grip:1,smile:.621});
  q.cam=near(p,RAIL_YAW,.735,2.526,1.47,.222,.102,1.344,1.224);
  q.cam.aperture=.00274;
  q.rings=[-149.68,65.661,1.126,.988];
  if(empty)q.cam=watch([-143.949,64.302,1.529],[-163.92,73.298,.815],42)
 }else if(stop==='seat'){
  const s=record.side||1,b=restBody(id,s,0,4.97);
  b.p=benchPlan(s,0,.371*s).p;
  const a=s*PI/2-.587*s;
  person(b.p,b.yaw,{...b.opts,turn:-.807*s,look:-.129,nod:.004,smile:.513});
  q.cam=near(b.p,a,-.06,2.847,1.27,.291*s,0,.903,2.065);
  if(empty)q.cam=watch([-164.579,64.258,1.531],[-164.589,71.236,2.161],52.865)
 }else if(stop==='night'){
  const p=[242.627,-58.46,.012],a=lookAtBearing(p,world.spot.dorm.at);
  person(p,a-.316,{nod:.144,turn:.722,grip:.931,tuck:.174});
  q.cam={...gaze(loc(p,a,1.11,-3.344,1.179),a-.162,.117,46.4),fixH:true};
  q.lightTime=8.302
 }else if(stop==='race'){
  const route=new TrackRun(g.film),p=route.lane(route.length-.57,.111);
  const a=lookAtBearing(p,route.lane(2,.11));
  person(p,a,{m:1,d:.003,run:1,lean:.83,look:.316,turn:.268,swish:.16,smile:.635});
  q.cam=near(p,a+Math.PI-.58,-.221,4.55,.921,.091,0,1.119,2.221);
  if(empty)q.cam=watch(route.lane(3,.75),route.lane(45,2.966),51.07)
 }else if(stop==='meal'){
  const a=foodBody(world,id,2.22),p=a.p;
  person(p,a.yaw,a.opts);q.props.push(['bowl',a.tray,-1.8856,1]);q.tray=[a.tray[0],a.tray[1],a.tray[2]+.107,1];
  q.cam=near(p,a.yaw-1.162,.178,1.637,1.681,.221,.162,1.266,1.428);
  if(empty)q.cam=watch(loc(p,a.yaw,.264,-.551,1.634),a.tray,42)
 }else if(stop==='bell'){
  const a=cardBody(world,id,2.627);
  person(a.p,a.yaw,a.opts);
  if(!empty)q.props.push(['ticket',a.ticket,-a.yaw,.969,.999]);
  q.cam=near(a.p,a.yaw-1.173,.109,1.146,1.615,.193,.131,1.241,1.137);
  if(empty)q.cam=watch([59.57,48.868,9.179],[66.888,50.493,9.03],59.62)
 }
 if(desc&&!empty)pose(q,id,desc.p,desc.yaw,desc.opts);
 if(!q.cam)throw Error('找不到照片的机位');
 return q
}
function paperPrint(g,image,record){
 const canvas=canvasOf(PRINT_W,PRINT_H),ctx=canvas.getContext('2d');
 ctx.fillStyle='#fffdf7';ctx.fillRect(0,0,PRINT_W,PRINT_H);
 ctx.imageSmoothingQuality='high';ctx.drawImage(image,PRINT_EDGE,PRINT_EDGE,PRINT_W-2*PRINT_EDGE,PRINT_BH);
 const ink=g.navy;
 ctx.fillStyle='#173044';
 if(ink?.naturalWidth)ctx.drawImage(ink,PRINT_EDGE-2,1762,352,115);
 else writeLabel(ctx,'情系华一',PRINT_EDGE,1819,429,69,typeSong,700);
 writeLabel(ctx,CAMPUS_STOPS[record.id].name+'　·　'+PRESETS[record.sky].label,PRINT_W-PRINT_EDGE-8,1821,820,48,typeSong,500,'right');
 const sign=ownMark7();if(sign){ctx.fillStyle='#596f7c';writeLabel(ctx,sign,PRINT_EDGE+386,1820,398,34,typeSans,500)}
 return canvas
}
function pictureAd(g,image,record,url){
 const c=canvasOf(1440,2164),ctx=c.getContext('2d');
 ctx.fillStyle='#fffdf7';ctx.fillRect(0,0,c.width,c.height);
 ctx.drawImage(image,0,0,1440,1920);ctx.fillStyle='#193748';
 ctx.fillRect(60,1917,1066,2);
 writeLabel(ctx,'下课了，去湖边吗？',62,1990,1020,60,typeSong,600);
 ctx.fillStyle='#596f7c';writeLabel(ctx,'长按识别，回到照片里的地方',66,2077,1050,41,typeSans);
 ctx.drawImage(inviteCode(url,240),1166,1904);
 return c.toDataURL('image/png')
}
function savePaperFace(g,url,filename,back){
 if(!g.touch&&!wxBrowser){goDownload(url,filename);return}
 openSheet(g,'printZoom','<div class="holdPhoto"><h2 class="sr" id="panelTitle">保存图片</h2><img id="holdFile" alt="返校照"><p>长按图片，选择「保存图片」</p><div><button id="backToPhotos">返回</button>'+(!wxBrowser?'<button id="downloadAlso">下载原图</button>':'')+'</div></div>');
 el('holdFile').src=url;
 press('backToPhotos',back);press('downloadAlso',()=>goDownload(url,filename))
}
Object.assign(Campus.prototype,{
 drawMemory(frame,w,h,n=1){
  const r=this.r,old=[r.canvas.width,r.canvas.height,r.fast,r.quality,r.smooth];
  const c=canvasOf(w,h);
  try{
   r.fast=0;r.smooth=false;
   r.expose(c.getContext('2d'),frame,w,h,n);
   if(r.gl.isContextLost())throw Error('画面暂时不可用');
   return c
  }finally{
   r.fast=old[2];r.smooth=old[4];r.size(old[0],old[1]);
   if(this.frame?.cam)r.draw(this.frame);
   this.fresh=true
  }
 },
 async memoryFile(record,empty=false,small=false){
  const code=[record.id,record.ts,record.wear,record.sky,+empty,+small].join('.');
  this.images??=new Map();
  if(this.images.has(code))return this.images.get(code);
  if(!empty)await (this.r.students||new Students(this.r)).ensure([record.wear]);
  const frame=stillShot(this,record,empty);
  const k=small?.186:this.weak?.74:1,n=small||this.touch||this.weak?1:4;
  const w=Math.round((PRINT_W-PRINT_EDGE*2)*k),h=Math.round(PRINT_BH*k);
  const c=this.drawMemory(frame,w,h,n);
  if(!small&&this.navy?.decode)await this.navy.decode().catch(()=>{});
  const url=small?c.toDataURL('image/jpeg',.88):paperPrint(this,c,record).toDataURL('image/jpeg',.959);
  const file={url,cam:frame.cam,href:viewURL(this,frame.cam,record.sky,record.key),empty};
  if(this.images.size>13)this.images.delete(this.images.keys().next().value);
  this.images.set(code,file);return file
 },
 async makeThumb(id){
  try{
   const file=await this.memoryFile(this.photos[id],false,true);
   if(this.lastStop===id)el('thumbNew').src=file.url
  }catch(e){console.warn('暂用地点预览',e)}
 },
 album(id,empty=false){
  this.clearFeedback();
  if(this.stamps.size===3&&!this.asked){this.asked=true;this.saveHere()}
  const all=Object.keys(this.photos).filter(c=>campusCodes.includes(c)).sort((a,b)=>this.photos[a].ts-this.photos[b].ts);
  if(!all.length){
   onPaper(this,'noShots','<h2 id="panelTitle">我的返校照</h2><p class="rowHint">到一处，留一张。先去三楼，找找窗外的红「華」吧。</p><img class="blankShot" src="a/k/balcony.webp" alt="教学楼三楼"><button class="inkButton" id="goStart">去三楼看看</button>');
   press('goStart',()=>this.toStation('red'));return
  }
  if(!all.includes(id))id=all.at(-1);
  const sel=all.map(code=>'<button data-pick="'+code+'" aria-pressed="'+(code===id)+'">'+CAMPUS_STOPS[code].name+'</button>').join('');
  let title=all.length===1?'第一张返校照':'这一趟，你想留下哪一张？';
  openSheet(this,'gallery','<article class="albumBox"><h2 id="panelTitle">'+title+'</h2><div class="printFrame"><img class="print" id="myPrint" alt="'+CAMPUS_STOPS[id].name+'返校照"><span id="paperWait">正在洗照片…</span></div><nav class="printTabs">'+sel+'</nav><div class="minorChoices"><button id="nature" aria-pressed="'+empty+'">'+(empty?'带上人物':'只看风景')+'</button><span></span><button id="shareView">发给同学</button></div><button id="savePrint" class="inkButton" disabled>保存这张照片</button><button id="keepWalking" class="quietBtn">继续逛逛</button></article>');
  const g=this,b=el('myPrint'),save=el('savePrint'),wait=el('paperWait'),forward=el('shareView');
  let current;forward.disabled=true;
  let rec=this.photos[id];
  this.galleryOptions7(id,empty);
  eventsFor('[data-pick]',v=>this.album(v.dataset.pick,empty));
  const node=$('[data-pick][aria-pressed=true]');if(node)node.parentElement.scrollLeft=node.offsetLeft-(node.parentElement.clientWidth-node.clientWidth)/2;
  press('nature',()=>this.album(id,!empty));
  press('keepWalking',()=>closeSheet(g));
  press('savePrint',()=>{if(current)savePaperFace(this,current.url,'情系华一 · '+CAMPUS_STOPS[id].name+'.jpg',()=>this.album(id,empty))});
  press('shareView',()=>{if(current)this.sendPrint(rec,current)});
  let begin;
  b.addEventListener('touchstart',e=>{begin=e.touches[0].clientX},{passive:true});
  b.addEventListener('touchend',e=>{let delta=e.changedTouches[0].clientX-begin;if(Math.abs(delta)>62&&all.length>1)this.album(all[mod(all.indexOf(id)+(delta<0?1:-1),all.length)],empty)},{passive:true});
  requestAnimationFrame(()=>requestAnimationFrame(async()=>{
   if(!b.isConnected)return;
   try{
    current=await this.memoryFile(rec,empty,false);
    if(!b.isConnected)return;b.src=current.url;
    await b.decode?.().catch(()=>{});if(!b.isConnected)return;
    wait.hidden=true;b.classList.add('developed');forward.disabled=save.disabled=false
   }catch(e){
    if(!b.isConnected)return;
    console.warn('留影',e);wait.textContent='照片没能打开，点一下重试';wait.style.pointerEvents='auto';wait.onclick=()=>this.album(id,empty)
   }
  }))
 },
 sendPrint(rec,file){
  const back=()=>this.album(rec.id,file.empty);
  onPaper(this,'viewSend','<h2 id="panelTitle">发给同学</h2><p class="rowHint">对方点开链接，就能看到'+CAMPUS_STOPS[rec.id].name+'的同一片天。链接只带机位和天气。</p><img id="sharePreview" class="shareMini" alt="分享的返校照"><button class="inkButton" id="shareAngle">复制地点链接</button><button class="quietBtn" id="codePhoto">保存带码邀请图</button><button class="quietBtn" id="returnPrint">返回选片</button>');
  const pic=el('sharePreview');pic.src=file.url;
  press('shareAngle',async()=>{const ok=await copyURL(file.href);if(pic.isConnected)this.shareLink(file.href,ok,back)});
  press('codePhoto',async()=>{
   let source=await picOf(file.url);
   if(!pic.isConnected)return;
   const result=pictureAd(this,source,rec,file.href);
   savePaperFace(this,result,'情系华一 · 带码邀请.png',()=>this.sendPrint(rec,file))
  });
  press('returnPrint',back)
 }
});



// A public note has its own one-use receipt. It is never added to a photo or an invitation.
// The free static edition has no shared mailbox. Text stays in the picture
// on the device. A recipient's QR leads only to the scene's matching photo.
const charLen=s=>[...s].length;
function noteTop(id,type='校友明信片'){return '<div class="eyeline"><span>'+CAMPUS_STOPS[id].name+' · '+type+'</span></div>'}
function noteEnd(g,id,after){
 return '<button class="quietBtn" id="skipMemo">'+(after?'先看返校照':'继续逛逛')+'</button>'
}
function noteBindings(g,id,after){press('skipMemo',()=>{if(after)g.album(id);else closeSheet(g)})}
function postcardLine7(text){
 const parts=[...text.trim().replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,'')].slice(0,40);
 return parts.length<=20?[parts.join('')]:[parts.slice(0,20).join(''),parts.slice(20).join('')]
}
function letterPicture7(g,r,im,words){
 const c=canvasOf(1440,2236),p=c.getContext('2d');
 p.imageSmoothingQuality='high';p.fillStyle='#fcfaf0';p.fillRect(0,0,1440,2236);
 const width=1332,height=1552,ratio=Math.max(width/im.width,height/im.height);
 p.drawImage(im,(im.width-width/ratio)/2,(im.height-height/ratio)/2,width/ratio,height/ratio,54,54,width,height);
 p.fillStyle='#193647';
 const tag=CAMPUS_STOPS[r.id].name;
 writeLabel(p,tag+'　·　'+PRESETS[r.sky].label,60,1690,884,44,typeSong,650);
 p.fillStyle='#a6402b';p.fillRect(60,1766,7,151);
 p.fillStyle='#243d4b';const lines=postcardLine7(words);
 lines.forEach((line,i)=>writeLabel(p,line,100,lines.length===1?1843:1802+i*85,1258,60,typeSong,500));
 p.fillStyle='#bdc6c4';p.fillRect(60,1981,1044,2);
 if(g.navy?.naturalWidth)p.drawImage(g.navy,60,2045,347,113);
 else{p.fillStyle='#193647';writeLabel(p,'情系华一',60,2104,369,62,typeSong,600)}
 p.fillStyle='#536a76';writeLabel(p,'识码回到这里，也拍一张吧。',460,2106,640,42,typeSong,500);
 p.drawImage(inviteCode(smallLink7('card',r.id+'.'+cardValue7(r)),256),1143,1946);
 return c.toDataURL('image/jpeg',.954)
}
const memoActions={
 hasMemo(){return !!readLocal('printed7',false)},
 letters(id,after=false){
  if(!this.stamps.has(id)||!CAMPUS_STOPS[id])return;
  this.clearFeedback();this.writeMemo(id,after,false)
 },
 writeMemo(id,after=false,first=false,manual=null){
  const station=CAMPUS_STOPS[id],key='draft.'+id;
  const init=manual??readLocal(key,'');
  onPaper(this,'editLetter',noteTop(id)+'<h2 id="panelTitle">给下一个'+station.to+'</h2>'+
   '<textarea id="publicDraft" rows="2" aria-label="想留给校友的话" placeholder="'+(first?'你愿意给这里留第一句话吗？':'想起了哪件事？')+'" autocomplete="off" spellcheck="false"></textarea>'+
   '<div class="counters"><span id="localState"></span><b id="nChars">0 / 40</b></div><p class="letterInfo">只在这台设备上排版。存好图片就能发给同学，请别写私人信息。</p>'+
   '<p id="memoTrouble" class="readState" aria-live="polite" hidden></p><button class="inkButton" id="previewMemo">预览明信片</button>'+noteEnd(this,id,after));
  let field=el('publicDraft'),count=el('nChars'),state=el('localState'),error=el('memoTrouble');
  field.value=String(init||'');
  const edit=()=>{
   if(field.composing)return;
   let t=field.value.replace(/[\r\n]/g,' ');
   if(charLen(t)>40)t=[...t].slice(0,40).join('');
   if(field.value!==t)field.value=t;
   count.textContent=charLen(t)+' / 40';error.hidden=true;
   state.textContent=t?(writeLocal(key,t)?'草稿只存在本机':'浏览器没有保存草稿'):'';
   if(!t)writeLocal(key,'')
  };
  edit();field.oninput=edit;field.oncompositionstart=()=>field.composing=true;field.oncompositionend=()=>{field.composing=false;edit()};
  field.onfocus=()=>setTimeout(()=>{if(field.isConnected)field.scrollIntoView({block:'nearest'})},275);
  press('previewMemo',()=>{
   let message=field.value.trim();
   if(!message){error.hidden=false;error.textContent='先写一句再预览，或者直接跳过。';field.focus();return}
   this.reviewNote(id,message,after)
  });
  noteBindings(this,id,after)
 },

 async reviewNote(id,message,after){
  const r=this.photos[id];
  if(!r){this.hint('先在这里拍一张返校照。');return}
  onPaper(this,'approveNote',noteTop(id,'寄给同学')+'<h2 id="panelTitle">给你寄张明信片</h2>'+
   '<img id="postPicture7" hidden alt="带有你留言的明信片"><p class="rowHint" id="postNotice7" role="status">正在装进返校照…</p><button class="inkButton" id="confirmMemo" disabled>保存明信片</button><button class="quietBtn" id="editAgain">修改留言</button>'+noteEnd(this,id,after));
  const notice=el('postNotice7'),picture=el('postPicture7'),save=el('confirmMemo');
  noteBindings(this,id,after);
  press('editAgain',()=>this.writeMemo(id,after,false,message));
  try{
   const image=await picOf(fallbackPrint(r,false).image);
   if(this.navy?.decode)await this.navy.decode().catch(()=>{});
   if(!picture.isConnected)return;
   picture.src=letterPicture7(this,r,image,message);
   if(picture.decode)await picture.decode().catch(()=>{});
   if(!picture.isConnected)return;
   picture.hidden=false;save.disabled=false;
   notice.textContent='保存后自己发给同学。纸条只印在照片上，二维码只带地点、天气和游戏校服。';
   press('confirmMemo',()=>{
    writeLocal('printed7',true);
    savePaperFace(this,picture.src,'情系华一 · '+CAMPUS_STOPS[id].name+'明信片.jpg',()=>this.reviewNote(id,message,after))
   })
  }catch{
   if(!picture.isConnected)return;
   notice.textContent='照片加载失败，留言还在。';
   save.disabled=false;save.textContent='再试一次';press('confirmMemo',()=>this.reviewNote(id,message,after))
  }
 }
};
Object.assign(Campus.prototype,memoActions);


// Two independently lit folded boats on the same 3D lake. No separate movie or player.
const boatMark='<svg viewBox="0 0 61 40" aria-hidden="true"><path d="m4 15 26 7 27-7-12 17H16ZM5 15l28 2 23-2M13 16 27 3l17 14M27 3l4 18M13 33h34"/></svg>';
function boatUI(g,box){
 box.hidden=false;box.className='';
 box.innerHTML='<header><b>博雅湖　·　知行亭</b><button id="boatsHome" type="button">返回校园</button></header>'+
  '<section id="verses" aria-live="polite"><p>从华一到华科</p><h2>这一次，我们一起走回来。</h2></section>'+
  '<button class="boatTag ocean" id="tagF" aria-label="点亮晚言的蓝船">晚言</button><button class="boatTag sunset" id="tagJ" aria-label="点亮晚云落的红船">晚云落</button>'+
  '<div id="twins"><p id="askForLights">'+(g.touch?'一人点亮一只纸船':'两个人，各按住一个键')+'</p><div>'+
  '<button class="lighter ocean" id="boatF" aria-label="点亮晚言的蓝船" aria-pressed="false">'+boatMark+'<span>晚言</span><kbd>F</kbd></button>'+
  '<button class="lighter sunset" id="boatJ" aria-label="点亮晚云落的红船" aria-pressed="false">'+boatMark+'<span>晚云落</span><kbd>J</kbd></button></div>'+
  '<p id="soloHelp">一个人也可以依次点亮</p></div><footer hidden><button id="boatAnother">再放一次</button><button id="boatEnd">接着走</button></footer>';
 let s=g.flotilla;
 function flick(i){
  if(!s||s.burning[i]||g.page!=='boats')return;
  if(g.sound.on)g.sound.init();
  s.burning[i]=true;
  let side=i?'J':'F';
  el('boat'+side).setAttribute('aria-pressed','true');el('tag'+side).classList.add('lit');
  el('askForLights').textContent=s.burning.every(Boolean)?'两只纸船都亮了。':'再点亮另一只。';
  g.sound.tone(i?880:659,i?1175:881,.561,.051,0,'sine',i?.34:-.34);
  if(s.burning.every(Boolean)){s.start=s.t+.45;box.classList.add('adrift');g.sound.fx('水',.31,.318)}
 }
 for(let i=0;i<2;i++)for(const name of ['boat','tag']){
  const b=el(name+(i?'J':'F'));
  b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture?.(e.pointerId);flick(i)};
  b.onclick=()=>flick(i);b.oncontextmenu=e=>e.preventDefault();b.ondragstart=()=>false
 }
 box.onpointerdown=e=>{
  if(e.target!==box||!s.screen)return;
  for(let i=0;i<2;i++){const p=s.screen[i];if(p&&Math.hypot(p.x-e.clientX,(p.y-e.clientY)*1.27)<68){flick(i);break}}
 };
 const leave=()=>g.boatEnd();
 press('boatAnother',()=>g.toBoats());press('boatEnd',leave);press('boatsHome',leave);
 g.boatFocus=e=>{
  if(g.page!=='boats'||!['KeyF','KeyJ','Escape'].includes(e.code))return;
  e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
  if(e.code==='Escape')leave();else flick(e.code==='KeyJ'?1:0)
 };
 window.addEventListener('keydown',g.boatFocus,true)
}
function newFlotilla(g){
 if(g.boatFocus)window.removeEventListener('keydown',g.boatFocus,true);
 g.flotilla={t:0,start:null,flame:[0,0],burning:[false,false],arrived:false};
 boatUI(g,el('twilight'))
}
function driftState(g,dt){
 let s=g.flotilla;
 const t=s.t+=dt,age=s.start==null?0:Math.max(0,t-s.start);
 const joining=smooth(age/4.62),sailing=smooth(age/10.44),end=smooth((age-3.6)/3.28);
 if(!s.arrived&&age>=4.23){
  s.arrived=true;el('twilight').classList.add('alongside');
  el('twilight').querySelector('footer').hidden=false;
  g.sound.fx('重逢',.473);g.sound.burst(994,.171,.086)
 }
 return {s,t,age,joining,sailing,end}
}
Object.assign(Campus.prototype,{
 toBoats(){
  if(this.panel)closeSheet(this);
  if(this.page!=='boats'){this.saveHere();this.clearFeedback();this.input.clear(true);this.holdOnTo=this.frame}
  this.hide(false);this.mode('boats');newFlotilla(this);
  this.reveal(.61,520);this.fresh=true;this.sound.mix(.8)
 },
 boatEnd(){
  if(this.page!=='boats')return;
  window.removeEventListener('keydown',this.boatFocus,true);
  const box=el('twilight');box.hidden=true;box.replaceChildren();
  this.flotilla=null;this.mode('play');this.frame=this.holdOnTo;this.holdOnTo=null;
  this.input.clear(true);this.sound.mix(1);this.fresh=true;this.reveal(.475,411);this.keepHUD()
 },
 boatFrame(dt){
  const {s,t,age,joining,sailing,end}=driftState(this,dt);
  const steady=t*.845,z=this.world.params.water+.019;
  const q={time:86+t,props:[],snow:1,night:.957,grade:1,exposure:1.071,director:true,strength:.914};
  const mid=[-157.361+5.571*sailing,71.36-3.01*sailing+.071*Math.sin(steady*.333),z];
  const narrow=pageSize()<.86,swivel=-.165-.61*end+.037*Math.sin(t*.236);
  const depth=(narrow?3.096:3.631)+end*.924+.046*Math.sin(t*.54);
  const eye=V.add(mid,[depth*Math.cos(swivel),depth*Math.sin(swivel),1.065+.025*Math.sin(t*.631)-.234*end]);
  const aim=V.add(mid,[0,.015,.236+.334*end]);
  const span=narrow?2.89:clamp(pageSize()*2.57,3.69,8.27);
  q.cam={p:eye,at:aim,fixH:true,fov:2*Math.atan(span*.5/depth)/d2r,focus:depth+.171,aperture:.001851};
  let j=0;
  for(const side of [-1,1]){
   const gap=lerp(.746,.313,joining)+.042*Math.sin(steady*1.113+side*.314);
   const p=V.add(mid,[(gap*.413+.046*Math.sin(1.047*steady))*side,(gap*.911+.052*Math.sin(.763*steady))*side,.012*Math.sin(steady*1.84+side)]);
   const yaw=-.692-.191*side*(1-joining)+.103*Math.cos(steady*.95+side*.732);
   const lamp=s.flame[j]=Math.min(1,s.flame[j]+(s.burning[j]?dt*2.465:0));
   const light=smooth(lamp);
   q.props.push([j?'starboard':'port',p,yaw,.975,.948+.014*Math.sin(2.22*steady+side),.886+.34*light]);
   const candle=[p[0]+.218*Math.cos(yaw),p[1]+.218*Math.sin(yaw),p[2]+.207];
   if(light>.01)q.props.push(['lantern',candle,yaw,.57+.62*light,.87+.49*light+.067*Math.sin(9.3*t+side),1.56]);
   q['trail'+j]=[...candle,(.043+light*1.58)*(.931+.064*Math.cos(t*3.2+side))];
   const point=inView(q.cam,V.add(p,[0,0,.425]));
   if(point){
    s.screen??=[];s.screen[j]=inView(q.cam,V.add(p,[0,0,.152]));
    const tag=el(j?'tagJ':'tagF');
    if(!tag.lastPoint||Math.abs(tag.lastPoint.x-point.x)>4.2||Math.abs(tag.lastPoint.y-point.y)>4.2){
     tag.lastPoint=point;tag.style.left=point.x+'px';tag.style.top=(point.y-20)+'px'
    }
   }
   j++
  }
  return q
 }
});



// Also played on older WeChat webviews and after a WebGL context loss.
// Use six native CSS faces per panorama and the same seven stamps, papers and saves.
const SIMPLE_TOUR={"names":["balcony","class","focus","stairs","east","west","court","hua","behind","plaza","pool","waterline","boya","arch","pavilion","couplet","sail","gate","sign","walkin","avenue","bird","science","art","dial","library","office","earth","field","stand","goal","gym","ball","path","meal","lunch","dorm"],"spots":{"balcony":{"p":[57.178,44.765,9.152],"elev":-6.35,"theta":-133.49,"f":67.98,"label":"三楼走廊"},"class":{"p":[59.099,48.318,9.103],"elev":-0.03,"theta":68.997,"f":75.19,"label":"临湖教室"},"focus":{"p":[60.633,45.31,9.147],"elev":-3.32,"theta":-126.919,"f":65,"label":"栏杆之间"},"stairs":{"p":[44.34,52.889,7.367],"elev":-18.45,"theta":-178.213,"f":76.22,"label":"楼梯间"},"east":{"p":[57.926,35.178,1.703],"elev":2.77,"theta":-107.419,"f":73.13,"label":"一号楼湖畔"},"west":{"p":[-52.045,45.293,12.766],"elev":-5.97,"theta":131.05,"f":65,"label":"四号楼走廊"},"court":{"p":[-79.61,63.199,1.681],"elev":8.33,"theta":82.885,"f":74.16,"label":"四、五号楼之间"},"hua":{"p":[1.5,-23.8,1.62],"elev":6.65,"theta":-3.606,"f":65,"label":"華字雕塑"},"behind":{"p":[-11.2,-10.68,1.59],"elev":13.06,"theta":46.361,"f":65.92,"label":"文化墙"},"plaza":{"p":[5.0,58.0,1.74],"elev":7.16,"theta":-3.366,"f":80.34,"label":"厚德广场"},"pool":{"p":[41.88,-7.71,1.727],"elev":3.4,"theta":42.209,"f":78.28,"label":"湖岸木台"},"waterline":{"p":[51.1,2.579,0.146],"elev":2.95,"theta":-92.889,"f":65,"label":"池畔倒影"},"boya":{"p":[-141.67,63.69,1.725],"elev":-1.3,"theta":-68.064,"f":65,"label":"博雅湖"},"arch":{"p":[-174.8871,101.8094,2.138],"elev":-4.92,"theta":96.897,"f":72.10000000000001,"label":"白石桥"},"pavilion":{"p":[-165.416,75.141,1.858],"elev":-5.18,"theta":124.433,"f":84.46000000000001,"label":"知行亭"},"couplet":{"p":[-164.437,62.977,1.652],"elev":4.55,"theta":0.132,"f":75.19,"label":"知行亭前"},"sail":{"p":[-156.492,38.512,1.907],"elev":-1.64,"theta":-10.354,"f":80.34,"label":"白帆水榭"},"gate":{"p":[-0.94,-124.516,1.751],"elev":0.92,"theta":2.228,"f":76.22,"label":"南大门"},"sign":{"p":[-11.846,-112.304,1.491],"elev":0.66,"theta":50.768,"f":83.43,"label":"校名石"},"walkin":{"p":[11.546,-105.017,1.758],"elev":2.86,"theta":-2.409,"f":74.16,"label":"南门内侧"},"avenue":{"p":[13.53,-79.624,1.689],"elev":4.36,"theta":-6.829,"f":65,"label":"棕榈树道"},"bird":{"p":[-56,-86,119],"elev":-31.23,"theta":38.089,"f":86.52,"label":"校园全景"},"science":{"p":[-2.117,106.234,1.742],"elev":16.57,"theta":3.412,"f":85.49000000000001,"label":"科教中心"},"art":{"p":[1.061,160.58,1.679],"elev":14.26,"theta":-2.394,"f":82.4,"label":"艺术中心"},"dial":{"p":[6.629,255.737,1.653],"elev":9.9,"theta":-147.516,"f":76.22,"label":"石书与日晷"},"library":{"p":[126.3185,134.5197,1.709],"elev":12.44,"theta":-38.041,"f":80.34,"label":"图书馆"},"office":{"p":[-123.3032,157.5604,1.687],"elev":14.4,"theta":46.608,"f":71.07000000000001,"label":"行政楼"},"earth":{"p":[-113.24,190.032,1.647],"elev":9.47,"theta":0.984,"f":71.07000000000001,"label":"地理园"},"field":{"p":[169.9232,135.4955,1.694],"elev":1.18,"theta":153.884,"f":75.19,"label":"蓝跑道"},"stand":{"p":[180.0617,75.2889,6.653],"elev":-4.7,"theta":52.563,"f":85.49000000000001,"label":"西看台"},"goal":{"p":[244.0204,85.0441,1.761],"elev":1.94,"theta":-64.802,"f":78.28,"label":"足球场"},"gym":{"p":[196.3214,35.0358,1.789],"elev":9.59,"theta":-159.032,"f":82.4,"label":"体育馆"},"ball":{"p":[82.4596,-58.7876,1.746],"elev":4.03,"theta":175.982,"f":71.07000000000001,"label":"篮球场"},"path":{"p":[122.8666,-70.7693,1.744],"elev":3.35,"theta":17.766,"f":79.31,"label":"石板路"},"meal":{"p":[272.7021,7.1674,1.713],"elev":11.29,"theta":91.47,"f":82.4,"label":"饮食中心"},"lunch":{"p":[299.23,4.6112,2.621],"elev":2.65,"theta":121.58,"f":79.31,"label":"一楼餐厅"},"dorm":{"p":[242.5485,-55.9966,1.674],"elev":10.76,"theta":161.675,"f":87.55,"label":"学生公寓"}},"groups":[["走廊出发",["balcony","class","focus","stairs","east","west","court"]],["来到广场",["hua","behind","plaza","pool","waterline"]],["博雅湖畔",["boya","arch","pavilion","couplet","sail"]],["从南门进来",["gate","sign","walkin","avenue","bird"]],["教学区",["science","art","dial","library","office","earth"]],["去操场",["field","stand","goal","gym","ball"]],["放学路上",["path","meal","lunch","dorm"]]],"connect":{"balcony":["hua","class","stairs","east"],"class":["balcony","stairs","focus"],"focus":["balcony","class","east"],"stairs":["east","balcony","class"],"east":["pool","plaza","stairs"],"west":["boya","court","plaza"],"court":["west","science","plaza"],"hua":["plaza","avenue","pool","behind"],"behind":["sign","hua","pool"],"plaza":["science","hua","east","west"],"pool":["hua","waterline","east"],"waterline":["hua","pool"],"boya":["pavilion","arch","sail","west"],"arch":["office","earth","pavilion","boya"],"pavilion":["boya","couplet","arch"],"couplet":["pavilion","sail"],"sail":["couplet","boya","behind"],"gate":["avenue","sign"],"sign":["walkin","gate"],"walkin":["avenue","sign","gate"],"avenue":["hua","gate","walkin"],"bird":["hua","boya","field","science","gate"],"science":["plaza","art","library","office"],"art":["dial","science","library"],"dial":["art","earth"],"library":["science","art","field"],"office":["arch","science","earth"],"earth":["office","arch","dial"],"field":["stand","goal","gym"],"stand":["field","goal"],"goal":["field","stand"],"gym":["field","ball","meal"],"ball":["gym","path"],"path":["ball","meal","dorm"],"meal":["lunch","gym","path"],"lunch":["meal","path"],"dorm":["meal","path"]}},PRINT_CAMS={"bell":{"p":[58.841747086728176,47.90760631014485,9.182],"at":[59.22444409876688,49.128805719322834,8.808],"fov":52.76956376714202,"fixH":true,"focus":1.146,"aperture":0.0012},"bell-clear":{"p":[59.57,48.868,9.179],"at":[66.888,50.493,9.03],"fov":59.62,"fixH":true,"focus":0,"aperture":0},"ripple":{"p":[-142.21230350478064,64.02714878477231,1.644],"at":[-144.84168278306393,64.53303178600314,1.518],"fov":27.238408571055096,"fixH":true,"focus":2.526,"aperture":0.00274},"ripple-clear":{"p":[-143.949,64.302,1.529],"at":[-163.92,73.298,0.815],"fov":42,"fixH":true,"focus":0,"aperture":0},"red":{"p":[57.83290615575134,46.34831866100408,9.243],"at":[57.13253777735988,45.64734107025509,9.108409688992651],"fov":34.33,"roll":0,"fixH":true,"focus":2.28,"aperture":0.00026},"red-clear":{"p":[57.13,44.794,9.109],"at":[0.42,-0.21,3.44],"fov":38.18,"fixH":true,"focus":0,"aperture":0},"seat":{"p":[-165.12366128223806,72.67510071050191,1.591],"at":[-162.55882508101132,73.9597116480534,1.224],"fov":39.86761396100669,"fixH":true,"focus":2.847,"aperture":0.0012},"seat-clear":{"p":[-164.579,64.258,1.531],"at":[-164.589,71.236,2.161],"fov":52.865,"fixH":true,"focus":0,"aperture":0},"meal":{"p":[305.9225696666923,0.974768999930292,2.702],"at":[307.14588935323786,2.2945185763689717,2.287],"fov":47.13016607745825,"fixH":true,"focus":1.637,"aperture":0.0012},"meal-clear":{"p":[306.26734331603285,2.2390123152131474,2.655],"at":[307.3169703268724,2.1874842828811345,2.235],"fov":42,"fixH":true,"focus":0,"aperture":0},"race":{"p":[175.39293229177352,137.83418832818018,1.032],"at":[171.646898878666,140.4355490620812,1.23],"fov":27.431604548558585,"fixH":true,"focus":4.55,"aperture":0.0012},"race-clear":{"p":[173.16192383861608,137.14715331201944,0.75],"at":[191.58160483285843,99.40175157789626,2.966],"fov":51.07,"fixH":true,"focus":0,"aperture":0},"night":{"p":[240.44130210980995,-55.69645866091736,1.2710000000000001],"at":[240.92672795799422,-56.56290836801276,1.3877332471444659],"fov":46.4,"roll":0,"fixH":true},"night-clear":{"p":[240.44130210980995,-55.69645866091736,1.2710000000000001],"at":[240.92672795799422,-56.56290836801276,1.3877332471444659],"fov":46.4,"roll":0,"fixH":true},"hua":{"p":[2.1676006287091405,-26.432966813003407,1.102],"at":[1.9743109824225131,-25.45342284286561,1.1579707352557556],"fov":39.3,"roll":0,"fixH":true},"hua-clear":{"p":[2.1676006287091405,-26.432966813003407,1.102],"at":[1.9743109824225131,-25.45342284286561,1.1579707352557556],"fov":39.3,"roll":0,"fixH":true}};
function fallbackPrint(record,empty=false){
 const code=record.id==='red'&&record.key==='hua'?'hua':record.id;
 return {image:'a/memory/'+code+'-'+record.sky+'-'+(empty?9:record.wear)+'.webp'+(empty?'':'?v=8'),cam:PRINT_CAMS[code+(empty?'-clear':'')]}
}
async function sparePhoto(g,record,empty,small){
 const {image,cam}=fallbackPrint(record,empty);
 if(!small&&g.navy?.decode)await g.navy.decode().catch(()=>{});
 const url=small?image:paperPrint(g,await picOf(image),record).toDataURL('image/jpeg',.944);
 return {url,cam,href:viewURL(g,cam,record.sky,record.key),empty}
}
const normalPhoto=Campus.prototype.memoryFile;
Campus.prototype.memoryFile=async function(r,e=false,s=false){
 if(!this.lightMode)try{return await normalPhoto.call(this,r,e,s)}catch(error){console.warn('转用返校照备用机位',String(error))}
 return sparePhoto(this,r,e,s)
};
function lightWorld(){
 let spots=SIMPLE_TOUR.names.map(key=>{
  let v=SIMPLE_TOUR.spots[key];
  return {...gaze(v.p,v.theta*d2r,v.elev*d2r,v.f),key,fly:key==='bird'||key==='waterline',name:v.label}
 });
 return {spots,spot:Object.fromEntries(spots.map(v=>[v.key,v])),params:{water:-.54,ripple:[-150.315,65.232,-.52]}}
}
class CircleLook{
 constructor(world){this.world=world;this.go(world.spot.balcony)}
 go(cam){
  const loc=this.world.spot[cam.key]||this.world.spot.balcony;
  this.place=loc;this.p=[loc.p[0],loc.p[1],loc.p[2]-HEAD];this.fly=loc.fly;
  const [a,b]=facing(cam);this.yaw=a;this.pitch=clamp(b,-1.475,1.475);this.fov=loc.fov;this.still=true;this.steps=0;
  if(!this.fly)this.lastPlace=loc
 }
 view(){
  const v=SIMPLE_TOUR.spots[this.place.key],aspect=pageSize();
  const vert=clamp(2*Math.atan(Math.tan(.5*d2r*v.f)/aspect)/d2r,50,90);
  const h=Math.min(Math.tan(.5*vert*d2r)*aspect,1.2658);
  return {...gaze(this.place.p,this.yaw,this.pitch,2*Math.atan(h)/d2r),fixH:true,fly:this.fly}
 }
 turn(x,y){this.yaw=mod(this.yaw+x+PI,TAU)-PI;this.pitch=clamp(this.pitch+y,-1.476,1.476)}
 stop(){this.still=true}
}
const SAIL_SVG='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 176 88"><path fill="#e2dac7" d="m3 31 79 15 91-19-39 47-92 2Z"/><path fill="#fff7e0" d="m35 43 44-36 8 41Z"/><path fill="currentColor" d="m43 41 36-34-2 36ZM3 31l99 21-62 22Z"/><path fill="white" opacity=".41" d="M4 32l57 20-21 22Z"/><path fill="#fff6db" d="M79 7l49 35-48 8Z"/><path fill="currentColor" d="m173 27-39 48-94-1Z"/><path fill="#112133" opacity=".26" d="m173 27-39 48-47-1Z"/><path fill="#fff" opacity=".47" d="M165 30 42 73l82-35Z"/></svg>';
class SphereTour{
 constructor(g){
  this.g=g;const layer=this.layer=document.createElement('div');layer.id='liteScene';layer.setAttribute('aria-hidden','true');
  layer.innerHTML='<div id="liteStage"><div id="liteCube"></div></div><img id="liteActor" alt=""><img id="liteScenePrint" alt=""><div id="litePool"><div class="skiffLeft">'+SAIL_SVG+'</div><div class="skiffRight">'+SAIL_SVG+'</div></div>';
  el('view').before(layer);
  this.students={ensure:ids=>Promise.all(ids.map(i=>picOf('a/u7/'+i+'-0.webp?v=8')))};
  this.students.ensure([g.wear]).then(()=>g.dressed=true).catch(()=>{});
  let b=document.createElement('button');b.id='nearby';b.textContent='附近';el('walkUI').append(b);
  press('nearby',()=>this.around());
  this.stage=el('liteStage');this.cube=el('liteCube');this.actor=el('liteActor');this.picture=el('liteScenePrint');
  this.faces=['rotateY(0deg)','rotateY(-90deg)','rotateY(180deg)','rotateY(90deg)','rotateX(-90deg)','rotateX(90deg)'].map(t=>{
   const c=document.createElement('canvas');c.style.transform=t+' translateZ(-511.4px)';this.cube.append(c);return c
  })
 }
 around(){
  const g=this.g;
  const keys=SIMPLE_TOUR.connect[g.key]||['balcony','boya'];
  onPaper(g,'localWalk','<h2 id="panelTitle">往哪边走？</h2><div class="tripList">'+keys.map(k=>'<div class="stopRow"><button data-near="'+k+'"><img src="a/t/'+k+'.webp" alt=""><span>'+niceName(k,g.world)+'</span><em>›</em></button></div>').join('')+'</div><button id="liteMap" class="inkButton">打开地图</button>');
  eventsFor('[data-near]',b=>g.teleport(b.dataset.near));press('liteMap',()=>chooseOnMap(g))
 }
 async replace(url){
  this.url=url;const seq=this.serial=(this.serial||0)+1;
  this.stage.classList.add('lightLoading');
  try{
   const img=await picOf(url);
   if(this.serial!==seq)return;
   const size=Math.floor(img.naturalWidth/3);
   for(const [j,c] of this.faces.entries()){
    c.width=c.height=size;
    c.getContext('2d',{alpha:false}).drawImage(img,(j%3)*size,Math.floor(j/3)*size,size,size,0,0,size,size)
   }
   this.stage.style.backgroundImage='';
   this.stage.classList.remove('lightLoading','liteMissing')
  }catch{
   if(this.serial!==seq)return;
   this.stage.classList.remove('lightLoading');this.stage.classList.add('liteMissing');
   this.stage.style.backgroundImage='url("a/k/'+this.g.key+'.webp")';this.g.hint('全景暂时没载入，先看看这里的照片。')
  }
 }
 boats(q){
  const s=this.g.flotilla,joined=el('twilight').classList.contains('adrift');
  let i=0;
  for(const b of $$('#litePool div')){
   let p=s.screen?.[i];if(!p)continue;
   const w=Math.min(innerWidth*.268,innerHeight*.36);
   b.style.width=w+'px';b.style.left=p.x+'px';b.style.top=(p.y+w*.015)+'px';
   b.classList.toggle('burning',!!s.burning[i]);i++
  }
 }
 draw(q){
  const g=this.g;
  if(g.page==='boats'){this.boats(q);return}
  if(g.page!=='play')return;
  const w=g.walker,base=SIMPLE_TOUR.spots[g.key],url='a/p/'+g.key+'-'+g.sky+'.webp';
  if(url!==this.url)this.replace(url);
  let F=innerWidth*.5/Math.tan(q.cam.fov*d2r*.5);
  if(this.F!==F){this.F=F;this.stage.style.perspective=F.toFixed(4)+'px'}
  const yaw=(w.yaw/d2r-base.theta).toFixed(4),pitch=(w.pitch/d2r).toFixed(4);
  const j=g.jump9,gain=g.lowMotion?.31:1;
  const lift=j?(j.height-.094*j.bend)*gain:0;
  const shift=lift*(g.firstPerson?.102:.029)*Math.min(800,innerHeight);
  if(j||this.wasJump9)this.actor.style.translate=j?'0 '+(-lift*innerHeight*.207).toFixed(2)+'px':'';
  this.wasJump9=!!j;
  const state=[yaw,pitch,F,shift].join(':');
  if(this.angle!==state){this.angle=state;this.cube.style.transform='translate3d(0,'+shift.toFixed(3)+'px,'+F.toFixed(4)+'px) rotateX('+pitch+'deg) rotateY('+yaw+'deg)'}
  const race=g.race,pose=g.act||race?.finished&&race.visit;
  const rec=pose?snapshot(g,pose.id,pose.id==='red'&&!pose.balcony?'hua':g.key):null;
  const code=rec&&fallbackPrint(rec,g.firstPerson).image;
  if(this.code!==code){
   this.code=code;
   this.picture.classList.remove('visible');
   if(code){
    this.picture.onload=()=>{if(this.code===code)this.picture.classList.add('visible')};
    this.picture.src=code
   }
  }
  const actor=g.wear+'-'+(race&&!race.finished&&Math.floor(race.m/1.97)%2?1:0);
  if(this.coat!==actor){this.coat=actor;this.actor.src='a/u7/'+actor+'.webp?v=8'}
  this.actor.hidden=g.firstPerson||w.fly||!!pose&&this.picture.classList.contains('visible');
  el('nearby').hidden=g.welcome||!!(g.guide||g.act||g.race||g.feedbackActive);
  poseLite9(this,g,j);if(race&&!race.finished)this.actor.style.translate='0 '+(-Math.abs(Math.sin(race.m*1.57))*6)+'px'
 }
}
const LIGHT_GUIDES=[
 ['class','focus','balcony'],['balcony','stairs','east'],['east','pool','hua'],['hua','behind','boya'],['boya','arch','couplet','pavilion'],
 ['gate','walkin','avenue','hua'],['sail','boya','arch','pavilion'],['plaza','science','art'],['west','court'],['meal','lunch'],['stand','field','goal']
];
const LIGHT_ACTIONS={
 arrivePoint(k){return this.world.spot[k]},
 changeMode(){this.teleport(this.walker.fly?(this.walker.lastPlace?.key||'balcony'):'bird')},
 resize(){this.sizeSoon=false;this.fresh=true},
 rate(){},
 turn(x,y){if(this.welcome||this.act||this.race)return;this.walker.turn(x,y)},
 takeSeat(){this.act.row=0;this.act.side=1;document.body.classList.add('benchView')},
 touchScene(e){
  if(this.welcome||this.panel)return;
  const box=this.r.actor.getBoundingClientRect();
  if(!this.act&&!this.walker.fly&&e.clientX>box.x+box.width*.17&&e.clientX<box.right-box.width*.17&&e.clientY>box.y&&e.clientY<box.bottom){this.changeCoat();return}
  if(this.act?.id==='ripple'){this.sound.fx('水',.48);return}
  if(this.cue?.id==='red'||this.cue?.id==='ripple')this.action()
 },
 spot(){
  const k=this.key;
  if(this.latest!==k){
   this.latest=k;this.locationName=niceName(k,this.world);
   el('place').textContent=this.locationName
  }
  const id=sameSpot(k),a=AROUND.find(z=>z.id===id);
  this.cue=!this.act&&!this.guide&&!this.race&&a?{...a,p:this.walker.p.slice(),balcony:id==='red'&&!['hua','behind'].includes(k)}:null;
  this.syncHUD()
 },
 direct(i,full=false,speed=1){
  if(this.panel)closeSheet(this);
  this.closeWelcoming();this.clearFeedback();this.clearVisits();this.hide(false);
  this.input.clear(true);this.quietTip();this.chain=full;
  const walk=LIGHT_GUIDES[i];this.guide={i,speed,walk,entry:WALKS[i],elapsed:0,index:0,paused:false};
  this.walker.go(this.world.spot[walk[0]]);this.key=walk[0];this.updateFlight();
  el('guide').hidden=false;document.body.classList.add('guiding');
  el('trackname').textContent=(full?(i+1)+'/5  ':'')+WALKS[i][1];
  el('guidePlay').textContent='暂停';el('guideSpeed').textContent=speed+' ×';el('guideNext').textContent=full&&i<4?'下一段':'到终点';
  this.reveal(.51,335)
 },
 nextRoute(){
  let a=this.guide;if(!a)return;
  if(this.chain&&a.i<4){this.direct(a.i+1,true,a.speed);return}
  this.endRoute();this.teleport(a.walk.at(-1))
 },
 jumpToView({key,cam,sky}){
  this.teleport(key);this.setWeather(sky,0);
  const initial=this.world.spot[key];
  if(dist2(cam.p,initial.p)<.3)this.walker.go({...cam,key});
  this.saveHere()
 },
 interactive(dt){
  this.stepWeather(dt);const mv8=this.input.read(dt);if(this.liteAir8)this.stepLiteAir8(dt,mv8);else if(this.escort8)this.stepWalk8(dt,mv8);
  const g=this.guide,a=this.act,r=this.race;
  if(g){
   if(!g.paused){
    g.elapsed+=dt*g.speed;if(!this.lowMotion)this.walker.turn(dt*.067*g.speed,0)
   }
   const next=Math.floor(g.elapsed/3.26);
   if(next>=g.walk.length)this.nextRoute();
   else if(next!==g.index){
    g.index=next;this.key=g.walk[next];this.walker.go(this.world.spot[this.key]);this.updateFlight();this.reveal(.43,335)
   }
   el('remaining').textContent=(g.index+1)+' / '+g.walk.length;
   el('line').style.width=clamp(g.elapsed/3.26/g.walk.length)*100+'%'
  }else if(r){
   this.updateRace(dt);
   this.walker.yaw=this.world.spot.field.theta||SIMPLE_TOUR.spots.field.theta*d2r-r.m/400*TAU
  }else if(a){
   a.t+=dt;
   const beat={red:1.14,meal:1.82,bell:1.74,seat:2.51,night:2.63,ripple:1.317}[a.id];
   if(!a.done&&a.t>=beat){
    a.done=true;if(a.id==='ripple')this.sound.fx('水',.56);
    this.stamp(a)
   }
  }
  const cam=this.walker.view(),q={cam,eye:cam,snow:this.snow,night:this.night,time:this.time,props:[]};this.afterJump9();this.scenePlay7(q,dt);return q
 },
 async friendInvite(){
  const k=this.key,sky=this.sky;
  try{
   const image=await picOf('a/k/'+k+'.webp');
   if(this.panel!=='sideMenu')return;
   const canvas=canvasOf(image.width,image.height);canvas.getContext('2d').drawImage(image,0,0);
   const world=this.world,anchor=getAnchor((atKey(k)||nearSite(this.walker.p)).i);
   const ratio=canvas.width/canvas.height,card={sky,camera:world.spot[k],x:.5,y:.5,w:Math.min(.5,.71/ratio),ratio};
   const draft={...anchor,card,id:this.wear,seed:randomKey(),hint:'',name:'',note:'',path:[]};
   this.composeInvite({canvas,name:niceName(k,world),key:k,sky,original:pictureURL(canvas)},draft)
  }catch{this.message('地点图片载入失败，请检查网络后重试。')}
 }
};
Campus.prototype.no3D=function(){
 if(this.lightMode)return;
 const running=this.ready&&!this.broken,prior=this.key,old=this.walker?.view();
 this.lightMode=true;this.lowView=true;this.broken=false;this.weak=true;
 this.world=lightWorld();this.walker=new CircleLook(this.world);
 if(old&&this.world.spot[prior])this.walker.go({...old,key:prior});
 this.film={track:(x,y,z)=>[206+x,92+y,z]};
 Object.assign(this,LIGHT_ACTIONS);
 if(typeof SchoolAssets!=="undefined")SchoolAssets.lightweight?.();this.r=new SphereTour(this);this.setupLite7?.();
 this.frame={cam:this.walker.view(),time:this.time,snow:this.snow,night:this.night};
 if(this.guide)this.endRoute();this.live=false;
 document.body.classList.remove('fallback','lite');
 document.body.classList.add('lightMode','ready','loaded');
 el('noGL').hidden=true;el('start').disabled=false;el('loader').style.width='100%';
 this.ready=true;this.fresh=true;
 if(!running){this.dispatch();this.wake();requestAnimationFrame(this.draw)}
 else{if(this.page==='play'){this.updateFlight();this.hint('已切换到轻量全景，进度都在。',3380)}}
};

;(()=>{
const $=el,hyAtlas={"views":{"hua":{"p":[1.5,-23.8,1.62],"elev":6.65,"theta":-3.606,"f":65,"label":"華字雕塑","area":"室外"},"behind":{"p":[-11.2,-10.68,1.59],"elev":13.06,"theta":46.361,"f":65.92,"label":"文化墙","area":"室外"},"plaza":{"p":[5.0,58.0,1.74],"elev":7.16,"theta":-3.366,"f":80.34,"label":"厚德广场","area":"室外"},"balcony":{"p":[57.178,44.765,9.152],"elev":-6.35,"theta":-133.49,"f":67.98,"label":"三楼走廊","area":"一号楼 · 三楼"},"focus":{"p":[60.633,45.31,9.147],"elev":-3.32,"theta":-126.919,"f":65,"label":"栏杆之间","area":"一号楼 · 三楼"},"east":{"p":[57.926,35.178,1.703],"elev":2.77,"theta":-107.419,"f":73.13,"label":"一号楼湖畔","area":"室外"},"stairs":{"p":[44.34,52.889,7.367],"elev":-18.45,"theta":-178.213,"f":76.22,"label":"楼梯间","area":"一号楼 · 二至三楼"},"class":{"p":[59.099,48.318,9.103],"elev":-0.03,"theta":68.997,"f":75.19,"label":"临湖教室","area":"一号楼 · 三楼"},"west":{"p":[-52.045,45.293,12.766],"elev":-5.97,"theta":131.05,"f":65,"label":"四号楼走廊","area":"四号楼 · 四楼"},"pool":{"p":[41.88,-7.71,1.727],"elev":3.4,"theta":42.209,"f":78.28,"label":"湖岸木台","area":"室外"},"court":{"p":[-79.61,63.199,1.681],"elev":8.33,"theta":82.885,"f":74.16,"label":"四、五号楼之间","area":"室外"},"science":{"p":[-2.117,106.234,1.742],"elev":16.57,"theta":3.412,"f":85.49000000000001,"label":"科教中心","area":"室外"},"art":{"p":[1.061,160.58,1.679],"elev":14.26,"theta":-2.394,"f":82.4,"label":"艺术中心","area":"室外"},"dial":{"p":[6.629,255.737,1.653],"elev":9.9,"theta":-147.516,"f":76.22,"label":"石书与日晷","area":"室外"},"pavilion":{"p":[-165.416,75.141,1.858],"elev":-5.18,"theta":124.433,"f":84.46000000000001,"label":"知行亭","area":"室外"},"couplet":{"p":[-164.437,62.977,1.652],"elev":4.55,"theta":0.132,"f":75.19,"label":"知行亭前","area":"室外"},"boya":{"p":[-141.67,63.69,1.725],"elev":-1.3,"theta":-68.064,"f":65,"label":"博雅湖","area":"室外"},"arch":{"p":[-174.8871,101.8094,2.138],"elev":-4.92,"theta":96.897,"f":72.10000000000001,"label":"白石桥","area":"室外"},"sail":{"p":[-156.492,38.512,1.907],"elev":-1.64,"theta":-10.354,"f":80.34,"label":"白帆水榭","area":"室外"},"office":{"p":[-123.3032,157.5604,1.687],"elev":14.4,"theta":46.608,"f":71.07000000000001,"label":"行政楼","area":"室外"},"library":{"p":[126.3185,134.5197,1.709],"elev":12.44,"theta":-38.041,"f":80.34,"label":"图书馆","area":"室外"},"earth":{"p":[-113.24,190.032,1.647],"elev":9.47,"theta":0.984,"f":71.07000000000001,"label":"地理园","area":"室外"},"gate":{"p":[-0.94,-124.516,1.751],"elev":0.92,"theta":2.228,"f":76.22,"label":"南门外","area":"南门外"},"sign":{"p":[-11.846,-112.304,1.491],"elev":0.66,"theta":50.768,"f":83.43,"label":"校名石","area":"室外"},"avenue":{"p":[13.53,-79.624,1.689],"elev":4.36,"theta":-6.829,"f":65,"label":"棕榈树道","area":"室外"},"walkin":{"p":[11.546,-105.017,1.758],"elev":2.86,"theta":-2.409,"f":74.16,"label":"南门内侧","area":"南门内"},"field":{"p":[169.9232,135.4955,1.694],"elev":1.18,"theta":153.884,"f":75.19,"label":"蓝跑道","area":"室外"},"stand":{"p":[180.0617,75.2889,6.653],"elev":-4.7,"theta":52.563,"f":85.49000000000001,"label":"西看台","area":"西看台"},"goal":{"p":[244.0204,85.0441,1.761],"elev":1.94,"theta":-64.802,"f":78.28,"label":"足球场","area":"室外"},"ball":{"p":[82.4596,-58.7876,1.746],"elev":4.03,"theta":175.982,"f":71.07000000000001,"label":"篮球场","area":"室外"},"gym":{"p":[196.3214,35.0358,1.789],"elev":9.59,"theta":-159.032,"f":82.4,"label":"体育馆","area":"室外"},"path":{"p":[122.8666,-70.7693,1.744],"elev":3.35,"theta":17.766,"f":79.31,"label":"石板路","area":"室外"},"meal":{"p":[272.7021,7.1674,1.713],"elev":11.29,"theta":91.47,"f":82.4,"label":"饮食中心","area":"室外"},"lunch":{"p":[299.23,4.6112,2.621],"elev":2.65,"theta":121.58,"f":79.31,"label":"一楼餐厅","area":"饮食中心 · 一楼"},"dorm":{"p":[242.5485,-55.9966,1.674],"elev":10.76,"theta":161.675,"f":87.55,"label":"学生公寓","area":"室外"}},"groups":[{"title":"一号楼","p":[65,52],"views":["balcony","class","stairs","focus","east"]},{"title":"博雅湖","p":[-133,64],"views":["boya","sail"]},{"title":"知行亭","p":[-164.67,73.83],"views":["pavilion","couplet","arch"]},{"title":"红「華」","p":[0,0],"views":["hua","behind","pool"]},{"title":"南门","p":[0,-104],"views":["gate","sign","walkin","avenue"]},{"title":"四号楼","p":[-66,52],"views":["west","court"]},{"title":"厚德广场","p":[0,74],"views":["plaza"]},{"title":"科教中心","p":[0,147],"views":["science"]},{"title":"艺术中心","p":[0,211],"views":["art","dial"]},{"title":"图书馆","p":[99,172],"views":["library"]},{"title":"行政楼","p":[-92.61,185.7],"views":["office","earth"]},{"title":"田径场","p":[223.42,118.06],"views":["field","stand","goal"]},{"title":"篮球场","p":[83,-67],"views":["ball","path"]},{"title":"体育馆","p":[168.57,-47.14],"views":["gym"]},{"title":"饮食中心","p":[303,8],"views":["meal","lunch"]},{"title":"学生公寓","p":[275,-93],"views":["dorm"]}],"edges":[[-155,262],[-274,-117],[-30,-136],[-25,-138],[95,-133],[170,-143],[251,-169],[325,-200],[415,-253],[447,-188],[214,281],[144,285],[60,293],[-132,279]]},art={"atlasDay":"a/map7/atlasDay.jpg","atlasSnow":"a/map7/atlasSnow.jpg","bufferDay":"a/map7/bufferDay.jpg","bufferSnow":"a/map7/bufferSnow.jpg","atlasLines":"a/map.webp","shothua":"a/k/hua.webp","shotbehind":"a/k/behind.webp","shotplaza":"a/k/plaza.webp","shotbalcony":"a/k/balcony.webp","shotfocus":"a/k/focus.webp","shoteast":"a/k/east.webp","shotstairs":"a/k/stairs.webp","shotclass":"a/k/class.webp","shotwest":"a/k/west.webp","shotpool":"a/k/pool.webp","shotcourt":"a/k/court.webp","shotscience":"a/k/science.webp","shotart":"a/k/art.webp","shotdial":"a/k/dial.webp","shotpavilion":"a/k/pavilion.webp","shotcouplet":"a/k/couplet.webp","shotboya":"a/k/boya.webp","shotarch":"a/k/arch.webp","shotsail":"a/k/sail.webp","shotoffice":"a/k/office.webp","shotlibrary":"a/k/library.webp","shotearth":"a/k/earth.webp","shotgate":"a/k/gate.webp","shotsign":"a/k/sign.webp","shotavenue":"a/k/avenue.webp","shotwalkin":"a/k/walkin.webp","shotfield":"a/k/field.webp","shotstand":"a/k/stand.webp","shotgoal":"a/k/goal.webp","shotball":"a/k/ball.webp","shotgym":"a/k/gym.webp","shotpath":"a/k/path.webp","shotmeal":"a/k/meal.webp","shotlunch":"a/k/lunch.webp","shotdorm":"a/k/dorm.webp"};
const fstate={p:[-.94,-124.516],yaw:0,sky:0,k:'gate',fov:64};
const mini=$('atCanvas');
const select=(s,k,v)=>document.querySelectorAll(s).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[k]===v)));
let miniImg,miniSky=-1,miniTag='',miniAt=0;
function frame7(g){
 const cam=g.frame?.cam||g.walker.view(),a=cam.at,b=cam.p;
 const e=g.walker.p;
 fstate.k=V[g.key]?g.key:Object.keys(V).reduce((a,k)=>Math.hypot(V[a].p[0]-e[0],V[a].p[1]-e[1])<=Math.hypot(V[k].p[0]-e[0],V[k].p[1]-e[1])?a:k,'gate');
 fstate.p=g.lightMode&&!g.liteAir8&&V[g.key]?V[fstate.k].p.slice():e.slice();
 if(g.lightMode&&!g.entered)fstate.p=g.door7?.near?[11.35,-109.28]:[7.62,-120.21];
 fstate.sky=g.sky;fstate.yaw=g.liteAir8?g.walker.yaw/R:Math.atan2(a[0]-b[0],a[1]-b[1])/R;
 fstate.fov=clamp((cam.fov||65)*(cam.fixH?1:Math.min(1,(innerWidth/innerHeight/1.62)**.70)),26,109)
}
function miniDraw(){
 const cv=surface(mini,2);if(!cv||!miniImg)return;
 const {w,h,g}=cv,f=fstate,p=f.p;
 const a=projection(p[0],p[1],w/199,w,h);
 drawBase(g,a,miniImg,true);
 window.huayi?.roadMap8?.(g,a,f.p);
 locator(g,[w*.5,h*.5],f.yaw,Math.min(h*.49,w*.33),Math.min(5.4,w*.036),f.fov);
 const stop=window.huayi?.aim7,spot=stop&&V[CAMPUS_STOPS[stop]?.key];
 if(spot){
  const pt=a.screen(...spot.p);
  if(Math.hypot(pt[0]-w/2,pt[1]-h/2)>12&&pt[0]>5&&pt[0]<w-5&&pt[1]>5&&pt[1]<h-5)ring(g,...pt,4)
 }
 const remain=(window.huayi?.boyaPing7||0)-performance.now();
 if(remain>0)for(const key of ['boya','pavilion']){
  const p2=a.screen(...V[key].p);
  const pos=[clamp(p2[0],8,w-8),clamp(p2[1],8,h-8)];
  ring(g,...pos,5+2*Math.sin(remain*.005));g.fillStyle='#f3b961';g.beginPath();g.arc(...pos,3.4,0,2*pi);g.fill()
 }
 mini.dataset.xy=f.p.slice(0,2).map(n=>n.toFixed(2)).join(',');
 mini.dataset.yaw=f.yaw.toFixed(2);
}
function tick(g,force=false){
 if(!g.walker||g.page!=='play'||g.clean)return;
 const now=performance.now();if(!force&&now-miniAt<46)return;
 miniAt=now;frame7(g);const f=fstate;
 if(miniSky!==g.sky||!miniImg&&!mapPool.atlasLines){
  miniSky=g.sky;const key=ortho(f.sky);
  if(!miniImg)base('atlasLines').then(im=>{if(!miniImg){miniImg=im;miniDraw();if(dialog.open)setLayer(layer)}}).catch(()=>{});
  base(key).then(im=>{if(key===ortho(f.sky)){miniImg=im;miniDraw();if(dialog.open)setLayer(layer)}}).catch(()=>{delete mapPool[key]})
 }
 const tag=[...f.p.map(n=>n.toFixed(1)),Math.round(f.yaw),f.k,f.sky,innerWidth,innerHeight,g.aim7,g.entered].join('/');
 if(tag===miniTag&&!force&&!g.boyaPing7)return;miniTag=tag;
 if(g.boyaPing7&&g.boyaPing7<now)g.boyaPing7=null;
 let s=floor[f.k]||label(f.k);
 if(g.walker.fly)s='鸟瞰';
 else if(!g.entered)s='南门外';
 else if(!g.lightMode){
  const [x,y,z]=f.p;
  if(z>1.4&&Math.abs(x)>39&&Math.abs(x)<106&&y>42.2&&y<57)
   s=(x<0?'四号楼':'一号楼')+' · '+clamp(Math.round(z/3.73)+1,1,5)+'F';
  else if(g.locationName==='校园漫步'||Math.hypot(V[f.k].p[0]-x,V[f.k].p[1]-y)>36)s='附近';
 }
 if($('atFloor').textContent!==s)$('atFloor').textContent=s;miniDraw()
}

const {views:V,groups:G,edges}=hyAtlas;
const pi=Math.PI,R=pi/180,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const waitImage=(src)=>{const im=new Image();im.decoding='async';im.src=src;return im.decode().then(()=>im)};
const mapPool={};
function base(key){return mapPool[key]??=waitImage(art[key])}
function panoURL(key,sky){return art['pan'+key+sky]}
const ortho=sky=>sky===1||sky===3?'atlasDay':'atlasSnow';
const projection=(x,y,ppm,w,h)=>({x,y,ppm,w,h,
 screen:(a,b)=>[(a-x)*ppm+w/2,(y-b)*ppm+h/2],
 world:(u,v)=>[(u-w/2)/ppm+x,y-(v-h/2)/ppm]});
function surface(c,n=2){
 const w=c.clientWidth,h=c.clientHeight,q=Math.min(n,devicePixelRatio||1);
 if(w<1||h<1)return;
 if(c.width!==Math.round(w*q)||c.height!==Math.round(h*q)){c.width=Math.round(w*q);c.height=Math.round(h*q)}
 const g=c.getContext('2d');g.setTransform(c.width/w,0,0,c.height/h,0,0);g.clearRect(0,0,w,h);
 return {g,w,h};
}
function drawBase(g,a,img,edge=true,contextMap=null){
 const {ppm,w,h}=a;
 const [x,y]=a.screen(-299,308);
 g.fillStyle='#c9d8d3';g.fillRect(0,0,w,h);
 g.imageSmoothingQuality=ppm<1.45?'high':'medium';
 if(contextMap){
  const [mx,my]=a.screen(-654,686);
  g.drawImage(contextMap,mx,my,1480*ppm,1340*ppm);
 }
 g.drawImage(img,x,y,770*ppm,584*ppm);
 if(!edge)return;
 g.beginPath();g.rect(0,0,w,h);
 edges.forEach((q,i)=>g[i?'lineTo':'moveTo'](...a.screen(...q)));g.closePath();
 g.fillStyle='rgba(18,41,52,.43)';g.fill('evenodd');
 g.beginPath();edges.forEach((q,i)=>g[i?'lineTo':'moveTo'](...a.screen(...q)));g.closePath();
 g.strokeStyle='rgba(255,255,246,.84)';g.lineWidth=1.1;g.stroke();
}
function locator(g,[x,y],angle,range,radius,fov=64){
 g.save();g.translate(x,y);g.rotate(angle*R);
 const alpha=fov*R/2;
 const shade=g.createRadialGradient(0,0,0,0,0,range);
 shade.addColorStop(0,'rgba(250,210,115,.96)');shade.addColorStop(.65,'rgba(242,184,69,.54)');shade.addColorStop(1,'rgba(244,182,76,.12)');
 g.beginPath();g.moveTo(0,0);g.arc(0,0,range,-pi/2-alpha,-pi/2+alpha);g.closePath();g.fillStyle=shade;g.fill();
 g.strokeStyle='rgba(105,65,24,.65)';g.lineWidth=1.1;g.stroke();
 g.beginPath();g.moveTo(-4,-radius-4);g.lineTo(0,-radius-10);g.lineTo(4,-radius-4);g.closePath();g.fillStyle='#faf9ed';g.fill();g.strokeStyle='#68291e';g.stroke();
 g.beginPath();g.arc(0,0,radius,0,pi*2);g.fillStyle='#c1432f';g.shadowColor='#102732bb';g.shadowBlur=5;g.fill();g.strokeStyle='#fff9e8';g.lineWidth=2.6;g.stroke();g.restore();
}
function ring(g,x,y,r=7){
 g.save();g.beginPath();g.arc(x,y,r,0,2*pi);g.strokeStyle='white';g.lineWidth=5;g.stroke();g.strokeStyle='#1f5063';g.lineWidth=2.5;g.stroke();g.restore();
}
const group=k=>G.findIndex(v=>v.views.includes(k)), label=k=>V[k].label;
const floor={balcony:'一号楼 · 3F',class:'一号楼 · 3F',focus:'一号楼 · 3F',west:'四号楼 · 4F',stairs:'2F 至 3F',lunch:'餐厅 · 1F',gate:'南门外',walkin:'南门内'};
const dialog=$('atDialog'),map=$('atMap'),terrain=$('atTerrain'),catalog=$('atCatalog');
let layer='aerial',mapImage,bufferMap,pick='balcony',hasFrame=false;
const view={x:86,y:16,z:1,base:1,proj:null};
const pinEls=G.map((o,id)=>{
 const b=document.createElement('button');b.type='button';b.dataset.pin=id;
 b.setAttribute('aria-label','查看'+o.title);b.innerHTML='<i></i><span>'+o.title+'</span>';
 b.onclick=()=>choose(o.views.includes(fstate.k)?fstate.k:o.views[0]);
 $('atPins').appendChild(b);
 const set=document.createElement('optgroup');set.label=o.title;
 for(const k of o.views)set.append(new Option(label(k),k));
 catalog.append(set);return b
});
function drawMap(){
 hasFrame=false;
 if(!dialog.open||!mapImage)return;
 const z=surface(terrain);if(!z)return;
 const {w,h,g}=z;
 view.base=Math.min(w/770,h/584);
 const ppm=view.base*view.z;
 function bound(q,span,mid,full){
  const limit=Math.max(0,full/2-span/ppm/2);
  return mid+clamp(q-mid,-limit,limit);
 }
 view.x=bound(view.x,w,86,770);view.y=bound(view.y,h,16,584);
 const a=view.proj=projection(view.x,view.y,ppm,w,h);
 drawBase(g,a,mapImage,true,bufferMap);
 const [topX,topY]=a.screen(-299,308),[botX,botY]=a.screen(471,-276);
 g.fillStyle=bufferMap?'#18364415':'#233c48';
 if(topY>0){g.fillRect(0,0,w,topY+.3);g.fillRect(0,botY-.3,w,h-botY+.3)}
 if(topX>0){g.fillRect(0,0,topX+.3,h);g.fillRect(botX-.3,0,w-botX+.3,h)}
 const here=a.screen(...fstate.p),spot=a.screen(...V[pick].p);
 if(pick!==fstate.k||Math.hypot(here[0]-spot[0],here[1]-spot[1])>15)ring(g,...spot,Math.hypot(spot[0]-here[0],spot[1]-here[1])<16?13:7);
 locator(g,here,fstate.yaw,clamp(ppm*44,22,66),6,fstate.fov);
 const meter=[200,100,50,25,20,10,5,2,1].find(m=>m*ppm<=Math.min(96,w*.2))||1;
 $('atDistance').textContent=meter+' 米';$('atTicks').style.width=(ppm*meter)+'px';
 $('atMinus').disabled=view.z<=1.0001;$('atPlus').disabled=view.z>=11.9999;
 const target=group(pick),home=group(fstate.k);
 const order=[...new Set([target,home,4,0,3,1,2,11,14,8,15,5,6,7,9,10,12,13])];
 const reserved=[[w-52,0,w,96],[0,h-59,208,h],[w-107,h-56,w,h],
  [here[0]-13,here[1]-13,here[0]+13,here[1]+13],[spot[0]-9,spot[1]-9,spot[0]+9,spot[1]+9]];
 const hits=([x,y,r,b],[x1,y1,r1,b1])=>x<r1&&r>x1&&y<b1&&b>y1;
 const labels=order.map(idx=>{const p=a.screen(...G[idx].p);return [p[0]-7,p[1]-7,p[0]+7,p[1]+7]});
 const tagHeight=w<580?21:24;
 order.forEach(idx=>{
  const b=pinEls[idx],o=G[idx],[x,y]=a.screen(...o.p);
  b.hidden=x<2||x>w-2||y<1||y>h-1;if(b.hidden)return;
  b.style.left=x+'px';b.style.top=y+'px';
  b.className='atPin'+(idx===target?' isPick':'')+(idx===home?' isHome':'');
  const t=b.lastElementChild,tw=o.title.length*(w<580?11.5:12.5)+17;
  t.hidden=true;
  const clear=[here,spot].some(v=>Math.hypot(v[0]-x,v[1]-y)<17)?18:10;
  const options=[[0,-tagHeight/2-clear],[0,tagHeight/2+clear],[tw/2+clear,0],[-tw/2-clear,0]];
  if([1,0,11,14].includes(idx))options.unshift([tw/2+9,0]);
  if([2,5,10].includes(idx))options.unshift([-tw/2-9,0]);
  if(idx===target||idx===home||[1,2,3,0].includes(idx)){
   for(const away of [0,10]){
    for(const ySign of [-1,1]){
     for(const xShift of [0,15,-15,28,-28])options.push([xShift,ySign*(tagHeight/2+clear+away)])
    }
   }
  }
  for(const [dx,dy] of options){
   const box=[x+dx-tw/2-3,y+dy-tagHeight/2-3,x+dx+tw/2+3,y+dy+tagHeight/2+3];
   if(box[0]<1||box[2]>w-1||box[1]<1||box[3]>h-1||reserved.some(r=>hits(box,r))||labels.some(r=>hits(box,r)))continue;
   t.style.left='calc(50% + '+dx+'px)';t.style.top='calc(50% + '+dy+'px)';t.hidden=false;reserved.push(box);
   if(Math.abs(dy)>tagHeight*.5+11||Math.abs(dx)>tw*.5+13){
    g.save();g.beginPath();g.moveTo(x,y);g.lineTo(x+dx,y+dy);g.strokeStyle='#193541bb';g.lineWidth=1.6;g.stroke();g.strokeStyle='#fff7d6';g.lineWidth=.8;g.stroke();g.restore()
   }
   break
  }
  const near=Math.hypot(x-here[0],y-here[1]);
  const exactAfter=Math.hypot(x-spot[0],y-spot[1]);
  b.firstElementChild.style.opacity=near<12||pick!==fstate.k&&exactAfter<12?'0':'1';
 });
 terrain.dataset.xy=[view.x.toFixed(3),view.y.toFixed(3)].join(',');
 terrain.dataset.scale=ppm.toFixed(6);
}
function schedule(){if(hasFrame)return;hasFrame=true;requestAnimationFrame(drawMap)}
function fit(){Object.assign(view,{x:86,y:16,z:1});drawMap()}
function focusAt(k){Object.assign(view,{x:V[k].p[0],y:V[k].p[1],z:clamp(3.6/view.base,2.4,8)});drawMap()}
function choose(k,reveal=false){
 pick=k;catalog.value=k;const g=G[group(k)],o=V[k],from=fstate;
 const d=Math.hypot(o.p[0]-from.p[0],o.p[1]-from.p[1]);
 $('atShot').src=art['shot'+k];$('atShot').alt=label(k)+' · 取景示例';
 $('atArea').textContent=(floor[k]||g.title)+'　/　取景示例';
 $('atLabel').textContent=label(k);$('atRelative').textContent=d<3.5?'你在这里':'平面相距约 '+Math.max(1,Math.round(d))+' 米';
 $('atPreview').textContent=mapVerb(k);$('atTravel').hidden=!window.huayi.entered||!!window.huayi.world.spot[k]?.fly;
 $('atSiblings').innerHTML=g.views.length<2?'':g.views.map(j=>'<button data-alt="'+j+'" aria-pressed="'+(k===j)+'">'+label(j)+'</button>').join('');
 if(reveal&&view.z>1.01)focusAt(k);else drawMap()
}
$('atSiblings').onclick=e=>{let b=e.target.closest('[data-alt]');if(b)choose(b.dataset.alt,true)};
catalog.onchange=()=>choose(catalog.value,true);
$('atPreview').onclick=()=>{depart(false)};
$('atMark').onclick=()=>focusAt(pick);
$('atSelf').onclick=()=>{choose(fstate.k);Object.assign(view,{x:fstate.p[0],y:fstate.p[1],z:clamp(3.25/view.base,2.25,8)});drawMap()};
$('atFit').onclick=fit;
function changeZoom(amount,x=terrain.clientWidth/2,y=terrain.clientHeight/2,anchor){
 const a=view.proj;if(!a)return;
 const [px,py]=anchor||a.world(x,y);view.z=clamp(amount,1,12);
 const pp=view.base*view.z;view.x=px-(x-a.w/2)/pp;view.y=py+(y-a.h/2)/pp;
 drawMap()
}
$('atPlus').onclick=()=>changeZoom(view.z*1.45);
$('atMinus').onclick=()=>changeZoom(view.z/1.45);
const fingers=new Map();let gesture=null,suppress=false;
function modelPoint(e){const r=terrain.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function frameTouch(){
 const [a,b]=[...fingers.values()];
 if(!a)return null;
 return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(Math.hypot(a[0]-b[0],a[1]-b[1]),1)]:[...a,1]
}
function track(){
 const f=frameTouch();gesture=f&&{z:view.z,pt:f,center:view.proj.world(...f)};
}
map.addEventListener('pointerdown',e=>{
 if(!fingers.size)suppress=false;
 if(e.button!==0||e.target.closest('.atTools,.atLocate')||!view.proj)return;
 const el=e.target.closest('.atPin')||map;
 el.setPointerCapture(e.pointerId);
 fingers.set(e.pointerId,modelPoint(e));track();map.classList.add('panning');
});
map.addEventListener('pointermove',e=>{
 if(!fingers.has(e.pointerId)||!gesture)return;
 fingers.set(e.pointerId,modelPoint(e));
 const f=frameTouch();if(fingers.size>1||Math.hypot(gesture.pt[0]-f[0],gesture.pt[1]-f[1])>4)suppress=true;
 if(suppress)changeZoom(gesture.z*f[2]/gesture.pt[2],f[0],f[1],gesture.center)
});
['pointercancel','pointerup','lostpointercapture'].forEach(n=>map.addEventListener(n,e=>{
 if(!fingers.delete(e.pointerId))return;
 track();if(!fingers.size)map.classList.remove('panning')
}));
map.addEventListener('click',e=>{if(suppress&&e.detail&&!e.target.closest('.atTools,.atLocate')){e.stopPropagation();suppress=false}},true);
map.addEventListener('wheel',e=>{e.preventDefault();changeZoom(view.z*Math.exp(-clamp(e.deltaY,-150,150)*.0026),...modelPoint(e))},{passive:false});
map.addEventListener('dblclick',e=>{if(!e.target.closest('button'))changeZoom(view.z*1.7,...modelPoint(e))});
dialog.addEventListener('keydown',e=>{
 if(e.target===catalog||e.ctrlKey||e.altKey||e.metaKey)return;
 const directions={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowRight:[1,0],ArrowLeft:[-1,0]};
 if(e.key==='+'||e.key==='=')changeZoom(view.z*1.4);
 else if(e.key==='-')changeZoom(view.z/1.4);
 else if(e.key.toLowerCase()==='m')dialog.close();
 else if(directions[e.key]&&view.proj){const [x,y]=directions[e.key];view.x+=x*46/view.proj.ppm;view.y+=y*46/view.proj.ppm;drawMap()}
 else return;e.preventDefault();e.stopPropagation()
});
function mapVerb(k){
 const h=window.huayi;
 if(!h.entered)return '回到南门';
 if(h.world.spot[k]?.fly)return '飞到这里';
 return h.lightMode?'沿途看看':'带我走过去'
}
function depart(free){
 const h=window.huayi;
 end();if(!h.entered){h.promptDoor?.();return}
 if(h.currentPlay7)h.finishPlay7();
 if(h.welcome)h.dismissTask(false);
 if(!free&&!h.world.spot[pick]?.fly){h.walkTo8(pick);return}
 h.exitWander8?.();
 h.teleport(pick)
}
async function setLayer(key){
 layer=key;select('[data-layer]','layer',key);
 if(key==='aerial'&&miniImg){mapImage=miniImg;drawMap()}
 const sky=fstate.sky;
 const [im,margin]=await Promise.all([base(key==='plan'?'atlasLines':ortho(sky)).catch(()=>null),base(sky===1||sky===3?'bufferDay':'bufferSnow').catch(()=>null)]);
 if(layer===key){mapImage=im||miniImg||mapImage;bufferMap=margin;drawMap()}
}
document.querySelectorAll('[data-layer]').forEach(b=>b.onclick=()=>setLayer(b.dataset.layer));
function start(k){
 const h=window.huayi;
 if(dialog.open||h.page!=='play'||!h.walker||h.running7)return;
 if(h.panel)closeSheet(h);
 if(document.pointerLockElement)document.exitPointerLock?.();
 h.input.clear(true);h.panel='atlas7';
 tick(h,true);h.learn7?.('map');
 if(dialog.showModal)dialog.showModal();
 else{dialog.setAttribute('open','');dialog.classList.add('fallback7');$('atClose').focus()}
 document.documentElement.classList.add('atFull');
 mapImage=miniImg;fit();choose(k&&V[k]?k:fstate.k);setLayer(layer);
 h.refreshMap=()=>{tick(h,true);schedule()};
}
function bye(){
 document.documentElement.classList.remove('atFull');fingers.clear();gesture=null;map.classList.remove('panning');
 const h=window.huayi;
 if(h.panel==='atlas7'){h.panel='';h.refreshMap=null;h.input.clear();h.fresh=true;h.keepHUD();tick(h,true)}
}
function end(){if(!dialog.open&&!dialog.hasAttribute('open'))return;if(dialog.showModal)dialog.close();else dialog.removeAttribute('open');bye()}
if(!dialog.close)dialog.close=end;
$('atMini').onclick=()=>start();$('atClose').onclick=end;
$('atTravel').onclick=()=>depart(true);
$('atSave').onclick=async()=>{
 const bt=$('atSave'),sky=fstate.sky;bt.disabled=true;
 try{
  const im=await base(layer==='plan'?'atlasLines':ortho(sky));
  const c=document.createElement('canvas');c.width=2310;c.height=1860;const ctx=c.getContext('2d');
  ctx.fillStyle='#faf7ee';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(im,0,0,c.width,1752);
  const a=projection(86,16,3,2310,1752);
  ctx.textAlign='center';ctx.textBaseline='middle';
  const used=[];
  for(const o of G){
   const [x,y]=a.screen(...o.p);
   ctx.font='600 26px "Microsoft YaHei",sans-serif';
   const tw=ctx.measureText(o.title).width+28;
   const q=clamp(x,tw*.5+16,c.width-tw*.5-16);
   let r=clamp(y-45,30,1710);
   for(const d of [-45,45,-94,94,-148,148]){
    const test=y+d;
    if(test>25&&test<1724&&!used.some(([bx,by,bw])=>Math.abs(q-bx)<(tw+bw)*.5+6&&Math.abs(test-by)<52)){r=test;break}
   }
   used.push([q,r,tw]);
   ctx.strokeStyle='#183743';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(q,r);ctx.stroke();
   ctx.fillStyle='#f5f2df';ctx.beginPath();ctx.arc(x,y,9,0,2*pi);ctx.fill();ctx.stroke();
   ctx.fillStyle='#162f40ec';ctx.fillRect(q-tw/2,r-22,tw,44);ctx.fillStyle='#fffae8';ctx.fillText(o.title,q,r)
  }
  ctx.fillStyle='#123449';ctx.textAlign='left';ctx.font='bold 43px "Songti SC",SimSun,serif';ctx.fillText('情系华一　·　汤逊湖校区',45,1806);
  ctx.textAlign='right';ctx.font='24px sans-serif';ctx.fillText('游戏校园模型　/　21级22班张宇轩　·　布局参考 © OpenStreetMap contributors',2265,1806);
  const h=window.huayi;end();savePaperFace(h,c.toDataURL('image/jpeg',.94),'情系华一 · 全校图.jpg',()=>{closeSheet(h);start(pick)})
 }catch{bt.textContent='点我重试'}finally{bt.disabled=false}
};
dialog.addEventListener('close',()=>{if(!dialog.open)bye()});
dialog.addEventListener('click',e=>{if(e.target===dialog)end()});
if(window.ResizeObserver){new ResizeObserver(schedule).observe(map);new ResizeObserver(()=>{const h=window.huayi;if(h?.page==='play')tick(h,true)}).observe(mini)}
window.JourneyAtlas={open:start,close:end,tick,choose,locate:()=>focusAt(fstate.k)};
window.addEventListener('keydown',e=>{
 if(window.huayi?.panel!=='atlas7')return;
 if(e.key==='Escape'||e.code==='KeyM'&&!e.repeat){e.preventDefault();end();e.stopImmediatePropagation()}
},true);


// On a touch display Chromium can discard the first compatibility click after
// a quick pan. Recover a genuine tap only if the browser never dispatched it.
// Do not turn a drag, a second finger or a page scroll into a button press.
for(const holder of [dialog]){
 const touches=new Map(),waiting=new Map();
 holder.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='touch')return;
  if(!e.isPrimary){touches.clear();return}
  const button=e.target.closest('button');
  if(button&&!button.disabled)touches.set(e.pointerId,[button,e.clientX,e.clientY])
 },true);
 holder.addEventListener('pointercancel',e=>touches.delete(e.pointerId),true);
 holder.addEventListener('pointerup',e=>{
  const begin=touches.get(e.pointerId);touches.delete(e.pointerId);if(!begin)return;
  const [el,x,y]=begin;
  if(e.target.closest('button')!==el||Math.hypot(x-e.clientX,y-e.clientY)>7||!el.isConnected||el.disabled||el.closest('#atMap')&&suppress)return;
  const entry={el,fired:false,id:e.pointerId};
  waiting.set(e.pointerId,entry);
  setTimeout(()=>{
   if(!waiting.has(entry.id))return;
   if(!el.disabled&&el.isConnected&&el.getClientRects().length){entry.fired=true;el.click()}
   setTimeout(()=>waiting.delete(entry.id),450)
  },84)
 },true);
 holder.addEventListener('click',e=>{
  if(!e.isTrusted||!e.detail)return;
  const el=e.target.closest('button');
  const it=waiting.get(e.pointerId)||[...waiting.values()].find(q=>q.el===el);
  if(!it)return;
  waiting.delete(it.id);if(it.fired){e.preventDefault();e.stopImmediatePropagation()}
 },true)
}
})();

const svg7=body=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
const ui7={
 coat:svg7('<path d="M8 3 2 6l2 6 3-1v10h10V11l3 1 2-6-6-3c-1 4-7 4-8 0Z"/><path d="M12 6v15m-5-5 2-1m8 1-2-1"/>'),
 eye:svg7('<path d="M1.5 12c5.5-10 15.5-10 21 0C17 22 7 22 1.5 12Z"/><circle cx="12" cy="12" r="3.3"/>'),
 man:svg7('<circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-8 16-8 16 0v2"/>'),
 both:svg7('<circle cx="9" cy="8" r="3.6"/><path d="M2 20v-1c0-7 14-7 14 0v1M16 4a3.9 3.9 0 0 1 0 7.6M18 14c3 1 4 2 4 6"/>'),
 booth:svg7('<path d="M4 10v10h16V10M2 10l2.5-6h15l2.5 6c0 3-5 3-5 0 0 3-5 3-5 0 0 3-5 3-5 0 0 3-5 3-5 0ZM8 20v-5h5v5"/>'),
 check:svg7('<path d="m5 13 5 5 10-12"/>'),again:svg7('<path d="M5 8a8 8 0 1 1-1 7M5 3v5h5"/>')
};
const uniform7=id=>(id&3)===2?'冬装':id===5?'21级秋装':id===7?'现款秋装':'秋装';
const grade7=id=>(id&4?'女生 · ':'男生 · ')+uniform7(id);
const outfit7=(i,pose='front')=>'a/u7/'+i+'-'+pose+'.webp?v=8';
function iconText7(id,ic,text,tip){
 const b=el(id);if(!b)return;
 b.innerHTML=ic+'<span>'+text+'</span>';b.setAttribute('aria-label',tip||text);
}
function switchControls7(id,options,key){
 return '<div class="tabs7" id="'+id+'">'+options.map(([v,l])=>'<button data-n="'+v+'" aria-pressed="'+(v===key)+'">'+l+'</button>').join('')+'</div>'
}
function onTab7(id,fn){
 el(id).onclick=e=>{const b=e.target.closest('button[data-n]');if(!b)return;
 for(const x of el(id).querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));
 fn(Number(b.dataset.n))}
}


// Two mirrored pedestrian lanes fit between the granite name stone and the guard booths.
const GATE7={x:11.35,y:-106.12,passY:-105.47,feet:.092};
function campusDoorParts(){
 function box(o,x,y,z,w,d,h,m,tone=1){
  const x0=x-w/2,x1=x+w/2,y0=y-d/2,y1=y+d/2,z0=z-h/2,z1=z+h/2;
  const p=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];
  for(const [a,b,c,d]of [[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]])o.q(p[a],p[b],p[c],p[d],m,tone)
 }
 function base(o){
  const cube=(...a)=>box(o,...a);
  for(const side of [-1,1]){
   let x=side*.985;
   cube(x,0,.08,.382,1.6,.16,'graniteblack');
   cube(x,0,.522,.35,1.5,.9,'silver');cube(x,0,.927,.357,1.51,.16,'bluegray');
   cube(x,0,1.022,.351,1.478,.065,'nickel');
   cube(x,-.765,.59,.303,.03,.642,'iron');
   for(let i=0;i<6;i++)cube(x,-.787,.37+i*.045,.17,.008,.009,'steel');
   cube(x,-.756,.968,.362,.024,.092,'navy');
   for(const sy of [-1,1])o.tube([x+side*.189,sy*.655,.047],[x+side*.189,sy*.655,.943],.024,'stainless',8);
   for(let n=0;n<6;n++)cube(x-side*.184,-.495+n*.164,.759,.018,.046,.091,'grille');
   cube(x,-.445,1.083,.21,.179,.048,'ink');
   o.tube([x,-.43,1.038],[x,-.476,1.463],.044,'stainless',12);
   cube(x,-.53,1.49,.357,.093,.529,'ink');cube(x,-.584,1.49,.317,.017,.459,'screen');
   cube(x,-.6,1.506,.272,.01,.327,'marine');
   o.blob([x,-.61,1.698],[.02,.008,.02],'mirror',9);
   o.blob([x,-.615,1.698],[.006,.005,.006],'pearl',8);
   for(let sign of [-1,1])for(let above of [-1,1]){
    cube(x+.112*sign,-.614,1.505+.136*above,.039,.011,.009,'white');
    cube(x+.129*sign,-.614,1.505+.118*above,.009,.011,.045,'white')
   }
   o.blob([x,-.615,1.529],[.055,.008,.065],'pearl',11);
   o.blob([x,-.615,1.428],[.092,.009,.043],'pearl',9);
   for(let j=0;j<4;j++)cube(x-.08+j*.052,-.615,1.294,.034,.009,.01,'pearl');
   for(let j=0;j<4;j++)cube(x+(j+.5)*side*.386,0,.57,.038,.044,1.14,'stainless');
   for(let j=0;j<3;j++)cube(x+side*.787,0,.278+j*.38,1.574,.046,.036,'nickel');
   cube(x-side*.364,-1.38,.02,.065,.948,.014,'yellow')
  }
  for(let i=0;i<2;i++)for(const u of [-1,1])o.tube([0,-1.27-.28*i,.024],[.223*u,-1.5-.28*i,.024],.038,'creamline',5);
 }
 const light=m=>o=>{
  for(const side of [-1,1]){
   const x=side*.985;
   box(o,x,-.78,.967,.26,.027,.056,m,1.25);
   box(o,x,-.615,1.36,.259,.012,.017,m,1.22);
   box(o,x,-.441,1.761,.258,.083,.029,m,1.2)
  }
 };
 const wing=s=>o=>{
  box(o,s*.367,0,.557,.73,.029,.593,'blueglass',1.12);
  box(o,s*.367,0,.861,.738,.047,.041,'nickel');
  box(o,s*.728,0,.551,.032,.052,.6,'steel');
  box(o,s*.367,-.025,.604,.728,.011,.088,'pearl');
  for(let j=1;j<5;j++)box(o,s*(.024+j*.129),-.034,.604,.056,.011,.048,'skyblue')
 };
 return {southGate:base,glassL:wing(1),glassR:wing(-1),yellowLed:light('lamp'),greenLed:light('jade'),scanLine:o=>{for(let side of [-1,1])box(o,side*.985,-.633,0,.269,.011,.018,'neon',1.18)}}
}
function renderEntrance7(g,q){
 if(g.lightMode||g.page!=='play'||!q.props)return;
 const a=g.door7||{},u=GATE7;
 for(const side of [-1,1]){
  let x=u.x*side,y=u.y;
  if(Math.hypot(q.cam.p[0]-x,q.cam.p[1]-y)>52)continue;
  const here=side===a.lane,open=here&&a.opened?clamp((g.time-a.opened)/.53):0;
  q.props.push(['southGate',[x,y,u.feet]],[open?'greenLed':'yellowLed',[x,y,u.feet]]);
  if(here&&a.scan)q.props.push(['scanLine',[x,y,u.feet+1.38+.27*Math.sin(PI*clamp((g.time-a.scan)/1.08))]]);
  const swing=smooth(open)*1.52;
  q.props.push(['glassL',[x-.764,y,u.feet],swing],['glassR',[x+.764,y,u.feet],-swing])
 }
}
function doorAim7(g){
 if(g.lightMode)return {lane:1,close:g.door7.near,aim:g.door7.near&&Math.cos(g.walker.yaw)>.66};
 const w=g.walker,u=GATE7,lane=w.p[0]<0?-1:1,dx=Math.abs(w.p[0])-u.x,dy=u.y-w.p[1];
 const angle=Math.atan2(Math.sin(w.yaw),Math.cos(w.yaw));
 return {lane,dx,dy,close:dy>=.19&&dy<3.96&&Math.abs(dx)<1.88,aim:Math.abs(angle)<1.08&&Math.abs(w.pitch)<.91}
}
Object.assign(Campus.prototype,{
 startDoor7(){
  this.entered=false;this.door7={lane:1,near:false,scan:0,opened:0,step:0};
  this.firstPerson=true;this.resetFollow();this.key='gate';this.updateFlight();this.input.clear(true);
  const c=this.world.spot.gate;
  this.walker.go(this.lightMode?c:{...c,p:[7.62,-120.21,1.696],at:[11.36,-106.2,1.479],fov:80});
  this.key='gate';this.updateFlight();this.matchLens=null;this.sharedHold=false;this.door7.startYaw=this.walker.yaw;this.doorHUD7();
 },
 checkDoor(last,dt){
  const a=this.door7,w=this.walker,p=w.p,u=GATE7;
  if(this.lightMode||!a||w.fly)return;
  if(this.entered&&Math.abs(p[1]-u.y)>2.6)return;
  let d=doorAim7(this);
  // Constrain the first crossing to the two physical gaps. Once inside you may also walk out.
  if(!this.entered){
   if(a.opened&&this.time-a.opened>.37&&d.lane===a.lane){
    if(p[1]>u.y-1.18)p[0]=d.lane*(u.x+clamp(d.dx,-.532,.532));
    if(p[1]>u.passY){this.admit7();return}
   }else{
    // Stay on the recognition mat until the wings open. Even at a sprint
    // a portrait screen must retain a view of the reader and the glass.
    const stop=u.y-(Math.abs(d.dx)<1.94?2.84:1.63);
    if(p[1]>stop){p[1]=stop;w.vy=0}
   }
   if(Math.abs(d.dx)<1.94&&d.dy<3.17&&d.dy>.7&&Math.abs(d.dx)>.12&&(Math.hypot(...this.input.joy)>.2||this.input.keys.has('KeyW')))
    p[0]-=d.lane*d.dx*Math.min(1,dt*3.6);
   if(d.dy>.78&&d.dy<2.12&&Math.abs(d.dx)<.55&&Math.abs(p[0]-last[0])<.148&&Math.abs(Math.sin(w.yaw))<.45&&w.vy>0)p[0]-=d.lane*d.dx*Math.min(1,dt*3.5)
  }else if(Math.abs(d.dx)<1.52&&Math.abs(d.dy)<2.25){
   if(!a.opened||a.lane!==d.lane){a.lane=d.lane;a.opened=this.time-.12}
   if(Math.abs(d.dy)<.94)p[0]=d.lane*(u.x+clamp(d.dx,-.569,.569))
  }else if(a.opened&&this.time-a.opened>2.35)a.opened=0
 },
 promptDoor(){
  this.hint(this.lightMode?'点左下角「走近闸机」，再刷脸。':'校名石两侧都能进。走近识别屏，点「刷脸」。',3300)
 },
 scanDoor7(){
  const a=this.door7,d=doorAim7(this);
  if(this.entered||a.scan||this.welcome)return;
  if(a.opened){
   if(this.lightMode){this.admit7();return}
   this.hint('闸机开了。往前走两步。',2000);return
  }
  if(!d.close){this.promptDoor();return}
  if(!d.aim){this.hint('转身看向闸机上的小屏幕',2450);return}
  a.scan=Math.max(.001,this.time);a.lane=d.lane;
  this.learn7('action');this.clearFeedback();
  this.sound.tone(552,626,.088,.054,.001);this.doorHUD7()
 },
 doorHUD7(){
  const a=this.door7;if(!a)return;
  const d=doorAim7(this);
  document.body.classList.toggle('entry7',!this.entered);
  if(this.entered||this.welcome||this.clean){el('reader7').hidden=true;el('front7').hidden=true;return}
  if(a.scan&&(!d.close||a.lane!==d.lane)){a.scan=0;this.hint('已退开，靠近后可以重新刷脸。')}
  if(a.scan&&this.time-a.scan>=1.07){
   a.scan=0;a.opened=this.time;this.sound.tone(814,848,.119,.099,0);this.sound.tone(1214,1270,.199,.088,.107);
   this.fresh=true
  }
  if(a.opened&&!this.lightMode&&(d.lane!==a.lane||d.dy>5.5)){a.opened=0}
  const read=el('reader7'),open=!!a.opened,near=d.close||open;
  if(this.lightMode){
   const bg=el('entryPlate7');
   const kind=(open?'passed':near?'reader':'line')+'-'+this.sky;
   if(bg.dataset.place!==kind){
    bg.dataset.place=kind;
    bg.style.backgroundImage='url(a/walk7/'+kind+'.webp)';
    const pre=new Image();pre.src='a/walk7/'+(near?'passed':'reader')+'-'+this.sky+'.webp'
   }
   const rel=near?this.walker.yaw:this.walker.yaw-(a.startYaw||0);
   bg.hidden=Math.cos(rel)<.67;bg.style.backgroundPosition=(50+Math.sin(rel)*42)+'% '+(50+Math.sin(this.walker.pitch)*42)+'%'
  }
  read.hidden=!near||!d.aim&&!open;
  const stage=open?'go':a.scan?'scan':'ready';if(read.dataset.stage!==stage)read.dataset.stage=stage;
  if(!read.hidden){
   const line=open?'欢迎回校':a.scan?'正在识别':'人脸通行';
   if(read.querySelector('b').textContent!==line)read.querySelector('b').textContent=line;
   const s=open?this.lightMode?'点「进校」通过闸机':'往前走，穿过闸机':'游戏模拟 · 不调用摄像头';
   if(read.querySelector('small').textContent!==s)read.querySelector('small').textContent=s
  }
  el('act').hidden=!near||!!a.scan||open&&!this.lightMode;
  const verb=open?'进校':!d.aim?'看向屏幕':'刷脸';
  if($('#act span').textContent!==verb)$('#act span').textContent=verb;
  const front=el('front7');front.hidden=near||!this.called7?.move;
  if(!front.hidden){const hint=this.lightMode?'先走近校门旁的闸机。':Math.abs(d.dx)>2.36&&d.dy<4.48?'人行闸机在校名石两侧':'走到闸机前，刷脸进校';if(front.textContent!==hint)front.textContent=hint}
  const nearby=el('nearby');
  if(this.lightMode&&nearby){nearby.hidden=near;if(nearby.textContent!=='走近闸机')nearby.textContent='走近闸机'}
 },
 admit7(){
  if(this.entered)return;
  this.entered=true;this.door7.scan=0;this.signedIn7=true;writeLocal('gate7',true);
  this.learn7('action');this.learn7('move');this.clearFeedback();
  document.body.classList.remove('entry7');
  for(const k of ['reader7','act','front7'])el(k).hidden=true;
  if(this.lightMode){el('nearby').textContent='附近';this.teleport('walkin')}
  this.sound.fx('灯',.29);this.saveHere();
  if(this.handleInvite7?.())return;
  if(this.desired7){const dest=this.desired7;this.desired7=null;this.toStation(dest);return}
  this.aim7=null;this.beginOpen8()
 },
 environment7(q,dt){renderEntrance7(this,q);this.scenePlay7?.(q,dt)}
});


// The first visit begins at the south gate. Returning visitors retain their trail and photographs.
const HY7={};
for(const k of ['arrival','arrivePoint','installVisit','beginVisit','setSound','setWeather','saveHere','home','changeMode','teleport','turn','action','direct','touchScene','interactive','recordStop','toBoats','filmStart','enter','endFilm','restoreVisit','friendInvite','jumpToView','album','letters','inviteOut','toStation','cafe','selfieInit'])HY7[k]=Campus.prototype[k];
HY7.keys=Inputs.prototype.key;HY7.info=infoSheet;HY7.follow=Campus.prototype.follow;HY7.issue=Campus.prototype.failed;
coatTitle=grade7;
chooseOnMap=g=>window.JourneyAtlas.open();
function rules7(g){
 const n=g.stamps.size;
 onPaper(g,'sideMenu','<div class="codeHeader7"><h2 id="panelTitle">情系华一</h2><button id="openClass7">'+codeGlyph7+'进校码</button></div>'+
  rule('校园探索','exploreMore8','带路、听声音、穿风圈')+rule('我的返校照','seeMoments',n+' 张')+rule('人物与校服','dressRow',grade7(g.wear))+
  rule('约同学','planVisit',g.duoCount7?.()||'挥手、投石、同坐')+rule('校园拾趣','miniGames7','五个小游戏')+
  rule('晚言和晚云落','tinyBoats','两只纸船','coupleRow')+
  (g.touch?rule(document.fullscreenElement?'退出全屏':innerWidth>innerHeight?'全屏玩':'横屏玩','landscape10',document.fullscreenElement?'恢复自动旋转':'全屏显示'):'')+
  rule('操作说明','manual7',g.touch?'按键指引':'H')+
  rule('设置与制作信息','tune')+shortCredit());
 press('exploreMore8',()=>g.missionList());press('seeMoments',()=>g.album());press('tune',()=>infoSheet(g));press('dressRow',()=>g.changeCoat(true));
 if(g.touch)press('landscape10',async()=>{
  closeSheet(g);
  const rot=screen.orientation,el=document.documentElement;
  if(document.fullscreenElement){
   try{rot?.unlock?.()}catch{}
   try{await document.exitFullscreen()}catch{}
   return
  }
  try{
   if(el.requestFullscreen)await el.requestFullscreen();
   if(innerHeight>innerWidth&&document.fullscreenElement&&rot?.lock)await rot.lock('landscape')
  }catch{}
  if(innerHeight>innerWidth)g.hint('打开手机的自动旋转，再把手机横过来。',3500);
  else if(!document.fullscreenElement)g.hint('已是横屏。当前浏览器不支持全屏。',2600)
 });
 press('manual7',()=>g.instructions());press('planVisit',()=>g.duoMenu7());press('tinyBoats',()=>g.toBoats());
 press('openClass7',()=>classLink7(g));press('miniGames7',()=>g.postcards7())
}
menuSheet=rules7;
infoSheet=g=>{
 HY7.info(g);
 const help=$('#inside details.explain');if(help)help.innerHTML='<summary>怎么走</summary><p>右下角点开全校地图。选个地点就能带路。点左上角找玩法，点右上角起飞。想再学一次，打开「更多」里的「操作说明」。</p>';
 el('viewPick').onchange=e=>g.view7(!!+e.target.value,false);
 const footer=$('#inside .settingsFooter');
 if(footer)footer.insertAdjacentHTML('beforebegin','<div class="tools7">'+(g.entered&&!g.lightMode?rule(g.walker.fly?'落到地面':'飞到空中','airView7','R'):'')+
  rule(g.lightMode?'切回三维校园':'换到轻量全景','liteChoose7',g.lightMode?'自由行走':'适合旧手机')+
  rule('回南门重新刷脸','again7','保留照片')+rule('返校记录','record7','导出 / 导入')+'</div>');
 press('airView7',()=>{closeSheet(g);g.changeMode()});
 press('again7',()=>{closeSheet(g);g.clearVisits();g.startDoor7();g.saveHere();g.fresh=true;g.promptDoor()});
 press('record7',()=>g.transfer7());
 press('liteChoose7',()=>{g.saveHere();let u=new URL(location.href);u.hash='';if(g.lightMode){u.searchParams.delete('lite');u.searchParams.set('full','1')}else{u.searchParams.delete('full');u.searchParams.set('lite','1')}u.searchParams.set('resume','1');location.href=u.href})
};
Object.assign(Campus.prototype,{
 readyForReturn(){
  this.load7=false;
  this.signedIn7=readLocal('gate7',false)===true;this.visited=!!(this.signedIn7||this.back?.door7||this.back?.visited&&this.back?.cam);
  this.nextLabel();this.prepareControls7();this.enableHints7?.();this.invited7?.();this.keepHUD();
  const prime=()=>{this.warm7=['a/k/balcony.webp','a/walk7/line-0.webp','a/walk7/reader-0.webp'].map(src=>{const im=new Image();im.fetchPriority='low';im.src=src;return im})};
  // Critical first-screen art stays inline, so even a distant server cannot
  // turn the home screen into several sequential round trips.
  if(!navigator.connection?.saveData)setTimeout(()=>{if(this.page==='home'||this.page==='film')prime()},600);
  this.runGame7=()=>{
   if(this.load7||this.ready)return;
   this.load7=true;this.startLoad7=performance.now();
   this.init();this.mapWarm7=new Image();this.mapWarm7.fetchPriority='low';this.mapWarm7.src='a/map.webp';
   if(!this.ready&&this.pending)this.fallbackClock7()
  };
  const q=new URLSearchParams(location.search);
  if(q.has('resume')){this.returning=true;this.pending={same:true};el('goLoad').hidden=false}
  if(this.directVisit||q.has('resume')||q.get('lite')==='1')this.runGame7();
  document.addEventListener('visibilitychange',()=>{if(document.hidden)this.keepTrail7?.()});
  window.addEventListener('pagehide',()=>this.keepTrail7?.());
  window.addEventListener('orientationchange',()=>{this.fresh=true;this.refreshMap?.()})
 },
 prepareControls7(){
  this.hudIcons7();
  press('tryOn',()=>this.changeCoat());
  press('coverSound',()=>{this.setSound(!this.sound.on);writeLocal('muted7',!this.sound.on)});
  press('eyesTap',()=>this.view7());press('menu',()=>{this.learn7('more');menuSheet(this)});
  press('atlas',()=>JourneyAtlas.open());
  press('openmap',()=>{this.learn7('book');this.missionList()});
  press('together7',()=>this.duoHere7());press('keepsakeHere7',()=>this.playMemory7?.(this.extraHere7));
  press('slipPin',()=>{if(this.slipFor)this.letters(this.slipFor)});
  press('act',()=>{this.learn7('action');this.action()});
  const sky=el('skyTap');let hold,used=false;
  const clear=()=>clearTimeout(hold);
  sky.onpointerdown=e=>{if(e.button!==0)return;used=false;clear();hold=setTimeout(()=>{used=true;this.skySelect7()},446)};
  sky.onpointerup=sky.onpointerleave=sky.onpointercancel=clear;
  sky.oncontextmenu=e=>e.preventDefault();
  sky.onclick=e=>{clear();sky.blur();if(used&&e.detail){used=false;return}this.learn7('sky');this.setWeather()};
  el('liteNow').href=this.quickLite7();
  if(readLocal('muted7',false))this.setSound(false);
  document.addEventListener('keydown',e=>{
   if(!this.panel&&!this.currentPlay7&&this.page==='play'&&!e.repeat&&!this.welcome&&!this.clean&&e.code==='KeyX'&&!shouldType(e)){
    e.preventDefault();e.stopImmediatePropagation();this.view7()
   }
  },true)
 },
 quickLite7(){let u=new URL(location.href);u.searchParams.set('lite','1');return u.href},
 beginVisit(){
  if(this.panel||this.page!=='home')return;
  this.runGame7();
  if(this.visited&&!this.playAgain){this.returning=true;this.enter();return}
  this.filmStart()
 },
 filmStart(){
  this.runGame7?.();HY7.filmStart.call(this,false);
  clearTimeout(this.introTimeout7);
  this.introTimeout7=setTimeout(()=>{if(this.page==='film'&&!this.paused&&!this.pending&&this.video.currentTime<.06)this.enter(true)},6850)
 },
 fallbackClock7(){
  if(this.fastLite7||this.ready||this.lightMode)return;
  const forced=new URLSearchParams(location.search).has('full');
  const base=forced?44000:this.touch||wxBrowser?11200:13400;
  const left=base-Math.max(0,performance.now()-(this.startLoad7||performance.now()));
  this.fastLite7=setTimeout(()=>{this.fastLite7=null;if(!this.ready&&(this.pending||this.directVisit)&&!this.lightMode)this.no3D()},Math.max(250,left))
 },
 stopBuffer7(){
  const v=this.video;if(!v||!v.getAttribute('src')||v.ended)return;
  v.pause();v.removeAttribute('src');try{v.load()}catch{}
 },
 enter(same=false){
  if(!this.ready&&!this.lightMode){
   if(!this.load7)this.runGame7?.();
   if(!this.ready){
    this.earlyStart(same,'正在打开南门');
    this.fallbackClock7();if(this.page==='film')this.stopBuffer7();
    return
   }
  }
  clearTimeout(this.fastLite7);clearTimeout(this.introTimeout7);
  HY7.enter.call(this,same);this.stopBuffer7();this.hudIcons7()
 },
 arrival(){
  const origin=this.directVisit,s=this.back||{},fresh=!this.returning||!s.cam;
  this.resetFollow();this.entered=!!this.signedIn7;this.door7={lane:1,near:false,opened:0,scan:0};
  this.clearFeedback();this.matchLens=null;this.aim7=campusCodes.includes(s.aim7)?s.aim7:placeFor(this);
  document.body.classList.remove('tasking','entry7','idle');
  this.closeWelcoming();this.loadTrail7?.();
  if(origin){
   this.entered=true;this.directVisit=false
  }else if(!fresh&&this.entered){
   HY7.arrival.call(this);this.closeWelcoming();this.clearFeedback();this.handleInvite7?.()
  }else{
   if([0,1,2,3].includes(s.sky))this.setWeather(s.sky,0);
   this.startDoor7();if(!s.door7||this.playAgain||this.duoQuery7||this.incoming7||this.card7)this.showTask();
   else if(!this.welcome)this.promptDoor()
  }
  this.visited=true;this.returning=false;this.playAgain=false;this.nextLabel();this.updateCount();
  if(!this.welcome&&!origin)this.saveHere()
 },
 saveHere(){
  if(this.page!=='play'&&this.page!=='boats'||!this.ready||this.welcome||this.running7||this.currentPlay7?.freezeSave)return;
  const h=usefulPosition(this);if(!h)return;
  h.door7=!this.entered;h.aim7=this.aim7||null;
  this.back=h;writeLocal('walk',h);writeLocal('gate7',!!this.entered);this.keepTrail7?.()
 },
 dismissTask(){
  this.closeWelcoming();this.input.clear();this.keepHUD();this.fresh=true;
  this.saveHere();this.hintNext7?.();this.doorHUD7();JourneyAtlas.tick(this,true)
 },
 home(){
  this.finishPlay7?.();this.saveHere();this.hideHelp7?.();HY7.home.call(this);this.hudIcons7();
  document.body.classList.remove('entry7','acting7','idle')
 },
 jumpToView(o){this.entered=true;this.signedIn7=true;HY7.jumpToView.call(this,o);this.hintNext7?.()},
 arrivePoint(key){
  if(key==='gate'&&!this.lightMode)return {...this.world.spot.gate,p:[7.62,-120.21,1.696],at:[11.36,-106.2,1.479],fov:80};
  return HY7.arrivePoint.call(this,key)
 },
 setWeather(i=(this.sky+1)%4,speed=.78){
  HY7.setWeather.call(this,i,speed);this.hudIcons7();this.learn7?.('sky',speed>0);this.keepHUD();
  if(this.page==='play'&&this.walker){
   JourneyAtlas.tick(this,true);if(speed>0){this.saveHere();this.hint(PRESETS[this.sky].label,1170)}
  }
 },
 setSound(value){HY7.setSound.call(this,value);this.hudIcons7();writeLocal('muted7',!value);if(this.page==='play')this.saveHere()},
 hudIcons7(){
  if(!this.sound||!el('coverSound'))return;
  iconText7('coverSound',icon(this.sound.on?'audio':'quiet'),'',this.sound.on?'关闭声音':'打开声音');
  iconText7('skyTap',icon(['flake','sun','night','gold'][this.sky]||'flake'),'环境','环境 · '+PRESETS[this.sky].label+'，轻点切换，长按选择');
  iconText7('eyesTap',this.firstPerson?ui7.eye:ui7.man,'视角',this.firstPerson?'切换到肩后视角':'切换到第一人称');
  el('tryOn').innerHTML=ui7.coat+'<span>换装</span>';
  el('menu').setAttribute('aria-label','更多');
  el('menu').innerHTML=icon('menu');
  iconText7('together7',ui7.both,'约同学');iconText7('keepsakeHere7',ui7.booth,'拾趣')
 },
 skySelect7(){
  this.learn7('sky');
  let k=this.key;if(!this.world.spot[k])k='gate';
  onPaper(this,'climate7','<h2 id="panelTitle">换一片天</h2><div class="climateGrid7">'+PRESETS.map((a,i)=>'<button data-sky7="'+i+'" aria-pressed="'+(this.sky===i)+'"><div style="background-image:url(a/p/'+k+'-'+i+'.webp)"></div><span>'+icon(['flake','sun','night','gold'][i])+a.label+'</span></button>').join('')+'</div>');
  eventsFor('[data-sky7]',b=>{closeSheet(this);this.setWeather(+b.dataset.sky7)})
 },
 view7(first=!this.firstPerson,notify=true){
  this.firstPerson=first;writeLocal('preferEyes',first);
  this.learn7?.('eyes');this.resetFollow();this.hudIcons7();this.fresh=true;this.keepHUD();this.saveHere();
  if(!first&&!this.lightMode&&!this.dressed)this.ensureClass();
  if(notify)this.hint(first?'第一人称':'肩后视角',1510)
 },
 changeCoat:wardrobe8,
 teleport(k,keep=false){
  if(!this.entered&&this.page==='play'){if(this.panel)closeSheet(this);this.promptDoor();return}
  if(!this.world.spot[k])return;
  this.climbing7=false;this.followCorner7=null;this.finishPlay7?.();this.breakTrail7?.();HY7.teleport.call(this,k,keep);this.keepHUD()
 },
 changeMode(){
  if(!this.entered){this.promptDoor();return}
  this.finishPlay7?.();this.breakTrail7?.();HY7.changeMode.call(this);this.saveHere()
 },
 direct(...a){if(!this.entered){this.promptDoor();return}this.breakTrail7?.();HY7.direct.apply(this,a)},
 toBoats(){
  if(!this.entered){if(this.panel)closeSheet(this);this.promptDoor();return}
  this.breakTrail7?.();HY7.toBoats.call(this)
 },
 setupLite7(){
  const r=this.r;
  this.door7??={lane:1,scan:0,opened:0};
  el('nearby').onclick=()=>{
   if(this.panel||this.welcome)return;
   if(!this.entered){
    this.learn7('move');this.door7.near=true;this.walker.yaw=0;this.walker.pitch=-.02;this.doorHUD7();return
   }
   this.learn7('move');r.around()
  };
  this.changeMode=Campus.prototype.changeMode.bind(this);
  this.turn=(dx,dy)=>{if(this.liteAir8){this.walker.turn(dx,dy);return}if(!this.welcome&&!this.act&&!this.race){this.walker.turn(dx,dy);if(Math.abs(dx)+Math.abs(dy)>.003)this.learn7('look')}};
  this.touchScene=Campus.prototype.touchScene.bind(this);
  this.jumpToView=o=>{this.entered=true;LIGHT_ACTIONS.jumpToView.call(this,o)};
  const baseDraw=r.draw.bind(r);
  r.draw=q=>{if(this.liteAir8&&this.page==='play'){this.drawLiteAir8(q.cam);el('nearby').hidden=true;return}baseDraw(q);if(this.page!=='play')return;
   if(!this.entered){el('nearby').hidden=this.welcome||this.door7.near}
   if(this.currentPlay7)el('nearby').hidden=true
  }
 },
 turn(x,y){
  if(this.welcome)return;
  HY7.turn.call(this,x,y);
  if(Math.abs(x)+Math.abs(y)>.003)this.learn7('look')
 },
 finishSheet(){const end=this.exitSheet7;this.exitSheet7=null;if(end)end()},
 failed(e){
  if(this.page==='play'&&!this.lightMode&&this.ready&&/WebGL|context lost|GPU|shader|texture|buffer|显卡|缓存/i.test(String(e))){
   this.no3D();return
  }
  return HY7.issue.call(this,e)
 }
});


// Hints point to controls. Their anchors are recomputed after every layout change.
Object.assign(Campus.prototype,{
 enableHints7(){
  this.coachKey7='keys8.'+(this.touch?'touch':'desktop');
  const saved=readLocal(this.coachKey7,{});
  this.called7=saved&&typeof saved==='object'?saved:{};
  this.coachMode7=!!this.called7.skip;
  press('coachSkip7',()=>{this.coachMode7=true;this.called7.skip=true;writeLocal(this.coachKey7,this.called7);this.hideHelp7()});
  window.addEventListener('resize',()=>{this.coachLast7='';this.hintNext7()})
 },
 learn7(k,yes=true){
  if(!yes||!this.called7||this.called7[k]||this.page!=='play'||this.welcome)return;
  this.called7[k]=true;writeLocal(this.coachKey7,this.called7);this.coachLast7='';this.coachAt7=0;
  if(k==='move')el('front7').hidden=true;
  if(this.displayCoach===k)this.hideHelp7();
 },
 hideHelp7(){el('coach7').hidden=true;this.displayCoach=null;this.coachLast7='';this.coachWhen7=0},
 hintNext7(){
  const now=performance.now();
  if(now<(this.coachAt7||0))return;this.coachAt7=now+79;
  if(this.page!=='play'||this.panel||this.welcome||this.coachMode7||this.clean||this.guide||this.escort8||this.nearSound8&&this.trackSound8===this.nearSound8.key||this.walker?.fly||this.currentPlay7||this.feedbackActive){this.hideHelp7();return}
  const w=this.walker,keys=this.called7,t=this.touch,l=this.lightMode,near=doorAim7(this);
  if(!w||!keys)return;
  if(this.entered&&(this.pendingRoad8||this.branch8)){
   if(!this.routeRest8)this.routeRest8=now;
   if(now-this.routeRest8<3500){this.hideHelp7();return}
  }else this.routeRest8=0;
  if(!l&&!keys.move&&(this.input.joy.some(n=>Math.abs(n)>.23)||[...this.input.keys].some(k=>/^Key[WASD]/.test(k))))this.learn7('move');
  if(!this.entered&&this.door7.scan||!this.entered&&this.door7.opened){this.hideHelp7();return}
  let def;
  if(!this.entered&&near.close&&!this.door7.opened&&near.aim&&(keys.look||this.lookShown8||l))def=['action','act',t?'点这里刷脸':'按 E 或点这里刷脸'];
  else if(!keys.move)def=['move',l?'nearby':t?'stick':'keyDemo7',l?'轻点这里往前走':t?'推摇杆走路，推到底跑':'用这四个键走路，按住 Shift 跑'];
  else if(!keys.look)def=['look','keyDemo7',t?'拖动这边看四周':'按住鼠标拖动，或用方向键转头'];
  else if(this.entered){
   if(this.cue&&!el('act').hidden&&!keys['act'+this.cue.id])def=['act'+this.cue.id,'act',t?'点这里互动':'按 E，做眼前的动作'];
   else if(!keys.jump&&this.jumpAllowed9())def=['jump','jump9',l?(t?'点这里原地跳':'按空格原地跳'):(t?'点这里跳，推着摇杆能向前跳':'按空格跳，跑起来能跳得更远')];
   else if(!keys.fly)def=['fly','fly8',t?'点这里起飞，再点就落地':'按 R 起飞，再按一次落地'];
   else if(!keys.book)def=['book','openmap',t?'点地名选路线和玩法':'按 B 或点地名选路线和玩法'];
   else if(!keys.map)def=['map','atMini',t?'点这里看全校':'按 M 或点这里看全校'];
   else if(!keys.sky)def=['sky','skyTap',t?'轻点换天气，长按可以选':'按 T 换天气，长按这里也能选'];
   else if(!keys.eyes)def=['eyes','eyesTap',t?'点这里换到肩后视角':'按 X 切换第一人称和肩后'];
   else if(!keys.more)def=['more','menu',t?'换装、相册和约同学都在这里':'按 P 看相册，更多玩法在这里']
  }
  if(!def){this.hideHelp7();return}
  const [k,target,txt]=def;
  const code=k+':'+innerWidth+':'+innerHeight;
  const show=el('coach7'),anchor=el(target),demo=el('keyDemo7');
  if(!anchor||anchor.hidden&&anchor!==demo){this.hideHelp7();return}
  if(this.coachLast7===code&&!show.hidden){
   if(k==='look'&&!this.entered&&near.close&&near.aim&&now-this.coachWhen7>2110){this.lookShown8=true;this.hideHelp7();return}
   if(this.entered&&now-this.coachWhen7>(k==='look'?3250:4400)){this.learn7(k);return}
   return
  }
  this.coachLast7=code;this.displayCoach=k;this.coachWhen7=now;
  demo.hidden=target!=='keyDemo7';demo.className=k;
  if(!demo.hidden)demo.innerHTML=k==='move'?['W','A','S','D'].map(i=>'<kbd>'+i+'</kbd>').join(''):svg7('<path d="m6 8-4 4 4 4m12-8 4 4-4 4m-15-4h18"/><path d="M9 5l3-3 3 3m-6 14 3 3 3-3M12 2v20"/>');
  el('coachBox7').querySelector('span').textContent=txt;
  show.dataset.lesson=this.entered?'':k==='move'?'1':k==='look'?'2':'3';
  show.hidden=false;
  const rect=anchor.getBoundingClientRect(),box=el('coachBox7'),bw=box.offsetWidth,bh=box.offsetHeight;
  if(!rect.width){this.hideHelp7();return}
  const w0=innerWidth,h0=innerHeight,cx=rect.left+rect.width*.5,cy=rect.top+rect.height*.5;
  const up=cy<h0*.43,rel=up?1:-1,ax=clamp(cx,17,w0-17),ay=cy+rel*(rect.height*.5+6);
  let bx=clamp(ax-bw*.5+(ax<w0*.5?38:-38),12,w0-bw-12);
  let by=clamp(up?ay+40:ay-39-bh,12,h0-bh-12);
  if(k==='action'||k.startsWith('act')){bx=clamp(ax-bw*.46,11,w0-bw-11);by=Math.max(10,ay-bh-37)}
  box.style.cssText='left:'+bx+'px;top:'+by+'px';
  const x=clamp(ax+(ax<w0*.5?41:-41),bx+21,bx+bw-28),y=up?by:by+bh;
  const c=(y+ay)*.5;
  el('curve7').setAttribute('d','M'+x+' '+y+' C'+x+' '+c+' '+ax+' '+c+' '+ax+' '+ay);
  el('arrow7').setAttribute('d','M'+(ax-6)+' '+(ay+9*rel)+' L'+ax+' '+ay+' '+(ax+6)+' '+(ay+9*rel))
 },
 instructions(){
  const t=this.touch,l=this.lightMode;
  const rows=[
   [l?'点「附近」':t?'左手摇杆':'W A S D',l?'走到相邻地点':t?'左右前后，推到底跑':'走路，按住 Shift 跑'],
   [t?'拖动右半边':'鼠标拖动 / 方向键','转头看四周'],
   [t?'地图左边的按钮':'E','刷脸、投石、坐下'],
   [t?'左上角 / 小地图':'B / M','探索 / 看全校'],
   [t?'点「跳跃」':'空格',l?'原地跳一下':'跳跃，跑起来跳得更远'],
   [t?'点「停下」':'K','暂停带路，再按继续'],
   [t?'点「飞行」':'R / E / Q',t?'点一次起飞，长按升降键':'起降 / 上升 / 下降'],
   [t?'点左上角地名':'J / F','听见华一 / 穿过风圈'],
   [t?'轻点「环境」':'T','切换天气，长按可选'],
   [t?'点「视角」':'X','第一人称 / 肩后'],
   [t?'右上角「更多」':'P / V','相册 / 声音'],
   [t?'按住「远望」':'按住右键','找同学，看到后挥手'],
   [t?'「更多」里的操作说明':'H / Esc','按键指引 / 返回']
  ];
  onPaper(this,'manual7','<h2 id="panelTitle">操作说明</h2><div class="rowKeys7">'+rows.map(([k,r])=>'<div><b>'+k+'</b><span>'+r+'</span></div>').join('')+'</div><button id="againCoach7" class="inkButton">再教我一次</button>');
  press('againCoach7',()=>{closeSheet(this);this.called7={};writeLocal(this.coachKey7,{});this.coachMode7=false;this.coachLast7='';this.coachAt7=0;this.hintNext7()})
 }
});
Inputs.prototype.key=function(e){
 const g=this.g;
 if(window.HYMemories?.active?.()||g.panel==='atlas7')return;
 if(e.isComposing||e.keyCode===229||e.metaKey||e.ctrlKey||e.altKey)return;
 if(g.panel){
  if(g.panel==='duo7'&&g.duoKeys7?.(e))return;
  if(shouldType(e)&&e.code!=='Escape')return;
  if(!e.repeat&&({missions:'KeyB',manual7:'KeyH',album:'KeyP'})[g.panel]===e.code){e.preventDefault();closeSheet(g);return}
  return HY7.keys.call(this,e)
 }
 if(g.page==='play'&&g.currentPlay7&&g.playKey7?.(e))return;
 if(g.page==='play'&&!g.welcome&&!e.repeat){
  if(e.code==='KeyB')g.learn7('book');
  if(e.code==='Escape')g.learn7('more');
  if(e.code==='KeyE'&&!g.walker.fly){g.learn7('action');if(g.cue)g.learn7('act'+g.cue.id)}
 }
 if(g.page==='film'&&!g.ready&&['Escape','Enter','KeyS'].includes(e.code)){g.enter();return}
 HY7.keys.call(this,e)
};


// A postcard may take the player to the neighbourhood. It never completes the action.
const CARD7={
 red:['一号楼 · 三楼走廊','哪一根白柱旁能看到红「華」？','从一楼上两层，到三楼顺着栏杆向东走。找到旧照片里的角度，让红「華」落进取景框。','去一号楼下','上两层，沿三楼栏杆往东走'],
 ripple:['博雅湖 · 红栏杆','把石子投进亭子的倒影','走到红栏杆旁，朝知行亭看。点水面投一颗小石子，或者按住蓄力再松手。','去湖边小路','沿着小路往红栏杆走'],
 seat:['知行亭 · 湖边长凳','坐下来，认出对岸那一抹红','进亭子挑个座位。转头看向水面，在对岸找出刚才经过的红栏杆。','去亭前','顺着石板路，走进亭子'],
 bell:['一号楼 · 临湖教室','谁的桌上压着一张返校卡？','从三楼后门进去。靠湖、能看见窗框外的树梢，试试那排的座位。','去教室后门','走进教室，找靠窗的课桌'],
 race:['田径场 · 蓝跑道','再跑一圈 400 米','到起跑线选跑道，沿着白线跑。先过四处分段线，再回到起点。走完也算。','去看台下','沿蓝跑道去起跑线'],
 meal:['饮食中心 · 一楼','那碗热干面还在几号窗口？','认窗口、端餐盘、找座位。筷子伸进碗里，趁热拌两圈。','去餐厅门口','朝着亮白色的窗口走'],
 night:['学生公寓 · 楼下','有一扇窗会回应你','在树梢旁找到那扇窗。试试约好的长短暗号，看灯光或窗帘怎么回你。','去宿舍路口','向楼下走，留意树后的窗']
};
for(const [key,info]of Object.entries(CARD7))CAMPUS_STOPS[key].hint=info[1];
const approach7={
 red:[[45.44,40.365,1.692],[45.22,46.72,1.923]],ripple:[[-126.95,57.299,1.692],[-144.66,65.026,1.42]],
 seat:[[-164.437,62.977,1.69],[-165.04,75.14,1.42]],bell:[[57.31,45.621,9.164],[59.157,48.363,9.04]],
 race:[[182.922,99.599,1.692],[169.923,135.495,1.49]],meal:[[272.7021,7.1674,1.713],[299.23,4.6112,2.28]],
 night:[[234.12,-37.31,1.692],[242.55,-56,1.854]]
};
const liteApproach7={red:'east',ripple:'sail',seat:'couplet',bell:'balcony',race:'stand',meal:'meal',night:'path'};
const stair7=[[45.44,40.365,.092],[45.44,45.78,.269],[44.351,45.78,.269],[44.351,53.38,2.089],[46.649,53.38,2.089],[46.649,45.78,3.909],[44.351,45.78,3.909],[44.351,53.38,5.729],[46.649,53.38,5.729],[46.649,45.78,7.564],[50.1,45.78,7.564]];
const targetOf7=g=>g.aim7&&CAMPUS_STOPS[g.aim7]?g.aim7:campusCodes.find(id=>!g.stamps.has(id));
function newTracker7(g,task){
 const n=task?.id||'red',p=el('walkTask7');
 g.currentPlay7=task;task.t=0;task.start=g.time;task.pos=g.walker.p.slice();task.direction=[g.walker.yaw,g.walker.pitch];task.freezeSave=true;
 g.input.clear(true);g.walker.stop();g.clearFeedback();g.hideStation();g.hideHelp7();
 el('act').hidden=el('together7').hidden=el('keepsakeHere7').hidden=el('guideTask7').hidden=true;
 p.hidden=false;document.body.classList.add('acting7');document.body.dataset.action7=n;
 p.innerHTML='<div class="topic7"><button id="exitPlay7" aria-label="结束动作">'+icon('close')+'</button><div><small>'+CARD7[n][0]+'</small><b id="gameName7"></b></div></div><div id="scene7"></div><div id="playBoard7"><div id="instruction7" role="status"></div><div id="choice7"></div></div>';
 press('exitPlay7',()=>g.finishPlay7());
 g.fresh=true
}
Object.assign(Campus.prototype,{
 missionList(){
  if(this.currentPlay7||this.welcome)return;
  this.learn7('book');const next=targetOf7(this),done=this.stamps.size;
  const rows=campusCodes.map(id=>{
   const a=CAMPUS_STOPS[id],got=this.stamps.has(id);
   return '<div class="stopRow '+(got?'done':next===id?'recommended':'')+'"><button data-spot="'+id+'"><img src="a/t/'+a.key+'.webp" alt=""><span><b>'+a.name+'</b><small>'+CARD7[id][1]+'</small></span><em>'+(got?'✓':next===id?'线索':'›')+'</em></button>'+
   (got?'<div class="stopOptions"><button data-card="'+id+'">看照片</button><button data-slip="'+id+'">寄明信片</button></div>':'')+'</div>'
  }).join('');
  onPaper(this,'missions','<div class="taskHead"><h2 id="panelTitle">七件校园小事</h2><span>'+done+' / '+7+'</span></div><p class="rowHint">'+(done===7?'七张照片都在相册里了。再逛逛别处吧。':'随便挑一件。走到现场，完成后会留下一张照片。')+'</p>'+
   (done?'<button class="inkButton" id="entireAlbum">挑一张返校照</button>':'')+
   '<section class="tripList">'+rows+'</section><p class="rowHint">同一个地方只算一次。打卡之后，还能给同学寄张明信片。</p>');
  eventsFor('[data-spot]',b=>this.toStation(b.dataset.spot));eventsFor('[data-card]',b=>this.album(b.dataset.card));
  eventsFor('[data-slip]',b=>this.letters(b.dataset.slip));press('entireAlbum',()=>this.album())
 },
 toStation(id){
  const a=CAMPUS_STOPS[id],c=CARD7[id];if(!a||!c||this.currentPlay7)return;
  this.clearFeedback();const i=campusCodes.indexOf(id),isHere=localStop7(this)===id;
  onPaper(this,'clues7','<div class="slip7"><img src="a/k/'+a.key+'.webp" alt="'+c[0]+' 取景照"><span>0'+(i+1)+' / 07</span></div><div class="clueHead7"><small>'+c[0]+'</small><h2 id="panelTitle">'+c[1]+'</h2></div><p class="rowHint">'+c[2]+'</p>'+
   '<button id="nearStop7" class="inkButton">'+(!this.entered?'先到南门刷脸':isHere?'就在这里，试试看':'带我走过去')+'</button><div class="clueExtra7"><button id="onlyMark7">地图上看</button><button id="nextPrint7">翻下一张</button><button id="allStops7">全部线索</button></div>');
  press('nearStop7',()=>{closeSheet(this);if(!this.entered){this.desired7=id;this.promptDoor();return}
   if(isHere)this.action();else this.walkTo8(a.key)});
  press('onlyMark7',()=>{this.aim7=id;closeSheet(this);JourneyAtlas.open(a.key)});
  press('nextPrint7',()=>this.toStation(campusCodes[(i+1)%campusCodes.length]));
  press('allStops7',()=>this.missionList())
 },
 nextStep(){this.clearFeedback();this.album(this.lastStop)},
 nearStop7(id){
  const c=CARD7[id],k=CAMPUS_STOPS[id]?.key;if(!k||!c)return;
  if(this.panel)closeSheet(this);
  if(!this.entered){this.desired7=id;this.promptDoor();return}
  this.aim7=id;this.clearFeedback();this.hideStation();this.breakTrail7?.();this.input.clear(true);this.resetFollow();
  if(this.lightMode){
   this.teleport(liteApproach7[id]);this.followCorner7=id;this.hint(id==='red'?'点「上楼梯」，走到三楼走廊。':'再走一段，点左下角「'+CAMPUS_STOPS[id].name+'」。',2810)
  }else{
   const [p,at]=approach7[id];this.walker.go({p:[...p],at:[...at],fov:74,fly:false,key:liteApproach7[id]});
   if(this.walker.fly){this.walker.go(this.world.spot[liteApproach7[id]])}
   this.key=liteApproach7[id];this.updateFlight();this.reveal(.53,446);
   this.frame={cam:this.walker.view(),time:this.time,snow:this.snow,night:this.night};this.spot();this.fresh=true;this.hint(c[4],3580)
  }
  this.saveHere()
 },
 stageStairs7(){
  const w=this.walker,p=w.p;let b=el('lightWalk7');
  let eligible=this.entered&&!this.welcome&&!this.clean&&!w.fly&&!this.guide&&!this.currentPlay7&&!this.panel;
  if(this.lightMode){
   let next=eligible&&this.followCorner7;
   b.hidden=!next;
   if(next){
    const key=CAMPUS_STOPS[next].key;
    if(this.key===key){this.followCorner7=null;b.hidden=true;return}
    const title=next==='red'&&this.key==='east'?'上楼梯':CAMPUS_STOPS[next].name;
    if(b.textContent!==title)b.textContent=title;
    if(b.dataset.action!==next){
     b.dataset.action=next;
     b.onpointerdown=b.onpointerup=b.onpointercancel=b.onlostpointercapture=null;
     b.onclick=()=>{if(this.key==='east'&&next==='red'){this.teleport('stairs');this.followCorner7='red'}
      else{this.followCorner7=null;this.teleport(key);b.hidden=true}}
    }
   }
   if(el('nearby'))el('nearby').classList.toggle('spare7',!!next);
   return
  }
  const inRange=eligible&&p[0]>41.5&&p[0]<48.6&&p[1]>39&&p[1]<55.8&&p[2]<7.65;
  b.hidden=!(inRange||this.climbing7)&&!this.rising7;
  if(!b.hidden&&!this.climbing7&&!this.rising7){
   const msg=p[2]<6.95?'按住上三楼':'按住下楼';
   if(b.textContent!==msg)b.textContent=msg;
   if(b.dataset.action==='stairs')return;
   b.dataset.action='stairs';b.onclick=null;
   b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);this.beginClimb7()};
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>this.climbing7=false;
   b.oncontextmenu=e=>e.preventDefault()
  }
 },
 beginClimb7(){
  if(this.lightMode||this.rising7||el('lightWalk7').hidden)return;
  const w=this.walker;
  this.climbing7=true;
  if(!this.stairPath7||V.len(V.sub(this.stairPath7.old,w.p))>.26){
   let last=1e6,index=0;
   const nodes=w.p[2]>6.95?[...stair7].reverse():stair7;
   for(let i=0;i<nodes.length;i++){
    const p=nodes[i],d=Math.hypot(w.p[0]-p[0],w.p[1]-p[1],(w.p[2]-p[2])*2.8);
    if(d<last){last=d;index=i}
   }
   this.stairPath7={nodes,index,old:w.p.slice(),up:w.p[2]<=6.95}
  }
  this.walker.stop();el('lightWalk7').textContent='松手停下'
 },
 climb7(dt){
  const w=this.walker,a=this.stairPath7;
  if(!this.climbing7||!a)return;
  if(this.panel||!this.entered||this.currentPlay7||w.fly||this.page!=='play'){this.climbing7=false;return}
  for(let i=0;i<2;i++){
   const dest=a.nodes[a.index],dist=V.len(V.sub(dest,w.p));
   if(dist<.03){
    if(++a.index>=a.nodes.length){
     this.climbing7=false;this.stairPath7=null;this.hint(a.up?'三楼到了。沿着栏杆走，留意右手边的红「華」。':'一楼到了。',2980);return
    }
    continue
   }
   const yaw=lookAtBearing(w.p,dest),step=Math.min(dist,dt*4.7);
   w.p=V.mix(w.p,dest,step/dist);w.height=w.p[2]+HEAD;w.eyeOffset=0;w.still=false;
   w.yaw+=Math.atan2(Math.sin(yaw-w.yaw),Math.cos(yaw-w.yaw))*Math.min(1,dt*8.9);
   w.pitch=lerp(w.pitch,clamp((dest[2]-w.p[2])*.12-.064,-.28,.19),Math.min(1,dt*5));
   a.old=w.p.slice();a.total=(a.total||0)+step;
   if(a.total>.74){this.sound.step(w.p,0,true,'楼梯');a.total=0}break
  }
 },
 startPlay7(id){
  if(!this.entered||this.walker.fly||this.currentPlay7||this.panel||this.guide||this.welcome||localStop7(this)!==id)return;
  this.saveHere();this.aim7=id;
  const task={id,phase:'begin',ready:false};newTracker7(this,task);
  this[({red:'compose7',ripple:'stone7',seat:'takeBench7',bell:'findDesk7',race:'lap7',meal:'lunch7',night:'night7'})[id]](task)
 },
 titlePlay7(text,note='',html=''){
  if(!this.currentPlay7)return;
  el('gameName7').textContent=text;this.sayPlay7(note);el('choice7').innerHTML=html
 },
 sayPlay7(s){
  if(!el('instruction7'))return;
  if(el('instruction7').textContent!==s)el('instruction7').textContent=s;
  el('instruction7').hidden=!s
 },
 playKey7(e){
  const a=this.currentPlay7;if(!a)return false;
  const k=e.code;
  if(k==='Escape'){e.preventDefault();if(!e.repeat)this.finishPlay7();return true}
  if(k==='KeyV'||k==='KeyF')return false;
  if(a.id==='race'&&a.drive&&!a.done){if(k==='Space'){e.preventDefault();this.input.keys.add(k);return true}}
  if(k==='KeyE'||k==='Enter'||k==='Space'){
   if(e.target?.closest?.('button')&&k!=='KeyE')return true;
   e.preventDefault();if(!e.repeat)this.actionPlay7();return true
  }
  if(/^Arrow/.test(k)||/^Key[WASD]$/.test(k)||k.startsWith('Shift'))return false;
  return true
 },
 actionPlay7(){
  const a=this.currentPlay7;if(!a||a.done)return;
  if(a.onKey)a.onKey();else this.sayPlay7(a.keyText||'选一下画面里的位置。')
 },
 pressWorld7(e){if(this.currentPlay7&&!this.currentPlay7.done)this.currentPlay7.onWorld?.(e)},
 scenePlay7(q,dt){
  const a=this.currentPlay7;if(!a)return;
  a.t+=dt;a.render?.(q,dt)
 },
 paintPlay7(){
  const a=this.currentPlay7;if(!a||a.done)return;
  a.paint?.(this.frame.cam)
 },
 finishPlay7(won=false){
  const a=this.currentPlay7;
  if(!a)return;
  if(a.id==='race'&&!won&&a.run&&!a.done)this.saveRace7?.(a);
  this.input.clear(true);this.walker.stop();this.hideHelp7();this.fresh=true;
  clearTimeout(a.finishTimer);a.dispose?.();
  this.currentPlay7=null;this.running7=false;
  document.body.classList.remove('acting7','fixed7','autoRun7');delete document.body.dataset.action7;
  const c=el('walkTask7');c.replaceChildren();c.hidden=true;
  if(a.goBack&&!this.lightMode){this.walker.go(a.goBack);this.key=a.goBack.key;this.resetFollow();this.updateFlight()}
  this.saveHere();this.keepHUD();if(!won)this.hint('想继续时，再点一次动作键。',1805)
 },
 winPlay7(a,caption=''){
  if(!a||a.done||this.currentPlay7!==a||!this.entered||!CAMPUS_STOPS[a.id])return;
  a.done=true;const id=a.id,sky=this.sky,wear=this.wear,old=this.stamps.has(id),before=this.stamps.size;
  const rec={...snapshot(this,id,CAMPUS_STOPS[id].key),side:a.side===-1?-1:1,sky,wear};
  if(id==='race')rec.seconds=a.elapsed;
  if(a.table!=null)rec.table=a.table;
  el('choice7').innerHTML='';el('gameName7').textContent=caption||'照片洗好了';this.sayPlay7('');
  this.sound.shutter();el('flash').animate?.([{opacity:.77},{opacity:0}],{duration:390});
  this.stamps.add(id);this.lastStop=id;
  if(old&&this.photos[id])this.archiveShot7?.(this.photos[id]);
  this.photos[id]=rec;preservePhotos(this);this.updateCount();
  this.aim7=campusCodes.find(k=>!this.stamps.has(k))||null;
  if(!old&&before===6)this.sound.fx('重逢',.38,.12);
  a.finishTimer=setTimeout(()=>{
   if(this.currentPlay7!==a)return;
   this.finishPlay7(true);this.clearFeedback();this.feedbackActive=true;
   el('momentum').hidden=false;el('inkMark').textContent=CAMPUS_STOPS[id].name+'　'+this.stamps.size+' / '+7;
   el('goOn').textContent='看看返校照';
   el('thumbNew').src='a/t/'+rec.key+'.webp';
   this.makeThumb(id);this.saveHere();
   this.feedback=setTimeout(()=>{el('momentum').hidden=true;this.feedbackActive=false;this.fresh=true},4900);
   if(!old&&before===0){this.asked=true;this.saveHere();this.hint('把照片做成明信片，寄给老同学吧。',4100)}
  },this.lowMotion?240:810)
 },
 // A stamp can only be issued by the validated final state of the scene above.
 recordStop(){},
});
const watchKeys7=Inputs.prototype.key;
Inputs.prototype.key=function(e){
 const g=this.g;
 if(g.page==='play'&&!g.panel&&!g.welcome&&!g.lightMode&&!g.currentPlay7&&!g.walker?.fly&&e.code==='KeyE'&&!el('lightWalk7').hidden){
  if(!e.repeat)g.beginClimb7();e.preventDefault();return
 }
 return watchKeys7.call(this,e)
};
window.addEventListener('keyup',e=>{if(e.code==='KeyE'&&window.huayi)window.huayi.climbing7=false});
window.addEventListener('blur',()=>{if(window.huayi)window.huayi.climbing7=false});


// Schoolyard actions use the actual camera ray. No route arrows or automatic stamps.
const distance7=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const shortest7=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const point7=(node,x,y)=>{node.style.left=x+'px';node.style.top=y+'px'};
function eyeTarget7(g,p,offset=.0,tilt=0){
 const w=g.walker,eye=w.view().p;
 w.yaw=lookAtBearing(eye,p)+offset;
 w.pitch=Math.atan2(p[2]-eye[2],dist2(p,eye))+tilt;w.still=false;g.sharedHold=false;g.resetFollow();g.fresh=true
}
function placeDuring7(g,a,k,p,at,fov=67){
 if(g.lightMode)return;
 if(!a.goBack)a.goBack={...g.walker.view(),key:g.key};
 g.walker.go({...g.world.spot[k],p:[...p],at:[...at],fov});g.key=k;
 g.walker.stop();g.updateFlight();g.resetFollow()
}
function lockBoard7(g,a,v=true){a.lockMovement=v;document.body.classList.toggle('fixed7',v);g.input.clear();g.walker.stop()}
function guidedControls7(id,verb){return '<button id="'+id+'" class="darkBtn7">'+verb+'</button>'}
function tapOnly7(g,e,pt,r){return pt&&Math.hypot(e.clientX-pt.x,e.clientY-pt.y)<r}
function stabilize7(g,a,center,dy=0){
 const w=g.walker;
 const actual=w.view().p;let ang=lookAtBearing(actual,center),tilt=Math.atan2(center[2]-actual[2],dist2(actual,center));
 return {x:shortest7(ang,w.yaw),y:tilt-w.pitch+dy}
}
function tone7(g,light=true){
 if(light)g.sound.tone(759,855,.18,.055,.01);
 else g.sound.tone(374,311,.16,.046,.01)
}
function rippleEffect7(g,a,pt){
 const scene=el('scene7');if(!scene)return;
 let ring=document.createElement('i');ring.className='plop7';
 point7(ring,pt.x,pt.y);
 ring.style.setProperty('--radius7',Math.round(Math.min(innerWidth*.32,196))+'px');
 ring.innerHTML='<b></b><b></b><b></b>';scene.append(ring);
 setTimeout(()=>ring.remove(),1850)
}
Object.assign(Campus.prototype,{
 compose7(a){
  const lite=this.lightMode;
  const target=[0,0,5.1],w=this.walker;
  const frame=el('scene7');a.phase='frame';
  this.titlePlay7('找回旧照片的角度','',guidedControls7('level7','看向广场')+'<button id="capture7" class="brightBtn7">'+icon('camera')+'按快门</button>');
  frame.innerHTML='<div id="frameRed7"><span></span><span></span><span></span><span></span><i></i><b>華</b></div><div id="checks7"><span id="column7">白柱旁</span><span id="shoot7">红「華」</span></div>';
  const ghost=el('frameRed7');
  if(lite||Math.abs(shortest7(w.yaw,lookAtBearing(w.p,target)))<.14)eyeTarget7(this,target,.228,.035);
  a.freezeSave=false;
  const check=()=>{
   let delta=stabilize7(this,a,target),eye=w.view().p;
   let place=lite?true:Math.abs(eye[0]-56.53)<2.26&&Math.abs(eye[2]-9.15)<.93&&eye[1]<46.69&&eye[1]>43.21;
   // On narrow screens the red character occupies a larger fraction of the view.
   let aligned=Math.abs(delta.x)<.084&&Math.abs(delta.y)<.102;
   let turn=Math.abs(delta.x)>.084?(delta.x<0?'往左转一点':'往右转一点'):delta.y<0?'再低一点':'再抬高一点';
   let text=place?(aligned?'对上了，按下快门。':turn+'，把红「華」放进框里。'):eye[2]<8.21?'先上到三楼。':eye[1]>46.68?'往栏杆边靠近一点。':eye[0]<54.3?'顺着栏杆往东挪，靠近白柱。':'往楼梯那边挪一点，靠近白柱。';
   return {place,aligned,text,delta}
  };
  a.paint=cam=>{
   const d=check();
   const r=inView(cam,target),h=innerHeight,w=innerWidth;
   let center={x:w*.5,y:h*.5};
   if(!this.firstPerson&&r&&d.aligned)center={x:clamp(r.x,w*.34,w*.68),y:clamp(r.y,h*.28,h*.66)};
   point7(ghost,center.x,center.y);
   ghost.classList.toggle('right7',d.place&&d.aligned);
   for(const [b,val]of [['column7',d.place],['shoot7',d.aligned]])el(b).classList.toggle('lit7',val);
   el('capture7').classList.toggle('glow7',d.place&&d.aligned);this.sayPlay7(d.text)
  };
  press('level7',()=>{
   if(!lite&&w.p[0]<54.27&&w.p[0]>45&&w.p[1]<47.6){w.yaw=PI/2;w.pitch=0;this.sayPlay7('往前走几步，白柱就在前面。');return}
   eyeTarget7(this,target,.14,.015)
  });
  const snap=()=>{
   const d=check();if(!d.place||!d.aligned){tone7(this,false);this.sayPlay7(d.text);return}
   this.winPlay7(a,'原来是三楼。')
  };
  press('capture7',snap);a.onKey=snap;a.onWorld=e=>{if(tapOnly7(this,e,inView(this.frame.cam,target),83))snap()}
 },
 stone7(a){
  const w=this.walker,goal=this.lightMode?[-156.4,69.49,-.518]:[-151.68,66.88,-.518];a.air=null;
  lockBoard7(this,a);placeDuring7(this,a,'boya',[-144.793,64.292,1.774],goal);
  eyeTarget7(this,goal,.014,.087);
  a.phase='aim';a.lastMsg='点水面选落点，或按住投石键蓄力，左右拖动调方向。';
  this.titlePlay7('把石子投进亭子的倒影',a.lastMsg,
   guidedControls7('level7','看向水面')+'<button id="charge7" class="brightBtn7">按住投石</button>');
  el('scene7').innerHTML='<div id="goldRing7"><i></i><small>亭影</small></div><div id="pebble7" hidden></div><div id="readyPebble7" hidden></div>';
  const band=el('goldRing7'),dot=el('readyPebble7'),pebble=el('pebble7');
  const target=()=>inView(this.frame.cam,goal);
  function nearScreen(q){return q&&q.x>14&&q.x<innerWidth-14&&q.y>26&&q.y<innerHeight-28}
  const shoot=(x,y)=>{
   if(a.air||a.done||this.currentPlay7!==a)return;
   const pt=target();if(!nearScreen(pt)){this.sayPlay7('先把亭子的倒影转回画面。');return}
   const w=innerWidth,h=innerHeight;
   if(y<pt.y-h*.176||y>pt.y+h*.256){this.sayPlay7('这里掷不到，往栏杆外的水面试试。');tone7(this,false);return}
   const dx=(x-pt.x)/Math.min(w,765),dy=(y-pt.y)/Math.min(h,660);
   const size=Math.max(36,Math.min(65,innerWidth*.088));
   const score=Math.hypot((x-pt.x)/size,(y-pt.y)/(size*.65));
   const land=[goal[0]+dy*14+dx*2.6,goal[1]+dx*10-dy*3.3,goal[2]];
   a.air={pt:{x,y},world:land,score,start:a.t,when:a.t+.39,fly:.61,sign:dx,high:dy,aimYaw:lookAtBearing(this.walker.p,land)};
   a.castAt=a.t;a.aimYaw=a.air.aimYaw;
   this.sound.burst(621,.114,.071);dot.hidden=true;el('charge7').disabled=true;this.sayPlay7('')
  };
  const windUp=e=>{
   if(a.done||a.air||a.charging)return;
   if(e)e.currentTarget.setPointerCapture(e.pointerId);
   a.charging=true;a.downAt=performance.now();a.x=e?e.clientX:0;a.shift=0;dot.hidden=false
  };
  function aimPoint(){
   const w=innerWidth,h=innerHeight,charge=clamp((performance.now()-a.downAt)/1450,0,1);
   return {x:w*.5+clamp(a.shift,-w*.415,w*.415),y:h*(.785-charge*.37)}
  }
  const release=()=>{
   if(!a.charging)return;const aim=aimPoint();a.charging=false;dot.hidden=true;shoot(aim.x,aim.y)
  };
  const btn=el('charge7');btn.onpointerdown=e=>{e.preventDefault();windUp(e)};
  btn.onpointermove=e=>{if(a.charging)a.shift=e.clientX-a.x};btn.onpointerup=release;btn.onpointercancel=()=>{a.charging=false;dot.hidden=true};
  btn.oncontextmenu=e=>e.preventDefault();btn.onclick=e=>{if(e.detail===0){if(a.charging)release();else windUp()}};
  a.onKey=()=>windUp();a.keyRelease=e=>{if(e.code==='KeyE'||e.code==='Space')release()};
  window.addEventListener('keyup',a.keyRelease);a.dispose=()=>window.removeEventListener('keyup',a.keyRelease);
  press('level7',()=>eyeTarget7(this,goal,.014,.087));
  a.onWorld=e=>shoot(e.clientX,e.clientY);
  a.paint=()=>{
   const pt=target();band.hidden=!nearScreen(pt);
   if(!band.hidden)point7(band,pt.x,pt.y);
   if(a.charging){
    const pos=aimPoint();point7(dot,pos.x,pos.y);
    if(pt)this.sayPlay7(Math.abs(pos.y-pt.y)<26?'松手！':'松手投出去，落点是白点。')
   }
  };
  a.render=(q,dt)=>{
   const b=a.air;
   if(!this.lightMode&&!this.firstPerson&&this.dressed){
    const body=throwBody(this.wear,a.t,a);
    q.actors=[];q.ground=null;q.soles=null;pose(q,this.wear,body.p,body.yaw,body.opts)
   }
   if(!b)return;
   const age=a.t-b.when-b.fly;
   const hit=inView(q.cam,b.world)||b.pt;
   if(age<0){
    if(a.t<b.when)return;
    const u=clamp(1+age/b.fly),p=V.mix([-144.91,64.408,1.54],b.world,u);p[2]+=u*(1-u)*3.99;
    if(!this.lightMode)q.props.push(['pebble',p,u*13,1.53]);else{
     pebble.hidden=false;point7(pebble,lerp(innerWidth*.74,hit.x,u),lerp(innerHeight*.8,hit.y,u)-Math.sin(u*PI)*Math.min(innerHeight*.27,200))
    }
    return
   }
   if(!b.hit){
    b.hit=true;pebble.hidden=true;this.sound.fx('水',.68);
    rippleEffect7(this,a,this.lightMode?b.pt:hit)
   }
   q.rings=[b.world[0],b.world[1],.054+age*1.68,1-smooth(age/2.6)];
   if(age<.79&&!this.lightMode)for(let i=0;i<16;i++){
    const z=age*(1.08+(i%5)*.42-age*4.9);if(z<0)continue;
    q.props.push(['drop',[b.world[0]+age*.95*Math.cos(i*2.4),b.world[1]+age*.95*Math.sin(i*2.4),b.world[2]+z],i*.58,.91])
   }
   if(age>.43&&!b.checked){
    b.checked=true;
    if(b.score<=1.24){this.winPlay7(a,'水纹碰到了亭影。');return}
    this.sayPlay7((Math.abs(b.sign)>Math.abs(b.high)?b.sign>0?'偏右了':'偏左了':b.high<0?'投远了':'还差一点距离')+'，再投一颗。')
   }
   if(age>.75&&!a.done){a.air=null;btn.disabled=false}
  }
 },
 takeBench7(a){
  const w=this.walker,rail=[-144.43,64.49,1.045];
  lockBoard7(this,a);a.phase='choose';
  this.titlePlay7('坐哪一边？','挑一张长凳，找对岸的红栏杆。','<button class="brightBtn7" data-bench7="-1">面向湖面</button><button class="brightBtn7" data-bench7="1">靠近亭柱</button>');
  const sit=side=>{
   a.phase='seated';a.side=side;a.sitTime=a.t;
   const pos=benchPlan(side,0,.153);a.bench=pos;
   placeDuring7(this,a,'pavilion',[pos.p[0],pos.p[1],1.54],rail);
   eyeTarget7(this,rail,side>0?.6:-.352,.068);
   this.titlePlay7('转头，找到对岸的红栏杆','转头看向红栏杆，点它或把它放进框里。',guidedControls7('changeSeat7','换个座位')+'<button class="brightBtn7" id="foundRail7">是这里</button>');
   el('scene7').innerHTML='<i id="findRail7"></i>';
   press('changeSeat7',()=>sit(-a.side));
   const win=e=>{
    const q=inView(this.frame.cam,rail);
    const d=stabilize7(this,a,rail),ok=Math.abs(d.x)<.149&&Math.abs(d.y)<.139;
    if(!ok&&!(e&&q&&Math.abs(q.x-e.clientX)<Math.min(innerWidth*.23,168)&&Math.abs(q.y-e.clientY)<48)){
     this.sayPlay7(Math.abs(d.x)>.149?(d.x>0?'再向右看看。':'再向左看看。'):d.y>0?'抬高视线试试。':'稍微往下看。');tone7(this,false);return
    }
    this.sound.fx('铃',.65);this.winPlay7(a,'对岸就是刚才走过的路。')
   };
   press('foundRail7',()=>win());a.onWorld=win;a.onKey=()=>win();
   a.paint=()=>{
    let d=stabilize7(this,a,rail);
    el('findRail7').classList.toggle('right7',Math.abs(d.x)<.149&&Math.abs(d.y)<.139)
   }
  };
  eventsFor('[data-bench7]',b=>sit(+b.dataset.bench7));
  a.render=q=>{
   if(!a.bench||this.lightMode)return;
   const body=restBody(this.wear,a.side,0,a.t-a.sitTime+.36);
   if(this.firstPerson){
    q.cam={...w.view(),p:[...w.view().p]};q.cam.p[2]=lerp(1.9,1.478,smooth((a.t-a.sitTime)/.88));q.cam.at[2]+=q.cam.p[2]-w.view().p[2]
   }else if(this.dressed){
    q.actors=[];q.ground=null;q.soles=null;
    pose(q,this.wear,body.p,body.yaw,{...body.opts,turn:clamp(shortest7(w.yaw,body.yaw),-1.24,1.24)});
    q.cam=gaze(loc(body.p,w.yaw,.436,-1.08,1.28),w.yaw-.124,w.pitch-.094,69)
   }
  }
 }
});


// A hand-painted bowl is turned by the player's actual pointer travel.
function noodles7(c,angle,turns){
 const ctx=c.getContext('2d'),scale=c.width/400;ctx.setTransform(scale,0,0,scale,0,0);
 ctx.clearRect(0,0,400,400);ctx.save();ctx.translate(200,200);
 const rnd=seeded(617241),circle=(x,y,r,fill)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill()};
 ctx.shadowColor='#06132766';ctx.shadowBlur=27;ctx.shadowOffsetY=13;circle(0,0,166,'#fff7e2');ctx.shadowBlur=ctx.shadowOffsetY=0;
 circle(0,0,161,'#4c779a');circle(0,0,157,'#f7f4dd');
 for(let j=0;j<52;j++){ctx.rotate(TAU/52);ctx.fillStyle='#52769a';ctx.fillRect(146,-2,10,4)}
 circle(0,0,141,'#e6c385');circle(0,0,133,'#80522e');
 ctx.save();ctx.beginPath();ctx.arc(0,0,134,0,TAU);ctx.clip();
 ctx.rotate(angle*.73);
 for(let j=0;j<93;j++){
  const x=(rnd()-.5)*207,y=(rnd()-.5)*199;
  ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-92,y+38);
  ctx.bezierCurveTo(x-142+rnd()*194,y-90+rnd()*131,x+70,y+132-rnd()*286,x+88,y-30);
  ctx.strokeStyle='#764523';ctx.lineWidth=9;ctx.stroke();
  ctx.strokeStyle=['#de923a','#f1b64e','#efac43','#e89f48'][j%4];ctx.lineWidth=6.8;ctx.stroke();
  ctx.strokeStyle='#ffdf8d96';ctx.lineWidth=2;ctx.stroke()
 }
 for(let j=0;j<86;j++){
  const t=rnd()*TAU,r=(26+83*rnd())*(.55+.45*clamp(turns*.66)),x=Math.cos(t)*r,y=Math.sin(t)*r;
  ctx.save();ctx.translate(x,y);ctx.rotate(rnd()*6);
  ctx.fillStyle=['#bc4726','#78a140','#5a822c','#973e22','#f3d597','#883e23'][j%6];
  ctx.fillRect(-5,-4,7+7*rnd(),5+5*rnd());ctx.restore()
 }
 ctx.restore();
 ctx.rotate(angle-.67);
 for(const sign of [-1,1]){
  ctx.strokeStyle='#603920';ctx.lineCap='round';ctx.lineWidth=11;
  ctx.beginPath();ctx.moveTo(4+sign*8,0);ctx.lineTo(16+sign*18,-185);ctx.stroke();
  ctx.strokeStyle='#d29355';ctx.lineWidth=5.8;ctx.stroke();
  ctx.strokeStyle='#f9d9a9';ctx.lineWidth=1.5;ctx.stroke()
 }
 ctx.restore()
}
Object.assign(Campus.prototype,{
 findDesk7(a){
  lockBoard7(this,a);a.phase='desk';
  const choose=()=>{
   this.titlePlay7('返校卡落在哪张桌上？','小画里，湖面在教室右侧。先看窗户，再选座位。','<button class="darkBtn7" data-desk="0">走廊边</button><button class="darkBtn7" data-desk="1">中间组</button><button class="brightBtn7" data-desk="2">靠湖窗边</button>');
   el('scene7').innerHTML='<div class="sketch7"><svg viewBox="0 0 210 117" fill="none" stroke="#576b73" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.6"><path d="M5 89 29 85 41 84 79 87 114 71 134 78 182 72 202 76M26 101l35-7 29 4 39-10 46-3m-92 20 39-7 67-3M12 10h179v97M8 15h178v91M14 13v94m2-7h172M133 15l2 88m4-88v86"/><path stroke="#a34a36" stroke-width="2.6" d="M83 37v43m-6-45v31m-9-27h26M62 46h40m-44 7h48m-46 8h42M67 68h27"/><path d="M175 106c-2-28-12-46-28-59m35 47-18-47m9 24-2-38m8 43 20-37M154 59l-10-24m26 27 10-19M8 78q6-45 36-40M19 56l3-25m7 16 13-20"/><path d="M20 107h181M19 111h169"/></svg><small>返校卡背面</small></div>';
   eventsFor('[data-desk]',b=>{
    const j=+b.dataset.desk;
    if(j!==2){
     this.sound.fx('书',.47);this.sayPlay7(j===0?'这扇窗外面是走廊。再找找湖面。':'桌上是习题册。往窗边再挪一组。');
     b.disabled=true;el('scene7').firstChild.classList.add('wider7');return
    }
    this.sound.fx('书',.72);a.phase='card';a.lift=a.t;
    placeDuring7(this,a,'class',[59.212,49.552,9.167],[61.32,46,8.51],72);
    el('scene7').innerHTML='<button id="openCard7" type="button"><span><small>华师一附中　·　一号楼</small><b>放学后，去湖边吗？</b><em>点一下，翻到背面</em></span><span><small>给今天的你</small><b>走吧，下课了。</b><em>博雅湖见</em></span></button>';
    this.titlePlay7('桌角露出了一张卡片','点卡片翻面，听听下课铃。');
    const flip=()=>{if(a.phase!=='card'||a.done)return;a.phase='read';el('openCard7').classList.add('read7');this.sound.fx('书',.51);this.sound.fx('铃',.74,.27);
     a.timer=setTimeout(()=>this.winPlay7(a,'这节课，下课。'),963)
    };
    press('openCard7',flip);a.onKey=flip
   })
  };
  a.dispose=()=>clearTimeout(a.timer);choose()
 },
 lunch7(a){
  lockBoard7(this,a);a.phase='line';
  this.titlePlay7('还记得热干面在哪一档吗？','抬头看看窗口牌，选个号码。','<button data-window7="3" class="darkBtn7">03</button><button data-window7="4" class="darkBtn7">04</button><button data-window7="5" class="darkBtn7">05</button>');
  el('scene7').innerHTML='';
  if(!this.lightMode)placeDuring7(this,a,'lunch',this.world.spot.lunch.p,[306.25,2.24,2.959],76);
  else{const p=this.world.spot.lunch;this.walker.go(p);this.key='lunch'}
  eventsFor('[data-window7]',b=>{
   if(b.dataset.window7!=='4'){
    b.disabled=true;tone7(this,false);this.sayPlay7(b.dataset.window7==='3'?'这是豆皮窗口，往旁边看看。':'这边卖蛋炒饭，热干面在左边。');return
   }
   tone7(this);a.phase='table';a.meal=a.t;
   el('scene7').innerHTML='';
   this.titlePlay7('热干面好了，坐哪儿？','端好餐盘，挑一张空桌。','<button class="brightBtn7" data-table7="1">靠窗</button><button class="darkBtn7" data-table7="0">靠过道</button>');
   eventsFor('[data-table7]',bt=>{
    a.table=+bt.dataset.table7;
    if(!this.lightMode){this.walker.yaw+=a.table?1.781:-2.363;this.walker.pitch=-.145}
    this.mixNoodles7(a)
   })
  });
  a.render=q=>{
   if(!this.lightMode&&a.phase==='table'&&this.firstPerson){
    const view=q.cam,[yaw]=facing(view),p=loc(view.p,yaw,.028,.577,-.279);
    q.props.push(['bowl',p,-yaw,.88]);q.tray=[p[0],p[1],p[2]+.091,1]
   }
  }
 },
 mixNoodles7(a){
  a.phase='mix';a.arc=0;a.angle=0;
  this.titlePlay7('趁热，拌两圈','用手指或鼠标沿碗边绕两圈。','<button class="darkBtn7" id="quarter7">拌半圈</button><b class="laps7" id="countMix7">0 / 2</b>');
  el('scene7').innerHTML='<div id="noodles7"><canvas width="720" height="720" aria-label="沿碗边转动筷子"></canvas><i></i><i></i></div>';
  const c=$('#noodles7 canvas');noodles7(c,0,0);
  const turn=d=>{
   if(a.done)return;
   a.angle+=d;a.arc+=Math.abs(d);
   const n=a.arc/TAU;
   noodles7(c,a.angle,n);
   el('countMix7').textContent=Math.min(2,Math.floor(n*10)/10)+' / 2';
   if(n>=1.965){this.sound.fx('灯',.38);this.winPlay7(a,a.table?'靠窗那张，还空着。':'今天的面拌好了。')}
  };
  const ang=e=>{const r=c.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)};
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);a.pid=e.pointerId;a.angle=ang(e)+PI/2;a.at=ang(e)};
  c.onpointermove=e=>{if(a.pid!==e.pointerId||a.done)return;
   const angle=ang(e),d=shortest7(angle,a.at);a.at=angle;
   if(Math.abs(d)<1.46)turn(d)
  };
  c.onpointercancel=c.onpointerup=c.onlostpointercapture=()=>a.pid=null;
  press('quarter7',()=>{if(a.spin)return;a.spin=true;let first=performance.now(),last=0;
   const move=now=>{if(this.currentPlay7!==a||a.done)return;
    const n=smooth((now-first)/398);turn((n-last)*PI);last=n;
    if(n<1)requestAnimationFrame(move);else a.spin=false
   };requestAnimationFrame(move)})
 },
 night7(a){
  lockBoard7(this,a);a.phase='window';const light=this.sky===2||this.sky===3,code=[0,1,0];
  this.titlePlay7('是哪扇窗？','照片里的树梢贴着窗框右边。试着找它。');
  el('scene7').innerHTML='<div id="dormers7" class="'+(light?'afterDark7':'morning7')+'">'+[0,1,2].map((i)=>'<button data-window-pick="'+i+'" aria-label="第'+(i+1)+'扇窗"><i></i><i></i><em></em><b>'+(i+1)+'</b></button>').join('')+'</div>';
  const row=el('dormers7');a.timers=[];
  const delay=(f,t)=>a.timers.push(setTimeout(()=>{if(this.currentPlay7===a)f()},t));a.dispose=()=>a.timers.forEach(clearTimeout);
  const blink=(b,d=355)=>{b.classList.add('open7');delay(()=>b.classList.remove('open7'),d)};
  eventsFor('[data-window-pick]',b=>{
   if(a.phase!=='window'||a.done)return;
   if(b.dataset.windowPick!=='1'){
    this.sayPlay7(b.dataset.windowPick==='0'?'这边只有一截树根。再看看中间。':'树在左边，再试试隔壁。');tone7(this,false);return
   }
   a.selected=b;a.phase='morse';a.sent=[];b.classList.add('mark7');
   this.titlePlay7(light?'用灯光对个暗号':'用窗帘对个暗号','按顺序发出一短、一长、一短。','<button class="brightBtn7" id="short7">短 ·</button><button class="darkBtn7" id="long7">长 ─</button>');
   row.insertAdjacentHTML('beforeend','<div id="signals7"><i></i><i></i><i></i></div>');
   const send=i=>{
    if(a.done||a.busy)return;const n=a.sent.length;
    if(i!==code[n]){
     a.sent=[];tone7(this,false);this.sayPlay7('没对上，重新试试「短、长、短」。');
     for(const k of $$('#signals7 i'))k.classList.remove('lit7');return
    }
    a.sent.push(i);blink(b,i===1?520:185);this.sound.tone(642,691,i===1?.44:.149,.057,.008);
    $$('#signals7 i')[n].classList.add('lit7');a.busy=true;
    delay(()=>{if(n<2)a.busy=false},i===1?547:228);
    if(n===2){this.sayPlay7('看，窗边有回应了。');a.phase='reply';el('choice7').innerHTML='';
     [489,880,1620].forEach((t,j)=>delay(()=>{blink(b,j===1?528:194);this.sound.tone(951,888,j===1?.46:.14,.042,.04)},t));
     delay(()=>{b.classList.add('open7');this.winPlay7(a,light?'一盏灯亮了。':'窗帘拉开了。')},1967)}
   };
   press('short7',()=>send(0));press('long7',()=>send(1))
  });
  a.render=q=>{if(a.phase==='reply'||a.done)q.lightTime=8.302}
 }
});


// Manual track progress. Only forward motion between consecutive checkpoints is scored.
// The fixed lane line steers on request. It does not supply speed or elapsed time.
function runningTrack7(g){
 if(!g.lightMode)return new TrackRun(g.film);
 return new TrackRun({track:(x,y,z)=>[223.42+x*Math.cos(.454)-y*Math.sin(.454),118.06+x*Math.sin(.454)+y*Math.cos(.454),z]})
}
function lapText7(t){return Math.floor(t/60)+'′'+(t%60).toFixed(1).padStart(4,'0')+'″'}
function lineRace7(track,m,offset){
 const p=track.lane(m,.105),n=track.lane(m+.12,.105),yaw=lookAtBearing(p,n);
 return {p:loc(p,yaw,offset,0),yaw}
}
Object.assign(Campus.prototype,{
 lap7(a){
  lockBoard7(this,a);a.phase='lanes';a.track=runningTrack7(this);
  const previous=readLocal('lap7',null),ok=previous&&Number.isFinite(previous.elapsed)&&previous.elapsed>=0&&previous.m>0&&previous.m<400&&[1,3,5].includes(previous.lane);
  this.titlePlay7('选跑道，跑一圈',this.best?'上次最好成绩　'+lapText7(this.best):'四个分段，400 米。松手可以休息。',([1,3,5].map(n=>'<button data-lane7="'+n+'" class="darkBtn7">第 '+n+' 道</button>').join(''))+(ok?'<button id="continueRace7" class="brightBtn7">续跑 '+Math.floor(previous.m)+' 米</button>':''));
  eventsFor('[data-lane7]',b=>this.startLap7(a,{lane:+b.dataset.lane7,m:0,elapsed:0}));
  press('continueRace7',()=>this.startLap7(a,previous))
 },
 saveRace7(a){
  if(a?.run&&a.m>0&&a.m<400)writeLocal('lap7',{lane:a.lane,m:a.m,elapsed:a.elapsed})
 },
 startLap7(a,state){
  const w=this.walker;
  a.phase='run';this.running7=true;a.drive=true;a.run=true;
  a.goBack={...w.view(),key:'field'};a.savedPoint=w.p.slice();
  a.lane=state.lane;a.offset=(a.lane-.5)*1.14;a.m=state.m;a.elapsed=state.elapsed;a.v=0;a.turn=0;a.offsetError=0;
  a.keys=Math.floor(a.m/100);a.before=0;a.lastSave=a.t;a.auto=false;
  this.breakTrail7?.();this.input.clear(true);w.stop();w.yaw=lineRace7(a.track,a.m,a.offset).yaw;w.pitch=-.058;
  document.body.classList.add('autoRun7');document.body.classList.remove('fixed7');
  const tip=this.lightMode?'按住「沿线跑」，松手就能歇一歇。':this.touch?'推摇杆前进，左右转弯。也可以按住「沿线跑」。':'W 前进，A / D 转弯，Shift 加速。按住空格沿线跑。';
  this.titlePlay7('第 '+a.lane+' 道　·　400 米',tip,'<button id="holdRace7" class="brightBtn7">按住沿线跑</button>');
  el('scene7').innerHTML='<div id="lapInfo7"><b id="distRun7">0 米</b><span id="timeRun7">0′00.0″</span><div><i></i><i></i><i></i><i></i></div><em id="runBar7"></em></div><div id="lapMini7"><svg viewBox="0 0 186 112"><rect x="15" y="14" width="156" height="84" rx="42" stroke="#f5f8ed" fill="none" stroke-width="6"/><path d="M57 7v14m72 70v14M7 55h14m145 0h14" stroke="#eec67a" stroke-width="3"/><circle id="runner7" r="6" fill="#c74830" stroke="white" stroke-width="2"/></svg><small>分段　<span id="check7">0 / 4</span></small></div>';
  const btn=el('holdRace7');
  btn.onpointerdown=e=>{e.preventDefault();btn.setPointerCapture(e.pointerId);a.auto=true;btn.textContent='松开休息'};
  btn.onpointerup=btn.onpointercancel=btn.onlostpointercapture=()=>{a.auto=false;btn.textContent='按住沿线跑'};
  btn.oncontextmenu=e=>e.preventDefault();
  const sound=this.sound,tab=el('runner7'),meter=el('distRun7'),clock=el('timeRun7'),bar=el('runBar7'),splits=$$('#lapInfo7 i');
  a.dispose=()=>{if(this.lightMode){w.go(this.world.spot.field);this.key='field'}this.breakTrail7?.()};
  a.render=(q,dt)=>{
   if(!a.done){
    const keys=this.input.keys,joy=this.input.joy,auto=keys.has('Space')||a.auto;
    const forward=auto?1:clamp(Math.max(0,joy[1])+(keys.has('KeyW')?1:0));
    const manual=clamp(joy[0]+Number(keys.has('KeyD'))-Number(keys.has('KeyA')),-1,1);
    const fast=auto||Math.hypot(...joy)>.962||keys.has('ShiftLeft')||keys.has('ShiftRight');
    const trace=lineRace7(a.track,a.m,a.offset+a.offsetError);
    const free=shortest7(w.yaw,trace.yaw);
    const turn=auto?0:clamp(free+manual*dt*1.36,-.89,.89);
    a.turn=auto?lerp(a.turn,0,clamp(9*dt)):turn;
    const push=forward*(fast?9.5:4.8);
    a.v=lerp(a.v,push,Math.min(1,dt*(forward?3.9:13)));
    if(a.v<.06)a.v=0;
    if(a.v>0||a.m>0&&a.v>.02)a.elapsed+=dt;
    a.offsetError=clamp(a.offsetError+Math.sin(a.turn)*a.v*dt,-1.08,1.08);
    if(auto)a.offsetError*=Math.exp(-dt*3.1);
    const drift=Math.abs(a.offsetError)>.95&&!auto;
    const old=a.m;a.m=Math.min(400,a.m+Math.max(0,Math.cos(a.turn))*a.v*dt*(drift?.54:1));
    if(a.m>old&&Math.floor(old/1.6)!==Math.floor(a.m/1.6))sound.step(w.p,Math.floor(a.m/1.6)%2,true,'跑道');
    const next=lineRace7(a.track,a.m,a.offset+a.offsetError);
    w.yaw=next.yaw+(auto?a.turn:clamp(shortest7(trace.yaw+turn,next.yaw),-.89,.89));w.p=next.p.slice();w.height=w.p[2]+HEAD;w.eyeOffset=0;
    if(a.m>0&&a.t-a.lastSave>2.4){this.saveRace7(a);a.lastSave=a.t}
    if(a.m>=(a.keys+1)*100){a.keys++;sound.tone(746,1036,.26,.077,.006);this.saveRace7(a)}
    if(drift)this.sayPlay7(a.offsetError>0?'压到右线了，往左调。':'靠左了，往右调。');
    else if(a.m>3)this.sayPlay7(a.v<.12?'停在这里。继续前进，或按住沿线跑。':'');
    for(let j=0;j<4;j++)splits[j].classList.toggle('past7',j<a.keys);
    el('check7').textContent=a.keys+' / 4';meter.textContent=Math.floor(a.m)+' 米';clock.textContent=lapText7(a.elapsed);bar.style.width=a.m*.25+'%';
    const rect=$('#lapMini7 rect');const len=rect.getTotalLength();const pt=rect.getPointAtLength(len*a.m/400);tab.setAttribute('cx',pt.x);tab.setAttribute('cy',pt.y);
    if(this.lightMode){const first=SIMPLE_TOUR.spots.field.theta*d2r;w.yaw=first+(a.m/400)*TAU}
   }
   if(!this.lightMode){
    const lane=lineRace7(a.track,a.m,a.offset+a.offsetError);
    const dir=lookAtBearing(w.p,lineRace7(a.track,a.m+7,a.offset+a.offsetError).p);
    const bob=.024*Math.sin(a.m*3.57)*clamp(a.v/6);
    const eye=gaze([w.p[0],w.p[1],1.676+bob],dir+a.turn*.35,-.086,75+a.v*.82);q.cam=q.eye=eye;
    if(!this.firstPerson&&this.dressed){
     q.actors=[];q.ground=null;q.soles=null;
     pose(q,this.wear,w.p,lane.yaw+a.turn*.5,{d:a.m*.9,m:clamp(a.v/3),run:clamp(a.v/5),lean:.38*clamp(a.v/7)});
     q.cam=gaze(loc(w.p,lane.yaw,.498,-2.59,1.78),dir-.11,-.177,73);q.actorSight=[...w.p.slice(0,2),1.15,1]
    }
   }
   if(a.m>=400&&a.keys===4&&!a.done){
    this.best=!this.best? a.elapsed:Math.min(a.elapsed,this.best);
    writeLocal('lap7',null);this.sound.fx('重逢',.39);
    this.winPlay7(a,'冲线　'+lapText7(a.elapsed));a.v=0
   }
  }
 }
});


const shortMark7=v=>[...String(v||'').replace(/[\p{Cc}\u202a-\u202e\u2066-\u2069]/gu,'').trim()].slice(0,14).join('');
const ownMark7=()=>shortMark7(readLocal('printTitle7',''));
const cardValue7=r=>[r.sky,r.wear,Number(r.id==='red'&&r.key==='hua')].join('.');
function parseCard7(value){
 if(typeof value!=='string'||value.length>40)return null;
 const bits=value.split('.');if(bits.length!==4||!campusCodes.includes(bits[0])||!/^[0-3]\.(0|2|3|5|6|7|10|14)\.[01]$/.test(bits.slice(1).join('.')))return null;
 const [id,sky,wear,hua]=bits;
 return {id,sky:+sky,wear:+wear,key:id==='red'&&hua==='1'?'hua':CAMPUS_STOPS[id].key,side:1,ts:1}
}
function comparePlate7(g,other,me,pic,against){
 const canvas=canvasOf(1760,1260),ctx=canvas.getContext('2d');
 ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,1760,1260);
 ctx.drawImage(pic,38,38,832,1040);ctx.drawImage(against,890,38,832,1040);
 ctx.fillStyle='#254354';
 writeLabel(ctx,'同学那天　·　'+PRESETS[other.sky].label,43,1130,711,36,typeSong,500);
 writeLabel(ctx,'今天的我　·　'+PRESETS[me.sky].label,1718,1130,705,36,typeSong,500,'right');
 ctx.fillStyle='#687e84';writeLabel(ctx,CAMPUS_STOPS[me.id].name+'　 /　 我也来过',880,1200,1100,38,typeSong,550,'center');
 if(g.navy?.naturalWidth)ctx.drawImage(g.navy,760,1087,239,78);
 return canvas.toDataURL('image/jpeg',.95)
}
const baseSend7=Campus.prototype.sendPrint;
Object.assign(Campus.prototype,{
 galleryOptions7(id,empty){
  const ot=this.older7(),can=ot.some(r=>r.id===id),card=this.pendingCard7?.id===id;
  const area=$('#inside .minorChoices');
  if(!area)return;
  area.querySelector('span')?.remove();
  area.querySelector('button').insertAdjacentHTML('afterend','<button id="leaveHere7">寄明信片</button>');
  press('leaveHere7',()=>this.letters(id,true));
  el('keepWalking').insertAdjacentHTML('afterend','<div class="footRoll7">'+(card?'<button id="matchFriend7">和同学拼在一起</button>':'')+
   (can?'<button id="earlier7">在这里的旧照</button>':'')+
   '<button id="yourName7">'+(ownMark7()?'修改题字':'给照片题字')+'</button>'+
   (roomIndex7().some(a=>a.done)?'<button id="seePairs7">双人照</button>':'')+'</div>'+shortCredit());
  press('seePairs7',()=>this.duoMenu7());
  press('earlier7',()=>this.viewEarlier7(id));
  press('matchFriend7',()=>this.pairedReceipt7(this.pendingCard7,()=>this.album(id)));
  press('yourName7',()=>{
   onPaper(this,'post7','<h2 id="panelTitle">给返校照题字</h2><p class="rowHint">写下你的班级或署名，最多 14 个字。只印在本机洗出的照片上。留空就不印。</p><input id="mark7" placeholder="年级、班级或昵称" autocomplete="off" maxlength="28"><button id="setMark7" class="inkButton">洗一张看看</button><button class="quietBtn" id="noMark7">取消</button>');
   const field=el('mark7');field.value=ownMark7();
   press('setMark7',()=>{writeLocal('printTitle7',shortMark7(field.value));this.images?.clear();this.album(id,empty)});
   press('noMark7',()=>this.album(id,empty))
  })
 },
 viewEarlier7(id,n=0){
  const shots=this.older7().filter(r=>r.id===id);if(!shots.length){this.album(id);return}
  const r=shots[n];
  onPaper(this,'printRecords7','<h2 id="panelTitle">'+CAMPUS_STOPS[id].name+'的旧照</h2><img class="oldPrint7" id="oldCard7" src="'+fallbackPrint(r,false).image+'" alt="之前在这里拍的照片"><p class="oldLabel7">'+grade7(r.wear)+'　·　'+PRESETS[r.sky].label+'</p><div class="two7"><button id="previousOld7">上一张</button><button id="nextOld7">下一张</button></div><p class="rowHint">'+(n+1)+' / '+shots.length+'　重拍时，最近 96 张旧照会留在这台设备。</p><button id="saveOld7" class="inkButton">保存这张</button><button id="backFromOld7" class="quietBtn">回相册</button>');
  if(shots.length===1)$('#inside .two7').hidden=true;
  press('previousOld7',()=>this.viewEarlier7(id,mod(n-1,shots.length)));
  press('nextOld7',()=>this.viewEarlier7(id,mod(n+1,shots.length)));
  press('backFromOld7',()=>this.album(id));press('saveOld7',async()=>{
   const btn=el('saveOld7');btn.disabled=true;
   try{const f=await this.memoryFile(r);if(btn.isConnected)savePaperFace(this,f.url,'情系华一 · '+CAMPUS_STOPS[id].name+'旧照.jpg',()=>this.viewEarlier7(id,n))}
   catch{btn.textContent='点这里重试'}finally{btn.disabled=false}
  })
 },
 sendPrint(rec,file){
  baseSend7.call(this,rec,file);
  if(file.empty||!el('returnPrint'))return;
  const invite=smallLink7('card',rec.id+'.'+cardValue7(rec));
  el('returnPrint').insertAdjacentHTML('beforebegin','<button id="shareTask7" class="quietBtn">约同学也来拍一张</button>');
  press('shareTask7',()=>invitePaper7(this,'你也来拍一张吧',invite,'对方进校后会收到照片线索。只带地点、游戏校服和天气，不带题字。',()=>this.sendPrint(rec,file)))
 },
 offerCard7(r){
  this.pendingCard7=r;
  const name=CAMPUS_STOPS[r.id].name,have=this.stamps.has(r.id);
  onPaper(this,'post7','<h2 id="panelTitle">同学从'+name+'寄来一张照片</h2><img class="oldPrint7" src="'+fallbackPrint(r,false).image+'" alt="同学的游戏返校照"><p class="rowHint">那天是'+PRESETS[r.sky].label+'。在这里也拍一张，就能把两张照片拼在一起。</p><button id="followCard7" class="inkButton">去看线索</button>'+(have?'<button id="joinCard7" class="quietBtn">和我原来那张拼起来</button>':'')+'<button id="laterCard7" class="quietBtn">先逛逛</button>');
  press('followCard7',()=>{this.aim7=r.id;this.toStation(r.id)});
  press('joinCard7',()=>this.pairedReceipt7(r,()=>this.offerCard7(r)));
  press('laterCard7',()=>closeSheet(this))
 },
 async pairedReceipt7(r,back,reply=false){
  const mine=this.photos[r.id];if(!mine)return;
  onPaper(this,'compare7','<h2 id="panelTitle">我也来过</h2><img id="parallel7" hidden alt="同一处打卡的两张返校照"><p class="rowHint" id="pairWait7">在把两张照片放到一起…</p><button id="keepMatch7" class="inkButton" disabled>保存拼照</button>'+(reply?'<button id="myReply7" class="quietBtn">也留一句话</button>':'')+'<button id="backCompare7" class="quietBtn">返回</button>');
  const pic=el('parallel7'),btn=el('keepMatch7');
  press('backCompare7',back);press('myReply7',()=>this.writeMemo(r.id,true,false,readLocal('draft.'+r.id,'')||'我也来过。'));
  try{
   const images=await Promise.all([r,mine].map(a=>picOf(fallbackPrint(a,false).image)));
   if(!pic.isConnected)return;
   pic.src=comparePlate7(this,r,mine,...images);pic.hidden=false;btn.disabled=false;
   el('pairWait7').textContent='拼照只留在这里，不会自动发给别人。';
   press('keepMatch7',()=>savePaperFace(this,pic.src,'情系华一 · 我也来过.jpg',()=>this.pairedReceipt7(r,back,reply)))
  }catch{if(pic.isConnected){const p=el('pairWait7');p.textContent='图片没能打开，点这里重试。';p.onclick=()=>this.pairedReceipt7(r,back,reply)}}
 }
});

// Cameras for two-person prints. World-space people share the same skin, pose & lighting as free walk.
function reunionFrame7(g,kind,sky,ids=[],actions=[],t=2.86,anim=false){
 const q={time:32.68+t,...WINTER_LIGHT[sky],props:[],director:true,exposure:1.036,grade:.987,strength:.884};
 const watch=(p,at,fov)=>q.cam={p,at,fov,fixH:true};
 const human=(i,p,yaw,opts={})=>{if(wearIDs.includes(ids[i]))pose(q,ids[i],p,yaw,{...opts,smile:.7,portrait:!anim})};
 if(kind==='up'){
  const p=[56.412,44.494,7.564],angle=lookAtBearing(p,[0,0]);
  const eye=loc(p,angle,.574,-2.284,1.62);
  q.cam={...gaze(eye,angle-.127,-.085,43.4),fixH:true};
  human(0,p,angle-.299,{wave:smooth(t/.48),hand:1,turn:.476,nod:.016,grip:.64,look:.08})
 }else if(kind==='down'){
  const p=[10.2,-11.14,.092],angle=lookAtBearing(p,[56.57,44.63]);
  const eye=loc(p,angle,-.766,-2.15,1.18);
  q.cam={...gaze(eye,angle+.166,.134,44.18),fixH:true};
  human(0,p,angle+.258,{wave:smooth(t/.62),hand:-1,turn:-.352,nod:.22,grip:.431,look:.09})
 }else if(kind==='waveUp'||kind==='waveDown'){
  const up=kind==='waveUp',p=up?[57.197,44.726,7.564]:[10.2,-11.14,.092];
  const angle=lookAtBearing(p,up?[10.2,-11.14]:[56.412,44.494]);
  const f=up?1:-1;
  watch(loc(p,angle,-f*.42,3.95,up?.85:2.9),loc(p,angle,f*.067,0,ids[0]&4?1.414:1.489),24.32);
  human(0,p,angle-f*.269,{wave:smooth(t/.52),hand:f,turn:f*(.081+.26*smooth(t/.5)),nod:up?-.108:.28,grip:.61,look:-.05})
 }else if(kind==='lake'){
  const p=[-144.377,64.014,.174],y=lookAtBearing(p,[-164.54,72.81]);
  watch(loc(p,y,.185,-2.545,1.945),loc(p,y,0,.136,1.076),52.92);
  for(let i=0;i<2;i++){
   const k=i?1:-1,h=loc(p,y,.675*k,.01),f=y-k*.633;
   human(i,h,f,{turn:-k*(.552+.56*smooth((t-i*.4)/1.6)),grip:.49,rail:.29,railSide:k,gripSide:-k,lean:.14,swish:.04,look:0})
  }
  q.rings=[-152.68,67.11,1.36,.97];q.afterRain=new Float32Array([-152.683,68.978,1.42,.99,0,0,0,0,0,0,0,0])
 }else if(kind==='water'){
  watch([-146.09,64.82,2.64],[-151.36,67.27,-.09],61.5)
 }else if(kind.startsWith('bench')){
  const row=(kind.length===6?Number(kind.slice(5)):(actions[0]?.x??1))-1;
  for(let i=0;i<2;i++){
   let f=i?1:-1,phase=anim?clamp((t-i*.45)/1.2):1;
   const chair=restBody(ids[i]??2,1,row,3.0+t);
   const p=benchPlan(1,row,-.558*f).p;
   human(i,p,chair.yaw,{...chair.opts,turn:(.17+.826*phase)*f,look:f*.086,nod:.05,lean:.12+.065*phase})
  }
  watch([-165.66,73.69+3.241*row,1.656],[-162.73,73.84+3.241*row,1.212],49.31)
 }else if(kind==='reader'||kind==='passed'){
  watch([11.35,-109.28,1.685],[11.36,-106.27,1.33],75.53);
  renderEntrance7({page:'play',time:4,door7:{lane:1,opened:kind==='passed'?2:0}},q)
 }else if(kind==='line'){
  watch([7.62,-120.21,1.696],[11.36,-106.2,1.479],80);
  renderEntrance7({page:'play',time:0,door7:{}},q)
 }
 return q
}


const duoSites7={
 balcony:{place:'一号楼与广场',title:'抬头，挥个手',detail:'一个人在三楼，一个人在红「華」旁。',key:'balcony',img:'up',saved:'挥手'},
 boya:{place:'博雅湖',title:'两颗石子',detail:'各投一颗石子，让两圈水纹碰个面。',key:'boya',img:'lake',saved:'落点'},
 pavilion:{place:'知行亭',title:'旁边给你留着',detail:'挑同一条长凳，一起转过头来。',key:'pavilion',img:'bench',saved:'座位'}
};
const guestLook7=i=>i===0?5:i===5?0:canonical8(i^4);
const duoUrl7=(kind,sky)=>'a/walk7/'+kind+'-'+sky+'.webp';
const roomIndex7=()=>{let a=readLocal('duet7',[]);return Array.isArray(a)?a.filter(x=>x&&/^[0-9a-f]{32}$/.test(x.id)&&Object.hasOwn(duoSites7,x.place)&&Number.isFinite(x.until)&&x.until>Date.now()).slice(0,48):[]};
const secret7=id=>readLocal('duetKey7.'+id,'');
const validSeat7=r=>r?.place&&Object.hasOwn(duoSites7,r.place)&&[0,1,2,3].includes(r.sky)&&Array.isArray(r.wear)&&wearIDs.includes(r.wear[0])&&wearIDs.includes(r.wear[1])&&[r.a,r.b].every(a=>a&&Number.isInteger(a.x)&&a.x>=0&&a.x<=92&&Number.isInteger(a.y)&&a.y>=0&&a.y<=88);
const duoDate7=until=>{const d=new Date(until);return (d.getMonth()+1)+'月'+d.getDate()+'日'};
function rememberRoom7(r){
 if(!r||!r.id||!['a','b','invite'].includes(r.role))return;
 const a=roomIndex7(),meta={id:r.id,place:r.place,sky:r.sky,until:r.until,role:r.role,local:!!r.local,done:!!r.b,joined:r.joined};
 if(!a.some(x=>Object.keys(meta).every(k=>x[k]===meta[k])))writeLocal('duet7',[meta,...a.filter(x=>x.id!==r.id)].slice(0,48));
 if(r.local&&validSeat7(r))writeLocal('sameDesk7.'+r.id,r)
}
function forgetRoom7(id){
 writeLocal('duet7',roomIndex7().filter(r=>r.id!==id));
 try{localStorage.removeItem('hy6.duetKey7.'+id);localStorage.removeItem('hy6.sameDesk7.'+id)}catch{}
}
// A shareable frame contains only scene controls. The fragment never stores a
// name, photo caption, message, progress, contact, or an online room key.
const shotDays7=7*86400000;
const shotPlaces7=['balcony','boya','pavilion'];
const shotOwn7=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const shotKey7=id=>'shotBook7.'+id;
const shotInt7=(k,m,n)=>Number.isSafeInteger(k)&&k>=m&&k<=n;
function validMotion7(k,g,previous){
 if(!g||!shotInt7(g.pose,0,2))return false;
 const {x,y}=g;
 if(k==='boya'){
  if(!shotInt7(x,8,92)||!shotInt7(y,12,88))return false;
  if(!previous)return true;
  const d=Math.hypot(x-previous.x,(y-previous.y)*.56);
  return d>=6&&d<=36
 }
 if(k==='pavilion')return shotInt7(x,0,2)&&y===0&&(!previous||x===previous.x);
 return k==='balcony'&&shotInt7(x,0,1)&&y===0&&(!previous||x!==previous.x)
}
function packFrame7(r){
 // Compact data for phone screenshots. Keep the full 16-byte ID and the
 // exact millisecond deadline. The original, longer cards remain readable.
 const bytes=[0x71,...r.id.match(/../g).map(b=>parseInt(b,16))];
 for(let i=5;i>=0;i--)bytes.push(Math.floor(r.until/256**i)%256);
 bytes.push(shotPlaces7.indexOf(r.place)*4+r.sky);
 const motion=(w,a)=>bytes.push(w*4+a.pose,a.x,a.y);
 motion(r.wear[0],r.a);if(r.b)motion(r.wear[1],r.b);
 return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function frameFields7(raw){
 const data=atob(raw.replaceAll('_','/').replaceAll('-','+'));
 if(data[0]==='[')return JSON.parse(data);
 if(data.charCodeAt(0)!==0x71||![27,30].includes(data.length))return null;
 const bytes=Array.from(data,c=>c.charCodeAt(0));
 const id=bytes.slice(1,17).map(x=>x.toString(16).padStart(2,'0')).join('');
 let until=0;for(let i=17;i<23;i++)until=until*256+bytes[i];
 const fields=[7,id,until,bytes[23]>>2,bytes[23]&3];
 for(let i=24;i<bytes.length;i+=3)fields.push(bytes[i]>>2,bytes[i+1],bytes[i+2],bytes[i]&3);
 return fields
}
function unpackFrame7(raw){
 if(!raw||raw.length>196||!/^[A-Za-z0-9_-]+$/.test(raw))return null;
 try{
  const fields=frameFields7(raw);
  if(!Array.isArray(fields)||![9,13].includes(fields.length))return null;
  const [ver,id,until,spot,sky,w0,x,y,pose,w1,u,v,p]=fields;
  if(ver!==7||typeof id!=='string'||!/^[a-f0-9]{32}$/.test(id)||!shotInt7(until,Date.now()+1,Date.now()+shotDays7+1800000)||!shotInt7(spot,0,2)||!shotInt7(sky,0,3)||!wearIDs.includes(w0))return null;
  const place=shotPlaces7[spot],a={x,y,pose},b=fields.length===13?{x:u,y:v,pose:p}:null;
  if(!validMotion7(place,a)||b&&(!wearIDs.includes(w1)||!validMotion7(place,b,a)))return null;
  return {id,place,sky,wear:[w0,b?w1:null],until,a,b,role:b?'a':'invite',ready:true,joined:!!b,done:!!b,relay:true}
 }catch{return null}
}
function frameURL7(r){
 const u=new URL('./',location.href);u.hash='shot='+packFrame7(r);return u.href
}
// A WeChat webview or desktop tab may navigate by changing only the fragment.
// Retain the invitation until the player has crossed the gate.
window.addEventListener('hashchange',()=>{
 const g=window.huayi,raw=new URLSearchParams(location.hash.slice(1)).get('shot');
 if(!g||!raw)return;
 g.shotMail7=raw.slice(0,200);g.duoQuery7='card';g.inviteDone7=false;
 if(g.entered&&g.page==='play'){
  if(g.panel)closeSheet(g);
  g.handleInvite7()
 }
});
const frameCache7=new Map();
function cacheFrame7(r){
 if(!r?.id||!['a','b','invite'].includes(r.role))return;
 const x={...r,relay:true};frameCache7.set(x.id,x);
 // Completed frames and pending ones are always revisitable on the device.
 const old=readLocal('duet7',[]);
 if(Array.isArray(old))for(const it of old){
  if(!it?.id||!/^[0-9a-f]{32}$/.test(it.id))continue;
  if(it.until<=Date.now()||old.indexOf(it)>=47&&it.id!==x.id){
   try{localStorage.removeItem('hy6.'+shotKey7(it.id));localStorage.removeItem('hy6.sameDesk7.'+it.id)}catch{}
   frameCache7.delete(it.id)
  }
 }
 const saved=writeLocal(shotKey7(x.id),x);rememberRoom7(x);return saved
}
function savedFrame7(id){
 if(!/^[0-9a-f]{32}$/.test(id||''))return null;
 const x=frameCache7.get(id)||readLocal(shotKey7(id),null);
 if(!x||x.id!==id||!shotOwn7(duoSites7,x.place)||!shotInt7(x.sky,0,3)||!Array.isArray(x.wear)||!wearIDs.includes(x.wear[0])||!['a','b','invite'].includes(x.role)||!shotInt7(x.until,Date.now()+1,Date.now()+shotDays7+1800000))return null;
 if(x.a&&!validMotion7(x.place,x.a)||x.b&&(!x.a||!validMotion7(x.place,x.b,x.a)||!wearIDs.includes(x.wear[1])))return null;
 if(x.role==='b'&&(!x.a||!wearIDs.includes(x.wear[1])))return null;
 return x
}
function receiveFrame7(g,raw){
 const r=unpackFrame7(raw);
 if(!r){
  duetPanel7(g,'接力卡没打开','<p class="rowHint">卡片可能已经过了七天，或链接没有复制完整。你也可以在这里重新拍一张。</p><button id="chooseFresh7" class="inkButton">去选地点</button>');
  press('chooseFresh7',()=>g.duoMenu7());return
 }
 const earlier=savedFrame7(r.id);
 if(earlier){
  const half=o=>packFrame7({...o,b:null});
  if(earlier.a&&half(earlier)===half(r)){
   if(!r.b){g.pickRoom7(earlier);return}
   if(earlier.role==='b'&&earlier.b&&packFrame7(earlier)===packFrame7(r))r.role='b'
  }else {r.id=reqId(16)}
 }
 cacheFrame7(r);g.pickRoom7(r)
}
function pairInvite7(g,r,back){
 if(!r?.a){g.hint('先留下动作，再发给同学。');return}
 if(r.until<=Date.now()){g.openRoom7(r.id);return}
 const here=duoSites7[r.place].place;
 invitePaper7(g,r.b?'把合照寄回去':'约在'+here,frameURL7(r),
 r.b?'同学打开链接就能看到你们的合照。链接发出后无法收回，请只发给对方。':'同学到'+here+'接上你的动作。卡片只带场景、动作和校服，七天内可用，发出后无法收回。',back||(()=>g.openRoom7(r.id)))
}
function forgetFrame7(g,r){
 duetPanel7(g,'从这台设备移除？','<p class="rowHint">已发出去的接力卡在到期前仍能打开。存进相册的照片会保留。</p><button class="inkButton" id="clearFrame7">仅移除本机记录</button><button class="quietBtn" id="keepFrame7">保留</button>');
 press('keepFrame7',()=>g.openRoom7(r.id));
 press('clearFrame7',()=>{
  frameCache7.delete(r.id);forgetRoom7(r.id);
  try{localStorage.removeItem('hy6.'+shotKey7(r.id))}catch{}
  g.duoMenu7()
 })
}
function relaySpot7(g,r,wear=g.wear){
 const info=duoSites7[r.place];
 if(r.a&&r.b){duoCelebrate7(g,r,true);return}
 const visitor=r.role==='invite';
 if(visitor){
  duetPanel7(g,'同学留了一个位置',roomCover7(r.place,r.sky)+'<p class="rowHint">'+info.detail+'同学已经留下了'+info.saved+'，现在轮到你了。</p>'+
   rule('我的校服','dressGuest7',grade7(wear))+'<button id="accept7" class="inkButton">用'+PRESETS[r.sky].label+'合影，去接力</button>'+
   '<button id="decline7" class="quietBtn">稍后再来</button><p class="duetNote7">合照先存在你这里。拍好了，记得把照片或链接发回去。</p>',info.place);
  press('dressGuest7',()=>g.changeCoat(false,v=>relaySpot7(g,r,v),wear));
  press('decline7',()=>closeSheet(g));
  press('accept7',()=>{
   const next={...r,role:'b',joined:true,wear:[r.wear[0],wear]};cacheFrame7(next);
   if(sideCheck7(g,r.place))g.playDuo7(next);else g.walkToPair7(r.place,next)
  });return
 }
 if(r.role==='a'&&r.a){
  const title={balcony:'已经挥过手了',pavilion:'旁边还留了一个位置',boya:'第一颗石子落水了'}[r.place];
  duetPanel7(g,title,roomCover7(r.place,r.sky)+'<p class="rowHint" id="waiting7">把接力卡发给同学。等对方拍好，点开寄回的链接看合照。</p>'+
    '<button class="inkButton" id="sharePair7">发接力卡</button><button class="quietBtn" id="walkAway7">先去逛逛</button>'+
    '<p class="duetNote7">从「约同学」可以找回接力卡，'+duoDate7(r.until)+'到期。两边的相册各自保存在本机。</p><button class="linkDuo7" id="removeDuo7">移除本机记录</button>',info.place+' · '+PRESETS[r.sky].label);
  press('sharePair7',()=>pairInvite7(g,r));press('removeDuo7',()=>forgetFrame7(g,r));press('walkAway7',()=>closeSheet(g));return
 }
 if(!sideCheck7(g,r.place)){
  duetPanel7(g,info.title,roomCover7(r.place,r.sky)+'<p class="rowHint">'+info.detail+'</p><button id="accept7" class="inkButton">前往合影点</button><button id="removeDuo7" class="linkDuo7">移除本机记录</button>',info.place);
  press('accept7',()=>g.walkToPair7(r.place,r));press('removeDuo7',()=>forgetFrame7(g,r));return
 }
 g.playDuo7(r)
}

const shortRoom7=(r,i)=>'<button class="myInvite7" data-join7="'+r.id+'"><span><b>'+duoSites7[r.place].place+'</b><small>'+(r.local?'同机留影':r.role==='invite'?'收到的接力卡':r.role==='a'?'我的接力卡':'同学约了我')+'　·　'+duoDate7(r.until)+'前</small></span><strong>'+(r.done?'看合照':r.joined?'继续':r.role==='invite'?'打开':'查看')+'　›</strong></button>';
function duetPanel7(g,heading,html,sub=''){
 g.hideHelp7();g.clearFeedback();
 onPaper(g,'duo7','<div id="duetCard7">'+(sub?'<small class="duetEyebrow7">'+safeText(sub)+'</small>':'')+'<h2 id="panelTitle">'+safeText(heading)+'</h2>'+html+'</div>');
 const card=el('duetCard7');g.duoKeys7=null;
 return ()=>card.isConnected
}
function roomCover7(k,sky,cls=''){
 const a=duoSites7[k];return '<div class="placeHero7 '+cls+'"><img src="'+duoUrl7(a.img,sky)+'" alt="'+a.place+'"><span>'+PRESETS[sky].label+'</span></div>'
}
function sideCheck7(g,place){
 if(!g.entered||g.walker.fly||g.guide)return false;
 const k=localStop7(g);
 if(place==='pavilion')return k==='seat';
 if(place==='boya')return k==='ripple';
 return k==='red'||(['hua','behind'].includes(g.key)&&(g.lightMode||dist2(g.walker.p,[0,0])<32))
}
Object.assign(Campus.prototype,{
 duoCount7(){
  const a=roomIndex7();return a.length?a.length+' 次约定':'挥手、投石、同坐'
 },
 duoMenu7(){
  if(!this.entered){if(this.panel)closeSheet(this);this.promptDoor();return}
  const all=roomIndex7();
  const list=all.length?'<div class="roomsSaved7"><p>我的约定</p>'+all.map(shortRoom7).join('')+'</div>':'';
  duetPanel7(this,'约同学',list+'<div class="sitesDuo7">'+Object.entries(duoSites7).map(([k,a])=>'<button data-site7="'+k+'"><img src="a/k/'+a.key+'.webp" alt=""><span><b>'+a.title+'</b><small>'+a.place+'</small></span><strong>'+(sideCheck7(this,k)?'就在这里':'去看看')+'　›</strong></button>').join('')+'</div><p class="rowHint">可以同机轮流玩，也可以把接力卡发给同学。拍好后，记得把合照寄回去。</p>');
  eventsFor('[data-join7]',b=>this.openRoom7(b.dataset.join7));
  eventsFor('[data-site7]',b=>this.duoHere7(b.dataset.site7))
 },
 walkToPair7(place,r=null){
  if(this.panel)closeSheet(this);
  if(!this.entered){this.promptDoor();return}
  const k=place==='balcony'&&r?.a?.x===0?'hua':duoSites7[place].key;
  this.teleport(k);
  const at=performance.now(),arrive=()=>{
   if(this.panel||this.page!=='play'||!this.entered||this.key!==k)return;
   if(!sideCheck7(this,place)&&performance.now()-at<3800){setTimeout(arrive,162);return}
   if(!sideCheck7(this,place)){this.hint('到合影点附近了，点「约同学」继续。');return}
   if(r)this.openRoom7(r.id);else this.duoHere7(place,true)
  };
  setTimeout(arrive,632)
 },
 duoHere7(place=this.here7,again=false,sky=this.sky,wear=this.wear){
  if(!this.entered){this.promptDoor();return}
  const spot=duoSites7[place];if(!spot){this.duoMenu7();return}
  if(!sideCheck7(this,place)){
   duetPanel7(this,spot.title,roomCover7(place,this.sky)+'<p class="rowHint">'+spot.detail+'</p><button id="meetThere7" class="inkButton">去'+spot.place+'</button><button class="quietBtn" id="notNow7">回到约定</button>',spot.place);
   press('meetThere7',()=>this.walkToPair7(place));press('notNow7',()=>this.duoMenu7());return
  }
  const list=roomIndex7().filter(a=>a.place===place);
  const top=list.length&&!again?'<div class="localDuoList7">'+list.slice(0,1).map(shortRoom7).join('')+'</div>':'';
  const active=duetPanel7(this,spot.title,roomCover7(place,sky)+'<p class="rowHint">'+spot.detail+'</p>'+top+
   '<div id="chooseLight7">'+switchControls7('duoLight7',PRESETS.map((x,i)=>[i,x.label]),sky)+'</div>'+
   rule('我的校服','dressDuet7',grade7(wear))+
   '<div class="two7"><button id="deskPair7">同机轮流玩</button><button class="inkButton" id="invitePair7">寄接力卡</button></div><p class="duetNote7" id="pairPrivacy7" role="status">你先做动作，同学收到卡片后再接上。一人一部手机也能玩，动作和校服只用于这张合照。</p>'+
   '<button id="listDuo7" class="linkDuo7">查看我的约定</button>',spot.place);
  eventsFor('[data-join7]',b=>this.openRoom7(b.dataset.join7));
  press('listDuo7',()=>this.duoMenu7());press('dressDuet7',()=>this.changeCoat(false,v=>this.duoHere7(place,true,sky,v),wear));
  onTab7('duoLight7',i=>{sky=i;$('#duetCard7 .placeHero7 img').src=duoUrl7(spot.img,i);$('#duetCard7 .placeHero7 span').textContent=PRESETS[i].label});
  press('deskPair7',()=>{
   const room={role:'a',id:reqId(16),sky,place,wear:[wear,null],local:true,joined:false,a:null,b:null,until:Date.now()+7*86400000};
   this.playDuo7(room)
  });

  press('invitePair7',()=>{
   const frame={id:reqId(16),place,sky,wear:[wear,null],a:null,b:null,until:Date.now()+shotDays7,joined:false,role:'a',relay:true};
   cacheFrame7(frame);this.playDuo7(frame)
  })
 },
 openRoom7(id){
  if(!/^[a-f0-9]{32}$/.test(id))return;
  const local=readLocal('sameDesk7.'+id,null);
  if(validSeat7(local)&&local.id===id&&local.local&&local.until>Date.now()){duoCelebrate7(this,local,true);return}
  const r=savedFrame7(id);
  if(!r){forgetRoom7(id);duetPanel7(this,'接力卡已收起','<p class="rowHint">这台设备上没有这张卡了。请打开同学发来的原卡片，或者重新拍一张。</p><button id="backPairs7" class="inkButton">回到约定</button>');press('backPairs7',()=>this.duoMenu7());return}
  this.pickRoom7(r)
 },
 pickRoom7(r,wear=this.wear){relaySpot7(this,r,wear)},
 eraseRoom7(r){forgetFrame7(this,r)},
 passDesk7(r){
  const a=duoSites7[r.place];
  duetPanel7(this,'轮到另一位同学了',roomCover7(r.place,r.sky)+'<p class="rowHint">第一位同学的'+a.saved+'已经留在'+a.place+'。把屏幕交给同伴，看看这片天色，再选一套校服。</p><button id="otherWear7" class="inkButton">同意用'+PRESETS[r.sky].label+'合影，选校服</button><button id="againA7" class="quietBtn">第一位重来</button>','同机接力　·　2 / 2');
  press('otherWear7',()=>this.changeCoat(false,id=>this.playDuo7({...r,wear:[r.wear[0],id],role:'b',joined:true}),guestLook7(r.wear[0])));
  press('againA7',()=>this.playDuo7({...r,role:'a',a:null}))
 },
 playDuo7(r){
  let side=r.role==='b'?1:0,spot=duoSites7[r.place],sending=false;
  const active=duetPanel7(this,spot.title,'<div id="pairGame7"></div><p class="duetTalk7" id="directions7" role="status"></p><div id="duetControls7"></div><div class="pairFoot7">'+
   
   '<button class="linkDuo7" id="quitPair7">'+(r.local?'退出接力':'稍后再玩')+'</button></div>',spot.place+'　·　'+PRESETS[r.sky].label+'　/　'+(r.local?side+1+' / 2':side===0?'我先来':'接上同学的动作'));
  const cleanups=[],game=el('pairGame7'),controls=el('duetControls7'),info=el('directions7');
  const set=s=>{if(active())info.textContent=s};
  const complete=async(action)=>{
   if(!active()||sending)return;
   sending=true;
   if(r.local){
    if(!side){this.passDesk7({...r,a:action});return}
    const done={...r,b:action,done:true};rememberRoom7(done);duoCelebrate7(this,done);return
   }

   if(r.until<=Date.now()){this.openRoom7(r.id);return}
   if(!validMotion7(r.place,action,side?r.a:null)){sending=false;set('还差一点，再试一次。');return}
   const next=side?{...r,b:action,done:true}:{...r,a:action,ready:true};
   const ok=cacheFrame7(next);this.pickRoom7(next);
   if(!ok)this.hint('浏览器无法保存记录，离开前记得存好卡片。',4800)
  };
  const stage={g:this,r,side,game,controls,set,active,complete,clean:fn=>cleanups.push(fn)};
  this.exitSheet7=()=>{for(const fn of cleanups)fn();this.duoKeys7=null};
  if(r.place==='boya')duoPond7(stage);else if(r.place==='pavilion')duoChair7(stage);else duoWave7(stage);
  press('quitPair7',()=>{if(r.local)this.duoHere7(r.place,true);else closeSheet(this)})
 }
});

function coachPair7(g,btn,name,on=true){
 if(!btn)return;
 btn.classList.toggle('showPairTip7',!!on&&!g.coachMode7&&!g.called7?.[name])
}
function duoWave7({g,r,side,game,controls,set,complete,clean,active}){
 const here=['hua','behind'].includes(g.key);
 let pos=side?1-r.a.x:Number(here),locked=false,peeking=false,elapsed=0,holdAt=0,timer=0;

 game.innerHTML='<div class="duetScreen7" id="waveScreen7"><img id="landscape7" alt=""><span id="waveDot7"></span><img id="friend7" alt="同学留下的挥手" hidden><div class="sight7" aria-hidden="true"></div><p id="lookLabel7"></p><div class="timerPair7"><i id="holdTime7"></i></div></div>';
 controls.innerHTML=(side?'':switchControls7('side7',[[0,'我在三楼'],[1,'我在广场']],pos))+'<div class="two7 btnsWave7"><button id="holdDuo7">按住远望</button><button class="inkButton" id="greet7" disabled>'+(side?'挥手回应':'挥手')+'</button></div>';
 const box=el('waveScreen7'),scene=el('landscape7'),dot=el('waveDot7'),friend=el('friend7'),caption=el('lookLabel7'),hold=el('holdDuo7'),greet=el('greet7'),bar=el('holdTime7');
 const explain=()=>{set((side?'同学在'+(pos?'三楼。':'红「華」旁。'):'')+(g.touch?'按住「远望」，看清后松手，再挥一挥。':'按住右键或「远望」，看清后按 E 挥手。'))};
 const loadFocus=()=>{
  elapsed=0;locked=false;peeking=false;
  clearTimeout(timer);holdAt=0;
  box.classList.remove('focused7','identified7');friend.hidden=true;
  scene.src=duoUrl7(pos?'down':'up',r.sky);
  scene.alt=pos?'广场望向一号楼':'三楼望向红「華」';
  box.style.setProperty('--focus-x',pos?'47%':'62%');box.style.setProperty('--focus-y',pos?'49%':'51%');
  caption.textContent=pos?'一号楼 · 三楼栏杆':'广场 · 红「華」旁';
  if(side){
   const code=pos?'waveUp':'waveDown';
   friend.src=portraitRoot7+code+'-'+r.sky+'-'+r.wear[0]+'.webp?v=8';
   dot.classList.add('waitingWave7')
  }
  bar.style.width='0%';greet.disabled=true;hold.textContent='按住远望';
  coachPair7(g,hold,'focusDuo');coachPair7(g,greet,'greetDuo',false);explain()
 };
 const step=()=>{
  if(!peeking||!active())return;
  elapsed=performance.now()-holdAt;bar.style.width=Math.min(100,elapsed/5.6)+'%';
  if(elapsed>=560){
   locked=true;box.classList.add('identified7');greet.disabled=false;hold.textContent='再看一眼';
   if(side&&friend.naturalWidth){friend.hidden=false;caption.textContent='同学留下的动作'}
   else caption.textContent=pos?'找到了三楼':'看见红「華」了';
   coachPair7(g,hold,'focusDuo',false);coachPair7(g,greet,'greetDuo');
   g.learn7('focusDuo');g.sound.tone(796,998,.133,.031,.01);
   set(side?'看见了！挥手回应这位同学吧。':'就站在这里，朝对面挥挥手吧。');return
  }
  timer=setTimeout(step,24)
 };
 const start=()=>{
  if(peeking)return;
  if(locked){box.classList.remove('identified7');friend.hidden=true;locked=false;greet.disabled=true}
  peeking=true;holdAt=performance.now();box.classList.add('focused7');step()
 };
 const finish=()=>{
  if(!peeking)return;
  peeking=false;clearTimeout(timer);
  if(!locked){box.classList.remove('focused7');bar.style.width='0%';set('再按久一点，让对面的景物慢慢清楚。')}
 };
 if(!side)onTab7('side7',v=>{pos=v;loadFocus()});
 const rightDown=e=>{if(e.button===2){e.preventDefault();start()}};
 const rightUp=e=>{if(e.button===2)finish()};
 const stop=e=>e.preventDefault();
 document.addEventListener('pointerdown',rightDown,true);document.addEventListener('pointerup',rightUp,true);
 document.addEventListener('contextmenu',stop,true);window.addEventListener('blur',finish);
 hold.onpointerdown=e=>{if(e.button!==0)return;e.preventDefault();hold.setPointerCapture?.(e.pointerId);start()};
 hold.onpointerup=hold.onpointercancel=finish;
 hold.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)start()}};
 hold.onkeyup=e=>{if(e.key===' '||e.key==='Enter')finish()};
 hold.onclick=e=>{if(e.detail===0&&!locked){start();setTimeout(finish,730)}};
 greet.onclick=()=>{if(!locked)return;g.learn7('greetDuo');coachPair7(g,greet,'greetDuo',false);g.sound.fx('灯',.33);complete({x:pos,y:0,pose:0})};
 friend.onload=()=>{if(side&&locked){friend.hidden=false;caption.textContent='同学留下的动作'}};
 g.duoKeys7=e=>{if(e.code==='KeyE'&&!e.repeat){e.preventDefault();if(locked)greet.click();else explain();return true}return false};
 clean(()=>{clearTimeout(timer);document.removeEventListener('pointerdown',rightDown,true);document.removeEventListener('pointerup',rightUp,true);document.removeEventListener('contextmenu',stop,true);window.removeEventListener('blur',finish)});
 loadFocus()
}
function duoChair7({g,r,side,game,controls,set,complete,clean,active}){
 let chosen=-1;
 const places=['靠桥','正中','靠树'];
 game.innerHTML='<div class="duetScreen7 seatView7" id="seatView7"><img id="roomChair7" alt="知行亭长凳"><img id="roomOther7" alt="同伴留的座位" hidden><img id="roomMe7" alt="我的座位" hidden><p id="seatLabel7">知行亭</p></div>';
 controls.innerHTML=switchControls7('chooseChair7',places.map((label,i)=>[i,label]),-1)+'<button id="chairYes7" class="inkButton" disabled>一起拍</button>';
 const agree=el('chairYes7'),view=el('roomChair7'),a=el('roomOther7'),b=el('roomMe7'),txt=el('seatLabel7');
 const update=(row,sel)=>{
  view.src=duoUrl7('bench'+row,r.sky);
  a.hidden=b.hidden=true;
  const match=side&&r.a.x===row;
  if(match||(!side&&sel)){a.src=portraitRoot7+'bench'+row+'-L-'+r.sky+'-'+r.wear[0]+'.webp?v=8';a.hidden=false}
  if(side&&sel){b.src=portraitRoot7+'bench'+row+'-R-'+r.sky+'-'+r.wear[1]+'.webp?v=8';b.hidden=false}
  txt.textContent='知行亭　/　'+places[row];
  const ok=sel&&(!side||match);agree.disabled=!ok;
  if(!sel)set(side?'同学留下的座位在「'+places[r.a.x]+'」。选好后，再点「一起拍」。':'先挑条长凳。点「一起拍」，给同学留出身旁的位置。');
  else if(!ok)set('这条长凳还空着。同学等在「'+places[r.a.x]+'」。');
  else set(side?'两个人都坐好了。听见快门声，再一起转头。':'这边坐得下两个人。选好后，让同学来入座。');
  coachPair7(g,agree,'sitTogether',ok)
 };
 update(side?r.a.x:1,false);
 onTab7('chooseChair7',i=>{chosen=i;update(i,true);g.sound.tone(328+i*62,386+i*58,.144,.038,.01)});
 agree.onclick=()=>{if(chosen<0||side&&chosen!==r.a.x)return;g.learn7('sitTogether');complete({x:chosen,y:0,pose:1})};
 g.duoKeys7=e=>{
  if(e.repeat)return false;
  if(['Digit1','Digit2','Digit3'].includes(e.code)){e.preventDefault();el('chooseChair7').children[Number(e.code.at(-1))-1].click();return true}
  if(e.code==='KeyE'){e.preventDefault();agree.click();return true}return false
 }
}
function duoPond7({g,r,side,game,controls,set,complete,clean,active}){
 game.innerHTML='<div class="duetScreen7 pondView7"><img alt="博雅湖的水面" src="'+duoUrl7('water',r.sky)+'"><canvas id="lakeDuo7" width="960" height="600" tabindex="0" aria-label="选落点。可以直接点水面，或用方向键移动光圈。"></canvas><p>'+(side?'金色是同学的落点':'博雅湖　/　轻触水面')+'</p></div>';
 controls.innerHTML='<div class="two7"><button id="redoPebble7">换个落点</button><button id="castDuo7" class="inkButton" disabled>投石</button></div>';
 const canvas=el('lakeDuo7'),ctx=canvas.getContext('2d'),cast=el('castDuo7');
 const old=r.a,proj=a=>[a.x*9.6,a.y*6];
 const near=(x,y)=>side?Math.hypot(x-old.x,(y-old.y)*.56):18;
 const radius=20,good=d=>d>=6&&d<=36;
 let target=null,casting=0,done=false,anim=0,last=0,ring=false,bell=false;
 const caption=()=>set(side?'同学留下了第一颗石子。把你的落点选在金圈边上。':'点一下水面选落点，再按「投石」。');
 const mark=(x,y)=>{
  if(casting||done)return;
  target={x:Math.round(clamp(x,8,92)),y:Math.round(clamp(y,12,88)),pose:2};
  cast.disabled=false;coachPair7(g,cast,'castDuo');
  const d=near(target.x,target.y);set(!side?'位置定好了，试试这一投。':d<6?'两个落点太近，稍微错开些。':d>36?'离同学远了点，试试靠近金圈。':'水纹应该能碰到，投吧。')
 };
 const pixel=e=>{const b=canvas.getBoundingClientRect();mark(100*(e.clientX-b.left)/b.width,100*(e.clientY-b.top)/b.height)};
 canvas.onpointerdown=e=>{e.preventDefault();canvas.setPointerCapture?.(e.pointerId);pixel(e)};
 canvas.onpointermove=e=>{if(canvas.hasPointerCapture?.(e.pointerId))pixel(e)};
 el('redoPebble7').onclick=()=>{
  if(casting||done)return;
  target=null;cast.disabled=true;coachPair7(g,cast,'castDuo',false);caption()
 };
 const toss=()=>{
  if(!target||casting||done)return;
  casting=performance.now();g.learn7('castDuo');coachPair7(g,cast,'castDuo',false);
  cast.disabled=true;set('');bell=ring=false;
  g.sound.tone(470,230,.19,.029,.006)
 };
 cast.onclick=toss;
 function oval(x,y,n,color,width,alpha=1){
  ctx.save();ctx.globalAlpha=alpha;ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.ellipse(x,y,n,n*.89,0,0,2*Math.PI);ctx.stroke();ctx.restore()
 }
 function spot(x,y,rad,color){
  ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,rad,0,Math.PI*2);ctx.fill()
 }
 function draw(t){
  if(!active())return;
  anim=requestAnimationFrame(draw);
  if(t-last<29)return;
  last=t;ctx.clearRect(0,0,960,600);
  const pulse=(Math.sin(t*.004)+1)*.5,age=casting?(t-casting)*.001:0;
  if(side){
   const [x,y]=proj(old);ctx.shadowColor='#32250e';ctx.shadowBlur=5;
   for(let i=0;i<3;i++)oval(x,y,(radius-i*4+pulse)*9.6,'#ffe5a3',i?2:5,i?.47:.95);
   spot(x,y,9,'#ffe2a2');ctx.shadowBlur=0
  }
  if(!target)return;
  const [x,y]=proj(target);
  if(!casting){ctx.shadowColor='#163642';ctx.shadowBlur=5;oval(x,y,25+pulse*5,'#fffefa',4);spot(x,y,7,'#fffefa');ctx.shadowBlur=0;return}
  if(age<.46){
   const a=clamp(age/.46);
   spot(480+(x-480)*a,641+(y-641)*a-4*a*(1-a)*226,13-5*a,'#293942');return
  }
  if(!bell){bell=true;g.sound.tone(388,866,.148,.067,.002);g.sound.tone(727,482,.249,.039,.09)}
  const a=clamp((age-.46)/.96),r1=181*(1-(1-a)*(1-a)),d=near(target.x,target.y);
  for(let i=0;i<5;i++){
   if(r1>i*27)oval(x,y,r1-i*27,i%2?'#27484e':'#fcfff2',i===0?5:3,(1-i*.118)*(.97-.38*a))
  }
  for(let j=0;j<13;j++){
   const p=j*.483,n=clamp((age-.46)*1.81);
   spot(x+Math.cos(p)*n*74,y+Math.sin(p)*n*48-n*(1-n)*(200+j*12),4*(1-n),'#fff8e1')
  }
  if(side&&good(d)&&age>.68&&r1/9.6+20>d){
   const mx=(old.x+target.x)*4.8,my=(old.y+target.y)*3;
   if(!ring){ring=true;g.sound.tone(881,1234,.238,.039,.012);g.sound.tone(1318,1467,.368,.026,.114);set('碰到啦！')}
   ctx.save();ctx.globalCompositeOperation='lighter';
   const glow=ctx.createRadialGradient(mx,my,0,mx,my,94);
   glow.addColorStop(0,'rgba(255,219,94,.89)');glow.addColorStop(1,'rgba(255,184,69,0)');spot(mx,my,94,glow);
   for(let j=0;j<26;j++){const n=((age+j*.067)*.835)%1,angle=j*2.43;spot(mx+Math.cos(angle)*n*136,my+Math.sin(angle)*n*112-22*n,4.2*(1-n),'#ffde80')}
   ctx.restore()
  }
  if(age>(side?1.91:1.43)&&!done){
   if(side&&!good(d)){set(d<6?'两颗落在了一起，再分开一点。':'没碰到。点金圈旁边，再来一次。');casting=0;cast.disabled=false;return}
   done=true;complete(target).then(()=>{if(active()){done=false;casting=0;cast.disabled=false}})
  }
 }
 g.duoKeys7=e=>{
  const delta={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[e.code];
  if(delta){e.preventDefault();mark((target?.x??50)+delta[0],(target?.y??50)+delta[1]);return true}
  if(e.code==='KeyE'){e.preventDefault();if(!e.repeat){if(!target)mark(50,50);else toss()}return true}return false
 };
 caption();anim=requestAnimationFrame(draw);clean(()=>cancelAnimationFrame(anim))
}

// Portraits use the courtyard and pavilion cameras in duo-scene.js. For the
// panorama renderer the same shots are projected ahead of time, one aisle per side.
const portraitRoot7='a/walk7/portraits/';
function roomActors7(r){
 return r.place==='balcony'&&r.a?.x===1?[r.wear[1],r.wear[0]]:r.wear
}
function pairKinds7(r,alt=false){
 return r.place==='balcony'?(alt?['up','down']:['waveUp','waveDown']):[r.place==='pavilion'?'bench':'lake']
}
function recordFrame7(g,r,k,t=3,animate=false){
 let ids=roomActors7(r);
 if(k==='up'||k==='waveUp')ids=[ids[0]];
 if(k==='down'||k==='waveDown')ids=[ids[1]];
 return reunionFrame7(g,k,r.sky,ids,[r.a,r.b],t,animate)
}
async function getPlate7(g,r,k,active){
 const wide=!['lake','bench'].includes(k),ids=roomActors7(r);
 if(!g.lightMode&&g.r?.gl&&!g.r.gl.isContextLost()&&!g.weak){
  try{
   await (g.r.students||new Students(g.r)).ensure(ids);
   if(!active())return null;
   return g.drawMemory(recordFrame7(g,r,k),1080,wide?720:1266,g.touch?1:4)
  }catch{ /* Fall back to a pre-rendered plate at this exact spot. */ }
 }
 if(!active())return null;
 if(wide)return picOf(portraitRoot7+k+'-'+r.sky+'-'+ids[Number(k==='down'||k==='waveDown')]+'.webp?v=8');
 const key=k==='bench'?k+r.a.x:k;
 const [a,b]=await Promise.all(ids.map((id,i)=>picOf(portraitRoot7+key+(i?'-R':'-L')+'-'+r.sky+'-'+id+'.webp?v=8')));
 const c=canvasOf(a.width+b.width,a.height),ctx=c.getContext('2d');ctx.drawImage(a,0,0);ctx.drawImage(b,a.width,0);return c
}
async function duoPicture7(g,r,alt,active){
 const shots=[];
 for(const k of pairKinds7(r,alt)){
  const image=await getPlate7(g,r,k,active);if(!active()||!image)return null;
  shots.push(image)
 }
 if(g.navy?.decode)await g.navy.decode().catch(()=>{});
 const wide=shots.length===2,edge=37,w=1080,h=wide?720:1266;
 const canvas=canvasOf(1154,h*shots.length+(wide?14:0)+edge+146),ctx=canvas.getContext('2d');
 ctx.fillStyle='#fffdf5';ctx.fillRect(0,0,canvas.width,canvas.height);
 shots.forEach((shot,i)=>ctx.drawImage(shot,edge,edge+i*(h+14),w,h));
 const y=canvas.height-75;
 if(g.navy?.naturalWidth)ctx.drawImage(g.navy,37,y-46,282,92);
 else{ctx.fillStyle='#183449';writeLabel(ctx,'情系华一',45,y,290,58,typeSong,650)}
 ctx.fillStyle='#213e4b';
 const title={balcony:'一号楼三楼　×　红「華」广场',boya:'博雅湖　·　水纹相遇',pavilion:'知行亭　·　并肩'}[r.place];
 writeLabel(ctx,title,1115,y-18,725,36,typeSong,600,'right');
 ctx.fillStyle='#647781';
 writeLabel(ctx,'华中师范大学第一附属中学     /     '+PRESETS[r.sky].label,1115,y+31,735,23,typeSans,500,'right');
 ctx.fillStyle='#ac3f2b';ctx.fillRect(335,y-32,3,62);
 return canvas.toDataURL('image/jpeg',.95)
}
const shortFrame7=()=>new Promise(resolve=>requestAnimationFrame(resolve));
async function duetPlayback7(g,r,cv,live){
 const kinds=pairKinds7(r),two=kinds.length===2;
 if(g.lowMotion||g.lightMode||!g.r?.gl||g.r.gl.isContextLost()||!cv||!live())return;
 const rend=g.r;
 try{await (rend.students||new Students(rend)).ensure(r.wear)}catch{return}
 if(!live())return;
 const w=g.touch||g.weak?420:588,h=two?Math.round(w*2/3):Math.round(w*1.172);
 const old=[rend.canvas.width,rend.canvas.height,rend.fast,rend.smooth];
 const one=canvasOf(w,h);cv.width=w;cv.height=h;
 const ctx=cv.getContext('2d');
 let restored=false;
 const restore=()=>{if(restored)return;restored=true;
  try{rend.fast=old[2];rend.smooth=old[3];rend.size(old[0],old[1]);if(g.frame?.cam)rend.draw(g.frame)}catch{}g.fresh=true
 };
 const hook=g.exitSheet7;
 g.exitSheet7=()=>{restore();hook?.()};
 try{
  rend.fast=0;rend.smooth=false;
  const first=performance.now();let stamp=-1,idx=-1;
  while(live()&&!restored&&!document.hidden){
   const now=performance.now(),t=(now-first)*.001;if(t>(two?2.15:2.08))break;
   if(now-stamp>=1000/(g.weak?10:20)){
    stamp=now;
    const i=two&&t>1.05?1:0,phase=t-i*1.05;
    if(i!==idx&&two){idx=i;g.sound.tone(594+i*98,764+i*144,.135,.038,.018)}
    const frame=recordFrame7(g,r,kinds[i],phase,true);
    rend.expose(one.getContext('2d'),frame,w,h,1);ctx.drawImage(one,0,0);
    cv.hidden=false
   }
   await shortFrame7()
  }
 }catch{}finally{restore();if(g.exitSheet7&&live())g.exitSheet7=hook}
}
function duoCelebrate7(g,r,replay=true,alt=false){
 const wave=r.place==='balcony',title=wave?'这次，看见你了。':r.place==='boya'?'两圈水纹碰到了。':'旁边是你。';
 const acts=r.local?'':rule('移除本机记录','removeDuo7','');
 onPaper(g,'duoPrint7','<div class="finalDuo7"><h2 id="panelTitle">'+title+'</h2><div class="duoPrintWindow7"><canvas id="replay7" hidden></canvas><img id="twoShot7" alt="我们在华一的合照" hidden><p class="rowHint" id="wash7">正在洗合照…</p></div>'+
 '<div class="printTools7"><button id="playAgain7" hidden>再看一次</button>'+(wave?'<button id="anotherSide7">'+(alt?'看正面':'看背影')+'</button>':'')+
 '<button id="doAgain7">再拍一回</button></div><button class="inkButton" id="keepDuo7" disabled>保存合照</button>'+(r.relay?'<button class="quietBtn" id="sendHome7">把合照寄回去</button>':'')+'<button class="quietBtn" id="leaveDuo7">继续逛逛</button>'+
 (acts?'<details><summary>管理记录</summary>'+acts+'</details>':'')+'</div>');
 const pic=el('twoShot7'),cv=el('replay7'),pending=el('wash7'),save=el('keepDuo7');
 const live=()=>pic.isConnected;
 let url,painting=false;
 const show=async(anim=false)=>{
  if(painting||!live())return;painting=true;
  const play=el('playAgain7');
  play.disabled=save.disabled=true;
  try{
   if(anim&&!g.lightMode&&!g.lowMotion){
    pic.hidden=true;pending.hidden=true;await duetPlayback7(g,r,cv,live);
    if(!live())return;
    play.hidden=false
   }
   if(cv.hidden&&!url)pending.hidden=false;
   if(!url)url=await duoPicture7(g,r,alt,live);
   if(!url||!live())return;
   pic.src=url;
   if(pic.decode)await pic.decode().catch(()=>{});
   if(!live())return;
   pic.hidden=false;pending.hidden=cv.hidden=true;save.disabled=false;
   if(anim)g.sound.shutter()
  }catch{
   if(!live())return;
   cv.hidden=true;pending.hidden=false;pending.textContent='照片还没洗好，点这里重试。';pending.onclick=()=>show(false)
  }finally{painting=false;play.disabled=false}
 };
 press('playAgain7',()=>show(true));
 press('anotherSide7',()=>duoCelebrate7(g,r,false,!alt));
 press('keepDuo7',()=>{if(url)savePaperFace(g,url,'情系华一 · '+duoSites7[r.place].place+'合照.jpg',()=>duoCelebrate7(g,r,false,alt))});
 press('sendHome7',()=>pairInvite7(g,r,()=>duoCelebrate7(g,r,false,alt)));
 press('leaveDuo7',()=>closeSheet(g));
 press('doAgain7',()=>g.duoHere7(r.place,true));press('removeDuo7',()=>g.eraseRoom7(r));
 show(replay)
}

// Only coordinates inside this game are recorded. A teleport or free flight breaks the line.
function tidyRoute7(arr){
 const out=[];if(Array.isArray(arr))for(const p of arr.slice(-2400)){
  if(p===null){if(out.length&&out.at(-1))out.push(null);continue}
  if(Array.isArray(p)&&p.length===3&&p.every(n=>Number.isFinite(n)&&Math.abs(n)<=900))out.push(p.map(n=>Math.round(n*10)/10))
 }
 return out
}
function normalPhoto7(rec){
 if(!rec||!campusCodes.includes(rec.id)||!wearIDs.includes(rec.wear)||![0,1,2,3].includes(rec.sky)||!Number.isSafeInteger(rec.ts)||rec.ts<1||rec.ts>8640000000000000)return null;
 return {id:rec.id,key:rec.id==='red'&&rec.key==='hua'?'hua':CAMPUS_STOPS[rec.id].key,wear:rec.wear,sky:rec.sky,side:rec.side===-1?-1:1,ts:rec.ts}
}
function smallLink7(kind,content){
 const url=new URL('./',location.href);
 url.searchParams.set(kind,content);return url.href
}
function invitePaper7(g,title,url,tip,back){
 const relay=url.includes('#shot='),c=inviteCode(url,relay?630:642);
 onPaper(g,'returnSlip7','<h2 id="panelTitle">'+safeText(title)+'</h2><img id="returnQR7" alt="邀请二维码"><p class="rowHint">'+safeText(tip)+'</p><textarea rows="2" id="inviteText7" readonly aria-label="邀请链接"></textarea><p id="copied7" role="status"></p><button id="inviteCopy7" class="inkButton">复制邀请链接</button><button id="inviteBack7" class="quietBtn">返回</button>');
 el('returnQR7').classList.toggle('shot7',relay);el('returnQR7').src=c.toDataURL('image/png');
 const box=el('inviteText7'),notice=el('copied7');box.value=url;box.onclick=()=>box.select();
 press('inviteCopy7',async()=>{
  const ok=await copyURL(url);if(!box.isConnected)return;
  if(!ok){box.focus();box.select()}
  notice.textContent=ok?'已复制，可以粘贴到微信了。':'请长按上方的链接复制。'
 });
 press('inviteBack7',back||(()=>closeSheet(g)))
}
function encodeMemory7(payload){
 const bytes=new TextEncoder().encode(JSON.stringify(payload));
 return btoa(String.fromCharCode(...bytes)).replaceAll('/','_').replaceAll('+','-').replace(/=+$/,'')
}
function parseMemory7(raw){
 try{
  if(!raw||raw.length>640||!/^[a-z0-9_-]+$/i.test(raw))return null;
  const bytes=Uint8Array.from(atob(raw.replaceAll('_','/').replaceAll('-','+')),c=>c.charCodeAt(0));
  return window.HYMemories?.parse(new TextDecoder().decode(bytes))
 }catch{return null}
}
const extraGames7={
 pillar:['知行亭的谜','读一读柱子上的字','pavilion'],
 weather:['晴天和雪天','把两半校园拼在一起','boya'],
 ticket:['这一趟走了多远','回放足迹，留一张车票','avenue'],
 ear:['听三秒，猜地点','篮球、食堂，还是湖边？','field'],
 market:['班级义卖','和同学换一件旧物','lunch']
};
Object.assign(Campus.prototype,{
 loadTrail7(){
  if(!this.path7)this.path7=tidyRoute7(readLocal('steps7',[]));
  if(this.lightMode&&!this.entered&&this.path7.length===0)this.path7.push([-.94,-124.516,.15]);
  this.breakTrail7()
 },
 recordPath7(){
  if(!this.walker||this.welcome||this.guide||this.walker.fly||this.page!=='play')return;
  const now=performance.now();
  if(now-(this.trackTick7||0)<165)return;
  this.trackTick7=now;
  if(!this.path7)this.loadTrail7();
  const list=this.path7,last=list.at(-1),p=this.walker.p;
  if(!p||!Number.isFinite(p[2]))return;
  const pos=Array.from(p,n=>Math.round(n*10)/10);
  if(this.currentPlay7&&!this.running7&&this.currentPlay7.goBack)return;
  if(last){
   const stride=Math.hypot(last[0]-p[0],last[1]-p[1],last[2]-p[2]);
   if(stride<.92)return;
   if(stride>22||this.lightMode&&!this.running7)list.push(null)
  }
  list.push(pos);if(list.length>2400)list.splice(0,160);
  this.dirty7=true;if(now-(this.pathWrite7||0)>4400)this.keepTrail7()
 },
 breakTrail7(){if(this.path7?.at(-1)){this.path7.push(null);this.dirty7=true}},
 keepTrail7(){if(!this.path7||!this.dirty7)return;this.pathWrite7=performance.now();this.dirty7=!writeLocal('steps7',this.path7)},
 invited7(){
  const q=new URLSearchParams(location.search),a=q.get('duo');
  this.duoQuery7=null;
  this.shotMail7=new URLSearchParams(location.hash.slice(1)).get('shot')?.slice(0,200)||'';
  if(this.shotMail7)this.duoQuery7='card';
  this.incoming7=q.get('memory')?.slice(0,641)||'';
  this.card7=parseCard7(q.get('card'));
  this.inviteDone7=false
 },
 handleInvite7(){
  if(!this.entered||this.inviteDone7||(!this.duoQuery7&&!this.incoming7&&!this.card7))return false;
  this.inviteDone7=true;
  if(this.shotMail7){receiveFrame7(this,this.shotMail7);return true}
  if(this.card7){this.offerCard7(this.card7);return true}
  let t=0;
  const receive=()=>{
   if(!window.HYMemories&&t++<20){setTimeout(receive,145);return}
   const inv=parseMemory7(this.incoming7);
   if(this.page!=='play')return;
   if(!inv||!extraGames7[inv.kind]){this.hint('邀请没有打开，可以从「更多」进校园拾趣。',5300);return}
   this.savedInvite7=inv;if(this.panel)return;
   const [title,sub,k]=extraGames7[inv.kind];
   onPaper(this,'answer7','<h2 id="panelTitle">同学邀你玩「'+title+'」</h2><img src="a/k/'+k+'.webp" class="blankShot" alt=""><p class="rowHint">'+sub+'。也可以稍后从「校园拾趣」打开。</p><button id="answerNow7" class="inkButton">接下一棒</button><button id="doLater7" class="quietBtn">先逛逛</button>');
   press('answerNow7',()=>this.playMemory7(inv.kind,inv));press('doLater7',()=>closeSheet(this))
  };
  receive();return true
 },
 postcards7(){
  if(!this.entered){if(this.panel)closeSheet(this);this.promptDoor();return}
  const old=readLocal('pastime7',{})||{};
  const extra=this.savedInvite7;
  onPaper(this,'pastime7','<h2 id="panelTitle">校园拾趣</h2>'+(extra?rule('同学的邀请','pickInvite7',extraGames7[extra.kind][0]):'')+
   '<div class="fiveGames7">'+Object.entries(extraGames7).map(([id,[name,desc,k]])=>'<button data-memory7="'+id+'"><img alt="" src="a/k/'+k+'.webp"><span><b>'+name+'</b><small>'+desc+'</small></span>'+(old[id]?ui7.check:'<em>›</em>')+'</button>').join('')+'</div>');
  press('pickInvite7',()=>this.playMemory7(extra.kind,extra));eventsFor('[data-memory7]',b=>this.playMemory7(b.dataset.memory7))
 },
 playMemory7(kind,payload=null){
  if(!this.entered||!extraGames7[kind])return;
  if(kind==='ticket'&&!hasLine7(this.path7)){visitCard7(this);return}
  if(!window.HYMemories){
   onPaper(this,'empty7','<h2 id="panelTitle">游戏素材还在路上</h2><button id="reloadPast7" class="inkButton">重新载入</button>');
   press('reloadPast7',()=>{const s=document.createElement('script');s.src='memories.js';s.onload=()=>{if(this.panel==='empty7')this.playMemory7(kind,payload)};s.onerror=()=>this.message('连接不稳定，稍后再试试。');document.head.appendChild(s)});return
  }
  if(this.panel)closeSheet(this);this.clearFeedback();this.hideHelp7();this.input.clear(true);
  const ret=()=>{this.fresh=true;this.input.clear();if(this.panel==='memories7')this.panel='';this.keepHUD();el('walkUI').inert=false;
   if(this.boyaFound7){this.boyaFound7=false;this.boyaPing7=performance.now()+5000;this.hint('答对了！小地图上亮起的是知行亭和博雅湖。',3100)}
  };
  this.panel='memories7';el('walkUI').inert=true;
  const saved=this.path7?.slice()||[];
  const shown=HYMemories.open(kind,{place:this.key==='gate'?'gate':this.here7==='balcony'?'balcony':'boya',
   track:saved,payload,onClose:ret,
   onComplete:(what,meta)=>{const a=readLocal('pastime7',{});writeLocal('pastime7',{...a,[what]:true});this.sound.fx('灯',.28);
    if(what==='pillar')this.boyaFound7=true
   },
   invite:(data,title)=>{
    const p=HYMemories.parse(data);if(!p)return;
    const url=smallLink7('memory',encodeMemory7(p));
    HYMemories.close();ret();
    invitePaper7(this,title||extraGames7[p.kind][0],url,'扫码或复制链接。只分享这次的题目和选择，走过的路留在本机。',()=>this.playMemory7(p.kind,p))
   }
  });
  if(!shown){ret();this.hint('这份邀请没能打开。再从「校园拾趣」试一次。')}
 },
 archiveShot7(r){
  const a=normalPhoto7(r);if(!a)return;
  const old=this.older7();
  if(!old.some(o=>o.id===a.id&&o.ts===a.ts))old.unshift(a);
  writeLocal('negatives7',old.slice(0,96))
 },
 older7(){const a=readLocal('negatives7',[]);return Array.isArray(a)?a.slice(0,96).map(normalPhoto7).filter(Boolean):[]},
 transfer7(){
  const total=Object.keys(this.photos).length;
  onPaper(this,'transfer7','<h2 id="panelTitle">返校记录</h2><p class="rowHint">这部设备有 '+total+' 处打卡。换设备也能接着走。带上照片记录、校服、足迹、收集的声音和飞行成绩，到那边还能重新洗照片。明信片草稿和接力卡留在本机。</p>'+
   '<button id="bring7" class="inkButton">导出记录</button><button id="chooseBackup7" class="quietBtn">从文件导入</button><input id="import7" hidden type="file" accept=".json,application/json"><details id="textRestore7"><summary>在微信里用文字转移</summary><p>复制旧手机上的记录，粘贴到新手机的方框里。</p><textarea id="paste7" maxlength="260000" aria-label="记录内容" placeholder="把记录粘贴在这里"></textarea><div class="two7"><button id="copyBackup7">复制本机记录</button><button id="loadPasted7">检查后导入</button></div></details><p class="rowHint" id="transferNote7" role="status"></p>');
  const data=()=>JSON.stringify({game:'情系华一',ver:7,photos:Object.values(this.photos).map(normalPhoto7).filter(Boolean),past:this.older7(),wear:canonical8(this.wear),sound:audioFile8(this),track:tidyRoute7(this.path7)});
  const msg=el('transferNote7');
  press('bring7',()=>{
   const url=URL.createObjectURL(new Blob([data()],{type:'application/json'}));goDownload(url,'情系华一-返校记录.json');setTimeout(()=>URL.revokeObjectURL(url),45000);
   msg.textContent='如果没有下载，可以用下方的文字转移。'
  });
  press('copyBackup7',async()=>{const box=el('paste7');box.value=data();const ok=await copyURL(box.value);if(!ok){box.focus();box.select()}msg.textContent=ok?'已复制到剪贴板。':'请长按方框里的文字，全选并复制。'});
  const ingest=s=>{
   try{
    if(!s||s.length>260000)throw Error();
    const a=JSON.parse(s);
    if(a?.game!=='情系华一'||a.ver!==7||!Array.isArray(a.photos)||a.photos.length>7||!wearIDs.includes(a.wear)||!Array.isArray(a.past)||a.past.length>96||!Array.isArray(a.track)||a.track.length>2400)throw Error();
    const snaps=a.photos.map(normalPhoto7),past=a.past.map(normalPhoto7),route=tidyRoute7(a.track);
    if(snaps.some(x=>!x)||past.some(x=>!x)||new Set(snaps.map(r=>r.id)).size!==snaps.length)throw Error();
    const add=snaps.filter(x=>!this.photos[x.id]);
    onPaper(this,'transfer7','<h2 id="panelTitle">合并返校记录？</h2><p class="rowHint">文件里有 '+snaps.length+' 处打卡，将新增 '+add.length+' 处。同地点的原照保留，导入的照片放进旧照。足迹分段接上，声音会合并，每条航线保留更快的成绩。</p><label class="coatAgree7"><input id="wearBackup7" type="checkbox">同时换上'+grade7(canonical8(a.wear))+'</label><button id="doMerge7" class="inkButton">确认合并</button><button id="cancelMerge7" class="quietBtn">取消</button>');
    press('cancelMerge7',()=>this.transfer7());press('doMerge7',()=>{
     for(const r of [...past,...snaps]){const ex=this.photos[r.id];if(!ex&&snaps.includes(r)){this.photos[r.id]=r;this.stamps.add(r.id)}else if(!ex||ex.ts!==r.ts)this.archiveShot7(r)}
     const existing=this.path7||[];this.path7=tidyRoute7([...route,...(existing.length?[null,...existing]:[])]);this.breakTrail7();this.dirty7=true;this.keepTrail7();
     importAudio8(this,a.sound);
     if(el('wearBackup7').checked){this.wear=this.lastLook=canonical8(a.wear);if(!this.lightMode){this.dressed=false;this.ensureClass()}}
     preservePhotos(this);this.updateCount();this.saveHere();this.aim7=placeFor(this);closeSheet(this);this.hint('已合并。点「更多」查看返校照。',3000)
    })
   }catch{msg.textContent='这份记录读不出来。请选择由游戏导出的原文件，或粘贴完整文字。'}
  };
  press('loadPasted7',()=>ingest(el('paste7').value));
  press('chooseBackup7',()=>el('import7').click());
  el('import7').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;
   if(f.size>510000){msg.textContent='请选游戏导出的记录文件。';return}
   try{const txt=await f.text();if(msg.isConnected)ingest(txt)}catch{msg.textContent='文件没能打开，请重试。'}e.target.value=''
  }
 }
});

// Discrete panorama stops form a visit ticket. The mileage ticket needs a
// continuous walking path and never infers distance between jumps.
function hasLine7(arr=[]){
 let n=0,prev;
 for(const p of arr){
  if(prev&&p){const d=V.len(V.sub(prev,p));if(d<22)n+=d;if(n>=1)return true}
  prev=p
 }
 return false
}
function visitedPlaces7(g){
 const stops=[];
 for(const point of g.path7||[]){
  if(!point)continue;
  let best=null,dist=1e9;
  for(const item of g.world.spots){
   if(item.fly||!SIMPLE_TOUR.spots[item.key])continue;
   const d=Math.hypot(item.p[0]-point[0],item.p[1]-point[1],item.p[2]-HEAD-point[2]);
   if(d<dist){dist=d;best=item}
  }
  if(best&&dist<20&&stops.at(-1)?.key!==best.key)stops.push(best)
 }
 if(!stops.length)stops.push(g.world.spot.gate);
 if(g.world.spot[g.key]&&!g.walker.fly&&stops.at(-1).key!==g.key)stops.push(g.world.spot[g.key]);
 return stops.slice(-80)
}
function visitCard7(g){
 const path=visitedPlaces7(g),n=path.length;
 const label=k=>niceName(k.key,g.world);
 const opts=path.map((o,i)=>'<option value="'+i+'">'+(i+1)+'. '+safeText(label(o))+'</option>').join('');
 onPaper(g,'visitTicket7','<h2 id="panelTitle">今天去过的地方</h2><canvas id="printRoute7" width="1480" height="1000" aria-label="你在校园里到过的地点"></canvas>'+
  '<div class="scrub7"><button id="playRoute7">回放</button><input type="range" aria-label="回放进度" id="slider7" min="0" max="'+(n-1)+'" value="'+(n-1)+'"><span id="pageTicket7" aria-live="polite"></span></div>'+
  '<div class="range7"><label>从<select id="lowRoute7">'+opts+'</select></label><label>到<select id="highRoute7">'+opts+'</select></label></div><p class="rowHint">这张票按到达顺序记下地点，跳转不算步行里程。</p><button id="saveRoute7" class="inkButton">保存纪念票</button>');
 const c=el('printRoute7'),ctx=c.getContext('2d'),slide=el('slider7'),prev=el('lowRoute7'),next=el('highRoute7');
 const meter=el('pageTicket7'),play=el('playRoute7'),save=el('saveRoute7');save.disabled=true;
 let first=0,last=n-1,i=last,loop=0,bg=null,tok=0;
 next.value=String(last);
 const imageCache=new Map();
 const update=()=>{
  const j=i,token=++tok,o=path[j];slide.value=String(i);meter.textContent=(i-first+1)+' / '+(last-first+1);save.disabled=true;
  if(!bg||!c.isConnected)return;
  const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
  const headline=(text,x,y,width,px,bold=500,align='left')=>writeLabel(ctx,text,x,y,width,px,typeSong,bold,align);
  rect(0,0,1480,1000,'#fffcf3');
  rect(0,0,1480,15,'#173b46');ctx.fillStyle='#193848';
  if(g.navy?.naturalWidth)ctx.drawImage(g.navy,49,45,281,92);else headline('情系华一',49,94,270,52);
  headline('返校纪念票',1430,95,615,47,600,'right');
  ctx.save();ctx.beginPath();ctx.rect(54,180,891,675);ctx.clip();
  ctx.drawImage(bg,54,180,891,675);rect(54,180,891,675,'#fbf5ee45');
  for(let h=first;h<=j;h++){
   const p=path[h].p,x=54+(p[0]+299)*891/770,y=180+(308-p[1])*675/584;
   const dot=(size,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,size,0,2*PI);ctx.fill()};
   dot(h===j?22:12,'#fff9eb');dot(h===j?16:8,h===j?'#b44b2f':'#1b4759')
  }
  ctx.restore();ctx.fillStyle='#af482c';
  headline('第 '+(j-first+1)+' 站',1002,219,405,33,550);
  ctx.fillStyle='#193848';headline(label(o),1000,295,413,55,600);
  ctx.fillStyle='#62737b';headline('从 '+label(path[first]),1000,744,418,32);headline('到 '+label(path[last]),1000,811,418,32);
  rect(54,894,1372,2,'#c7d3ca');ctx.fillStyle='#486674';writeLabel(ctx,'汤逊湖校区　/　到访 '+(last-first+1)+' 站',54,942,720,32,typeSans);
  writeLabel(ctx,'布局参考 © OpenStreetMap contributors',1420,942,602,23,typeSans,400,'right');
  if(!imageCache.has(o.key))imageCache.set(o.key,picOf('a/k/'+o.key+'.webp').catch(()=>null));
  imageCache.get(o.key).then(img=>{
   if(!c.isConnected||token!==tok)return;
   if(img){const s=Math.max(417/img.width,300/img.height),w=417/s,h=300/s;ctx.drawImage(img,(img.width-w)/2,(img.height-h)/2,w,h,1000,369,417,300)}
   save.disabled=false
  })
 };
 const pause=()=>{clearInterval(loop);loop=0;play.textContent='回放'};
 const change=e=>{
  pause();first=+prev.value;last=+next.value;
  if(first>last){if(e.target===prev)last=first;else first=last}
  prev.value=String(first);next.value=String(last);slide.min=String(first);slide.max=String(last);i=last;update()
 };
 prev.onchange=next.onchange=change;
 slide.oninput=()=>{pause();i=+slide.value;update()};
 play.onclick=()=>{
  if(loop){pause();return}
  if(i===last)i=first;update();play.textContent='暂停';
  loop=setInterval(()=>{if(i>=last){pause();return}i++;update();if(i===last)pause()},935)
 };
 save.onclick=()=>{
  pause();
  writeLocal('pastime7',{...readLocal('pastime7',{}),ticket:true});
  savePaperFace(g,c.toDataURL('image/jpeg',.957),'情系华一 · 返校纪念票.jpg',()=>visitCard7(g))
 };
 g.exitSheet7=pause;update();
 const load=()=>picOf('a/map.webp').then(im=>{if(c.isConnected){bg=im;save.textContent='保存纪念票';update()}}).catch(()=>{if(c.isConnected){save.disabled=false;save.textContent='地图没打开，点此重试';save.addEventListener('click',e=>{e.stopImmediatePropagation();e.preventDefault();save.disabled=true;load()},{once:true,capture:true})}});
 load()
}

function localStop7(g){
 if(!g.entered||g.walker.fly||g.guide)return null;
 if(g.lightMode)return (['west','behind','hua'].includes(g.key)?null:sameSpot(g.key))||null;
 const [x,y,z]=g.walker.p;
 if(x>45&&x<83&&y>43.2&&y<46.99&&Math.abs(z-7.56)<1.55)return 'red';
 if(x>51&&x<78&&y>46.99&&y<55.4&&Math.abs(z-7.56)<1.6)return 'bell';
 if(x>-147.45&&x< -138&&y>55&&y<70&&z<1.45)return 'ripple';
 if(x>-168.74&&x< -160.9&&y>67&&y<78&&z<1.45)return 'seat';
 for(const id of ['meal','race','night']){
  const s=g.world.spot[CAMPUS_STOPS[id].key];
  if(dist2(g.walker.p,s.p)<({meal:10,race:18,night:16})[id]&&Math.abs(s.p[2]-HEAD-z)<2.2)return id
 }
 if(['meal','night','race'].includes(g.cue?.id))return g.cue.id;
 return null
}
const signs7={red:'对旧照',seat:'挑座位',ripple:'拿石子',bell:'找课桌',race:'选跑道',meal:'去窗口',night:'找灯光'};
Object.assign(Campus.prototype,{
 syncHUD(){
  this.updateCount();if(!this.entered&&el('place').textContent!=='南门外')el('place').textContent='南门外';JourneyAtlas.tick(this);
  if(!this.panel)this.recordPath7?.();
  this.stageStairs7();
  const act=el('act'),pair=el('together7'),fun=el('keepsakeHere7');
  if(!this.entered||this.welcome||this.clean||this.guide||this.walker.fly||this.currentPlay7){
   this.hideStation();pair.hidden=fun.hidden=act.hidden=true;
   if(!this.entered)this.doorHUD7();
   if(this.currentPlay7)this.paintPlay7?.();this.hintNext7();return
  }
  const k=this.key,a=localStop7(this);
  const square=['hua','behind'].includes(k)&&(this.lightMode||dist2(this.walker.p,[0,0])<32);
  this.cue=a?{id:a,p:[...this.walker.p],balcony:a==='red',at:this.locationName}:null;
  this.here7=a==='red'||square?'balcony':a==='ripple'?'boya':a==='seat'?'pavilion':'';
  this.extraHere7=a==='seat'||k==='couplet'?'pillar':a==='ripple'||a==='red'||k==='gate'?'weather':a==='meal'?'market':k==='avenue'?'ear':'';
  if(this.feedbackActive){this.hideStation();pair.hidden=fun.hidden=act.hidden=true;this.hideHelp7();return}
  pair.hidden=!this.here7;fun.hidden=!this.extraHere7;
  if(!fun.hidden){
   const label=({pillar:'读楹联',weather:'晴雪拼图',ear:'猜声音',market:'逛义卖'})[this.extraHere7];
   if($('#keepsakeHere7 span').textContent!==label)iconText7('keepsakeHere7',this.extraHere7==='market'?ui7.booth:icon('seal'),label)
  }
  const stamped=this.stamps.has(a);
  this.slipFor=stamped?a:null;
  el('slipPin').hidden=!stamped;el('pairPin').hidden=a!=='seat';
  el('huaPin').hidden=true;el('nextStop').hidden=true;
  act.hidden=!a;
  if(a&&$('#act span').textContent!==signs7[a])$('#act span').textContent=signs7[a];
  this.hintNext7()
 },
 action(){
  if(this.panel||this.welcome||this.guide||this.clean)return;
  if(!this.entered){this.scanDoor7();return}
  if(this.currentPlay7){this.actionPlay7?.();return}
  const id=localStop7(this);if(!id)return;
  this.learn7('act'+id);this.startPlay7?.(id)
 },
 touchScene(e){
  if(this.panel||this.welcome||this.clean)return;
  if(this.currentPlay7){this.pressWorld7?.(e);return}
  if(!this.entered){if(doorAim7(this).close)this.scanDoor7();return}
  if(this.body||this.lightMode&&!this.firstPerson){const cue=this.cue;this.cue=null;
   try{if(this.lightMode)LIGHT_ACTIONS.touchScene.call(this,e);else HY7.touchScene.call(this,e)}finally{this.cue=cue}}
 }
});


// A public campus code is intentionally independent of a personal invite.
// Strip the entire query and hash, even if someone opened a reserved seat.
const openSchoolLink7=lite=>new URL(lite?'./?lite=1':'./',location.href).href;
const codeGlyph7='<svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 2h5v5H2zM13 2h5v5h-5zM2 13h5v5H2zM1 10h10V1m2 9h5v5m-8-2h4v5m-4-2v3m6-1h3"/></svg>';
async function welcomeCard7(g,lite){
 const c=canvasOf(1080,1476),p=c.getContext('2d');
 const addr=openSchoolLink7(lite),r={sky:0,wear:[0,5],a:{x:1}};
 const [campus,wave,pair]=await Promise.all([picOf('a/cover.jpg'),getPlate7({lightMode:true},r,'lake',()=>true),getPlate7({lightMode:true},{...r,sky:1},'bench',()=>true)]);
 const title=el('ink');if(title?.decode)await title.decode().catch(()=>{});
 p.fillStyle='#f9f7ed';p.fillRect(0,0,1080,1476);
 const cover=(im,x,y,w,h,ax=.5,ay=.5)=>{
  const sw=im.naturalWidth||im.width,sh=im.naturalHeight||im.height,scale=Math.max(w/sw,h/sh);
  p.drawImage(im,ax*(sw-w/scale),ay*(sh-h/scale),w/scale,h/scale,x,y,w,h)
 };
 cover(campus,32,32,1016,590,.55,.48);
 const t=p.createLinearGradient(32,30,510,400);t.addColorStop(0,'#101d3a9c');t.addColorStop(1,'#101d3a00');
 p.fillStyle=t;p.fillRect(32,32,1016,590);
 if(title?.naturalWidth)p.drawImage(title,70,78,390,128);
 cover(wave,32,634,502,462,.5,.38);cover(pair,546,634,502,462,.5,.53);
 p.fillStyle='#17354a';writeLabel(p,'回华一看看吧。',54,1200,625,76,typeSong,650);
 p.fillStyle='#566874';writeLabel(p,lite?'长按识码进校　/　轻量全景':'长按识码进校　/　自由走动',59,1292,645,34,typeSans,500);
 p.fillStyle='#b4422f';p.fillRect(60,1360,5,31);
 p.fillStyle='#566874';writeLabel(p,'设计者　21级22班张宇轩',84,1376,628,29,typeSans,500);
 p.drawImage(inviteCode(addr,320),728,1127);
 return c.toDataURL('image/png')
}
function classLink7(g,lite=false){
 const addr=openSchoolLink7(lite);
 onPaper(g,'classLink7','<h2 id="panelTitle">发给同学</h2><div class="whichCode7"><button id="gameCode7" aria-pressed="'+(!lite)+'">自由走动</button><button id="panoCode7" aria-pressed="'+lite+'">轻量全景</button></div><img id="gateCode7" alt="情系华一进校码"><div class="rowHint" id="classStatus7" role="status">这是进校码，班里的同学都能用。</div><textarea id="classAddr7" rows="2" aria-label="进校链接" readonly></textarea><div class="two7"><button id="saveFlyer7">存邀请图</button><button class="inkButton" id="copyClass7">复制链接</button></div><button id="goBackClass7" class="quietBtn">返回</button>');
 const qr=el('gateCode7'),save=el('saveFlyer7'),msg=el('classStatus7'),field=el('classAddr7');
 qr.src=inviteCode(addr,660).toDataURL('image/png');field.value=addr;field.onclick=()=>field.select();
 press('gameCode7',()=>{if(lite)classLink7(g,false)});
 press('panoCode7',()=>{if(!lite)classLink7(g,true)});
 press('goBackClass7',()=>rules7(g));
 press('copyClass7',async()=>{
  const ok=await copyURL(addr);
  if(!field.isConnected)return;
  if(!ok){field.focus();field.select()}
  msg.textContent=ok?'已复制，可以发到班群了。':'请长按链接，选中后复制。'
 });
 press('saveFlyer7',async()=>{
  save.disabled=true;save.textContent='正在排版…';
  let card;
  try{card=await welcomeCard7(g,lite)}catch{card=qr.src;msg.textContent='照片没载入，已改用进校码。'}
  if(!save.isConnected)return;
  save.disabled=false;save.textContent='存邀请图';
  savePaperFace(g,card,'情系华一·'+(lite?'轻量全景':'自由走动')+'.png',()=>classLink7(g,lite))
 })
}


// Canonical styles are also used by the legacy postcards. Room codes and old saves
// keep their original valid IDs until they are worn again.
function canonical8(id){
 if(id===2||id===6)return id|8;
 if(id===3)return 0;
 return [0,5,7,10,14].includes(id)?id:0
}
function wardrobe8(back=false,choose=null,wear=this.wear){
 let current=canonical8(wear),female=!!(current&4),lastGirl=current===7?7:5;
 const from=this.page,done=typeof choose==='function'?choose:null;
 const gender=switchControls7('sex7',[[0,'男生'],[4,'女生']],current&4);
 const art=id=>'a/portrait8/'+((id&3)===2?'winter':id===7?'today':'autumn')+'.webp';
 const coatText=id=>({0:'藏蓝袖 · 红白细条',5:'红袖 · 藏蓝细条',7:'藏蓝袖 · 红白细条',10:'藏青外套 · 红格帽里',14:'藏青外套 · 红格帽里'}[id]);
 const front=id=>id&4?.32:-.29;
 let yaw=front(current),aim=yaw,gesture=null,live=false,raf=0,last=-1,full=0,failed=false,token=0,ready=-1,stage=null;
 const expand=svg7('<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>');
 const bust=svg7('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>');
 const backlit=svg7('<path d="M4 6h4l1.7-2h4.6L16 6h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2"/><circle cx="12" cy="13" r="4"/>');
 onPaper(this,'wardrobe7','<div class="room7 room8"><div class="model7" id="fitting8">'+
  '<div id="lake8" class="lake8"><img id="lakePhoto8" alt="" draggable="false"></div>'+
  '<div id="turn8" hidden><div class="shadow8"></div><img id="fit7" alt="" draggable="false"><div id="actor8"></div></div>'+
  '<div class="dressTools8"><button id="body8">'+expand+'看全身</button><button id="zoom8" hidden></button><button id="rotate7" hidden>'+ui7.again+'转身</button></div></div>'+
  '<div class="choose7"><h2 id="panelTitle">'+(done?'选一套校服':'今天穿哪套？')+'</h2>'+gender+
  '<div id="garments7" role="group" aria-label="校服款式"></div><small id="outfitStatus" aria-live="polite"></small>'+
  '<button id="wearIt" class="inkButton">'+(done?'就这套':'穿这套')+'</button></div></div>');
 const view=el('fitting8'),shot=el('lakePhoto8'),fit=el('fit7'),dock=el('actor8'),body=el('turn8'),info=el('outfitStatus'),styles=el('garments7');
 const repaint=()=>{
  const role=grade7(current);
  view.dataset.who=current;view.classList.toggle('girl8',female);
  shot.alt='博雅湖边的'+role+' · 造型图';shot.src=art(current);
  view.style.setProperty('--lake8','url('+art(current)+')');
  const list=female?[5,7,14]:[0,10];
  if(styles.dataset.sex!==String(female)){
   styles.dataset.sex=String(female);styles.style.setProperty('--cuts',list.length);
   styles.innerHTML=list.map(id=>'<button data-style7="'+(id&8?10:id===7?3:0)+'" data-uniform="'+id+'" title="'+coatText(id)+'"><i class="lake8 '+(female?'forHer8':'')+'"><img src="'+art(id)+'" alt="" draggable="false"></i><span>'+uniform7(id)+'</span><b>'+ui7.check+'</b></button>').join('');
  }
  for(const x of styles.children)x.setAttribute('aria-pressed',String(+x.dataset.uniform===current));
  info.textContent=coatText(current);
  if(full)begin()
 };
 const fallback=()=>{
  const angle=Math.acos(Math.cos(yaw));
  const pick=angle>2.42?'0':angle>1.13?'wave':'front';
  const url=outfit7(current,pick);
  if(fit.dataset.cache!==url){fit.src=fit.dataset.cache=url;fit.alt=grade7(current)+' · '+(pick==='0'?'背面':pick==='wave'?'回头':'正面')}
  fit.hidden=false
 };
 const halt=()=>{
  cancelAnimationFrame(raf);raf=0
 };
 const tick=ms=>{
  raf=0;
  if(!live||!full||!view.isConnected||ready!==current)return;
  if(!gesture)yaw+=(aim-yaw)*Math.min(1,Math.max(.12,(ms-last)/102));
  if(Math.abs(yaw-aim)<.001)yaw=aim;
  if(!document.hidden&&(ms-last>(gesture||yaw!==aim?18:74)||last<0)){
   last=ms;
   const s=female?.938:1,h=Math.round(Math.min(1100,Math.max(360,view.clientHeight*Math.min(devicePixelRatio||1,2))));
   const w=Math.max(1,Math.round(h*view.clientWidth/Math.max(1,view.clientHeight))),x=w/h;
   const near=full===2,center=(near?1.414:.887)*s,extent=(near?Math.max(.778,.659/x):Math.max(2.005,.867/x))*s;
   const distance=(near?2.98:4.89)*s,t=this.lowMotion?1.652:ms/1000;
   const frame={cam:{p:[0,distance,center+(near?.058:.142)],at:[0,0,center],fixH:true,fov:360/Math.PI*Math.atan(x*.5*extent/distance)},time:t,sun:[.574,.646,.505],night:.083,snow:0};
   const twist=-.56*Math.sin(yaw)*Math.max(0,Math.cos(.44*Math.acos(Math.cos(yaw))));
   pose(frame,current,[0,0,0],yaw,{portrait:this.lowMotion,turn:twist,look:twist*.25,waiting:.43,grip:.995,gripSide:1,tuck:.86,eyes:twist*.6,swish:.097*Math.sin(t*.96),nod:-.028,smile:.831+.093*Math.sin(.75*t)});
   try{
    const canvas=stage.draw(frame,w,h);
    if(!dock.contains(canvas))dock.replaceChildren(canvas);
    fit.hidden=true;dock.hidden=false
   }catch(_){live=false;failed=true;dock.hidden=true;fallback();el('zoom8').hidden=true;return}
  }
  if(!this.lowMotion||yaw!==aim||gesture)request()
 };
 const request=()=>{if(!raf&&live)raf=requestAnimationFrame(tick)};
 const begin=async()=>{
  halt();live=false;last=-1;const order=++token;dock.hidden=true;
  fallback();info.textContent=coatText(current);body.classList.toggle('chest8',full===2);
  if(failed)return;
  try{
   stage=this.turnStage8??=new MiniStage();
   await stage.ensure([current]);
   if(order!==token||!view.isConnected||!full)return;
   live=true;ready=current;request()
  }catch(_){
   if(order!==token||!view.isConnected)return;
   failed=true;full=1;body.classList.remove('chest8');el('zoom8').hidden=true;fallback()
  }
 };
 const preview=mode=>{
  full=mode;
  body.hidden=!full;el('lake8').hidden=!!full;view.classList.toggle('turning8',!!full);
  el('body8').innerHTML=full?backlit+'湖边照':expand+'看全身';
  el('zoom8').hidden=!full||failed;el('zoom8').innerHTML=mode===1?bust+'近看':expand+'全身';
  el('rotate7').hidden=!full;info.textContent=coatText(current);
  if(mode)begin();else{token++;halt();live=false}
 };
 onTab7('sex7',s=>{
  female=!!s;
  if(current===5||current===7)lastGirl=current;
  current=(current&3)===2?(female?14:10):(female?lastGirl:0);
  if(!full)yaw=aim=front(current);repaint()
 });
 styles.onclick=e=>{const bt=e.target.closest('button[data-uniform]');if(!bt)return;
  current=+bt.dataset.uniform;if(current===7||current===5)lastGirl=current;repaint()
 };
 press('body8',()=>{yaw=aim=front(current);preview(full?0:1)});
 press('zoom8',()=>preview(full===1?2:1));
 press('rotate7',()=>{
  if(failed){aim=yaw=Math.abs(yaw)<1?1.61:yaw===1.61?Math.PI:front(current);fallback();return}
  aim+=Math.PI*.5;if(this.lowMotion)yaw=aim;request()
 });
 body.onpointerdown=e=>{
  if(gesture)return;e.preventDefault();body.setPointerCapture(e.pointerId);gesture={x:e.clientX,a:yaw,p:e.pointerId}
 };
 body.onpointermove=e=>{
  if(!gesture||gesture.p!==e.pointerId)return;
  aim=yaw=gesture.a+(e.clientX-gesture.x)*Math.PI*1.6/Math.max(60,view.clientWidth);
  if(failed)fallback();else request()
 };
 body.onlostpointercapture=body.onpointercancel=body.onpointerup=()=>{gesture=null};
 const resize=()=>{if(live){last=-1;request()}};window.addEventListener('resize',resize);
 this.exitSheet7=()=>{token++;halt();live=false;window.removeEventListener('resize',resize);dock.replaceChildren()};
 repaint();
 press('wearIt',async()=>{
  const id=current;if(done){done(id);return}
  const ok=el('wearIt');ok.disabled=true;ok.textContent='换装中…';
  if(this.r&&this.ready&&!this.firstPerson&&!this.lightMode){
   try{await (this.r.students||new Students(this.r)).ensure([id])}catch{if(ok.isConnected){ok.disabled=false;ok.textContent='再试一次';info.textContent='衣服还没载入。'}return}
  }
  if(!ok.isConnected)return;
  this.wear=id;this.lastLook=id;this.fresh=true;this.back={...this.back,wear:id};writeLocal('walk',this.back);
  if(this.ready&&!this.lightMode){this.dressed=false;this.ensureClass()}
  this.saveHere();closeSheet(this);
  if(back&&from==='play')menuSheet(this);
  else if(from==='play')this.hint(grade7(id),1800)
 })
}



// Walking routes use the same collision solver and elevations as the joystick.
const pathMeters8=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2]);
function segment8(nav,a,b,s=.128){
 const n=Math.max(1,Math.ceil(pathMeters8(a,b)/s)),p=a.slice();
 for(let i=1;i<=n;i++)if(!nav.try(p,a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,false))return false;
 return Math.abs(p[2]-b[2])<.137
}
function smoothRoad8(nav,arr){
 if(arr.length<3)return arr;
 const chain=[arr[0]];
 for(let i=0;i<arr.length-1;){
  let j=arr.length-1;
  for(;j>i+1;j--)if(segment8(nav,arr[i],arr[j],.084)&&segment8(nav,arr[j],arr[i],.084))break;
  i=j;chain.push(arr[j])
 }
 return chain
}
function findWalk8(nav,source,target,step=.95,limit=3500){
 if(segment8(nav,source,target))return [source,target];
 const scores=new Map(),heap=[],id=(i,j,z)=>i*1048576+j*256+Math.round(z*3);
 function push(rec){
  let i=heap.length;
  while(i){
   const up=(i-1)>>1;if(heap[up].f<=rec.f)break;
   heap[i]=heap[up];i=up
  }
  heap[i]=rec
 }
 function pop(){
  const rec=heap[0],tail=heap.pop();
  if(heap.length){
   let i=0;
   while(i*2+1<heap.length){
    let j=i*2+1;if(j+1<heap.length&&heap[j+1].f<heap[j].f)j++;
    if(tail.f<=heap[j].f)break;
    heap[i]=heap[j];i=j
   }
   heap[i]=tail
  }
  return rec
 }
 push({p:source,i:0,j:0,c:0,f:0});
 const moves=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
 while(heap.length&&limit-->0){
  const a=pop();
  if(a.c>scores.get(a.key))continue;
  const d=pathMeters8(a.p,target);
  if(d<step*4&&segment8(nav,a.p,target,.081)){
   const road=[target];for(let v=a;v;v=v.prev)road.push(v.p);
   return smoothRoad8(nav,road.reverse())
  }
  for(const [dx,dy]of moves){
   const i=a.i+dx,j=a.j+dy,x=source[0]+step*i,y=source[1]+step*j;
   const z=nav.height(x,y,a.p[2]);
   if(!Number.isFinite(z))continue;
   const key=id(i,j,z),cost=a.c+step*(dx*dy?Math.SQRT2:1);
   if(scores.has(key)&&scores.get(key)<=cost+.00001)continue;
   const next=[x,y,z];if(!segment8(nav,a.p,next))continue;
   const h=pathMeters8(next,target);
   scores.set(key,cost);
   push({key,p:next,i,j,c:cost,f:cost+h*1.077,prev:a})
  }
 }
 return null
}


const ROAD8={"nodes":{"hua":[1.5,-23.8,0.092],"behind":[-11.2,-10.68,0.092],"plaza":[5,58,0.092],"balcony":[57.178,44.765,7.564],"focus":[60.633,45.31,7.564],"east":[57.926,35.178,0.092],"stairs":[44.34,52.889,5.729],"class":[59.099,48.318,7.567],"west":[-52.045,45.293,11.204],"pool":[41.88,-7.71,0.092],"court":[-79.61,63.199,0.092],"science":[-2.117,106.234,0.092],"art":[1.061,160.58,0.092],"dial":[6.629,255.737,0.092],"pavilion":[-165.416,75.141,0.321],"couplet":[-164.437,62.977,0.092],"boya":[-141.67,63.69,0.174],"arch":[-174.8871,101.8094,0.605267145511954],"sail":[-156.492,38.512,0.334],"office":[-123.3032,157.5604,0.092],"library":[126.3185,134.5197,0.092],"earth":[-113.24,190.032,0.092],"gate":[-0.94,-124.516,0.092],"sign":[-11.846,-112.304,0.092],"avenue":[13.53,-79.624,0.092],"walkin":[11.546,-105.017,0.092],"field":[169.9232,135.4955,0.092],"stand":[180.0617,75.2889,4.951],"goal":[244.0204,85.0441,0.092],"ball":[82.4596,-58.7876,0.092],"gym":[196.3214,35.0358,0.092],"path":[122.8666,-70.7693,0.092],"meal":[272.7021,7.1674,0.092],"lunch":[299.23,4.6112,1.021],"dorm":[242.5485,-55.9966,0.092],"belts":[-45.5,40.327,0.092],"westgate":[-11.12,-105,0.092],"step":[45.44,40.365,0.092],"echo":[-87.15,34.21,0.092]},"edges":[["balcony","step",[[57.178,45.78,7.564],[46.649,45.78,7.564],[46.649,53.38,5.729],[44.351,53.38,5.729],[44.351,45.78,3.909],[46.649,45.78,3.909],[46.649,53.38,2.089],[44.351,53.38,2.089],[44.351,45.78,0.269],[45.44,45.78,0.269]]],["west","belts",[[-52.12,45.78,11.204],[-44.351,45.78,11.204],[-44.351,53.38,9.369],[-46.649,53.38,9.369],[-46.649,45.78,7.549],[-44.351,45.78,7.549],[-44.351,53.38,5.729],[-46.649,53.38,5.729],[-46.649,45.78,3.909],[-44.351,45.78,3.909],[-44.351,53.38,2.089],[-46.649,53.38,2.089],[-46.649,45.78,0.269],[-45.5,45.78,0.269]]],["balcony","class",[[57.178,45.669,7.564],[59.157,45.669,7.564],[59.157,48.363,7.567]]],["walkin","avenue",[]],["avenue","hua",[[11.385,-45.304,0.092],[10.67,-44.589,0.092],[7.095,-41.729,0.092],[4.95,-31.004,0.092]]],["east","hua",[[48.841,35.499,0.092],[31.74,33.284,0.092],[31.18,23.8,0.092],[34.351,6.298,0.092],[33.41,-8.209,0.092]]],["hua","echo",[[-25.4,-18.67,0.092],[-32.55,-0.08,0.092],[-33.784,15,0.092],[-35.183,35.344,0.092]]],["echo","boya",[[-88.808,33.914,0.092],[-89.523,34.629,0.092],[-93.334,35.366,0.092],[-110.91,35.048,0.092],[-126.64,55.783,0.092],[-126.95,57.299,0.092]]],["boya","arch",[[-135.421,66.217,0.174],[-131.637,95.45,0.092],[-157.73,102.97,0.092],[-161.057,102.856,0.092]]],["arch","couplet",[[-179.263,101.527,0.092],[-179.263,85.797,0.092],[-181.365,80.632,0.092],[-174.93,72.052,0.092],[-173.691,71.685,0.092]]],["couplet","pavilion",[]],["meal","lunch",[]],["stand","goal",[[182.9217,99.5989,0.092],[169.9232,135.4955,0.092]]],["plaza","science",[[4.285,93.75,0.092]]],["science","art",[[0.85,158.612,0.092]]],["balcony","focus",[]],["balcony","stairs",[[47.794,46.72,7.564],[46.23,50.239,6.74294],[46.23,52.194,5.73697],[45.839,52.585,5.729]]],["step","east",[]],["step","plaza",[]],["east","pool",[[35.326,28.398,0.092],[38.716,-2.112,0.092]]],["echo","belts",[[-48.73,38.73,0.092]]],["belts","plaza",[]],["belts","behind",[[-21.77,21.117,0.092],[-17.25,1.907,0.092]]],["behind","hua",[]],["behind","pool",[[10.27,-11.81,0.092]]],["echo","court",[[-104.1,44.38,0.092],[-105.23,52.29,0.092],[-104.1,55.68,0.092]]],["sail","echo",[[-167.792,35.122,0.092],[-172.312,29.472,0.092],[-171.182,21.562,0.092],[-166.662,17.042,0.092],[-140.672,11.392,0.092],[-133.892,13.652,0.092]]],["sail","boya",[[-175.702,54.332,0.092],[-176.832,100.662,0.092],[-161.012,101.792,0.092],[-144.062,90.492,0.092],[-139.542,83.712,0.092],[-135.022,73.542,0.092],[-136.152,71.282,0.174]]],["sail","couplet",[[-175.702,54.332,0.092],[-174.572,57.722,0.092],[-172.312,59.982,0.092]]],["sail","pavilion",[[-175.702,54.332,0.092],[-174.572,57.722,0.092],[-165.532,69.022,0.321]]],["sail","hua",[[-167.792,35.122,0.092],[-172.312,29.472,0.092],[-171.182,21.562,0.092],[-166.662,17.042,0.092],[-1.682,-22.508,0.092]]],["court","boya",[[-137.24,64.329,0.174]]],["plaza","behind",[[-15.34,-1.89,0.092]]],["plaza","east",[]],["gate","sign",[]],["sign","westgate",[]],["gate","walkin",[]],["westgate","avenue",[[4.7,-88.05,0.092],[6.96,-86.92,0.092],[11.48,-82.4,0.092]]],["walkin","westgate",[[9.286,-102.757,0.092],[-9.924,-102.757,0.092]]],["walkin","ball",[[12.676,-102.757,0.092],[46.576,-73.377,0.092]]],["pool","hua",[]],["pool","ball",[[80.3,-52.91,0.092]]],["hua","ball",[[78.34,-56.57,0.092]]],["ball","path",[]],["path","dorm",[[122.8666,-95.6293,0.092],[126.2566,-97.8893,0.092],[177.1066,-113.7093,0.092],[226.8266,-61.7293,0.092]]],["ball","gym",[[115.2296,-28.2776,0.092],[157.0396,13.5324,0.092],[159.2996,19.1824,0.092]]],["path","gym",[[144.3366,-28.9593,0.092],[159.0266,18.5007,0.092]]],["east","gym",[[89.566,34.048,0.092],[90.696,35.178,0.092]]],["meal","dorm",[]],["gym","meal",[]],["gym","stand",[[203.1014,49.7258,0.092]]],["gym","field",[[203.1014,49.7258,0.092]]],["field","goal",[]],["art","dial",[[56.431,195.61,0.092],[65.471,196.74,0.092],[66.601,222.73,0.092]]],["science","library",[[72.463,125.444,0.092],[116.533,129.964,0.092]]],["library","field",[[147.7885,140.1697,0.092],[156.8285,144.6897,0.092]]],["library","east",[[127.4485,114.1797,0.092],[118.4085,78.0197,0.092],[103.7185,44.1197,0.092],[100.3285,42.9897,0.092],[59.6485,35.0797,0.092]]],["library","art",[[100.3285,140.1697,0.092],[86.7685,151.4697,0.092],[69.8185,169.5497,0.092]]],["art","earth",[[-89.339,203.52,0.092],[-96.119,203.52,0.092],[-102.899,200.13,0.092]]],["art","office",[[-76.909,169.62,0.092]]],["office","earth",[]],["arch","office",[[-161.3271,104.0694,0.092],[-127.4271,147.0094,0.092]]],["science","office",[]],["court","science",[[-37.8,72.239,0.092]]],["court","office",[[-114.64,77.889,0.092],[-118.03,77.889,0.092],[-119.16,80.149,0.092],[-119.16,103.879,0.092],[-127.07,114.049,0.092]]],["arch","earth",[[-161.3271,104.0694,0.092]]],["east","science",[[43.236,46.478,0.269],[4.816,88.288,0.092],[4.816,92.808,0.092]]],["meal","goal",[]],["path","meal",[[144.3366,-28.9593,0.092],[159.0266,18.5007,0.092],[161.2866,19.6307,0.092]]],["avenue","ball",[[51.95,-71.714,0.092],[55.34,-69.454,0.092]]],["westgate","hua",[[-11.12,-45.11,0.092],[-5.47,-40.59,0.092],[-4.34,-30.42,0.092]]]]};

// A short hands-on entry, then a choice between an escort and wandering.
const freeIcon8=svg7('<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-2.6 6.4-6.4 2.6 2.6-6.4z"/>');
const hearIcon8=svg7('<path d="M3 12v1m4-6v11m5-15v18m5-15v12m4-8v4"/>');
const game8=Campus.prototype,prior8={};
for(const k of ['readyForReturn','teleport','syncHUD','home','startPlay7','turn','arrival','setupLite7','startDoor7','missionList','toBoats','view7','updateFlight','saveHere','setWeather','step','changeMode','no3D','showTask','setSound'])prior8[k]=game8[k];
const card8=(key,id,title,sub,icon8)=>'<button class="scene8" id="'+id+'"><img src="a/'+({bird:'portrait8/air',art:'portrait8/sound',hua:'portrait8/follow'}[key]||'k/'+key)+'.webp" alt=""><span><b>'+icon8+title+'</b><small>'+sub+'</small></span></button>';
Object.assign(game8,{
 readyForReturn(){
  this.pace8='free';this.miles8={};this.tourReady8=false;
  this.soundKeys8=new Set();
  this.resumeAir8=new URLSearchParams(location.search).has('soar');this.setupJump9();this.initAir8?.();this.initEar8?.();
  prior8.readyForReturn.call(this);

  this.prepareRoam8()
 },
 prepareRoam8(){
  if(this.tourReady8)return;
  this.tourReady8=true;el('openmap').title='校园探索 B';
  press('openmap',()=>{this.learn7('book');this.missionList()});
  press('fly8',()=>{this.learn7('fly');this.changeMode()});
  press('airGame8',()=>this.ringMenu8?.());
  press('hear8',()=>this.listenMenu8?.());
  document.addEventListener('keydown',e=>{
   if(e.metaKey||e.ctrlKey||e.altKey||e.repeat||e.isComposing||shouldType(e)||this.page!=='play'||this.panel||window.HYMemories?.active?.())return;
   if(this.currentPlay7)return;
   let handled=true;
   if(e.code==='KeyJ'&&this.entered)this.listenMenu8?.();
   else if(e.code==='KeyF'&&this.entered)this.ringMenu8?.();
   else if(e.code==='KeyK'&&this.escort8){
    this.escort8.paused=!this.escort8.paused;this.paintRoad8(true)
   }else if(e.code==='Escape'&&this.escort8){this.leaveRoute8(false)}
   else if(e.code==='Escape'&&this.ring8){this.exitRings8?.()}
   else handled=false;
   if(handled){e.preventDefault();e.stopImmediatePropagation()}
  },true)
 },
 startDoor7(){
  this.exitWander8();document.body.classList.remove('awarded8','inAir8');
  prior8.startDoor7.call(this);
  this.aim7=null;this.pace8='free';
  this.firstPerson=true;this.hudIcons7()
 },
 showTask(){
  this.closeWelcoming();this.clearFeedback();this.hideStation();
  if(this.entered)return;
  this.input.clear(true);this.keepHUD();this.fresh=true;
  this.coachAt7=0;this.coachLast7='';this.doorHUD7();this.hintNext7();
  if(this.duoQuery7||this.incoming7||this.card7)this.hint('同学的邀请已收到，进校就能打开。',2800)
 },
 arrival(){
  const flight=this.returning&&this.signedIn7&&!this.directVisit&&!this.shotMail7&&!this.duoQuery7&&!this.card7&&this.back?.cam?.fly?this.back.cam:null;
  prior8.arrival.call(this);this.aim7=null;
  if(!this.entered&&!this.called7?.move)this.showTask();
  if(!this.entered&&this.coachMode7)this.promptDoor();
  if(this.entered){
   if(this.lightMode&&flight&&!this.panel&&[flight.p,flight.at].every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite))){
    const w=this.walker,p=flight.p,[yaw,pitch]=facing(flight);
    w.p=[clamp(p[0],-249,408),clamp(p[1],-220,265),clamp(p[2]-HEAD,27,211)];
    w.yaw=yaw;this.startLiteAir8?.(this.key);w.p[2]=clamp(p[2]-HEAD,27,211);w.pitch=clamp(pitch,-1.446,-.287);
    this.saveHere()
   }else if(this.walker.fly&&this.lightMode&&!this.liteAir8)this.startLiteAir8?.(this.key);
   if(this.resumeAir8&&!this.panel){
    this.resumeAir8=false;if(!this.walker.fly)this.takeOff8?.();
    try{const u=new URL(location.href);u.searchParams.delete('soar');history.replaceState(null,'',u)}catch(_){}
   }
  }
  this.updateCount();this.hudIcons7();this.paintAir8?.()
 },
 beginOpen8(){
  this.hideHelp7();this.coachAt7=performance.now()+650;
  this.input.clear(true);this.walker.stop();this.saveHere();this.modeChoice8(true)
 },
 modeChoice8(first=false){
  if(!this.entered){this.promptDoor();return}
  let k=first?'hua':this.pendingRoad8||this.escort8?.entry[3]||legs8[this.key]?.[0]||'hua';
  const intro=first?'欢迎回华一':'想怎么逛？';
  const text=first?'先去看红「華」，再选去湖边还是上三楼。':'去'+roadLabel8(k)+'，随时可以自己接手。';
  onPaper(this,'routePick8','<h2 id="panelTitle">'+intro+'</h2><div class="pick8">'+
   card8(k,'walkWith8','跟着逛',text,icon('trail'))+
   card8('bird','wanderAlone8','自由探索',this.lightMode?'沿途看全景，或飞到空中。':'自己走，或者起飞看看整座校园。',freeIcon8)+
   '</div><p class="rowHint">点左上角的地名，随时换一种走法。</p>');
  press('walkWith8',()=>{this.learn7('book');this.walkTo8(k)});
  press('wanderAlone8',()=>{
   closeSheet(this);this.leaveRoute8(false);this.hintNext7();
   if(!this.coachMode7){this.coachAt7=performance.now()+340;this.hideHelp7()}
   else this.hint('右上角可以起飞，右下角是全校地图。',2880)
  })
 },
 updateCount(){
  const w=this.walker,n=w?.fly?'飞行':this.escort8?'带路':'探索',k=el('marks');
  if(k.textContent!==n)k.textContent=n;
  const btn=el('openmap');btn.classList.remove('made');
  const tag=(el('place').textContent||'校园')+' · 探索与带路';
  if(btn.getAttribute('aria-label')!==tag)btn.setAttribute('aria-label',tag)
 },
 missionList(){
  if(this.currentPlay7||this.welcome)return;
  this.learn7('book');this.hideHelp7();
  if(!this.entered){
   onPaper(this,'startHelp8','<h2 id="panelTitle">从南门进校</h2><p class="rowHint">'+(this.lightMode?'点「走近闸机」，看向识别屏。':this.touch?'左手推摇杆，右手拖动画面。走到校名石两侧的闸机前。':'用 W A S D 走到校名石两侧的闸机前，拖动鼠标转头。')+'点「刷脸」后穿过闸机。游戏不会打开摄像头。</p><button id="practice8" class="inkButton">继续练习</button>');
   press('practice8',()=>{closeSheet(this);this.coachMode7=false;this.called7={};this.coachAt7=0;this.coachLast7='';this.hintNext7()});
   return
  }
  const spots=['hua','balcony','boya','pavilion','class','field','lunch','dorm'];
  const heading='校园探索';
  onPaper(this,'roamBook8','<div class="bookHead8"><h2 id="panelTitle">'+heading+'</h2><button id="freePick8">'+freeIcon8+'自己逛</button></div>'+
   '<div class="picks8">'+card8('bird','skyPick8','穿过风圈','飞越校园 · 计时挑战',icon('fly'))+
   card8('art','soundPick8','听见华一','校园合奏 · '+this.soundKeys8.size+' / '+(this.scores8?.length||8),hearIcon8)+'</div>'+
   '<div class="leadHead8"><h3>带我去</h3><button id="allMap8">全校地图</button></div>'+
   '<div class="nearList8">'+spots.map(k=>'<button data-go8="'+k+'"><img src="a/t/'+k+'.webp" alt=""><span>'+roadLabel8(k)+'</span></button>').join('')+'</div>'+
   '<div class="more8">'+rule('七件校园小事','photoQuest8','返校照 '+this.stamps.size+' / 7')+
   rule('校园拾趣','playOther8','五个小游戏')+rule('约同学','meetNow8','挥手、投石、同坐')+
   (this.lightMode?rule('切到三维校园','resume3D8','自由行走'):rule('看走过的路','pathLog8','纪念票'))+'</div>');
  eventsFor('[data-go8]',bt=>this.walkTo8(bt.dataset.go8));
  press('freePick8',()=>{closeSheet(this);this.leaveRoute8(false);this.exitRings8?.(true)});
  press('allMap8',()=>{closeSheet(this);JourneyAtlas.open()});
  press('skyPick8',()=>this.ringMenu8?.());
  press('soundPick8',()=>this.listenMenu8?.());
  press('photoQuest8',()=>prior8.missionList.call(this));
  press('playOther8',()=>this.postcards7());press('meetNow8',()=>this.duoMenu7());
  press('pathLog8',()=>visitCard7(this));press('resume3D8',()=>this.upgrade8?.(false))
 },
 exitWander8(){
  this.leaveRoute8(false);this.exitRings8?.(true);this.killLiteAir8?.();this.releaseAir8?.();
  this.nearSound8=null;this.stopListening8?.()
 },
 home(){
  if(this.liteAir8)this.land8(true);
  this.exitWander8();prior8.home.call(this)
 },
 toBoats(){
  if(this.liteAir8)this.land8(true);
  this.exitWander8();prior8.toBoats.call(this)
 },
 teleport(k,keep=false){
  this.exitWander8();
  const v=prior8.teleport.call(this,k,keep);
  if(this.lightMode&&this.walker.fly&&this.entered)this.startLiteAir8?.(k);
  this.paintAir8?.();return v
 },
 startPlay7(id){
  if(this.escort8)this.stopEscort8(true);
  if(this.walker.fly)return;
  this.hideHelp7();prior8.startPlay7.call(this,id)
 },
 turn(dx,dy){
  if(this.escort8&&!this.escort8.lite){
   const a=this.escort8;a.turn(dx,dy);this.walker.turn(dx,dy);
   if(Math.abs(dx)+Math.abs(dy)>.003)this.learn7('look');return
  }
  prior8.turn.call(this,dx,dy)
 },
 syncHUD(){
  if(this.escort8){
   this.updateCount();this.hideStation();this.hideHelp7();this.stageStairs7();
   for(const id of ['act','together7','keepsakeHere7','lightWalk7','slipPin','pairPin'])el(id).hidden=true;
   this.recordPath7?.();JourneyAtlas.tick(this);this.cue=null;
  }else prior8.syncHUD.call(this);
  this.paintRoad8();this.paintAir8?.();this.tickEar8?.()
 },
 step(sec,now){
  prior8.step.call(this,sec,now);
  if(this.page==='play'&&this.frame&&!this.panel&&!document.hidden){
   this.drawSky8?.(this.frame.cam);this.drawListener8?.(this.frame.cam)
  }
 }
});


// A visible take-off control on both rendering paths. Landing uses real walkable
// ground in 3D, or the nearest panorama if the GPU isn't available.
function nearLanding8(g,p,indoors=false){
 let key='walkin',best=1e6;
 for(const s of g.world.spots){
  if(s.fly||!ROAD8.nodes[s.key]||(!indoors&&['class','stairs','focus','lunch','west'].includes(s.key)))continue;
  const d=Math.hypot(p[0]-s.p[0],p[1]-s.p[1]);
  if(d<best){best=d;key=s.key}
 }
 return key
}
function steer8(w,target,amount){
 const v=V.sub(target,[w.p[0],w.p[1],w.p[2]+HEAD]);
 w.yaw=approachAngle(w.yaw,Math.atan2(v[0],v[1]),amount);
 w.pitch=lerp(w.pitch,clamp(Math.atan2(v[2],Math.hypot(v[0],v[1])),-.961,.93),amount)
}
Object.assign(Campus.prototype,{
 initAir8(){
  const btn=el('fly8');el('toolbar').insertBefore(btn,el('eyesTap'));btn.title='飞行 R';
  btn.innerHTML=icon('fly')+'<span>飞行</span>';
  const surface=document.createElement('canvas');
  surface.id='ringCanvas8';surface.setAttribute('aria-hidden','true');surface.hidden=true;el('walkUI').prepend(surface);
  const ui=document.createElement('section');ui.id='skyHUD8';ui.hidden=true;el('walkUI').append(ui);
  ui.innerHTML='<div class="flightHead8"><button id="courseTitle8"></button><span id="ringCount8"></span><time id="watch8"></time><button id="stopCourse8" aria-label="结束挑战">'+icon("close")+'</button></div><div class="flightFoot8"><span id="target8"></span><button id="faceRing8">看向风圈</button><button id="pauseRing8">暂停</button></div>';
  press('stopCourse8',()=>this.exitRings8?.());
  press('courseTitle8',()=>this.ringMenu8?.());
  press('faceRing8',()=>{const a=this.ring8;if(a){a.align=1;this.keepHUD()}});
  press('pauseRing8',()=>this.toggleRing8?.());
  const amp=el('aerialHUD8');amp.insertAdjacentHTML('beforeend','<button id="hq8" hidden>进三维</button>');
  press('hq8',()=>this.upgrade8(true));
  window.addEventListener('blur',()=>{if(this.ring8&&!this.ring8.paused)this.toggleRing8?.()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&this.ring8&&!this.ring8.paused)this.toggleRing8?.()})
 },
 upgrade8(air=false){
  if(hasNoGraphics()){
   if(this.panel)closeSheet(this);this.hint('这台设备暂时无法加载三维，仍然可以飞。',3250);
   if(air&&!this.walker.fly)this.takeOff8();return
  }
  this.saveHere();const u=new URL(location.href);u.hash='';
  u.searchParams.delete('lite');u.searchParams.set('full','1');u.searchParams.set('resume','1');
  if(air)u.searchParams.set('soar','1');else u.searchParams.delete('soar');
  location.href=u.href
 },
 updateFlight(){
  prior8.updateFlight.call(this);this.paintAir8?.()
 },
 paintAir8(){
  if(!this.walker)return;
  const air=!!this.walker.fly,show=this.page==='play'&&!!this.entered&&!this.currentPlay7&&!this.welcome&&!this.guide&&!this.clean;
  const b=el('fly8'),course=!!this.ring8;
  b.hidden=!show;
  if(b.dataset.mode!==String(air)){
   iconText7('fly8',icon(air?'pin':'fly'),air?'落地':'飞行',air?'落地':'飞行');
   b.title=(air?'落地':'飞行')+' R';b.dataset.mode=String(air);b.setAttribute('aria-pressed',String(air));
   el('eyesTap').disabled=air
  }
  document.body.classList.toggle('inAir8',!!this.liteAir8&&air&&this.page==='play');
  document.body.classList.toggle('ringGame8',course);
  const hud=el('aerialHUD8');hud.hidden=!air||!show||course;
  el('skyHUD8').hidden=!course||!show;
  if(air&&show){
   if(!course){
    const label=(this.lightMode?'轻航 · ':'')+Math.round(this.walker.p[2]+HEAD)+' m'+(this.liteAir8?' · '+roadLabel8(this.liteAir8.land):'');
    if(el('meters8').textContent!==label)el('meters8').textContent=label;
    el('hq8').hidden=!this.liteAir8||!this.liteAir8.canSwitch
   }
   if(this.lightMode)el('nearby').hidden=true;
  }
 },
 changeMode(){
  if(!this.entered){this.promptDoor();return}
  if(this.currentPlay7||this.panel||this.page!=='play'||this.welcome)return;
  this.learn7('fly');this.walker.fly?this.land8():this.takeOff8()
 },
 takeOff8(quiet=false){
  if(!this.entered)return;
  this.stopEscort8(false);this.branch8=this.pendingRoad8=null;this.pace8='free';this.followCorner7=null;
  this.breakTrail7();this.clearVisits();this.clearFeedback();this.input.clear(true);this.quietTip();this.hideHelp7();this.learn7('fly');
  this.resetFollow();this.keepHUD();this.flyScroll=0;this.climbing7=false;
  const w=this.walker;w.stop();this.takeBase8=w.p.slice();this.launch8=null;
  if(this.lightMode){
   if(!this.liteAir8)this.startLiteAir8(this.key);
  }else if(!w.fly){
   const pitch=w.pitch,az=w.yaw,z=w.p[2];
   w.changeMode();this.launch8={t:0,z:w.p[2],target:Math.max(30,z+24),pitch,az};
   if(['class','lunch','stairs','west','balcony','focus','pavilion','stand','art','science'].includes(this.key)){
    w.p[2]=Math.max(w.p[2],25);w.height=w.p[2]+HEAD;this.launch8.z=w.p[2];this.reveal(.42,442)
   }
   if(this.lowMotion){w.p[2]=this.launch8.target;w.height=w.p[2]+HEAD;w.pitch=-.47;this.launch8=null}
  }
  this.updateFlight();this.fresh=true;this.saveHere();
  if(!quiet){
   this.sound.tone(396,750,.427,.037,.015);
   this.hint(this.touch?'左手飞，右手拖动转向。按住升降键调高度。':'WASD 飞行 · E 升高 · Q 降低 · R 落地',3500)
  }
 },
 land8(quiet=false){
  const w=this.walker;if(!w?.fly)return;
  this.input.clear(true);this.exitRings8?.(true);this.launch8=null;this.flyScroll=0;
  const before=w.p.slice();let text='';
  if(this.liteAir8){
   const k=this.liteAir8.land||nearLanding8(this,before);
   this.killLiteAir8();w.go(this.world.spot[k]);this.key=k;this.latest=null;
   text='落在'+roadLabel8(k)
  }else if(!this.lightMode){
   const k=nearLanding8(this,w.p);
   const p=w.nav.landing([w.p[0],w.p[1],HEAD+FLOOR],true,true)||ROAD8.nodes[k].slice();
   const moved=dist2(before,p);
   w.go({...gaze([p[0],p[1],p[2]+HEAD],w.yaw,clamp(w.pitch,-.18,.24),76),key:k});
   if(w.fly)w.go(this.world.spot[k]);
   this.key=k;
   if(moved>3.5)text='落在附近的空地上'
  }else{w.go(w.lastPlace||this.world.spot.walkin);this.key=w.place.key}
  this.resetFollow();this.updateFlight();this.fresh=true;this.keepHUD();this.breakTrail7();
  this.frame={cam:w.view(),snow:this.snow,night:this.night,time:this.time};
  this.spot();this.saveHere();this.reveal(.45,340);
  if(text&&!quiet)this.hint(text,2230)
 },
 airMoves8(dt,m){
  if(this.ring8)return this.courseMoves8(dt,m);
  if(this.launch8&&m.z)this.launch8=null;
  return m
 },
 airPhysics8(dt,m,previous){
  const w=this.walker;if(!w.fly||this.lightMode)return;
  const t=this.launch8;
  if(t){
   if(Math.abs(w.pitch-t.pitch)>.071&&Math.abs(w.pitch-t.prevPitch)>.012)t.override=true;
   t.t=Math.min(1,t.t+dt*.71);
   const r=1-(1-t.t)**2.5;
   w.p[2]=lerp(t.z,t.target,r);w.height=w.p[2]+HEAD;
   if(!t.override)w.pitch=lerp(t.pitch,-.437,r);
   t.prevPitch=w.pitch;if(t.t>=1)this.launch8=null
  }
  if(w.p[2]<.38){w.p[2]=.38;w.height=Math.max(w.height,HEAD+.38);w.vz=Math.max(0,w.vz)}
  if(this.ring8)this.passRings8(dt,previous);
  if(!this.lowMotion&&!this.ring8)w.roll=lerp(w.roll||0,clamp(-m.x*.035,-.04,.04),1-Math.exp(-dt*4.5))
 },
 releaseAir8(){
  this.launch8=null;this.flyScroll=0;
  this.paintAir8?.()
 }
});


// Project the campus orthophoto and its wider surroundings into the actual
// camera frustum. The fallback needs CSS compositing but no graphics context.
function planeCSS8(cam,w,h,left,top,ratio,level=0){
 const {vp:m}=cam;
 const project=(x,y,z,i)=>m[0+i]*x+m[4+i]*y+m[8+i]*z+m[12+i];
 const col=(X,Y,W)=>[(X+W)*w*.5,(W-Y)*h*.5,0,W];
 const a=col(m[0]*ratio,m[1]*ratio,m[3]*ratio);
 const b=col(-m[4]*ratio,-m[5]*ratio,-m[7]*ratio);
 const c=col(project(left,top,level,0),project(left,top,level,1),project(left,top,level,3));
 return 'matrix3d('+[...a,...b,0,0,1,0,...c].map(k=>+k.toFixed(8)).join(',')+')'
}
Object.assign(Campus.prototype,{
 startLiteAir8(k){
  if(!this.lightMode||this.liteAir8)return;
  const w=this.walker,oldPlace=w.lastPlace||w.place,lo=w.p,base=k==='bird'||k==='waterline';
  const h=Math.max(k==='bird'?111:57,lo[2]+HEAD),yaw=w.yaw;
  w.p=[lo[0],lo[1],h-HEAD];w.fly=true;w.vx=w.vy=w.vz=0;w.roll=0;
  w.pitch=base?-.753:-.74;w.yaw=yaw;
  const scene=document.createElement('div');scene.id='airView8';scene.setAttribute('aria-hidden','true');
  scene.innerHTML='<div class="mist8"></div><img id="fringe8" alt="" draggable="false"><img id="ground8" alt="" draggable="false"><div class="haze8"></div>';
  el('view').before(scene);
  this.liteAir8={oldPlace,scene,land:nearLanding8(this,w.p),sky:-1,canSwitch:!hasNoGraphics(),oldView:w.view};
  w.view=()=>({...gaze([w.p[0],w.p[1],w.p[2]+HEAD],w.yaw,w.pitch,84,w.roll||0),fly:true});
  this.updateFlight();this.drawLiteAir8(w.view())
 },
 killLiteAir8(){
  const v=this.liteAir8;if(!v)return;
  this.walker.view=v.oldView;v.scene.remove();this.liteAir8=null;
  document.body.classList.remove('inAir8')
 },
 stepLiteAir8(dt,m){
  const w=this.walker,a=this.liteAir8;
  const last=w.p.slice(),move=this.airMoves8(dt,m);
  const factor=1-Math.exp(-dt*(this.ring8?8:6.3)),{x,y,z,run}=move;
  const e=(this.ring8?17.4:run?50:19.5)/Math.max(1,Math.hypot(x,y));
  const c=Math.cos(w.yaw),s=Math.sin(w.yaw);
  w.vx=lerp(w.vx,(s*y+c*x)*e,factor);w.vy=lerp(w.vy,(c*y-s*x)*e,factor);
  w.vz=lerp(w.vz,z*e*(this.ring8?.815:.78),factor);
  const zScroll=this.flyScroll*(1-Math.exp(-dt*6.8));this.flyScroll-=zScroll;
  w.p[0]=clamp(w.p[0]+dt*w.vx,-249,408);
  w.p[1]=clamp(w.p[1]+dt*w.vy,-220,265);
  w.p[2]=clamp(w.p[2]+dt*w.vz+(zScroll||0),this.ring8?17:27,211);
  w.pitch=clamp(w.pitch,-1.446,this.ring8?.53:-.287);
  if(!this.lowMotion&&!this.ring8)w.roll=lerp(w.roll,-x*.059,factor);
  if(this.ring8)this.passRings8(dt,last);
  a.land=nearLanding8(this,w.p);this.key=a.land;
  this.locationName='校园上空';el('place').textContent='校园上空';this.latest=this.key
 },
 drawLiteAir8(cam){
  const a=this.liteAir8;if(!a)return;
  const root=a.scene,w=innerWidth,h=innerHeight;
  if(a.sky!==this.sky){
   a.sky=this.sky;root.dataset.sky=String(a.sky);
   const season=this.sky===0||this.sky===2?'Snow':'Day';
   for(const [id,k] of [['fringe8','buffer'],['ground8','atlas']]){
    const img=el(id);
    img.onerror=()=>{img.onerror=null;if(k==='atlas')img.src='a/map.webp'};
    img.src='a/map7/'+k+season+'.jpg'
   }
  }
  const matrix=camera(cam,w,h);
  el('fringe8').style.transform=planeCSS8(matrix,w,h,-654,686,1,-.2);
  el('ground8').style.transform=planeCSS8(matrix,w,h,-299,308,.5);
  const line=clamp(.5+Math.tan(this.walker.pitch)/matrix.B*.5,-.42,.82);
  root.style.setProperty('--line8',(line*100).toFixed(2)+'%')
 }
});


// Checkpoint planes are swept against every flight segment, so a long frame
// cannot skip a hoop and hovering nearby never earns another one.
const FLIGHTS8=[
 {name:'南门放飞',id:'avenue',note:'直飞 · 练习升降',speed:.78,radius:12,points:[[12,-103,39],[12,-59,39],[10,-12,42],[7,34,48],[4,83,55],[2,134,65],[3,190,75],[4,247,81]]},
 {name:'绕湖一圈',id:'boya',note:'转弯 · 白石桥折返',speed:.91,radius:11.7,points:[[42,-13,44],[-7,-11,44],[-53,-5,43],[-104,8,40],[-146,33,37],[-171,72,34],[-173,110,35],[-144,139,42],[-96,136,53],[-53,110,58],[-17,69,52],[3,18,43]]},
 {name:'放学冲刺',id:'field',note:'俯冲 · 从操场回校门',speed:1.12,radius:10,points:[[286,-73,70],[275,-27,70],[266,19,64],[262,65,52],[239,110,40],[203,142,36],[155,148,44],[117,124,55],[88,76,59],[68,26,51],[42,-22,42],[15,-68,34],[10,-111,32]]}
];
const clock8=x=>(x<60?x.toFixed(1)+' 秒':Math.floor(x/60)+' 分 '+(x%60).toFixed(1)+' 秒');
function courseData8(d){
 return d.points.slice(1).map((p,i)=>{
  const prev=d.points[i],next=d.points[Math.min(i+2,d.points.length-1)];
  const n=V.norm(V.sub(next,prev)),right=V.norm(V.cross(n,[0,0,1])),up=V.cross(right,n);
  return {p,n,right,up,r:d.radius}
 })
}
function passedRing8(r,x,y){
 const u=V.sub(x,r.p),v=V.sub(y,r.p),a=V.dot(u,r.n),b=V.dot(v,r.n);
 if((a<0)===(b<0)||Math.abs(a-b)<.00001)return false;
 const hit=V.mix(u,v,clamp(a/(a-b)));return V.len(hit)<=r.r
}
function screenPoint8(m,p,w,h){
 const d=V.sub(p,m.p),f=V.dot(d,m.dir);
 if(f<.18)return null;
 return [(.5+.5*V.dot(d,m.r)/(m.A*f))*w,(.5-.5*V.dot(d,m.u)/(m.B*f))*h,f]
}
function drawHoop8(ctx,matrix,w,h,r,i,now,expiry=0){
 const center=screenPoint8(matrix,r.p,w,h);if(!center||center[2]>235)return;
 const scale=1+(expiry?1-expiry:0)*.46;
 const rr=r.r*scale,rad=rr*h/(matrix.B*2*center[2]);
 if(center[0]<-rad*1.7||center[0]>w+rad*1.7||center[1]<-rad*1.7||center[1]>h+rad*1.7)return;
 const pt=t=>screenPoint8(matrix,V.add(r.p,V.add(V.mul(r.right,Math.cos(t)*rr),V.mul(r.up,Math.sin(t)*rr))),w,h);
 ctx.save();ctx.globalAlpha=expiry||Math.min(1,Math.max(.18,1-center[2]/315))*(i===0?1:.68/(i*.77));
 ctx.lineJoin='round';ctx.lineCap='round';
 ctx.beginPath();let gap=true;
 for(let j=0;j<=80;j++){
  const p=pt(j*TAU/80);
  if(!p){gap=true;continue}
  ctx[gap?'moveTo':'lineTo'](p[0],p[1]);gap=false
 }
 const width=clamp(rad*.052,1.25,i?4:8);
 ctx.strokeStyle=i?'#1b4f695c':'#6e440b69';ctx.lineWidth=width+3.8;ctx.stroke();
 ctx.strokeStyle=i?'#77d6f9':'#fdb549';ctx.shadowColor=i?'#70e8ff':'#ffae2a';ctx.shadowBlur=12;ctx.lineWidth=width+1.44;ctx.stroke();
 ctx.strokeStyle=i?'#e5faff':'#fffbd5';ctx.lineWidth=width*.47;ctx.stroke();ctx.shadowBlur=0;
 if(!i){
  ctx.fillStyle='#fffde3';
  for(let j=0;j<21;j++){
   const angle=j*TAU/21+now*.64,p=pt(angle);if(!p)continue;
   const size=clamp(width*(.44+.33*(1+Math.sin(angle*4+now*3))),.89,6);
   ctx.beginPath();ctx.arc(p[0],p[1],size,0,TAU);ctx.fill()
  }
 }
 ctx.restore()
}
function glider8(ctx,w,h,m,game){
 // Fold six triangular facets about the centre keel in perspective.
 const s=Math.min(w,h)*.088,x=w*.5,y=h*.668,bank=game.bank,tip=game.tip;
 const wings=[[0,1.8,0],[-1.28,-.68,.129],[1.28,-.68,.129],[-.128,-.379,.026],[.128,-.379,.026],[0,-.37,-.47],[0,.08,-.211]];
 const scale=p=>{
  const u=p[0]*Math.cos(bank)-p[2]*Math.sin(bank),v=p[2]*Math.cos(bank)+p[0]*Math.sin(bank);
  const a=p[1]*Math.cos(tip)-v*Math.sin(tip),b=v*Math.cos(tip)+p[1]*Math.sin(tip);
  const k=6/(6+a);return [x+s*u*k,y-s*(b+a*.38)*k]
 };
 const poly=(ids,fill)=>{
  ctx.beginPath();ids.forEach((i,j)=>ctx[j?'lineTo':'moveTo'](...scale(wings[i])));ctx.closePath();
  ctx.fillStyle=fill;ctx.fill();ctx.strokeStyle='#62401938';ctx.lineWidth=.74;ctx.stroke()
 };
 ctx.save();ctx.shadowBlur=4;ctx.shadowColor='#13344861';ctx.shadowOffsetY=3;
 for(const i of [1,2]){
  const [x,y]=scale(wings[i]),side=i===1?-1:1;
  const trail=ctx.createLinearGradient(x,y,x,y+s*2.24);
  trail.addColorStop(0,'#fffffaaa');trail.addColorStop(1,'#fffffa00');ctx.strokeStyle=trail;ctx.lineWidth=1.2;
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+side*s*.48,y+s*.44,x+side*s*1.05+bank*s*2.4,y+s*2.23);ctx.stroke()
 }
 poly([0,5,3],'#d9bb8b');poly([0,4,5],'#9a7958');poly([0,1,3],'#fff0ce');poly([0,4,2],'#fffdf2');
 ctx.shadowBlur=0;ctx.restore()
}
Object.assign(Campus.prototype,{
 ringMenu8(){
  if(!this.entered||this.currentPlay7)return;
  const list=FLIGHTS8.map((d,i)=>{
   const best=Number(readLocal('air.best8.'+d.id,0));
   return '<button data-course8="'+i+'"><img src="a/k/'+d.id+'.webp" alt=""><span><b>'+d.name+'</b><small>'+d.note+' · '+(d.points.length-1)+' 圈</small></span><strong>'+(best>0?clock8(best):'出发')+'</strong></button>'
  }).join('');
  const hint=this.touch?'拖动画面转向，往上看就爬升。左手推摇杆能加速或侧移。':'拖动鼠标或按方向键转向。抬头爬升，低头俯冲，按 W 加速。';
  onPaper(this,'ringMenu8','<h2 id="panelTitle">穿过风圈</h2><p class="rowHint">纸飞机会自己往前飞，依次穿过金色风圈。'+hint+'</p><div class="airList8">'+list+'</div><button id="justAir8" class="inkButton">'+(this.walker.fly?'继续自由飞行':'只想飞一会儿')+'</button>');
  eventsFor('[data-course8]',b=>{closeSheet(this);this.flyRings8(+b.dataset.course8)});
  press('justAir8',()=>{closeSheet(this);this.exitRings8(true);if(!this.walker.fly)this.takeOff8()})
 },
 flyRings8(i){
  const d=FLIGHTS8[i];if(!d)return;
  this.exitRings8(true);if(!this.walker.fly)this.takeOff8(true);
  this.launch8=null;this.stopEscort8(false);this.input.clear(true);
  const w=this.walker,start=d.points[0];
  w.stop();w.p=[start[0],start[1],start[2]-HEAD];w.height=start[2];w.vx=w.vy=w.vz=0;w.eyeOffset=0;
  w.fov=85;w.still=false;w.roll=0;steer8(w,d.points[1],1);
  this.ring8={i,d,index:0,rings:courseData8(d),elapsed:0,time:0,paused:false,bank:0,tip:0,prev:w.yaw,ready:1.72,align:0,hits:[]};
  el('courseTitle8').textContent=d.name;el('pauseRing8').textContent='暂停';
  this.fresh=true;this.keepHUD();this.paintAir8();this.reveal(.43,348);this.sound.tone(514,690,.175,.049,.05)
 },
 toggleRing8(){
  const a=this.ring8;if(!a)return;
  a.paused=!a.paused;el('pauseRing8').textContent=a.paused?'继续':'暂停';
  const w=this.walker;w.vx=w.vy=w.vz=0;this.input.clear(true);this.keepHUD()
 },
 exitRings8(quiet=false){
  if(!this.ring8)return;
  this.ring8=null;
  this.walker.roll=0;this.walker.vx=this.walker.vy=this.walker.vz=0;
  el('skyHUD8').hidden=el('ringCanvas8').hidden=true;this.paintAir8();this.keepHUD();
  if(!quiet)this.hint('可以继续飞，也可以落地。',2011)
 },
 courseMoves8(dt,m){
  const a=this.ring8,w=this.walker,q=a.rings[a.index],stay={x:0,y:0,z:0,run:false};
  if(!q||a.paused)return stay;
  a.time+=dt;
  if(a.ready>0){a.ready=Math.max(0,a.ready-dt);return stay}
  a.elapsed+=dt;
  if(a.align>0){steer8(w,q.p,1-Math.exp(-dt*9));a.align=Math.max(0,a.align-dt*1.8)}
  const dyaw=Math.atan2(Math.sin(w.yaw-a.prev),Math.cos(w.yaw-a.prev));
  a.prev=w.yaw;
  a.bank=lerp(a.bank,clamp(-dyaw*8-m.x*.338,-.686,.686),1-Math.exp(-dt*5.96));
  a.tip=lerp(a.tip,clamp(w.pitch*.36+.14*m.z,-.43,.33),1-Math.exp(-dt*5.2));
  if(!this.lowMotion)w.roll=a.bank*.17;
  const throttle=clamp(a.d.speed*.783+m.y*.285,.3,1),pitch=clamp(w.pitch,-1.125,1.125);
  return {x:m.x*.67,y:Math.cos(pitch)*throttle,z:clamp(1.238*throttle*Math.sin(pitch)+m.z*.769,-1,1),run:false}
 },
 passRings8(dt,before){
  const a=this.ring8,w=this.walker,r=a?.rings[a.index];
  if(!r||a.paused||a.ready)return;
  const from=[before[0],before[1],before[2]+HEAD],to=[w.p[0],w.p[1],w.p[2]+HEAD];
  if(passedRing8(r,from,to)){
   a.hits.push({r,when:a.time});a.index++;a.align=0;
   const f=523.25*Math.pow(2,[0,2,4,7,9,12,14,16,19,21,22,24][(a.index-1)%12]/12);
   this.sound.tone(f,f,.223,.051,0);this.sound.tone(f*1.5,f*1.5,.207,.022,.074);
   if(a.index===a.rings.length){this.winFlight8();return}
  }
 },
 winFlight8(){
  const a=this.ring8,d=a.d,t=a.elapsed;
  if(!a||!Number.isFinite(t)||t<1)return;
  const id='air.best8.'+d.id,old=Number(readLocal(id,0)),best=!old||t<old;
  if(best)writeLocal(id,t);
  this.exitRings8(true);this.sound.fx('重逢',.34);this.saveHere();
  onPaper(this,'ringMenu8','<h2 id="panelTitle">'+d.name+'</h2><div class="timeCard8"><img src="a/k/'+d.id+'.webp" alt=""><div><strong>'+clock8(t)+'</strong><span>'+a.index+' 个风圈 · '+(best?'个人最佳':'最快 '+clock8(old))+'</span></div></div><button class="inkButton" id="nextAir8">下一条 · '+FLIGHTS8[(a.i+1)%3].name+'</button><div class="backSky8"><button id="againAir8">再飞一次</button><button id="endAir8">自由飞行</button></div>');
  press('nextAir8',()=>{closeSheet(this);this.flyRings8((a.i+1)%3)});
  press('againAir8',()=>{closeSheet(this);this.flyRings8(a.i)});
  press('endAir8',()=>closeSheet(this))
 },
 drawSky8(cam){
  const canvas=el('ringCanvas8'),a=this.ring8;
  if(!a){if(!canvas.hidden)canvas.hidden=true;return}
  canvas.hidden=false;
  const w=innerWidth,h=innerHeight,px=Math.min(1.7,devicePixelRatio||1);
  if(canvas.width!==Math.round(w*px)||canvas.height!==Math.round(h*px)){canvas.width=Math.round(w*px);canvas.height=Math.round(h*px)}
  const ctx=canvas.getContext('2d');ctx.setTransform(px,0,0,px,0,0);ctx.clearRect(0,0,w,h);
  const matrix=camera(cam,w,h);
  for(let j=Math.min(a.rings.length-1,a.index+3);j>=a.index;j--)drawHoop8(ctx,matrix,w,h,a.rings[j],j-a.index,a.time);
  a.hits=a.hits.filter(k=>a.time-k.when<.39);
  for(const k of a.hits)drawHoop8(ctx,matrix,w,h,k.r,0,a.time,clamp(1-(a.time-k.when)/.39));
  glider8(ctx,w,h,matrix,a);
  const r=a.rings[a.index],p=screenPoint8(matrix,r.p,w,h);
  const range=pathMeters8(r.p,cam.p),dy=r.p[2]-cam.p[2],off=!p||p[0]<0||p[0]>w||p[1]<h*.1||p[1]>h*.88;
  const diff=V.sub(r.p,cam.p),side=V.dot(diff,matrix.r),pitch=V.dot(diff,matrix.u);
  let near=off?(Math.abs(side)>Math.abs(pitch)?(side>0?'向右转':'向左转'):(pitch>0?'抬头':'低头')):Math.abs(dy)<r.r*.56?'高度合适':dy>0?'升高 '+Math.round(dy)+' m':'降低 '+Math.round(-dy)+' m';
  if(!p&&Math.abs(side)<3)near='回头看';
  const note=a.paused?'已暂停':a.ready>0?'准备起飞  '+Math.ceil(a.ready):Math.ceil(range)+' m · '+near;
  const labels={ringCount8:a.index+' / '+a.rings.length,watch8:a.elapsed.toFixed(1)+' s',target8:note};
  for(const k in labels){const b=el(k);if(b.textContent!==labels[k])b.textContent=labels[k]}
 }
});


// The field recordings in this little score are synthesized locally. Each
// contributing instrument has its own gesture, envelope and 16-step phrase.
const tunes8=[
 {key:'avenue',name:'风吹棕榈',voice:'轻沙',az:52,el:14,line:'走进校门后，第一阵风从树梢吹来。',beats:[[0,57],[4,62],[8,64],[12,62]]},
 {key:'class',name:'下课铃',voice:'钟声',az:-64,el:6,line:'最后一个音还没散，后门就开了。',beats:[[0,74],[3,76],[6,78],[10,81],[13,78]]},
 {key:'arch',name:'桥下的水',voice:'水滴',az:62,el:-17,line:'在白石桥上停一会儿，听湖水拍岸。',beats:[[2,86],[7,81],[11,83],[14,78]]},
 {key:'ball',name:'最后一球',voice:'低鼓',az:-51,el:-8,line:'说好投进这一球就去吃饭。',beats:[[0,36],[4,36],[7,39],[10,36],[12,36]]},
 {key:'library',name:'翻到下一页',voice:'切分',az:49,el:4,line:'书页翻过去，隔壁也跟着响了一声。',beats:[[2,58],[6,58],[11,63],[14,58]]},
 {key:'art',name:'琴房的窗',voice:'琴键',az:61,el:16,line:'隔着一扇窗，听人把同一小节练了三遍。',beats:[[0,62],[2,69],[5,66],[8,59],[10,66],[12,69],[14,71]]},
 {key:'earth',name:'树上的鸟',voice:'短笛',az:-65,el:18,line:'有一声鸟鸣，把上课铃接了下去。',beats:[[1,81],[4,78],[9,76],[14,74]]},
 {key:'dorm',name:'熄灯之前',voice:'和弦',az:53,el:10,line:'有人关灯，有人轻轻哼完最后两句。',beats:[[0,50],[8,47]]}
];
function musicBus8(g){
 const s=g.sound;if(!s.on)return;
 if(!s.ctx)s.init();
 const c=s.ctx;if(!c||!s.master)return;
 if(c.state==='suspended')c.resume().catch(()=>{});
 if(!s.scoreBus8){
  const mix=c.createGain();mix.gain.value=.79;mix.connect(s.master);s.scoreBus8=mix;
  const src=c.createBuffer(1,c.sampleRate*2,c.sampleRate),data=src.getChannelData(0),rand=seeded(2783);
  for(let i=0;i<data.length;i++)data[i]=rand()*2-1;
  s.noise8=src
 }
 return {c,out:s.scoreBus8,noise:s.noise8}
}
function note8(g,i,pitch,delay=0,volume=1,pan=0,bar=0){
 const bus=musicBus8(g);if(!bus||!Number.isFinite(pitch))return;
 const {c,noise}=bus,t=c.currentTime+Math.max(.002,delay),mix=c.createGain();
 let dest=bus.out;
 if(c.createStereoPanner){const stereo=c.createStereoPanner();stereo.pan.value=clamp(pan,-.96,.96);stereo.connect(dest);dest=stereo}
 mix.gain.value=volume;mix.connect(dest);
 const hz=n=>440*Math.pow(2,(n-69)/12);
 function osc(h,tail,dur,gain,lag=0,type='sine',rise=.007){
  const a=c.createOscillator(),b=c.createGain(),start=t+lag;
  a.type=type;a.frequency.setValueAtTime(h,start);a.frequency.exponentialRampToValueAtTime(tail,start+Math.max(.021,dur*.49));
  b.gain.setValueAtTime(.0001,start);b.gain.exponentialRampToValueAtTime(gain,start+rise);
  b.gain.exponentialRampToValueAtTime(.0001,start+dur);a.connect(b).connect(mix);a.start(start);a.stop(start+dur+.02)
 }
 function sh(h0,h1,q,dur,gain,lag=0,rise=.004){
  const s=c.createBufferSource(),f=c.createBiquadFilter(),env=c.createGain(),a=t+lag;
  s.buffer=noise;f.type='bandpass';f.frequency.setValueAtTime(h0,a);f.frequency.exponentialRampToValueAtTime(h1,a+dur*.8);f.Q.value=q;
  env.gain.setValueAtTime(.0001,a);env.gain.exponentialRampToValueAtTime(gain,a+rise);env.gain.exponentialRampToValueAtTime(.0001,a+dur);
  s.connect(f).connect(env).connect(mix);s.start(a,(pitch%11)*.059);s.stop(a+dur+.015)
 }
 const f=hz(pitch+(bar%4===3&&i===1?-2:0));
 if(i===0){sh(710,1880,.61,.62,.085,.0,.102);sh(3650,6500,.83,.119,.081,.242)}
 if(i===1){osc(f,f*.998,1.44,.126);osc(f*2.013,f*2,.524,.043);osc(f*3.875,f*3.88,.36,.019)}
 if(i===2){osc(f*.48,f*.97,.26,.114);osc(f,f*1.96,.126,.037,.007);sh(1710,687,.89,.095,.066)}
 if(i===3){osc(162,54,.26,.27,.003);osc(109,73,.17,.108);sh(678,159,1.162,.18,.26);sh(1647,1139,.62,.069,.096)}
 if(i===4){sh(1120,3466,.995,.156,.125,.0,.021);sh(4198,2612,.784,.148,.069,.037,.01);sh(742,437,1.24,.062,.167,.028)}
 if(i===5){osc(f,f,1.12,.093);osc(f*2.003,f*2.006,.71,.039);osc(f*3.032,f*3.01,.58,.014);sh(435,216,.61,.076,.067)}
 if(i===6){osc(f*.98,f*1.09,.216,.056,.0,'sine',.026);osc(f*1.26,f,.184,.042,.095,'sine',.015)}
 if(i===7){for(let v of [0,7,12,16]){const n=hz(pitch+(v===16&&pitch===47?15:v));osc(n,n,1.67,.088,.002*v,'sine',.158);osc(n*1.006,n*1.003,1.62,.031,.014,'triangle',.164)}}
}
function soundTarget8(t){
 const s=SIMPLE_TOUR.spots[t.key],yaw=(s.theta+t.az)*Math.PI/180,tilt=t.el*Math.PI/180;
 return [s.p[0]+Math.sin(yaw)*8.2,s.p[1]+Math.cos(yaw)*8.2,s.p[2]+Math.tan(tilt)*8.2]
}
function audioFile8(g){
 return {keys:tunes8.map(v=>v.key).filter(k=>g.soundKeys8.has(k)),flight:FLIGHTS8.map(d=>[d.id,Number(readLocal('air.best8.'+d.id,0))||0])}
}
function importAudio8(g,file){
 if(!file)return;
 for(const t of tunes8)if(Array.isArray(file.keys)&&file.keys.includes(t.key))g.soundKeys8.add(t.key);
 writeLocal('heard8',[...g.soundKeys8]);
 for(const f of FLIGHTS8){
  const who='air.best8.'+f.id,old=+readLocal(who,0),entry=Array.isArray(file.flight)&&file.flight.find(a=>Array.isArray(a)&&a[0]===f.id),t=entry?.[1];
  if(Number.isFinite(t)&&t>=4&&t<7200&&(!old||t<old))writeLocal(who,t)
 }
}
Object.assign(Campus.prototype,{
 initEar8(){
  const found=readLocal('heard8',[]);this.scores8=tunes8;
  this.soundKeys8=new Set(tunes8.map(t=>t.key).filter(k=>Array.isArray(found)&&found.includes(k)));
  this.trackSound8=null;this.soundStand8=0;this.soundHint8=0;
  const radar=document.createElement('div');radar.id='radar8';radar.hidden=true;
  radar.innerHTML='<i></i><span>♪</span><b></b>';
  el('walkUI').append(radar)
 },
 stopListening8(){
  this.trackSound8=null;this.nearSound8=null;this.soundStand8=0;
  const a=el('radar8');if(a)a.hidden=true;
  if(el('hear8'))el('hear8').hidden=true;
  this.soundClock8=0;document.body.classList.remove('tuning8')
 },
 tickEar8(){
  const b=el('hear8'),w=this.walker;
  const good=this.entered&&this.page==='play'&&!this.clean&&!w.fly&&!this.escort8&&!this.guide&&!this.currentPlay7&&!this.welcome&&!this.panel&&!this.feedbackActive;
  let closest=Infinity,chosen=null;
  if(good){
   for(const t of tunes8){
    const p=SIMPLE_TOUR.spots[t.key].p,dx=w.p[0]-p[0],dy=w.p[1]-p[1],dz=w.p[2]+HEAD-p[2];
    if(this.soundKeys8.has(t.key)&&this.soundHint8<this.time)continue;
    const r=Math.hypot(dx,dy,dz*3.9);
    if((this.lightMode?this.key===t.key:Math.abs(dz)<2&&(t.key==='class'?w.p[1]>46.99&&r<5.51:r<13.35))&&r<closest){closest=r;chosen=t}
   }
  }
  if(!chosen){
   if(this.nearSound8&&good&&this.trackSound8===this.nearSound8.key)this.trackSound8=null;
   document.body.classList.remove('tuning8');this.nearSound8=null;b.hidden=true;el('radar8').hidden=true;this.lastHearAt8=this.time;return
  }
  if(chosen!==this.nearSound8){
   this.soundStand8=0;this.lastHearAt8=this.time;this.soundClock8=0;this.nearSound8=chosen
  }
  b.hidden=false;
  const got=this.soundKeys8.has(chosen.key),aiming=!got&&this.trackSound8===chosen.key;
  document.body.classList.toggle('tuning8',aiming);
  const destination=soundTarget8(chosen);this.earPosition8=destination;
  const cam=this.frame?.cam||w.view(),angle=V.norm(V.sub(cam.at,cam.p)),dir=V.norm(V.sub(destination,cam.p));
  const yaw=V.dot(dir,V.norm(V.cross(angle,[0,0,1]))),front=V.dot(dir,angle);
  const tilt=dir[2]-angle[2];
  const distance=clamp(Math.acos(clamp(front,-1,1))/.93);
  const locked=distance<.214;
  const dt=clamp(this.time-(this.lastHearAt8||this.time),0,.11);this.lastHearAt8=this.time;
  let text=got?'已找到 · 听合奏':aiming?(locked?'听一会儿…':Math.abs(yaw)>Math.abs(tilt)?(yaw>0?'往右听':'往左听'):(tilt>0?'抬头听':'低头听')):'听听附近';
  if(aiming){
   if(front<-.44)text='声音在身后';
   this.soundStand8=clamp(this.soundStand8+(locked?dt/1.68:-dt*.67));
   if(this.soundStand8>=1){
    this.soundKeys8.add(chosen.key);writeLocal('heard8',[...this.soundKeys8]);
    this.trackSound8=null;this.soundStand8=0;this.soundHint8=this.time+6.72;
    const i=tunes8.indexOf(chosen);chosen.beats.forEach(([step,n])=>note8(this,i,n,step*.149,.782,yaw));
    this.hint(chosen.name+' · '+this.soundKeys8.size+' / 8',2600);
    text='已找到 · 听合奏'
   }
  }
  if(!got&&this.soundClock8<=this.time){
   const index=tunes8.indexOf(chosen),events=chosen.beats;
   const j=(this.sample8||0)%events.length;this.sample8=j+1;
   note8(this,index,events[j][1],0,aiming?.31+.51*(1-distance):.27,yaw);
   this.soundClock8=this.time+(aiming?.57+.29*distance:2.6)
  }
  if(b.dataset.text!==text){
   b.dataset.text=text;b.innerHTML=hearIcon8+'<span>'+text+'</span>'
  }
  b.classList.toggle('tuned8',aiming);b.style.setProperty('--tuned8',(this.soundStand8*100).toFixed(2)+'%');
  b.onclick=()=>{
   b.blur();if(this.soundKeys8.has(chosen.key)){this.listenMenu8();return}
   this.trackSound8=this.trackSound8===chosen.key?null:chosen.key;
   this.soundStand8=0;this.soundClock8=0;
   if(this.trackSound8){if(!this.sound.on)this.setSound(true);this.hideHelp7();this.coachAt7=performance.now()+11111;this.hint('转动视角，把音符对准画面中央。',2470)}
  }
 },
 drawListener8(cam){
  const el8=el('radar8');
  if(!el8)return;
  const t=this.nearSound8;
  if(!t||this.trackSound8!==t.key||!this.earPosition8){el8.hidden=true;return}
  const m=camera(cam,innerWidth,innerHeight),q=screenPoint8(m,this.earPosition8,innerWidth,innerHeight);
  el8.hidden=false;const mark=el8.querySelector('span');mark.hidden=!q;
  if(q)mark.style.transform='translate(-50%, -50%) translate('+q[0].toFixed(1)+'px,'+q[1].toFixed(1)+'px)';
  el8.querySelector('b').style.setProperty('--turn8',Math.round(this.soundStand8*360)+'deg')
 },
 listenMenu8(){
  if(this.currentPlay7)return;
  this.stopListening8();this.hideHelp7();
  const n=this.soundKeys8.size;
  const rows=tunes8.map(({key,name,voice},i)=>{
   const unlock=this.soundKeys8.has(key);
   return '<button data-listen8="'+i+'" aria-pressed="'+unlock+'" data-known="'+unlock+'"><img src="a/t/'+key+'.webp" alt=""><span><b>'+name+'</b><small>'+roadLabel8(key)+'</small></span><em>'+(unlock?voice:'去找')+'</em></button>'
  }).join('');
  onPaper(this,'listenMenu8','<div class="earHeader8"><h2 id="panelTitle">听见华一</h2><b>'+n+' / 8</b></div>'+
   '<div id="scorePanel8"><div><span>放学以后</span><small id="beats8">'+(n?'点亮或关掉下面的声音，试着合奏':'找到第一段声音，就能开始合奏')+'</small></div>'+
   '<button id="audioStart8" '+(!n?'disabled':'')+'>'+hearIcon8+'<span>合奏</span></button><div id="meterBeat8" aria-hidden="true">'+Array.from({length:16},()=>'<i></i>').join('')+'</div></div>'+
   '<div id="sheets8">'+rows+'</div><div class="audioBottom8"><button id="allEar8">校园探索</button><small id="musicHelp8">走近后，转头寻找音符。</small></div>');
  const enabled=new Set(tunes8.map((t,i)=>this.soundKeys8.has(t.key)?i:-1).filter(i=>i>=0));
  const button=el('audioStart8'),meter=el('meterBeat8'),msg=el('beats8'),explain=el('musicHelp8');
  let playing=false,timer=0,index=0,when=0,stopAt=0,raf=0;
  const stop=()=>{
   playing=false;clearInterval(timer);cancelAnimationFrame(raf);button.querySelector('span').textContent='合奏';
   for(const node of meter.children)node.classList.remove('on8');
   if(this.sound.music?.g?.gain)this.sound.fade(this.sound.music.g.gain,this.sound.scoreGain??.274,.21);
   if(this.sound.scoreBus8)this.sound.fade(this.sound.scoreBus8.gain,.79,.06)
  };
  const beat=.167;
  const play=()=>{
   if(!enabled.size){msg.textContent='点选一段声音再开始。';return}
   if(!this.sound.on)this.setSound(true);
   const bus=musicBus8(this);if(!bus){msg.textContent='暂时无法播放，请检查声音设置。';return}
   playing=true;button.querySelector('span').textContent='停下';index=0;
   const start=when=bus.c.currentTime+.044;
   if(this.sound.music?.g?.gain)this.sound.fade(this.sound.music.g.gain,.022,.134);
   const queue=()=>{
    if(!playing||document.hidden||bus.c.state==='suspended')return;
    if(when<bus.c.currentTime-.34)when=bus.c.currentTime+.04;
    while(when<bus.c.currentTime+.17){
     const stage=index%16,bar=Math.floor(index/16);
     for(const i of enabled){
      const song=tunes8[i],note=song.beats.find(([b])=>b===stage);if(!note)continue;
      const drag=stage%2===1?.013:0;
      note8(this,i,note[1],when-bus.c.currentTime+drag,.93/Math.pow(Math.max(enabled.size/2.5,1),.22),[.34,-.21,.52,-.03,-.33,.145,-.51,.08][i],bar)
     }
     index++;when+=beat
    }
   };
   const visual=()=>{
    if(!playing)return;
    const j=Math.max(0,Math.floor((bus.c.currentTime-start)/beat))%16;
    if(stopAt!==j+1){
     stopAt=j+1;
     [...meter.children].forEach((node,k)=>node.classList.toggle('on8',j===k));
     for(const node of el('sheets8').children){
      const i=+node.dataset.listen8;node.classList.toggle('strike8',enabled.has(i)&&tunes8[i].beats.some(([k])=>k===j))
     }
    }
    raf=requestAnimationFrame(visual)
   };
   queue();timer=setInterval(queue,69);visual()
  };
  press('audioStart8',()=>{if(playing){stop();for(const x of el('sheets8').children)x.classList.remove('strike8')}else play()});
  this.exitSheet7=stop;
  press('allEar8',()=>this.missionList());
  eventsFor('[data-listen8]',b=>{
   const i=+b.dataset.listen8,t=tunes8[i];
   if(!this.soundKeys8.has(t.key)){this.seek8(i);return}
   if(enabled.has(i))enabled.delete(i);else enabled.add(i);
   if(!playing&&enabled.has(i))note8(this,i,t.beats[0][1],0,.76);
   b.setAttribute('aria-pressed',String(enabled.has(i)));b.classList.remove('strike8');
   button.disabled=!enabled.size;if(!enabled.size&&playing)stop();
   explain.textContent=t.line;msg.textContent=enabled.size?enabled.size+' 种声音 · 点选可调整':'选几种声音来合奏'
  })
 },
 seek8(i){
  const t=tunes8[i],k=t.key;
  onPaper(this,'soundDetail8','<img class="hearPhoto8" src="a/k/'+k+'.webp" alt=""><h2 id="panelTitle">'+t.name+'</h2><p class="rowHint">'+t.line+'</p><p class="rowHint">到'+roadLabel8(k)+'，转头找到音符。在画面中央停一会儿，就能收集这段声音。</p><button id="followEar8" class="inkButton">带我去'+roadLabel8(k)+'</button><div class="backSky8"><button id="seekMap8">地图上看</button><button id="seekSelf8">我自己找</button></div>');
  press('followEar8',()=>{if(this.walkTo8(k)){if(!this.sound.on)this.setSound(true);this.trackSound8=k;this.soundStand8=0;this.coachAt7=performance.now()+17000}});
  press('seekMap8',()=>{closeSheet(this);JourneyAtlas.open(k)});
  press('seekSelf8',()=>{closeSheet(this);this.leaveRoute8(false);this.trackSound8=k;this.hint('到了'+roadLabel8(k)+'，留心听。',2450)})
 }
});


// The graph is validated at build time against each floor and bridge.
// The short connector is resolved where the player actually stands.
const roadNetwork8=(()=>{
 const n=ROAD8.nodes,links=new Map();
 for(const key of Object.keys(n))links.set(key,[]);
 const edge=(a,b,points)=>{
  let length=0;for(let i=1;i<points.length;i++)length+=pathMeters8(points[i],points[i-1]);
  links.get(a).push({a,b,points,length})
 };
 for(const [a,b,q] of ROAD8.edges){
  const pts=[n[a],...q,n[b]];edge(a,b,pts);edge(b,a,pts.slice().reverse())
 }
 const cache=new Map();
 function destinations(target){
  if(cache.has(target))return cache.get(target);
  const value={[target]:0},next={},open=new Set(Object.keys(n));
  while(open.size){
   let a=null;for(const k of open)if(Number.isFinite(value[k])&&(!a||value[k]<value[a]))a=k;
   if(!a)break;open.delete(a);
   for(const e of links.get(a))if(open.has(e.b)){
    const v=value[a]+e.length;
    if(!Number.isFinite(value[e.b])||v<value[e.b]){value[e.b]=v;next[e.b]=links.get(e.b).find(q=>q.b===a)}
   }
  }
  const dst={next,value};cache.set(target,dst);return dst
 }
 function connect(g,key){
  const w=g.walker,a=w.p.slice(),goal=n[key],{next,value}=destinations(key);
  if(!goal)return null;
  let base,points=null,best=Infinity,via=null;
  if(g.lightMode){
   base=n[g.key]?g.key:'walkin';
   points=[n[base]];best=value[base]
  }else{
   const nav=w.nav;
   if(pathMeters8(a,goal)<39&&segment8(nav,a,goal,.071))return {points:[a,goal],stops:[key],key};
   const opts=[];
   for(const [id,node]of Object.entries(n)){
    const d=pathMeters8(a,node);opts.push({node,id,d,cost:d+value[id]});
    for(const e of links.get(id)){
     if(id>e.b)continue;
     let before=0;
     for(let i=1;i<e.points.length;i++){
      const p=e.points[i-1],q=e.points[i],len=pathMeters8(p,q);
      if(!len)continue;
      const t=clamp(((a[0]-p[0])*(q[0]-p[0])+(a[1]-p[1])*(q[1]-p[1])+(a[2]-p[2])*(q[2]-p[2]))/(len*len));
      const x=V.mix(p,q,t),u=pathMeters8(a,x),step=before+t*len;
      before+=len;if(u>40||t<.001||t>.999)continue;
      const l=value[id]+step,r=value[e.b]+e.length-step;
      opts.push({node:x,d:u,id:l<=r?id:e.b,cost:u+Math.min(l,r),end:l<=r?e.points.slice(0,i).reverse():e.points.slice(i)})
     }
    }
   }
   opts.sort((p,q)=>p.d-q.d);
   for(const item of opts.slice(0,32)){
    if(item.cost>=best||item.d>Math.max(46,opts[0].d+20))continue;
    if(!segment8(nav,a,item.node,.078))continue;
    best=item.cost;base=item.id;points=[a,item.node];via=item.end
   }
   if(!points){
    for(const item of opts.slice(0,4)){
     const p=findWalk8(nav,a,item.node,.56,1780);
     if(!p)continue;
     points=p;base=item.id;via=item.end;break
    }
   }
   if(!points)return null;
   if(via)points.push(...via)
  }
  const stops=[base];
  let iter=0;
  while(base!==key&&next[base]&&iter++<48){
   const edge=next[base];points.push(...edge.points.slice(1));base=edge.b;stops.push(base)
  }
  if(base!==key)return null;
  return {points:points.filter((p,i)=>!i||pathMeters8(p,points[i-1])>.002),stops:stops.filter(k=>g.world.spot[k]),key}
 }
 return {connect,destinations}
})();
function makeEscort8(g,k){
 const route=roadNetwork8.connect(g,k);
 if(!route)return null;
 const w=g.walker,pts=route.points,entry=['escort',niceName(k,g.world),g.key,k];
 if(g.lightMode){
  const stops=route.stops.filter((q,i)=>q!==g.key&&g.world.spot[q]&&q!==route.stops[i-1]);
  return {entry,points:pts,stops,age:0,m:0,cursor:0,distance:stops.length,paused:false,speed:1,lite:true}
 }
 const p=w.p.slice(),path=[[0,...p]];
 let distance=0;
 for(let i=1;i<pts.length;i++){
  const q=pts[i],a=p.slice(),len=pathMeters8(a,q),segments=Math.ceil(len/.073);
  for(let j=1;j<=segments;j++){
   if(!w.nav.try(p,lerp(a[0],q[0],j/segments),lerp(a[1],q[1],j/segments),false))return null;
   distance+=len/segments;
   path.push([distance,...p])
  }
 }
 const e=Object.create(GuideWalk.prototype);
 Object.assign(e,{entry,points:pts,path,distance,m:0,speed:1.33,cursor:0,done:false,age:0,heel:0,avatar:w,foot:g.foot,paused:false,lookX:0,lookY:0,yaw:w.yaw,pitch:w.pitch,cam:w.view()});
 return e
}
const legs8={
 walkin:['hua','ball'],avenue:['hua','ball'],gate:['hua','avenue'],hua:['balcony','boya'],behind:['boya','balcony'],
 pool:['east','hua'],east:['balcony','boya'],balcony:['class','boya'],class:['boya','library'],stairs:['balcony','class'],
 boya:['pavilion','sail'],sail:['pavilion','boya'],couplet:['pavilion','arch'],pavilion:['arch','west'],arch:['earth','office'],
 west:['plaza','boya'],court:['boya','west'],plaza:['science','west'],science:['art','library'],earth:['art','pavilion'],
 art:['dial','library'],dial:['earth','field'],library:['field','science'],office:['earth','arch'],
 ball:['field','dorm'],gym:['field','meal'],field:['goal','lunch'],stand:['goal','lunch'],goal:['lunch','library'],
 meal:['lunch','dorm'],lunch:['dorm','field'],dorm:['path','hua'],path:['ball','hua']
};
function roadLabel8(k){
 return ({balcony:'三楼走廊',class:'临湖教室',hua:'红「華」',west:'四号楼',boya:'博雅湖',pavilion:'知行亭',lunch:'一楼餐厅',field:'蓝跑道',dorm:'学生公寓'})[k]||SIMPLE_TOUR.spots[k]?.label||'校内'
}
Object.assign(Campus.prototype,{
 stopEscort8(keep=true){
  if(!this.escort8)return;
  const dest=this.escort8.entry[3];
  if(keep)this.pendingRoad8=dest;
  this.escort8=null;this.walker.stop?.();this.fresh=true;
  document.body.classList.remove('escort8');
  if(!keep){this.pendingRoad8=null;this.branch8=null}
  if(this.entered)this.saveHere();
  this.paintRoad8?.(true)
 },
 leaveRoute8(hint=true){
  this.stopEscort8(false);this.pace8='free';this.pendingRoad8=this.branch8=null;this.aim7=null;
  this.updateCount();this.paintRoad8(true);this.keepHUD();
  if(hint)this.hint('自己走吧。点左上角，随时能再带路。',2450)
 },
 walkTo8(key,pace=1){
  if(!this.entered){this.promptDoor();return false}
  if(!this.world.spot[key]||this.currentPlay7)return false;
  if(this.panel==='atlas7')return false;
  if(this.panel)closeSheet(this);
  if(this.world.spot[key].fly){this.teleport(key);return true}
  if(this.guide)this.endRoute();
  if(this.trackSound8&&this.trackSound8!==key)this.stopListening8();
  if(this.walker.fly)this.land8?.(true);
  this.stopEscort8(false);this.climbing7=false;this.followCorner7=null;
  this.input.clear(true);this.walker.stop();this.clearFeedback();this.keepHUD();
  const escort=makeEscort8(this,key);
  if(!escort){
   this.hint('这段路暂时走不通。挪到空地再试，或点地图直达。',3560);
   return false
  }
  this.pendingRoad8=this.branch8=null;this.aim7=null;
  this.pace8='walk';this.escort8=escort;
  this.resetFollow();this.fresh=true;this.hideHelp7();this.quietTip();this.lastRoadRender8='';
  document.body.classList.add('escort8');
  if(escort.distance<(this.lightMode?.5:.62)){this.endWalk8();return true}
  if(pace!==1)escort.speed=pace;
  this.paintRoad8(true);return true
 },
 stepWalk8(dt,moving){
  const a=this.escort8;if(!a)return false;
  if(this.guide||this.currentPlay7||this.walker.fly){this.stopEscort8(false);return false}
  if(moving&&(Math.abs(moving.x)>.095||Math.abs(moving.y)>.095)){
   this.stopEscort8(true);return false
  }
  if(!a.paused){
   if(a.lite){
    a.age+=dt*a.speed;
    if(!this.lowMotion&&!this.input.drag)this.walker.turn(dt*.048,0);
    if(a.age>(a.cursor?3.26:.94)){
     const id=a.stops[a.cursor++];a.m++;a.age=0;
     if(id){
      this.key=id;this.walker.go(this.world.spot[id]);this.latest='';this.resetFollow();
      this.visitBranch8?.(id);this.reveal(.381,342);this.fresh=true;
      this.recordPath7?.();this.saveHere()
     }
     if(a.cursor>=a.stops.length){this.endWalk8();return true}
    }
   }else{
    a.update(dt);
    if(a.done){this.endWalk8();return true}
   }
  }
  this.paintRoad8();return true
 },
 endWalk8(){
  if(!this.escort8)return;
  const key=this.escort8.entry[3];this.stopEscort8(false);
  this.routeRest8=0;this.key=key;this.branch8=key;this.pendingRoad8=null;
  this.refreshMap?.();this.keepHUD();this.updateCount();
  this.paintRoad8(true);this.saveHere();
  this.sound.tone(660,718,.18,.036,.02)
 },
 paintRoad8(force=false){
  const node=el('pathBar8');if(!node||!this.walker)return;
  const a=this.escort8,k=a?.entry?.[3]||this.pendingRoad8,v=this.branch8;
  const visible=this.entered&&!this.currentPlay7&&!this.welcome&&!this.guide&&!this.clean&&!this.walker.fly&&!!(k||v)&&!this.feedbackActive;
  node.hidden=!visible;document.body.classList.toggle('hasPath8',visible);if(!visible)return;
  const at=a?Math.max(0,Math.ceil(a.distance-a.m)):0,branch=!!v&&!k;
  const code=[k,v,a?.paused,!!a,branch,a?.speed].join();
  if(force||this.lastRoadRender8!==code){
   this.lastRoadRender8=code;
   if(a){
    node.innerHTML='<button class="where8" id="routeDest8" title="换个地方">'+icon('trail')+'<span>'+roadLabel8(k)+'</span><em id="left8"></em></button><button id="halt8">'+(a.paused?'继续':'停下')+'</button><button id="pace8">'+(a.speed<1.5?'快走':'慢走')+'</button><button id="noRoad8">自己走</button>';
    press('routeDest8',()=>this.missionList());
    press('halt8',()=>{a.paused=!a.paused;this.paintRoad8(true)});
    press('pace8',()=>{a.speed=a.speed>=1.5?(a.lite?1:1.12):(a.lite?1.77:1.86);this.paintRoad8(true)})
   }else if(k){
    node.innerHTML='<button id="backOn8">'+icon('trail')+'继续去'+roadLabel8(k)+'</button><button id="noRoad8">自由探索</button>';
    press('backOn8',()=>this.walkTo8(k))
   }else{
    const [one,two]=legs8[v]||['hua','boya'];
    node.innerHTML='<button id="branchA8">'+icon('trail')+'去'+roadLabel8(one)+'</button><button id="branchB8">去'+roadLabel8(two)+'</button><button id="noRoad8">自己走</button>';
    press('branchA8',()=>this.walkTo8(one));press('branchB8',()=>this.walkTo8(two))
   }
   press('noRoad8',()=>this.leaveRoute8())
  }
  if(a&&el('left8')){
   const label=a.lite?at+' 站':at+' m';if(el('left8').textContent!==label)el('left8').textContent=label
  }
 },
 roadMap8(ctx,pr,p){
  const a=this.escort8;
  let marks=null;
  if(a&&!a.lite){
   marks=[p];for(let m=a.m+1;m<a.distance;m+=2.12)marks.push(a.sample(m));marks.push(a.path.at(-1).slice(1))
  }else if(a)marks=[p,...a.stops.slice(a.cursor).filter(k=>ROAD8.nodes[k]).map(k=>ROAD8.nodes[k])];
  else if(this.ring8)marks=this.ring8.rings.slice(this.ring8.index).map(r=>r.p);
  if(!marks?.length)return;
  ctx.save();ctx.beginPath();
  for(const x of marks)ctx.lineTo(...pr.screen(...x));
  ctx.strokeStyle='#0023349c';ctx.lineJoin='round';ctx.lineCap='round';ctx.lineWidth=4.5;ctx.stroke();
  ctx.strokeStyle='#ffdf94';ctx.lineWidth=2.4;ctx.stroke();
  const t=pr.screen(...(this.ring8?marks[0]:marks.at(-1)));
  ctx.beginPath();ctx.arc(...t,4,0,Math.PI*2);ctx.fillStyle='#f6c96f';ctx.fill();
  ctx.strokeStyle='#413727';ctx.lineWidth=1;ctx.stroke();ctx.restore()
 }
});


// The walker owns the contact point. The airborne body has its own world-space
// altitude. Camera, clothes and audio read this state, never the saved position.
function poseLite9(r,g,j){
 if(!r.actor.hidden){
  const id=canonical8(g.wear);
  if(r.leapOutfit9!==id){
   r.leapOutfit9=id;r.leapFrame9=-1;
   r.leapSheet9=new Image();r.leapSheet9.src='a/u7/'+id+'-leap9.webp'
  }
 }
 const sheet=r.leapSheet9;
 if(!j||r.actor.hidden||!sheet?.complete||sheet.naturalWidth!==1088){
  if(r.leapCanvas9&&!r.leapCanvas9.hidden){r.leapCanvas9.hidden=true;r.actor.style.visibility=''}
  return
 }
 if(!r.leapCanvas9){
  const c=r.leapCanvas9=document.createElement('canvas');
  c.id='liteLeap9';c.width=272;c.height=480;c.setAttribute('aria-hidden','true');
  r.actor.after(c)
 }
 const c=r.leapCanvas9,n=j.landing>=0?11:j.age<leap9.prep?0:Math.min(10,1+Math.floor(j.phase*10));
 if(n!==r.leapFrame9){
  const ctx=c.getContext('2d');if(!ctx)return;
  ctx.clearRect(0,0,272,480);
  ctx.drawImage(sheet,n%4*272,Math.floor(n/4)*480,272,480,0,0,272,480);
  r.leapFrame9=n
 }
 c.style.translate=r.actor.style.translate;c.hidden=false;r.actor.style.visibility='hidden'
}
const leap9={prep:.062,launch:4.16,gravity:13.7,recover:.168};
const float9=leap9.launch*2/leap9.gravity;
const ramp9=t=>smooth(clamp(t));
function top9(n,x,y,z,floor){
 // The low stone borders in the palm avenue are solid until the soles clear
 // them. Keep the gates, trees, water, walls and the upper floors in Footing.
 if(y< -84||y> -30||Math.abs(x)>11.2||z>1.12||floor>.31)return floor;
 const toes=Math.max(z,n.airZ9??-Infinity);
 if(toes<.5)return floor;
 for(const b of n.table.get(n.key(x,y))||n.empty){
  if(b.b<0||b.t<.5||b.t>.55||b.h<4||b.h>5.4||b.t>toes+.002)continue;
  const dx=Math.max(0,Math.abs(x-b.x)-b.w),dy=Math.max(0,Math.abs(y-b.y)-b.h);
  if(dx*dx+dy*dy<BODY*BODY)return b.t
 }
 return floor
}
Object.assign(Campus.prototype,{
 jumpAllowed9(){
  return this.page==='play'&&this.ready&&this.walker&&!this.walker.fly&&!this.welcome&&!this.photo&&!this.guide&&!this.race&&!this.act&&!this.currentPlay7&&!this.climbing7&&!this.rising7&&!this.feedbackActive&&!this.door7?.scan&&!this.launch8&&!this.ring8
 },
 setupJump9(){
  const button=el('jump9');
  // Start on contact so a second thumb works while the joystick is held.
  button.onpointerdown=e=>{
   if(e.button!==0)return;
   e.preventDefault();e.stopPropagation();
   this.startJump9()
  };
  button.onclick=e=>{e.preventDefault();button.blur();if(!e.detail)this.startJump9()};
  button.oncontextmenu=e=>e.preventDefault();
  document.addEventListener('keydown',e=>{
   if(e.code!=='Space'||e.isComposing||e.metaKey||e.ctrlKey||e.altKey||this.panel||this.page!=='play'||this.walker?.fly||this.guide||this.photo||this.race||this.currentPlay7||this.act||this.welcome||window.HYMemories?.active?.())return;
   if(shouldType(e)||e.target.closest?.('a,button,[contenteditable=true],[role=dialog]'))return;
   e.preventDefault();e.stopImmediatePropagation();
   if(!e.repeat)this.startJump9()
  },true)
 },
 startJump9(){
  if(!this.jumpAllowed9()||this.panel||document.hidden||window.HYMemories?.active?.())return;
  if(this.jump9){
   // Accept a fresh tap in the very last part of landing, never a held key.
   if(this.jump9.landing>=.08)this.jump9.queued=true;
   return
  }
  if(this.escort8)this.stopEscort8(true);
  this.sharedHold=false;this.learn7('jump');this.keepHUD();
  const w=this.walker;
  this.jump9={actor:w,base:w.p,age:0,phase:0,height:0,weight:0,bend:0,run:0,landing:-1,z:w.p[2],origin:w.p[2],v:leap9.launch};
  el('jump9').classList.add('leaping9')
 },
 endJump9(){
  const a=this.jump9;
  if(!a)return;
  if(a.actor.nav)a.actor.nav.airZ9=undefined;
  this.jump9=null;el('jump9').classList.remove('leaping9');
  if(this.lightMode&&el('liteActor')){
   el('liteActor').style.translate='';el('liteActor').style.visibility='';
   if(el('liteLeap9'))el('liteLeap9').hidden=true
  }
 },
 beforeJump9(dt){
  const w=this.walker,a=this.jump9,allowed=this.jumpAllowed9();
  const b=el('jump9'),show=!!allowed&&!this.clean&&!this.panel;
  if(b.hidden===show)b.hidden=!show;
  if(!a)return;
  if(!allowed||a.actor!==w||a.base!==w.p){this.endJump9();return}
  const speed=Math.hypot(w.vx||0,w.vy||0);
  a.run=Math.max(a.run,clamp(speed/4.8));
  if(a.landing>=0){
   a.landing+=dt;
   const t=a.landing/leap9.recover;
   a.weight=1-ramp9(t);
   a.bend=.86*Math.sin(Math.PI*clamp(t))**2;
   if(t>=1){this.endJump9();if(a.queued)this.startJump9()}
   return
  }
  a.age+=dt;
  const t=a.age/leap9.prep;
  a.weight=ramp9(t);
  if(t<1){a.bend=.72*Math.sin(Math.PI*t)**2;return}
  const step=Math.min(dt,a.age-leap9.prep);
  a.bend=0;
  const next=a.z+a.v*step-.5*leap9.gravity*step*step;
  a.v-=leap9.gravity*step;
  a.phase=clamp((a.age-leap9.prep)/float9);
  a.z=next;
  if(!this.lightMode){
   const n=w.nav,[x,y,z]=w.p;
   // Cap ascent at the soffit under a balcony; side collisions stay active.
   for(const box of n.table.get(n.key(x,y))||n.empty){
    if(box.b<z+1.73||box.b>next+1.81)continue;
    const dx=x-box.x,dy=y-box.y;
    if(Math.abs(dx*box.c+dy*box.s)>box.w+BODY||Math.abs(-dx*box.s+dy*box.c)>box.h+BODY)continue;
    a.z=Math.max(z,Math.min(a.z,box.b-1.81));a.v=Math.min(0,a.v)
   }
   n.airZ9=a.z
  }
 },
 afterJump9(){
  const a=this.jump9,w=this.walker;
  if(!a)return;
  if(w.nav)w.nav.airZ9=undefined;
  if(!this.jumpAllowed9()||w.p!==a.base){this.endJump9();return}
  if(a.landing>=0)return;
  const ground=w.p[2];
  if(a.age<leap9.prep){a.z=ground;a.origin=ground;return}
  if(!this.lightMode&&Math.abs(ground-a.origin)>.18){
   // Ground tracking normally smooths stairs. A jump needs the full correction
   // on the instant the contact point transfers from paving to a raised edge.
   w.height=ground+HEAD+w.eyeOffset;a.origin=ground
  }
  a.height=Math.max(0,a.z-ground);
  if(a.height>.0001||a.v>0)return;
  a.phase=1;a.landing=0;a.height=0;a.bend=0;
  if(!this.lightMode){
   w.travel=Math.floor(w.travel+.5);w.foot=w.travel;
   if(ground<.25){
    const c=Math.cos(w.yaw),s=Math.sin(w.yaw);
    for(const side of [-.102,.102])w.steps.set([w.p[0]+side*c,w.p[1]-side*s,c,-s],w.stepCount++%16*4)
   }
  }
  this.foot?.(w.p,0,a.run>.42,w.nav?.level||'')
 },
 jumpCamera9(q){
  const a=this.jump9;if(!a||this.lightMode)return;
  const first=q.cam===q.eye;
  const lift=a.height*(first?.95:.42)-a.bend*(first?.088:.042);
  const add=(c,h)=>({...c,p:[c.p[0],c.p[1],c.p[2]+h],at:[c.at[0],c.at[1],c.at[2]+h]});
  const h=lift*(this.lowMotion?.33:1);
  q.cam=add(q.cam,h);
  q.eye=first?q.cam:add(q.eye,a.height);
  if(q.actorSight)q.actorSight[2]+=a.height
 }
});

if(!/^[?].*(?:[?&])(?:compose|r|m)=/.test('?'+location.search)){
 const huayi=window.huayi=new Campus();
 huayi.openSchool();huayi.readyForReturn();
}
