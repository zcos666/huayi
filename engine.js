const ART=["t00.jpg", "t01.jpg", "t02.jpg", "t03.jpg", "t04.jpg", "t05.jpg", "t06.jpg", "t07.jpg", "t08.jpg", "t09.jpg", "t10.jpg", "t11.jpg", "t12.jpg", "t13.jpg", "t14.jpg", "t15.jpg", "t16.jpg", "t17.jpg", "t18.jpg", "sky03.jpg", "sky06.jpg"],GLSL={"accum.frag":"in vec2 uv;\nuniform sampler2D sample0;\nuniform float weight;\nlayout(location=0) out vec4 frag;\nvoid main(){\n vec3 c=texelFetch(sample0,ivec2(gl_FragCoord.xy),0).rgb;\n frag=vec4(c*c*weight,weight);\n}\n","base.glsl":"precision highp float;\nprecision highp int;\nprecision highp sampler2D;\nprecision highp sampler2DArray;\nprecision highp sampler2DShadow;\nuniform mat4 VP, lightFar, lightNear, topProj;\nuniform vec3 eye,forward,rightDir,upDir,sun;\nuniform vec2 focal,res;\nuniform float sec, season, dusk, waterZ, quality, mirror, proof, build, wind;\nuniform vec4 rings,twilight;\nuniform sampler2D skyA,skyB;\nconst float PI=3.141592654;\nconst float TWOPI=6.283185307;\nfloat sat(float a){return clamp(a,0.,1.);}\nvec3 sat(vec3 v){return clamp(v,0.,1.);}\nfloat sq(float x){return x*x;}\nfloat max3(vec3 v){return max(max(v.r,v.g),v.b);}\nfloat lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}\nfloat rnd(vec2 p){\n vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);\n}\nfloat rnd1(float x){return fract(4375.027*sin(mod(x*13.32,27.)));}\nvec3 viewRay(vec2 uv){vec2 xy=(uv*2.-1.)*focal;return forward+rightDir*xy.x+upDir*xy.y;}\nvec3 gradSun(){return mix(mix(vec3(1.,.842,.636),vec3(1.,.924,.843),season),vec3(1.,.422,.189),dusk);}\nvec3 fogcol(vec3 d){\n float az=pow(sat(dot(d,normalize(vec3(sun.xy,.081)))),4.);\n return mix(mix(vec3(.795,.858,.929),vec3(1.,.894,.764),az*(.78-.44*season)),mix(vec3(.273,.379,.587),vec3(1.,.476,.265),az*.864),dusk);\n}\nvec3 sky(vec3 d){\n d=normalize(d);\n float a=atan(d.y,d.x),b=asin(clamp(d.z,-1.,1.)),s=dot(d,sun);\n vec2 pa=vec2((a-atan(sun.y,sun.x))/TWOPI+.6128,.5-b/PI);\n // Longitude folds at pi. An explicit mip protects the sky seam,\n // including a camera pointing nearly straight up.\n float horizonMip=clamp(log2(489.*focal.y/res.y),.0,3.);\n vec3 a0=textureLod(skyA,pa+vec2(.00012*sec,.0),horizonMip).rgb;\n vec3 a1=textureLod(skyB,vec2(pa.x-.045+.00015*sec,.5-b/PI),horizonMip).rgb;\n vec3 H=max(vec3(.01),exp2(mix(a0,a1,.118+.682*season)*8.5-4.8)-.036);\n vec3 c=H/(.866+H*.292);\n c=mix(c,lum(c)*vec3(.86,.96,1.12),season*.53);\n c=mix(c,c*mix(vec3(.089,.153,.371),vec3(1.19,.386,.171),pow(sat(1.-d.z),5.)),dusk);\n float area=smoothstep(-.163,.273,d.z);\n c=mix(fogcol(d)*fogcol(d)*1.118,c*(1.087-.43*season),area);\n c+=vec3(1.,.378,.086)*.44*pow(sat(dot(d,normalize(vec3(sun.xy,.064)))),37.)*dusk;\n c+=gradSun()*(.044+.844*(1.-season))*(pow(sat(s),14.)*.26+pow(sat(s),300.)*.72+pow(sat(s),3400.)*1.84);\n c+=gradSun()*smoothstep(.99991,.99999,s)*(4.-3.955*season);\n return c;\n}\nvec3 tone(vec3 v){\n v=max(v,vec3(.0));v*=1.21+.169*season-.124*dusk;\n vec3 y=(v*(1.99*v+.151))/(v*(1.985*v+.826)+.162);\n return pow(sat(y),vec3(.487));\n}\nvec3 aerial(vec3 rgb,vec3 d,float z){\n float depth=max(z-8.,0.);\n float x=smoothstep(-.71,.56,d.z);\n float height=smoothstep(10.,106.,eye.z);\n float h=(.00136+.002117*season+.000526*dusk)*mix(1.,.336,height);\n h*=1.+.66*height*smoothstep(346.,728.,z);\n float t=1.-exp(-pow(max(.0001,depth*h),1.23));\n t*=mix(.92,1.,x);\n vec3 body=mix(rgb,fogcol(d),sat(t));\n // Keep the unmodelled outer fringe in the atmospheric layer at high altitude.\n if(eye.z>18.){\n  vec2 offset=(eye.xy+d.xy*z-vec2(53.,58.))*vec2(.821,1.);\n  float veil=height*smoothstep(255.,674.,length(offset))*smoothstep(62.,222.,z);\n  float cloud=height*smoothstep(373.,721.,z);\n  vec3 distant=mix(fogcol(d),tone(sky(d)),smoothstep(410.,809.,z));\n  float heat=(.419+.229*season)*cloud;\n  body=mix(body,distant,1.-(1.-veil*.957)*(1.-heat));\n }\n return body;\n}\n\n","depth.frag":"void main(){}\n","edge.frag":"in vec3 worldPos;\nlayout(location=0) out vec4 frag;\nlayout(location=1) out vec4 norms;\nvoid main(){\n float d=distance(worldPos,eye);\n frag=vec4(mix(vec3(.618,.887,.994),vec3(.138,.242,.333),smoothstep(15.,240.,d)),.02);norms=vec4(.5,.5,.5,0.);\n}\n","finish.frag":"in vec2 uv;\nlayout(location=0) out vec4 frag;\nuniform sampler2D color0,zbuf,nbuf;\nuniform float focus,aperture,grade,ev,bars;\nuniform vec2 shift;\nuniform vec4 accent,tray;\n#ifdef HUAYI_TAA\nuniform mat4 previous;\nuniform sampler2D prevColor;\nuniform float weight0,stillness;\nfloat depthCode(float t){return log2(max(t,.145)/.145)*.0757;}\n#endif\nfloat depth(vec2 t){\n float v=texture(zbuf,t).x;\n return .145*1330./(1330.-v*(1330.-.145));\n}\nvec4 readColor(vec2 v){return texture(color0,clamp(v,vec2(.0001),vec2(.9999)));}\nvoid main(){\n vec2 texel=1./res;\n vec2 st=uv+shift;vec2 fc=(st-.5)*vec2(res.x/res.y,1.);\n float rad2=dot(fc,fc);\n vec4 col=readColor(st);\n vec3 rgb=col.rgb;\n vec4 no=texture(nbuf,st);\n vec3 n=no.xyz*2.-1.;\n float z=depth(st),a=0.;\n vec3 dir=viewRay(st);\n float ratio=1./(2.*focal.y*max(z,.25));\n float u=0.;\n if(z<221.&&quality>.01&&no.a>.25&&proof<.95){\n  float radius=min(2.8,.184+z*.082);\n  float rp=clamp(radius*ratio*res.y,4.1,56.);\n  float ang=rnd(floor(gl_FragCoord.xy))*.764;\n  for(int i=0;i<12;i++){\n   float t=(float(i)+.4)/12.;\n   float rad=.74+rp*sq(t);\n   float theta=ang+2.39996*float(i);\n   vec2 delta=texel*vec2(cos(theta),sin(theta))*rad;\n   vec2 q=st+delta;\n   float d=depth(q);\n   vec3 r=viewRay(q)*d-dir*z;\n   float l=length(r);\n   if(l>z*.00032&&l<radius*1.75){\n    a+=sat((dot(n,r)-.0039-.00029*z)/l-.093)*sat(1.-l/(radius*1.75));\n    if(d<z-.027*z-.091)u+=1.;\n   }\n  }\n }\n float contact=1.-sat(a*.127)*.68;\n vec3 xa=readColor(st+vec2(texel.x,0.)).rgb,xb=readColor(st-vec2(texel.x,0.)).rgb;\n vec3 ya=readColor(st+vec2(0.,texel.y)).rgb,yb=readColor(st-vec2(0.,texel.y)).rgb;\n float la=lum(xa),lb=lum(xb),lc=lum(ya),ld=lum(yb);\n float r=max(max(la,lb),max(lc,ld))-min(min(la,lb),min(lc,ld));\n if(r>.071){\n  vec2 grad=vec2(lc-ld,lb-la);\n  vec2 off=texel*grad/(max(abs(grad.x),abs(grad.y))+.0001)*.778;\n  vec3 alt=.25*(readColor(st-off).rgb+readColor(st+off).rgb+readColor(st+off*.423).rgb+readColor(st-off*.423).rgb);\n  rgb=mix(rgb,alt,clamp(.27+1.23*r,.22,.754));\n }else rgb+=.143*(rgb-(xa+xb+ya+yb)*.25);\n rgb*=mix(vec3(.847,.896,.937),vec3(1.),contact)*contact;\n if(quality>.36&&proof<.97){\n  float bokeh=aperture>0.?min(.024,abs(z-focus)*aperture/max(z,.4)):.0;\n  vec3 glow=vec3(0),blur=rgb;\n  float d=1.;\n  for(int i=0;i<14;i++){\n   float t=(float(i)+.5)/14.;\n   float theta=2.39996*float(i)+.123;\n   vec2 unitD=vec2(cos(theta)*res.y/res.x,sin(theta));\n   vec4 q=readColor(st+unitD*(.001+sq(t)*.03));\n   glow+=q.rgb*(q.a*.61+smoothstep(.869,1.,lum(q.rgb))*.14);\n   if(bokeh>.00036){\n    vec2 a0=st+unitD*sqrt(t)*bokeh;\n    vec3 c=readColor(a0).rgb;float k=1.+lum(c)*lum(c)*2.;\n    if(depth(a0)+.24<min(z,focus))k*=.067;\n    d+=k;blur+=c*k;\n   }\n  }\n  rgb=mix(rgb,blur/d,smoothstep(.0003,.002,bokeh));\n  rgb+=glow*(.032+.021*dusk);\n }\n float sd=sat(dot(sun,normalize(dir)));\n rgb+=vec3(1.,.746,.444)*pow(sd,12.)*.088*(1.-.79*season);\n // The steam is integrated in front of the depth buffer. Its source travels with the tray.\n if(tray.w>0.){\n  vec3 vapourEye=eye-tray.xyz;\n  float t0=dot(-vapourEye+vec3(0.,0.,.12),dir)/dot(dir,dir);\n  float tmin=max(t0-.216,.108),tmax=min(z-.003,t0+.216);\n  vec3 closePoint=vapourEye+t0*dir;\n  if(tmax>tmin&&dot(closePoint.xy,closePoint.xy)<.079){\n   float density=0.;\n   for(int ii=0;ii<11;ii++){\n    float dist=mix(tmin,tmax,(float(ii)+.5)/11.);\n    vec3 v=vapourEye+dir*dist;\n    float rise=v.z;\n    if(rise<.0||rise>.31)continue;\n    float fade=(1.-smoothstep(.016,.293,rise))*smoothstep(.001,.023,rise);\n    float s=31.*rise-sec*3.58;\n    vec2 p=v.xy-vec2(sin(s*.743+sec*.13),cos(s*.513))*(.006+.061*rise);\n    float phase=sin(s*.686+p.y*32.1)*.789;\n    float width=.0044+rise*.011;\n    density+=exp(-dot(p,p)/width)*fade*(.435+.171*sin(p.x*84.+phase*3.)+.176*cos(p.y*91.-s));\n   }\n   rgb=mix(rgb,vec3(.995,.977,.94),clamp(density*(tmax-tmin)*.381,0.,.336));\n  }\n }\n // camera stock: cool shade, warm window light and a slight toe\n vec3 c=max(vec3(.0005),rgb);\n vec3 lo=mix(vec3(.029,.047,.063),vec3(.023,.038,.078),season);\n c=mix(lo,c,vec3(.975,.979,.98));\n float l=lum(c);\n c+=(1.-smoothstep(.14,.66,l))*vec3(-.014,.001,.023);\n c+=smoothstep(.42,.93,l)*mix(vec3(.027,.012,-.012),vec3(-.012,.003,.019),season);\n c=mix(vec3(lum(c)),c,mix(.921,.814,season)+.056*dusk);\n c=mix(c,smoothstep(vec3(.019),vec3(1.008),c),.288);\n c=c*(1.-.202*smoothstep(.081,1.09,rad2));\n c=mix(rgb,c,grade)*ev;\n if(accent.a>0.){\n  c=mix(c,accent.rgb,accent.a);\n }\n c+=.011*(rnd(st*res+floor(sec*23.)*.31)-.5);\n if(abs(uv.y-.5)>.5-bars)c=vec3(.014,.021,.028);\n #ifdef HUAYI_TAA\n // Reproject the previous pixel centre, not the jittered sample. History\n // confidence drops on disocclusion and on changing highlights.\n if(weight0>.0){\n  vec4 prev=previous*vec4(eye+dir*z,1.);\n  vec2 p=.5+.5*prev.xy/max(prev.w,.001);\n  vec4 h=texture(prevColor,p);\n  vec3 lo4=min(min(xa,xb),min(ya,yb));\n  vec3 hi4=max(max(xa,xb),max(ya,yb));\n  float span=max(0.,lum(hi4-lo4));\n  vec3 dc=vec3(.041+.18*span);\n  vec3 corrected=clamp(h.rgb,min(lo4,c)-dc,max(hi4,c)+dc);\n  float disOcclusion=.016+min(.029,span*.041);\n  float reliable=1.-smoothstep(disOcclusion,disOcclusion*2.17,abs(h.a-depthCode(prev.w)));\n  float inside=float(prev.w>0.&&all(greaterThan(p,vec2(.001)))&&all(lessThan(p,vec2(.999))));\n  float moving=1.-smoothstep(.074,.208,abs(lum(c-h.rgb))-span*.343);\n  float stable=stillness*(1.-.74*step(.001,abs(uv.x-st.x)+abs(uv.y-st.y)));\n  float trust=mix(mix(.14,1.,reliable)*mix(.43,1.,moving),1.,stable);\n  c=mix(c,mix(corrected,h.rgb,stable*.901),weight0*inside*trust);\n }\n frag=vec4(c,depthCode(z));\n #else\n frag=vec4(c,1);\n #endif\n}\n","gpass.frag":"in vec3 worldPos;\nin vec3 normalW;\nin float shade;\nin vec2 leafCard;\nuniform float canopy;\nuniform vec4 actorSight;\nuniform float stage;\nflat in int mat;\nuniform sampler2DArray skins;\nlayout(location=0) out vec4 surface;\nlayout(location=1) out vec4 coords;\n// The exact position along the camera ray is kept to 1/8192 m, even across campus.\n// The signed octahedral normal uses 12+12 bits (zero has an exact encoding).\nuniform float layerCoverage;\nvoid main(){\n if(layerCoverage<.9999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>layerCoverage)discard;\n if(mirror>.5&&worldPos.z<waterZ-.006)discard;\n if(actorSight.w>0.5&&stage==19.0&&mirror<.5&&gl_FragCoord.w>.18){\n  vec3 dest=actorSight.xyz-eye;float t=clamp(dot(worldPos-eye,dest)/max(.001,dot(dest,dest)),0.,1.);\n  vec3 delta=(worldPos-eye-t*dest)*vec3(1.,1.,.54);float coverage=smoothstep(.42,.836,length(delta));\n  if(coverage<.001||fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>coverage)discard;\n }\n float tone=shade;\n float farCard=smoothstep(32.,69.,1./gl_FragCoord.w);\n if(leafCard.x>=-.001){\n  vec4 bud=texture(skins,vec3(leafCard,mat==M_CEDAR?20.:19.),-.246);\n  if(bud.a<.449+farCard*.588)discard;\n  tone*=.59+.841*bud.r;\n }else if(mat==M_SNOW&&stage==19.&&canopy>.5){\n  vec2 uv=vec2(worldPos.x+.389*worldPos.y,worldPos.z+.621*worldPos.y);\n  float rough=texture(skins,vec3(uv*.857,18.)).g;\n  if(rough<.381*(1.-farCard))discard;\n }else if(mat==M_FERN||mat==M_CAMPHOR||mat==M_LEAF||mat==M_SHADELEAF||mat==M_PALM||mat==M_PRUNE||mat==M_LAUREL||mat==M_BUTTER||mat==M_CEDAR||mat==M_BAMBOO){\n  float fine=1.-smoothstep(25.,143.,gl_FragCoord.w>0.?1./gl_FragCoord.w:300.);\n  if(fine>.018){\n   vec2 t=vec2(worldPos.x+.389*worldPos.y, worldPos.z+.621*worldPos.y);\n   float a=texture(skins,vec3(t*.357,18.)).r;\n   float b=texture(skins,vec3(t*.712,18.)).b;\n   if(.462*a+.538*b<(.416+canopy*.183*(1.-farCard))*fine)discard;\n  }\n }\n vec3 n=normalW/max(.00001,dot(abs(normalW),vec3(1.)));\n vec2 e=n.z<0.?(1.-abs(n.yx))*mix(vec2(-1.),vec2(1.),step(0.,n.xy)):n.xy;\n vec2 b=floor(e*2047.+2047.5);\n vec2 q=floor(b/16.);\n surface=vec4(q,dot(b-q*16.,vec2(16.,1.)),float(mat))/255.;\n float z=floor(8192./gl_FragCoord.w+.5);\n coords=vec4(floor(z/65536.),mod(floor(z/256.),256.),mod(z,256.),min(255.,tone*141.))/255.;\n}\n","halo.frag":"in float intensity;\nout vec4 frag;\nvoid main(){\n vec2 v=gl_PointCoord*2.-1.;float r=length(v);\n float a=max(0.,1.-r);\n float weight=a*a*(.34+.41*a)+1.7*exp(-r*26.)+1.23*exp(-r*r*236.);\n weight+=.261*a*a*exp(-abs(v.y*87.-v.x*1.61));\n frag=vec4(vec3(1.,.621,.294)*weight*intensity,0.);\n}\n","halo.vert":"layout(location=0) in vec4 bulb;\nout float intensity;\nuniform sampler2D zbuf;\nvoid main(){\n gl_Position=VP*vec4(bulb.xyz,1.);\n float z=gl_Position.w;vec2 st=gl_Position.xy/max(.001,z)*.5+.5;\n float v=textureLod(zbuf,clamp(st,.001,.999),0.).r;\n float d=.145*1330./(1330.-v*(1330.-.145));\n float r=clamp(4.26+bulb.w*2.81,3.,9.);\n intensity=mix(.011*season,.237,dusk)*(.53+.373*min(2.,bulb.w));\n intensity*=1.-smoothstep(66.,232.,z);\n if(z<.24||d<z-.696||min(st.x,st.y)<0.||max(st.x,st.y)>1.)\n  intensity=0.;\n gl_PointSize=clamp(r*res.y/(2.*focal.y*max(z,1.5)),5.,min(res.x*.812,678.));\n}\n","print.frag":"in vec2 uv;\nuniform sampler2D total;\nlayout(location=0) out vec4 frag;\nvoid main(){\n vec4 p=texture(total,uv);\n vec3 c=sqrt(max(vec3(0),p.rgb)/max(p.a,.001));\n vec2 delta=1./res;\n vec3 neighbours=.25*(texture(total,uv+vec2(delta.x,0.)).rgb+texture(total,uv-vec2(delta.x,0.)).rgb+texture(total,uv+vec2(0.,delta.y)).rgb+texture(total,uv-vec2(0.,delta.y)).rgb);\n c+=clamp(.149*(c-sqrt(max(vec3(.00002),neighbours)/p.a)),-.015,.015);\n c+=.0067*(rnd(uv*res+vec2(sec,sec*.71))-.5);\n frag=vec4(sat(c),1.);\n}\n","quad.vert":"out vec2 uv;\nvoid main(){\n uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);\n gl_Position=vec4(uv*2.-1.,1.,1.);\n}\n","sky.frag":"in vec2 uv;\nlayout(location=0) out vec4 frag;\nlayout(location=1) out vec4 norms;\nvoid main(){\n vec3 d=viewRay(uv);if(mirror>.5)d.z=-d.z;\n vec3 color=tone(sky(d));\n if(proof>0.96)color=mix(vec3(.048,.079,.126),vec3(.115,.177,.236),sat(d.z*1.337+.287));\n else if(proof>0.)color=mix(color,vec3(.873,.894,.907),proof);\n frag=vec4(color,0.);norms=vec4(.5,.5,1,0);\n}\n","snow.frag":"in float intensity;\nin float tail;\nin float pulse;\nout vec4 frag;\nuniform sampler2D zbuf;\nvoid main(){\n if(gl_FragCoord.z>texelFetch(zbuf,ivec2(gl_FragCoord.xy),0).r+.000015)discard;\n vec2 d=gl_PointCoord*2.-1.;d.x-=.278*d.y;d.x/=tail;\n float r=length(d),a=(1.-smoothstep(.083+.24*pulse,1.,r))*intensity;\n frag=vec4(mix(vec3(.966,.98,1.),vec3(.85,.927,1.),dusk),a);\n}\n","snow.vert":"layout(location=0) in vec4 seed;\nout float intensity;\nout float tail;\nout float pulse;\nuniform sampler2D heightField;\nuniform float strength;\nvoid main(){\n float thick=seed.w;\n vec3 extent=vec3(72.,72.,39.);\n vec3 d=seed.xyz*extent;\n float t=sec*(1.+.274*thick);\n d.z-=t*(1.027+seed.x*.816);\n d.x+=.421*t+.528*sin(t*.74+seed.y*39.);\n d.y+=.132*t+.589*sin(t*.514+seed.z*41.);\n vec3 v=mod(d-eye+.5*extent,extent)-.5*extent;\n vec3 p=eye+v;\n float dist=length(v);\n vec3 uv=(topProj*vec4(p,1.)).xyz*.5+.5;\n float height=599.-1199.*textureLod(heightField,uv.xy,0.).r;\n gl_Position=VP*vec4(p,1.);\n float px=res.y/(max(.491,dist)*2.*focal.y);\n float w=.009+.06*pow(thick,5.);\n gl_PointSize=clamp(w*px*1.41,1.52,.051*res.y);\n tail=.56+.32*fract(seed.x*3.);\n intensity=(.31+.53*thick)*smoothstep(.04,.28,dist)*(1.-smoothstep(18.,35.,dist))*strength;\n intensity*=step(height-.011,p.z);\n if(intensity<.002)gl_Position=vec4(-4.,-4.,0.,1.);\n pulse=smoothstep(.15,1.,dist);\n}\n","space.vert":"layout(location=0) in vec3 pos;\nlayout(location=1) in vec4 nm;\nlayout(location=2) in float tint;\nlayout(location=3) in vec4 tr;\nlayout(location=4) in vec4 muls;\nout vec3 worldPos;\nout vec3 normalW;\nout float shade;\nout vec2 leafCard;\nflat out int mat;\nuniform float stage;\nvoid main(){\n mat=int(nm.w+.5);\n float a=tr.w,sc=muls.x,h=muls.y;\n mat2 basis=mat2(cos(a),sin(a),-sin(a),cos(a));\n vec3 n=(nm.xyz-127.)/127.;\n vec3 p=vec3(basis*pos.xy*sc,pos.z*h)+tr.xyz;\n normalW=normalize(vec3(basis*n.xy,n.z*sc/h));\n shade=tint/185.*muls.z;\n leafCard=vec2(-1.);\n if(tint<0.){\n  float label=floor(-tint/256.);\n  leafCard=vec2(mod(label,2.),floor(label*.5));\n  shade=(-tint-label*256.)/185.*muls.z;\n }\n // Slight displacement of the entire crown is phase-locked to its trunk.\n if(wind>.01&&stage==19.&&p.z>1.&&mat>=96&&mat<132){\n  float f=sin(sec*.832+p.y*.32+p.z*.417+tr.x*.557);\n  p.xy+=vec2(1.,.32)*f*wind*.036*smoothstep(1.,9.,p.z);\n }\n if(build<.999&&stage>0.&&stage<20.){\n  float b=smoothstep(-.113,.064,build-muls.w);\n  p.z= -.41+ (p.z+.41)*b;\n }\n worldPos=p;\n if(mirror>.5)p.z=2.*waterZ-p.z;\n gl_Position=VP*vec4(p,1.);\n}","surface.frag":"#ifdef DEFERRED\nin vec2 uvF;\nuniform sampler2D gvec,gmeta,zbuf;\nuniform vec2 sampleOffset;\n#else\nin vec3 worldPos;\nin vec3 normalW;\nin float shade;\nflat in int mat;\n#endif\nlayout(location=0) out vec4 frag;\nlayout(location=1) out vec4 norms;\nuniform sampler2D palette,reflection,heightField,lmap;\nuniform sampler2DArray skins;\nuniform sampler2DShadow smA,smB;\nuniform vec4 footprints[16];\nuniform float wet,steps;\nuniform vec4 trail0,trail1;\nuniform vec4 afterRain[3];\nuniform float filmPrint,lightTime;\nvec3 material(float id,vec2 st){return texture(skins,vec3(st,id)).rgb;}\nvec3 bn(float id,vec2 st){return material(id,st)*2.-1.;}\nfloat hash3(vec3 p){return rnd(p.xy+vec2(.427,3.47)*p.z);}\nvec3 fmb(vec2 p){return material(18.,p);}\nfloat sunShadow(vec3 p,vec3 n){\n float cosz=1.-abs(dot(sun,n));\n vec3 pv=p+n*(.026+.064*cosz);\n vec3 b=(lightNear*vec4(pv,1.)).xyz*.5+.5;\n float distb=max(abs(b.x-.5),abs(b.y-.5));\n bool near=distb<.495&&mirror<.1;\n if(!near)b=(lightFar*vec4(p+n*(.097+.154*cosz),1.)).xyz*.5+.5;\n if(max(abs(b.x-.5),abs(b.y-.5))>=.498)return 1.;\n float v=0.;\n b.z-=(near?.019:.121)/1199.;\n vec2 d=near?vec2(1.)/vec2(textureSize(smB,0)):vec2(1.)/vec2(textureSize(smA,0));\n if(quality<.75||mirror>.5)return near?texture(smB,b):texture(smA,b);\n for(int i=0;i<5;i++){\n  float theta=float(i)*2.5127+.43;\n  vec2 delta=d*vec2(cos(theta),sin(theta))*(.58+.98*season)*(.75+float(i)*.111);\n  v+=near?texture(smB,b+vec3(delta,0.)):texture(smA,b+vec3(delta,0.));\n }\n return v*.2;\n}\nfloat edge(vec2 q,float width){\n vec2 d=abs(fract(q+.5)-.5);\n vec2 fw=max(fwidth(q)*.82,vec2(.0015));\n vec2 l=1.-smoothstep(vec2(width)-fw,vec2(width)+fw,d);\n return max(l.x,l.y)*sat(1.19-max(fw.x,fw.y)*4.87);\n}\nvec2 tileUV(vec3 p,vec3 n){\n return abs(n.z)>.738?p.xy:vec2(dot(p.xy,normalize(vec2(-n.y,n.x)+vec2(.000001))),p.z);\n}\nvec3 indoorRoom(vec3 ray,vec3 n,vec2 st,vec3 skyRefl,vec3 base,float lit,vec3 wp,float p){\n // virtual countersunk inner pane with a 2 m recess and strip lights one plane behind\n vec2 uv=vec2(st.x/2.7,st.y/3.644+.10);\n vec3 seed=floor(wp/vec3(4.96,5.21,3.62));\n float R=hash3(seed);\n vec2 par=vec2(dot(ray,normalize(vec3(-n.y,n.x,.001))),ray.z)/max(.22,abs(dot(ray,n)));\n vec2 q=fract(uv-par*vec2(.437,.625));\n float glassBar=max(1.-smoothstep(.0,.025,min(q.x,1.-q.x)),smoothstep(.911,.934,q.y));\n float ceiling=step(.755,q.y)*step(q.y,.801)*smoothstep(.37,.313,abs(q.x-.5));\n float blinds=smoothstep(.422,.456,abs(fract(uv.x*.417)-.5))*.65;\n vec3 room=vec3(.053,.076,.077)+vec3(.048)*q.y;\n room=mix(room,vec3(.359,.188,.075),lit*.868);\n room*=1.-.476*glassBar;\n room+=mix(vec3(.068),vec3(.785,.421,.105),lit)*ceiling;\n room=mix(room,vec3(.261,.248,.193),blinds*.61);\n float reflectance=.258+.615*pow(1.-sat(dot(ray,n)),3.);\n vec3 ref=mix(skyRefl,base,.535);\n float lines=.5+.5*sin((uv.x*17.+par.x*7.)+R*.7);\n ref*=.867+.133*lines;\n vec3 c=mix(room,ref,reflectance+.083);\n return c;\n}\nuniform float layerCoverage;\nuniform vec4 grounding[2];\nuniform vec4 solePos[4];\nuniform vec4 prints[28];\nuniform float tracks;\n\nvoid main(){\n if(layerCoverage<.9999&&fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>layerCoverage)discard;\n#ifdef DEFERRED\n ivec2 address=ivec2(gl_FragCoord.xy);\n float depth=texelFetch(zbuf,address,0).x;\n if(depth>=1.){\n  vec3 d=viewRay(uvF+sampleOffset);if(mirror>.5)d.z=-d.z;\n  vec3 c=tone(sky(d));\n  if(proof>0.)c=mix(c,vec3(.873,.894,.907),proof);\n  frag=vec4(c,0.);norms=vec4(.5,.5,1,0);return;\n }\n vec4 vk=floor(texelFetch(gvec,address,0)*255.+.5);\n vec4 t0=texelFetch(gmeta,address,0)*255.;\n vec2 oct=(vk.xy*16.+vec2(floor(vk.b/16.),mod(vk.b,16.)))/2047.-1.;\n vec3 normalW=vec3(oct.xy,1.-abs(oct.x)-abs(oct.y));\n normalW.xy+=mix(vec2(1.),vec2(-1.),step(0.,normalW.xy))*sat(-normalW.z);\n float along=dot(floor(t0.rgb+.5),vec3(8.,.03125,.0001220703125));\n float shade=t0.a/141.;int mat=int(vk.a+.5);\n vec3 p=eye+viewRay(uvF+sampleOffset)*along;\n if(mirror>.5)p.z=2.*waterZ-p.z;\n#else\n vec3 p=worldPos;\n if(mirror>.5&&p.z<waterZ-.004)discard;\n#endif\n vec3 viewP=eye;\n if(mirror>.5)viewP.z=2.*waterZ-eye.z;\n vec3 ray=viewP-p;\n float dist=max(.01,length(ray));ray/=dist;\n vec3 n=normalize(normalW);\n if(dot(n,ray)<0.)n=-n;\n vec4 col=texelFetch(palette,ivec2(mat,0),0);\n vec4 layer=texelFetch(palette,ivec2(mat,1),0);\n vec3 c=col.rgb;float rough=col.a;\n float cap=layer.r,prop=layer.b,emit=layer.a;\n int kind=int(layer.g+.5);\n float upper=max(n.z,0.);\n vec2 xy=tileUV(p,n),uv=xy;\n bool isLeaf=(kind==7||kind==19);\n bool isPane=kind==3||kind==17;\n bool isFloor=kind==2||kind==5||kind==11||kind==24||kind==15;\n bool snowGeo=kind==8;\n if((isLeaf||snowGeo||kind==21||kind==6)&&abs(n.z)<.994)xy=uv=vec2(p.x+.389*p.y,p.z+.621*p.y);\n float fine=1.-smoothstep(54.,175.,dist);\n vec3 sm=fmb(uv*.031+p.z*.001),f=fmb(uv*.137),hi=fmb(uv*.693);\n float extra=0.,shine=0.,metal=0.,snowLayer=0.,occ=1.,indoor=0.,lit=0.,tt=0.;\n float selfShadow=1.;\n vec3 perturb=vec3(0,0,1);\n if(kind==1){\n  vec2 k=xy*.663;\n  vec3 bricks=material(1.,k);\n  c*=mix(vec3(1),vec3(lum(bricks)*2.368),.823);\n  c=mix(c,bricks,.248*step(prop,1.7));\n  float run=material(18.,xy*vec2(.14,.029)).b;\n  c*=.913+.11*sm.g+.131*run-.11*smoothstep(.0,.451,.631-p.z);\n  perturb=bn(13.,k);\n  shine=.062;\n }else if(kind==2||kind==24){\n  float scale=kind==2?max(.229,prop):.366;\n  vec2 q=xy/(scale*vec2(1.23,1));\n  float line=edge(q,.0063);\n  float v=.868+.153*rnd(floor(q));\n  vec3 slab=material(2.,xy*.217);\n  if(kind==24){\n   c=mix(c,material(8.,xy*.296)*1.176,.822);\n   c*=.89+.177*rnd(floor(q));\n   line*=.421;\n  }\n  c*=mix(1.,v,.89)*(.69+.635*lum(slab))*(1.-.39*line);\n  rough=.47+.134*f.g;\n  perturb=bn(15.,xy*.276)*vec3(.29,.29,1.);\n  shine=.086;\n }else if(kind==5){\n  vec3 natural=material(0.,xy*.111);\n  vec3 sub=material(10.,xy*.269);\n  c=mix(c,sub*vec3(.879,1.114,.781),.214)*(.545+1.18*lum(natural))*(.828+.319*f.r);\n  c+=vec3(.028,.066,.012)*(f.b-.224);\n  perturb=bn(12.,xy*.111);\n }else if(kind==6){\n  c*=.447+lum(material(6.,xy*.522))*1.687;\n  perturb=bn(16.,xy*.522);\n }else if(isLeaf||kind==23){\n  if(fine>.01&&kind!=23){\n   // two frequency leaf-scale voids break the silhouette of the cluster cores\n   vec3 tex=fmb(xy*.106+vec2(.16*sm.r,.15*hi.b));\n   float l=tex.b*.57+hi.b*.43;\n   #ifndef DEFERRED\n   if(l<.324*fine)discard;\n#endif\n   c*=.622+.731*l+.257*hi.g;\n  }\n  c=mix(c,c*vec3(.721,.908,.968),season);\n  occ=.685+sm.r*.479;\n  rough=.655;\n }else if(kind==9){\n  vec2 tex=xy*vec2(.526,1.19);\n  c*=.674+1.673*lum(material(7.,tex));\n  perturb=bn(17.,tex);\n  shine=.074;\n }else if(kind==10){metal=prop;shine=.246*prop;\n  if(mat==M_RED||mat==M_VERMILION)c*=vec3(1.296,1.22,1.23);\n  c*=.964+.067*hi.g;\n }else if(kind==11){\n  c*=.344+1.549*lum(material(5.,xy*.124));\n  perturb=bn(15.,xy*.124);\n  shine=.122;\n }else if(kind==12||kind==16||kind==21){\n  vec3 wall=material(2.,xy*.276);\n  c*=.752+lum(wall)*.444+f.r*.024;\n  if(kind==16){\n   c*=.91+.147*hi.b+.062*f.g;\n   if(prop>0.)c*=1.-.176*edge(xy*vec2(.634,1.297),.003);\n   shine=.093;\n  }\n  if(kind==21){\n   vec2 rockuv=vec2(p.x+.329*p.y,p.z+.213*p.y-.131*p.x);\n   vec3 grain=material(0.,rockuv*vec2(.379,.743));\n   float vein=.5+.5*sin(p.z*64.+8.13*f.r+6.01*hi.g+xy.y*4.59);\n   float wetMargin=1.-smoothstep(.006,.362,p.z-waterZ+.137*(hi.g-.5));\n   c*=.547+.461*hi.r+.489*lum(grain)+.146*vein;\n   c=mix(c,c*vec3(.408,.49,.422),wetMargin);\n   perturb=mix(bn(12.,rockuv*.616),bn(15.,rockuv*.81),.383);shine=.209*wetMargin;\n  }\n }else if(kind==14){\n  vec2 k=xy*vec2(.47,.31);\n  float a=step(.28,fract(k.x))*step(.323,fract(k.y));\n  c*=1.-a*.238;\n  emit=step(.922,rnd(floor(k)))*a*dusk*.67;\n }else if(kind==15){\n  c*=.817+.199*f.b+.146*hi.r;\n  if(prop>.5){c*=.656+.868*lum(material(0.,xy*.28));perturb=bn(12.,xy*.291);}\n }else if(kind==20){c*=1.-.206*edge(uv*vec2(1.834,.066),.013);}\n if(proof>.979){\n  frag=vec4(mix(vec3(.025,.057,.094),vec3(.131,.195,.242),.5+.5*n.z),1);norms=vec4(n*.5+.5,1);return;\n }\n if(kind==4){\n  vec2 st=p.xy*vec2(.124,.419);float t=sec*.011;\n  vec2 dir=(fmb(st+vec2(t,.31*t)).gb+fmb(st*.571-vec2(.034,t*.81)).bg-1.);\n  dir+=.227*(fmb(st*2.8-vec2(.044,t)).bg-.5);\n  vec2 rel=p.xy-rings.xy;float r=length(rel);\n  float wave=sin(r*18.7-sec*12.)*exp(-sq((r-rings.z)*.969))*rings.w;\n  dir+=wave*normalize(rel+.0001)*.885;\n  float ringshine=.126*sq(wave);\n  for(int j=0;j<3;j++){\n   vec4 ring=afterRain[j];if(ring.w<=.001)continue;\n   vec2 v=p.xy-ring.xy;float dr=length(v),dif=dr-ring.z;\n   float a=sin(dif*22.51)*exp(-sq(dif*1.91))*ring.w;\n   dir+=normalize(v+.0001)*a*1.141;\n   ringshine+=.203*sq(a);\n  }\n  vec2 uv0=gl_FragCoord.xy/res;\n  vec2 s=clamp(uv0+dir*vec2(.018,.049)*mix(1.6,.63,sat(dist*.034)),.001,.999);\n  vec3 reflected=texture(reflection,s).rgb;\n  vec3 N=normalize(vec3(dir*vec2(.128,.14),1));\n  float grazing=pow(1.-sat(dot(ray,N)),3.);\n  vec3 tint=mix(vec3(.128,.361,.283),vec3(.151,.313,.374),season)*(.846+.286*sm.r);\n  tint*=1.-.6*dusk;\n  vec3 lake=mix(tint,reflected,.339+.556*grazing);\n  float spec=pow(sat(dot(sun,reflect(-ray,N))),415.);\n  lake+=spec*gradSun()*(.22+(1.-season)*.44);\n  lake+=ringshine+vec3(.096,.123,.146)*sat(wave)*rings.w;\n  if(dusk>.009&&p.x< -95.&&p.y<101.&&p.y>32.){\n   vec2 fire=vec2(-164.67,73.83)-eye.xy,patchP=p.xy-eye.xy;float len=max(length(fire),.01);\n   float y=dot(patchP,fire)/len;\n   float gap=dot(patchP,vec2(fire.y,-fire.x))/len;\n   float offset=gap+.113*dir.x+.87*dir.y;\n   float lo=clamp(1.-abs(.43-y/len)*1.52,0.,1.);\n   float scatter=sq(sat(dir.y*2.4+.52))*1.65;\n   float pillar=(exp(-sq(offset*3.33))*.64+.3*exp(-sq(gap*.93)))*(.16+scatter);\n   lake+=vec3(1.,.492,.119)*pillar*lo*dusk*smoothstep(.0,1.4,y)*smoothstep(-len,0.,-y)*1.565;\n   lake*=vec3(.888,.947,1.01);\n  }\n  if(trail0.w>.0){\n   for(int i=0;i<2;i++){\n    vec4 trail=i==0?trail0:trail1;\n    vec2 delta=p.xy-trail.xy;\n    float around=length(delta);\n    vec3 lamp=i==0?vec3(1.,.579,.172):vec3(.367,.764,1.);\n    float line=exp(-length(delta*vec2(.72,2.51)+dir*.149)*2.131);\n    float route=sin(28.*around-sec*4.13)*exp(-2.736*around);\n    lake+=lamp*(.061*route+.524*line)*trail.w;\n   }\n  }\n  lake=mix(lake,vec3(.47,.589,.644),sat(proof));\n  frag=vec4(aerial(lake,-ray,dist),0.);norms=vec4(.5,.5,1.,0.);return;\n }\n vec3 coord=(topProj*vec4(p,1.)).xyz*.5+.5;\n float roof=599.-1199.*texture(heightField,clamp(coord.xy,.0005,.9995)).x;\n float covered=smoothstep(.46,2.24,roof-p.z)*step(max(abs(coord.x-.5),abs(coord.y-.5)),.49);\n if(p.z>1.4&&abs(p.x)>42.8&&abs(p.x)<103.1&&p.y>44.1&&p.y<55.51&&p.z<14.695)indoor=1.;\n if(p.x>281.&&p.x<347.&&p.y<30.&&p.y>-41.&&p.z>1.02&&p.z<5.89)indoor=.9;\n vec3 nn=normalize(n);\n if((cap>.012&&season>.003&&n.z>.01&&!isPane)||snowGeo){\n  vec2 sk=p.xy*.265+p.z*.003;\n  float sn=lum(material(3.,sk));\n  float muck=lum(material(4.,xy*.247));\n  float snr=.618+.508*sn;\n  float noise=.229*sm.r+.162*sm.g+.143*f.r+.178*f.g+.111*hi.b+.177*muck;\n  float cover=cap;\n  if(kind==2||kind==24){\n   cover=cap+.087;\n   if(p.z<.18&&p.y>38.&&p.y<128.&&abs(p.x)<43.)cover-=.064;\n  }\n  if(kind==15&&prop<.5)cover-=.19;\n  if(mat==M_CORRIDOR)cover=clamp(.23-(p.y-44.35)*.56,0.,.21);\n  if(isFloor)cover*=1.-covered*smoothstep(2.26,6.4,roof-p.z)*.82;\n  if(abs(p.x+164.673)<2.72&&abs(p.y-73.831)<5.412&&p.z<3.331){\n   cover*=smoothstep(.68,2.87,abs(p.x+164.673))*.487;\n  }\n  if(isLeaf)cover+=.19;\n  if(p.y>56.&&p.y<73.&&p.x> -145.52&&p.x< -136.&&p.z<1.16&&n.z>.27)cover+=.265;\n  float v=cover*.68+upper*.527+noise*1.44-1.556;\n  if(kind==5)v+=.35;\n  float snow=smoothstep(-.053,.093,v)*(1.-indoor);\n  if(snowGeo)snow=1.;\n  if(isFloor&&steps>0.&&dist<25.){\n   for(int i=0;i<16;i++){\n    vec4 pt=footprints[i];vec2 d=p.xy-pt.xy;\n    d=vec2(d.x*pt.z+d.y*pt.w,-d.x*pt.w+d.y*pt.z);\n    float shape=length((d+vec2(0.,.013))*vec2(15.6,6.43));\n    snow*=mix(.336+.137*step(.43,fract(d.y*36.)),1.,smoothstep(.712,1.15,shape));\n   }\n  }\n  snowLayer=snow*season;\n  c=mix(c,vec3(.901,.941,.969)*snr*(.886+.183*f.g+.051*hi.r),snowLayer);\n  rough=mix(rough,.75,snowLayer);metal*=1.-snowLayer;\n  perturb=mix(perturb,bn(14.,sk)*vec3(.653,.653,1.),snowLayer);\n }\n if(quality>.1&&dot(perturb.xy,perturb.xy)>.00008&&dist<148.){\n  vec3 vx=abs(n.z)>.738?vec3(1,0,0):normalize(vec3(-n.y,n.x,.0));\n  vec3 vy=normalize(cross(n,vx));\n  n=normalize(n+(vx*perturb.x+vy*perturb.y)*(.606-.407*snowLayer)*fine);\n }\n vec3 r=reflect(-ray,n);\n float shadow=sunShadow(p,nn);\n float clear=sat(dot(n,sun));\n float outdoor=1.-.641*covered;\n vec3 sunPower=gradSun()*mix(1.88,.911,season)*(1.-.956*dusk);\n vec3 skyLight=mix(vec3(.394,.489,.678),vec3(.591,.686,.839),season)*(1.-.718*dusk);\n vec3 light=skyLight*(.662+.314*n.z)*outdoor+sunPower*clear*shadow;\n light+=mix(vec3(.104,.083,.059),vec3(.121,.145,.164),season)*(.712-.449*n.z)*(1.-.472*dusk);\n if(isLeaf)light+=skyLight*.148+sat(dot(-sun,n))*sunPower*shadow*.226;\n float fres=pow(1.-sat(dot(n,ray)),4.1);\n if(kind==5||mat==M_TURF||mat==M_TURF2){\n  float broad=fmb(p.xy*.00809).g;\n  c*=mix(vec3(.731,.784,.861),vec3(1.126,1.106,.966),broad);\n  c*=1.-(.19+.283*(1.-season))*sat(covered)*.55;\n }\n if(mat==M_VERGE&&eye.z>12.){\n  // Distant ground beyond the school. Street and foliage tones only,\n  // never used for the actual campus map or collision geometry.\n  vec2 city=vec2(p.x*.979+p.y*.196,p.y*.979-p.x*.196);\n  vec2 block=city/vec2(103.,85.);\n  vec2 nearEdge=abs(fract(block)-.5)*vec2(103.,85.);\n  float road=max(smoothstep(43.5,45.1,nearEdge.x),smoothstep(35.2,36.7,nearEdge.y));\n  vec2 lane=abs(fract(block*vec2(3.,2.))-.5)*vec2(34.,42.);\n  float minor=max(smoothstep(15.,16.,lane.x),smoothstep(19.1,20.4,lane.y));\n  float parcel=hash3(vec3(floor(block),7.1));\n  float hedge=smoothstep(.267,.621,sm.r*.34+fmb(p.xy*.0046).b*.68-parcel*.172);\n  vec3 verge=c*mix(vec3(.602,.717,.565),vec3(1.),season*.791+.026);\n  verge*=1.-.402*hedge;\n  verge=mix(verge,vec3(.333,.356,.372)+.17*season,.79*road+.133*minor);\n  c=mix(c,verge,smoothstep(12.,82.,eye.z)*smoothstep(53.,175.,dist));\n }\n vec3 base=pow(max(c,vec3(.001)),vec3(2.11))*(shade*occ);\n vec3 rgb=light*base;\n if(dusk>.01&&p.x< -126.&&p.y>34.&&p.y<109.&&p.z<8.){\n  float nearJetty=1.-smoothstep(3.,22.,length(p.xy-vec2(-145.,65.)));\n  rgb*=mix(vec3(1.),vec3(.865,.914,1.042),dusk*nearJetty);\n  if(p.z<.22&&n.z>.6){\n   float streak=(.571+.6*f.r+.514*hi.r)*.169*exp(-sq((p.y-65.84+(p.x+145.)*.417)*1.24));\n   rgb+=vec3(1.,.447,.194)*dusk*nearJetty*streak;\n  }\n }\n if(trail0.w>0.&&p.z<waterZ+.57&&p.z>waterZ-.177){\n  for(int i=0;i<2;i++){\n   vec4 bulb=i==0?trail0:trail1;\n   vec3 to=bulb.xyz-p;\n   vec3 tint=i==0?vec3(1.,.618,.302):vec3(.404,.783,1.);\n   float r2=dot(to,to);\n   rgb+=tint*base*(.691+.29*abs(dot(n,to)*inversesqrt(.00001+r2)))*bulb.w*.0266/(r2+.0081);\n  }\n }\n if(isPane){\n  lit=kind==17?sat(emit*1.88):step(.852,hash3(floor(p/vec3(4.68,4.701,3.66))));\n  if(lightTime>0.&&distance(p.xy,eye.xy)<71.){\n   float row=floor((p.z-.51)/3.62);\n   float rn=hash3(floor(p/vec3(4.68,4.701,3.66)));\n   float d=.14+row*.408+rn*.75;\n   lit=max(lit*.448,step(.224,rn))*smoothstep(d,d+.093,lightTime);\n  }\n  lit*=sat(.119+1.07*dusk+.443*season);\n  vec3 rsky=sky(r)*.339;\n  rgb=indoorRoom(ray,n,xy,rsky,base,lit,p,prop);\n  rgb*=.761+.263*shadow;\n  rgb+=vec3(.379,.111,.041)*lit*dusk;\n  emit=lit*.391;\n }else if(indoor>.02){\n  float z=(p.z<6.?p.z-1.:mod(p.z-.269,3.64));\n  bool dining=p.x>200.;\n  vec2 cell=dining?vec2(4.,4.):vec2(3.35,4.169);\n  vec2 origin=dining?vec2(298,12):vec2(63.,48.733);\n  vec2 d=mod(p.xy-origin+cell*.5,cell)-cell*.5;\n  if(!dining&&p.y<47.026)d=vec2(mod(p.x-.5,5.)-2.5,p.y-45.751);\n  vec3 to=vec3(-d,(dining?4.71:3.077)-z);\n  float glow0=sat(dot(n,normalize(to)));\n  vec3 room=vec3(1.,.837,.621)*sat(.433+.54*dusk+.224*season);\n  rgb+=indoor*base*(.236*skyLight+room*(.273+(glow0*3.036+.413)/(dot(to,to)+1.4)));\n }\n if((dusk>.001||season>.004)&&dist<189.&&p.z<13.){\n  ivec2 cc=ivec2(floor((p.xy+vec2(300.,320.))*.25));\n  vec3 lamp=vec3(0);\n  if(cc.x>=0&&cc.y>=0&&cc.x<192&&cc.y<176){\n   for(int i=0;i<4;i++){\n    vec4 bulb=texelFetch(lmap,ivec2(cc.x*4+i,cc.y),0);\n    if(bulb.w==.0)break;\n    vec3 u=bulb.xyz-p;float d2=dot(u,u);\n    vec3 li=u*inversesqrt(max(d2,.00001));\n    float att=(1.-smoothstep(14.,118.,d2))/(d2+.88);\n    float illumination=1.71*bulb.w*(.189+sat(dot(li,n)))*att;\n    lamp+=vec3(1.,.513,.187)*illumination*(base+pow(sat(dot(r,li)),21.)*(.27+.86*metal));\n   }\n  }\n  rgb+=lamp*(.149*season+3.41*dusk+.016)*(1.-.7*indoor);\n }\n if(kind==13||kind==18){\n  emit*=mix(.035,1.27,sat(.425*season+1.12*dusk+(mat==M_LIGHTS?.68:0.)));\n  if(mat==M_LAMP||mat==M_OPAL)base*=vec3(1.14,.831,.598);\n  rgb+=base*emit*1.316;\n }else if(emit>0.&&!isPane)rgb+=base*emit*.731;\n float glos=1.-rough;\n if((shine>.01||kind==10||isPane)&&glos>.1){\n  float spec=pow(sat(dot(r,sun)),11.+100.*glos*glos)*shadow;\n  rgb+=gradSun()*spec*glos*(.24+metal+shine)*(.74-.47*season);\n  rgb+=skyLight*(.043+.277*fres)*(.04+.31*metal+shine)*glos*sat(r.z+.29);\n }\n if(isFloor&&n.z>.82&&mirror<.5&&wet>.01&&p.z<.213){\n  float m=smoothstep(.543,.734,.498*sm.r+.37*f.r+.132*hi.r)*(1.-snowLayer);\n  vec2 u=clamp(gl_FragCoord.xy/res+(f.gb-.5)*.008,.001,.999);\n  vec3 mirrorRgb=texture(reflection,u).rgb;\n  rgb=mix(rgb,mirrorRgb*mirrorRgb*.693,wet*m*(.123+.683*fres));\n  rgb*=1.-wet*m*.206;\n }\n if(proof>0.){\n  vec3 clay=light*vec3(.611,.644,.672)*(.84+.113*shade);\n  rgb=mix(rgb,clay,sat(proof*1.129));\n }\n if(mat>=160&&mat<219){\n   float rim=pow(1.-sat(dot(n,ray)),3.6);\n   rgb+=base*(.127+.109*dusk)+rim*vec3(.17,.134,.098)*(.37+dusk*.54);\n   float fibers=(hash3(floor(p*495.))-.5);\n   rgb*=1.+fibers*.039;\n   if(mat==202)rgb+=vec3(.35,.195,.051);\n }\n if(n.z>.69&&dist<36.){\n   for(int i=0;i<2;i++){\n     vec4 pt=grounding[i];vec3 gap=p-pt.xyz;\n     if(pt.w>.01&&abs(gap.z)<.12){\n      float k=dot(gap.xy,gap.xy);\n      rgb*=1.-(.522*exp(-15.*k)+.245*exp(-2.74*k))*pt.w;\n     }\n   }\n   for(int j=0;j<4;j++){\n     vec4 foot=solePos[j];if(grounding[j/2].w<.01||abs(foot.z-p.z)>.21)continue;\n     vec2 v=p.xy-foot.xy;float d2=dot(v,v);if(d2>.144)continue;\n     vec2 a=vec2(cos(foot.w),-sin(foot.w));\n     vec2 b=vec2(dot(v,a),dot(v,vec2(-a.y,a.x)));\n     float ao=exp(-dot(b*b,vec2(174.,58.)))*.64+exp(-dot(b*b,vec2(72.,39.)))*.24;\n     rgb*=1.-ao*exp(-max(0.,foot.z-p.z)*15.);\n   }\n   for(int i=0;i<28;i++){\n    if(float(i)>=tracks) break;\n    vec4 ft=prints[i];vec3 offset=p-ft.xyz;\n    if(abs(offset.z)>.10||abs(offset.x)>.43||abs(offset.y)>.43)continue;\n    vec2 h=vec2(cos(ft.w),-sin(ft.w));\n    vec2 q=vec2(dot(h,offset.xy),dot(vec2(-h.y,h.x),offset.xy));\n    float toe=length((q-vec2(.0,.052))/vec2(.068,.105));\n    float heel=length((q-vec2(0.,-.088))/vec2(.053,.059));\n    float printd=min(toe,heel);\n    float pulse=.68+.32*sin(3.9*sec-float(i)*.59);\n    float hot=1.-smoothstep(.80,1.08,printd);\n    float ripple=exp(-abs(printd-1.)*5.);\n    float halo=exp(-dot(q,q)*32.);\n    if(filmPrint<.5){\n     rgb*=1.-hot*.53;\n     rgb+=vec3(1.,.436,.077)*(.157*ripple+.102*halo+.081*hot)*pulse;\n    }else if(snowLayer>.01){\n     rgb*=1.-hot*.36*snowLayer;\n     rgb+=vec3(.103,.121,.164)*ripple*snowLayer;\n    }else continue;\n    if(abs(fract(q.y*39.)-.5)<.24)rgb*=1.-hot*.19;\n   }\n }\n vec3 color=tone(rgb);\n color=aerial(color,-ray,dist);\n frag=vec4(color,sat(emit));norms=vec4(n*.5+.5,kind==13?0.:1.);\n}"};
async function loadMesh(){
 const response=await fetch("a/grounds.dat?v=3.1");
 if(!response.ok)throw Error("校园模型暂时没加载出来");
 let rawZip=new Uint8Array(await response.arrayBuffer());
 const b=(rawZip[0]===31&&rawZip[1]===139?fflate.gunzipSync(rawZip):rawZip).buffer,dv=new DataView(b),version=dv.getUint32(0,true),n=version&0x7fffffff,base=4+n;
 const world=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n)));
 let total=0,k=0;
 const places={};
 for(const [,t,x,y,z,a,s,h,tone] of world.places){
  (places[t]||=[]).push([x,y,z,a,s,h,tone]);
 }
 for(const g of world.geo){total+=g.v;k+=3*(g.v-2*g.f)}
 const v=new ArrayBuffer(total*20),Vf=new Float32Array(v),Vb=new Uint8Array(v),ix=new Uint32Array(k);
 let t=0,index=0;
 const raw=new Uint8Array(b);
 // Decode one region at a time, reusing a single scratch buffer.
 if((version>>>31)===1){
  let temp=new Uint8Array(world.geo.reduce((m,g)=>Math.max(m,g.v*(g.w?20:12)),0));
  for(const g of world.geo){
   const stride=g.w?20:12,start=base+g.a,stop=start+g.v*stride;
   temp.set(raw.subarray(start,stop));
   let src=0;
   for(let lane=0;lane<stride;lane++){
    for(let j=start+lane,carry=0;j<stop;j+=stride)raw[j]=(carry+=temp[src++]);
   }
  }
  temp=null
 }
 for(const g of world.geo){
  let j=base+g.a;
  g.idx=index*4;g.start=t;g.list=g.t?places[g.t]||[]:null;
  g.stage=Number(g.c.slice(0,2))||0;
  if(g.t&&world.places.length)g.stage=+world.places.find(x=>x[1]===g.t)?.[0]?.slice(0,2)||19;
  let corner=g.lo,range=g.hi.map((x,i)=>(x-corner[i])/65535);
  g.mid=V.mix(g.lo,g.hi,.5);g.rad=V.len(V.sub(g.hi,g.mid));
  const step=g.w?20:12;
  for(let i=0;i<g.v;i++,j+=step,t++){
   const off=t*5,p=off*4+12;
   if(g.w){Vf[off]=dv.getFloat32(j,true);Vf[off+1]=dv.getFloat32(j+4,true);Vf[off+2]=dv.getFloat32(j+8,true)}
   else{Vf[off]=dv.getUint16(j,true)*range[0]+corner[0];Vf[off+1]=dv.getUint16(j+2,true)*range[1]+corner[1];Vf[off+2]=dv.getUint16(j+4,true)*range[2]+corner[2]}
   let q=j+(g.w?12:6);
   Vb[p]=raw[q];Vb[p+1]=raw[q+1];Vb[p+2]=raw[q+2];Vb[p+3]=raw[q+3];Vf[off+4]=raw[q+4];
   const ny=raw[q+5];
   if(ny){ix[index++]=t;ix[index++]=t+1;ix[index++]=t+2;
    if(ny===4){ix[index++]=t;ix[index++]=t+2;ix[index++]=t+3}}
  }
  g.count=index-g.idx/4;
  if(g.count!==3*(g.v-2*g.f))throw Error('曲面索引校验失败 '+g.n)
 }
 if(t!==total||index!==k)throw Error('模型记录数不符');
 const pal=new Float32Array(256*2*4);
 for(const [key,[i,col,r,s,f,p,g]]of Object.entries(world.materials)){
  const color=[0,2,4].map(x=>parseInt(col.substring(x,x+2),16)/255);
  pal.set([...color,r],i*4);
  pal.set([s,f,p,g],(i+256)*4);
 }
 world.spot=Object.fromEntries(world.spots.map(z=>[z.key,z]));
 world.triangles=world.geo.reduce((a,g)=>a+g.count*(g.list?g.list.length:1)/3,0);
 for(const [i,hex]of Object.entries(UNIFORM_COLORS)){
  let val=+i;
  pal.set([0,2,4].map(y=>parseInt(hex.substr(y,2),16)/255).concat([.721]),val*4);
  pal.set([0,0,0,0],(val+256)*4);
 }
 return {world,v,ix,pal};
}


// The geometry for stems and crown centres is shared with Blender. Grow crossed
// branchlets outward from each secondary twig. Nothing billboarded to the camera.
function twigAtlas(){
 const a=document.createElement('canvas');a.width=a.height=512;
 const c=a.getContext('2d'),rng=seeded(48784),r=(lo,hi)=>lo+rng()*(hi-lo);
 c.scale(512,512);c.lineCap='round';
 function leaf(x,y,theta,len,light){
  c.save();c.translate(x,y);c.rotate(theta);
  const tipOffset=r(-.21,.21)*len,w=len*r(.155,.235),hue=clamp(light+.18*(y-.5),.24,.99);
  const gradient=c.createLinearGradient(0,-w,0,w);
  function col(v){return 'rgb('+[255*clamp(hue*v),191,99].map(u=>Math.floor(u)).join(',')+')'}
  for(let [k,v] of [[0,.68],[.49,.94],[.50,1.21],[.512,.82],[1,1.14]])gradient.addColorStop(k,col(v));
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(len*.237,-w*1.23,len*.612,-w*1.14,len,tipOffset);
  c.bezierCurveTo(len*.561,w*.841,len*.273,w*1.26,0,0);c.fillStyle=gradient;c.fill();c.restore()
 }
 function stem(x,y,t,u,w){
  c.beginPath();c.moveTo(x,y);c.lineTo(t,u);c.strokeStyle='rgb(81,12,5)';c.lineWidth=w;c.stroke()
 }
 stem(.512,.032,.491,.578,.013);stem(.491,.578,.544,.914,.008);
 for(let j=0;j<15;j++){
  const side=(j%2)*2-1,y=.099+j*.048,x=y<.55?.509-.023*y:.486+.142*(y-.55);
  const angle=(1-side)*PI*.5+side*r(.31,.844);
  const length=(.228+.138*Math.sin(y*PI))*r(.85,1.05)*(1-.711*smooth((y-.52)*2.678));
  const t=x+length*Math.cos(angle),u=y+length*Math.sin(angle);
  stem(x,y,t,u,.0079);
  const lv=r(.513,.859);
  for(let k=0;k<8;k++){
   const s=(k%2)*2-1,f=r(.04,.129)+k*.111;
   let xx=lerp(x,t,f),yy=lerp(y,u,f);
   let d=angle+s*r(.692,1.362),len=r(.095,.191);
   const maxX=(Math.cos(d)>0?.961-xx:.039-xx)/Math.cos(d);
   const maxY=(Math.sin(d)>0?.965-yy:.042-yy)/Math.sin(d);
   leaf(xx,yy,d,Math.min(maxX,maxY,len),lv*r(.79,1.234))
  }
  leaf(t,u,angle,r(.081,.139),r(.615,.948))
 }
 return a
}

// A blue-green spray is made of a succession of smaller shoots. Each carries
// two rows of short needles. Its transparency is sampled only by the G buffer.
function pineAtlas(){
 const a=document.createElement('canvas');a.width=a.height=512;
 const c=a.getContext('2d'),rng=seeded(394051),r=(lo,hi)=>lo+rng()*(hi-lo);
 c.scale(512,512);c.lineCap='round';
 function line(x,y,u,v,w,light){
  c.beginPath();c.moveTo(x,y);c.lineTo(u,v);
  c.strokeStyle='rgb('+Math.floor(clamp(light)*255)+',121,12)';c.lineWidth=w;c.stroke()
 }
 line(.5,.023,.5,.946,.026,.491);
 for(let i=0;i<33;i++){
  const t=i/33,side=i%2?1:-1,w=Math.pow(1-t,.782)*r(.752,1.143);
  const y=.054+t*.849,x=.50;
  const dx=side*r(.216,.421)*w,dy=r(.123,.228)*w+.036;
  line(x,y,x+dx,y+dy,.013,.61);
  for(let k=0;k<26;k++){
   const light=r(.45,.886),d=r(-.2,.667),f=(k+r(-.162,.477))/26;
   const a=x+dx*f,b=y+dy*f,dir=k%2?1:-1;
   let l=clamp((1-t*.63)*r(.118,.41)*(.913-.362*f),.112,.44);
   let p=clamp(a+l*(dx-dy*dir)+side*.011,.012,.984),q=clamp(b+l*(dy+dx*dir),.011,.982);
   line(a,b,p,q,r(.005,.0121),light);
   line(a,b,clamp(p+side*d*.041,.012,.987),clamp(q+.026,.011,.983),r(.004,.008),light*r(.826,1.141))
  }
 }
 return a
}
function addBranches(source){
 const {world,v,ix,pal}=source,ids=world.materials;
 const names=['香樟 A','香樟 B','梧桐 A','梧桐 B','白杨','垂柳'];
 const green=new Set(['camphor','leaf','shadeleaf','laurel','fern'].map(s=>ids[s][0]));
 const raw=new Uint8Array(v),base=new Float32Array(v);
 const rng=seeded(191131),r=(a,b)=>a+rng()*(b-a);
 // Each secondary bud in trees.py consists of 5x3 faces, including two triangle fans.
 function sample(g){
  const starts=[];
  for(let i=g.start;i<g.start+g.v;){
   if(!green.has(raw[i*20+15])){i++;continue}
   const m=raw[i*20+15],mid=[0,0,0],sum=[0,0,0];
   if(i+50>g.start+g.v)throw Error(g.t+' tree buffer mismatch');
   for(let j=i;j<i+50;j++)for(let k=0;k<3;k++){
    let n=base[j*5+k];mid[k]+=n;sum[k]+=n*n;
   }
   for(let k=0;k<3;k++){mid[k]/=50;sum[k]=Math.sqrt(Math.max(0,sum[k]/50-mid[k]*mid[k]))*1.78}
   starts.push([mid,sum,m]);i+=50;
  }
  return starts
 }
 const groups=world.geo.filter(g=>g.l===1&&names.includes(g.t)&&g.k===(g.t.startsWith('香')?0:2)).map(g=>[g,sample(g)]);
 if(groups.length!==6)return source;
 // polish.py constructs each cedar frond from a tapered succession of V folds.
 const conifers=world.geo.filter(g=>g.t==='雪松'&&g.k===0&&g.l<=1);
 const needles=[];
 for(const g of conifers)for(let i=g.start;i+7<g.start+g.v;){
  if(raw[i*20+15]!==ids.cedar[0]){i++;continue}
  const read=u=>[base[u*5],base[u*5+1],base[u*5+2]];
  let c0=read(i+3),c1=read(i+2),axis=V.sub(c1,c0);
  for(const side of [-1,1]){
   const a=read(i+(side>0?7:0)),b=read(i+(side>0?6:1));
   for(let k=0;k<(g.l?1:2);k++){
    const t=g.l?r(.247,.779):r(.095,.376)+k*.447;
    const from=V.mix(c0,c1,t);
    const wing=V.sub(V.mix(a,b,t),from);
    const to=V.add(from,V.add(V.mul(wing,r(1.079,1.536)),V.mul(axis,r(.19,.733))));
    to[2]+=r(-.101,.077);
    const direction=V.sub(to,from),u=V.norm(V.cross(direction,Z)),q=V.norm(V.cross(direction,u));
    const lum=r(.899,1.256),twist=r(-1.14,1.262);
    const ext=V.mul(V.add(V.mul(u,Math.cos(twist)),V.mul(q,Math.sin(twist))),Math.min(.534,V.len(direction)*r(.284,.564)+.039));
    const normal=V.norm(V.add(V.norm(direction),[0,0,r(.32,.81)]));
    const end=V.add(to,V.mul(V.norm(direction),r(.064,.147)));
    needles.push([from,end,ext,normal,lum])
   }
  }
  i+=8
 }
 const n=needles.length+groups.reduce((t,r)=>t+r[1].length*4,0);
 const bytes=new Uint8Array(v.byteLength+80*n),f32=new Float32Array(bytes.buffer),index=new Uint32Array(ix.length+6*n);
 bytes.set(raw);index.set(ix);
 let p=v.byteLength/20,w=ix.length;
 function vert(x,k,nrm,mat,tone){
  f32.set(x,5*p);
  let j=20*p+12;for(let k=0;k<3;k++)bytes[j+k]=Math.round(127*(1+nrm[k]));
  bytes[j+3]=mat;
  f32[5*p+4]=-clamp(185*tone,41,252)-256*k;p++;
 }
 for(const [src,buds]of groups){
  const start=p,idx=w*4;
  for(const [center,span,mat]of buds){
   const radial=V.norm([center[0],center[1],(center[2]-5.889)*.73]);
   const origin=r(0,TAU),small=src.t==='垂柳';
   for(let i=0;i<4;i++){
    const phi=origin+2.399963*i+r(-.36,.36);
    const h=(i+.5)*.413-.803+r(-.197,.197),len=Math.sqrt(Math.max(0,1-h*h));
    const d=V.norm([Math.cos(phi)*len+radial[0]*.691,Math.sin(phi)*len+radial[1]*.691,h+(small?-.517:.126)+.42*radial[2]]);
    let size=clamp(.386*span[0]+.253*span[1]+.334*span[2],.132,.564);
    const wide=V.norm(V.cross(d,Math.abs(d[2])>.96?R0:Z)),up=V.cross(wide,d),rot=r(-1.47,1.47);
    const ext=V.mul(V.add(V.mul(wide,Math.cos(rot)),V.mul(up,Math.sin(rot))),r(.861,1.285)*size);
    const from=V.sub(center,V.mul(d,.129*size)),to=V.add(center,V.mul(d,r(1.54,2.005)*size));
    const normal=V.norm(V.add(d,V.add(radial,[0,0,.599])));
    const tone=r(.846,1.133),bright=V.norm(V.add(normal,[0,0,.16]));
    const alt=V.norm(V.sub(normal,V.mul(wide,.65))),far=V.norm(V.add(bright,V.mul(wide,.56)));
    index.set([p,p+1,p+2,p+2,p+3,p],w);w+=6;
    vert(V.sub(from,ext),0,alt,mat,tone*.791);vert(V.add(from,ext),1,normal,mat,tone*.891);
    vert(V.add(to,ext),3,far,mat,tone*1.161);vert(V.sub(to,ext),2,bright,mat,tone*1.092)
   }
  }
  world.geo.push({...src,twigs:true,l:1,idx,start,count:w-idx/4,v:p-start,f:(p-start)/4,rad:src.rad+1.34});
 }
 if(needles.length){
  const start=p,idx=w*4;
  for(const [a,b,ext,no,lum]of needles){
   index.set([p,p+1,p+2,p+2,p+3,p],w);w+=6;
   const m=ids.cedar[0];
   vert(V.sub(a,ext),0,no,m,lum*.895);vert(V.add(a,ext),1,no,m,lum*.886);
   const nn=V.norm(V.add(no,[0,0,-.16]));
   vert(V.add(b,ext),3,nn,m,lum*1.136);vert(V.sub(b,ext),2,nn,m,lum*1.171)
  }
  world.geo.push({...conifers[0],twigs:true,l:1,idx,start,count:w-idx/4,v:p-start,f:(p-start)/4,rad:conifers[0].rad+1.45});
 }
 if(p*20!==bytes.byteLength||w!==index.length)throw Error('Spray allocation mismatch');
 world.sprays=n;
 return {world,v:bytes.buffer,ix:index,pal}
}

// WebGL 2.0. Static geometry stays resident. All reflective water surfaces use
// a mirrored second view of this camera. The two shadow maps are camera-relative.
class CampusRenderer{
 constructor(canvas){
  this.canvas=canvas;
  const opts={alpha:false,antialias:false,depth:true,preserveDrawingBuffer:true,powerPreference:'high-performance',stencil:false};
  this.gl=canvas.getContext('webgl2',opts);
  if(!this.gl)throw Error('当前浏览器没有开启 WebGL 2，请用新版 Chrome 或 Edge 并开启图形加速。');
  this.stats={};
  this.deferred=true;this.capture=false;this.matKeys={};this.counter=0;this.target=null;this.quality=1;this.fast=0;this.actions=[];
 }
 program(vs,fs){
  const g=this.gl;let id=g.createProgram();
  for(const [kind,k] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){
   let s=g.createShader(kind);g.shaderSource(s,'#version 300 es\n'+GLSL['base.glsl']+'\n'+this.defines+'\n'+GLSL[k]);
   g.compileShader(s);
   if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error('着色器 '+k+' '+g.getShaderInfoLog(s));
   g.attachShader(id,s);g.deleteShader(s);
  }
  g.linkProgram(id);if(!g.getProgramParameter(id,g.LINK_STATUS))throw Error('管线 '+vs+' '+fs+' '+g.getProgramInfoLog(id));
  const code={id,u:{}};
  for(let i=0,n=g.getProgramParameter(id,g.ACTIVE_UNIFORMS);i<n;i++){
   let a=g.getActiveUniform(id,i),k=a.name.replace('[0]','');
   code.u[k]={loc:g.getUniformLocation(id,a.name),type:a.type};
  }
  return code;
 }
 use(program,vals){
  const g=this.gl;g.useProgram(program.id);this.programLive=program;
  for(let k in program.u){let x=vals[k];if(x===undefined||x===null)continue;
   let u=program.u[k],l=u.loc;
   switch(u.type){
    case g.FLOAT:g.uniform1f(l,x);break;
    case g.FLOAT_MAT4:g.uniformMatrix4fv(l,false,x);break;
    case g.FLOAT_VEC2:g.uniform2fv(l,x);break;
    case g.FLOAT_VEC3:g.uniform3fv(l,x);break;
    case g.FLOAT_VEC4:g.uniform4fv(l,x);break;
    default:g.uniform1i(l,x);
   }
  }
 }
 bind(unit,t,target){
  const g=this.gl;g.activeTexture(g.TEXTURE0+unit);g.bindTexture(target||g.TEXTURE_2D,t)
 }
 newTex(w,h,fmt,kind,type,filter,wrap=false,pixels=null){
  const g=this.gl,t=g.createTexture(),tg=g.TEXTURE_2D;this.bind(12,t);
  g.texImage2D(tg,0,fmt,w,h,0,kind,type,pixels);
  g.texParameteri(tg,g.TEXTURE_MIN_FILTER,filter);g.texParameteri(tg,g.TEXTURE_MAG_FILTER,filter);
  g.texParameteri(tg,g.TEXTURE_WRAP_S,wrap?g.REPEAT:g.CLAMP_TO_EDGE);
  g.texParameteri(tg,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t;
 }
 fbo(w,h,n=1,shadow=false){
  const g=this.gl,f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);
  let cols=[];
  for(let i=0;i<n;i++){
   const t=this.newTex(w,h,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,i==0?g.LINEAR:g.NEAREST);
   g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+i,g.TEXTURE_2D,t,0);cols.push(t);
  }
  const z=this.newTex(w,h,g.DEPTH_COMPONENT24,g.DEPTH_COMPONENT,g.UNSIGNED_INT,shadow?g.LINEAR:g.NEAREST);
  if(shadow){
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_FUNC,g.LEQUAL);
  }
  g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,z,0);
  g.drawBuffers(n?cols.map((t,i)=>g.COLOR_ATTACHMENT0+i):[g.NONE]);
  if(!n)g.readBuffer(g.NONE);
  if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('帧缓冲初始化失败');
  return {f,w,h,cols,z}
 }
 discard(fb){
  if(!fb)return;let g=this.gl;
  g.deleteTexture(fb.z);fb.cols.forEach(t=>g.deleteTexture(t));g.deleteFramebuffer(fb.f);
 }
 async init(onStep=()=>{}){
  const g=this.gl;
  onStep('正在打开校园模型');
  const baseMesh=await loadMesh();const {world,v,ix,pal}=this.compact?baseMesh:addBranches(baseMesh);
  this.world=world;
  this.defines=Object.entries(world.materials).map(([k,d])=>'#define M_'+k.toUpperCase()+' '+d[0]).join('\n');
  let skyImages=Promise.all(ART.map(s=>new Promise((ok,no)=>{let i=new Image;i.onload=()=>ok(i);i.onerror=()=>no(Error('材质解码出错'));i.src='a/'+s})));
  this.solid=this.program('space.vert','surface.frag');
  this.gpass=this.program('space.vert','gpass.frag');
  GLSL['defer.frag']='#define DEFERRED\n'+GLSL['surface.frag'];
  GLSL['defer.vert']=GLSL['quad.vert'].replace(/\buv\b/g,'uvF');
  this.resolve=this.program('defer.vert','defer.frag');
  this.atmos=this.program('quad.vert','sky.frag');this.post=this.program('quad.vert','finish.frag');
  this.ice=this.program('snow.vert','snow.frag');this.halo=this.program('halo.vert','halo.frag');this.light=this.program('space.vert','depth.frag');
  this.wire=this.program('space.vert','edge.frag');
  this.empty=g.createVertexArray();
  this.vao=g.createVertexArray();g.bindVertexArray(this.vao);
  this.geometry=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.geometry);g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);
  function attr(n,l,t,s,o){g.enableVertexAttribArray(n);g.vertexAttribPointer(n,l,t,false,s,o)}
  attr(0,3,g.FLOAT,20,0);attr(1,4,g.UNSIGNED_BYTE,20,12);attr(2,1,g.FLOAT,20,16);
  this.ibo=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,this.ibo);g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix,g.STATIC_DRAW);
  this.instances=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.instances);
  const maxN=world.geo.reduce((p,a)=>Math.max(p,a.list?.length||1),1);
  this.mem=new Float32Array((maxN+1)*8);this.iCap=65536*32;g.bufferData(g.ARRAY_BUFFER,this.iCap,g.STREAM_DRAW);
  attr(3,4,g.FLOAT,32,0);attr(4,4,g.FLOAT,32,16);
  g.vertexAttribDivisor(3,1);g.vertexAttribDivisor(4,1);
  this.snowVAO=g.createVertexArray();g.bindVertexArray(this.snowVAO);
  this.snowVBO=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.snowVBO);
  const random=seeded(73161);this.snowCount=20688;
  g.bufferData(g.ARRAY_BUFFER,Float32Array.from({length:this.snowCount*4},random),g.STATIC_DRAW);attr(0,4,g.FLOAT,16,0);
  g.bindVertexArray(null);
  // Bake the four nearest local lamps into each cell. Weights go to zero
  // before the edge of a light's influence. Shading cost is independent of map size.
  const lamps=world.lights.filter(e=>e[4]!=2).map(([x,y,z,l,style])=>[x,y,z,l*(style==0?2.1:style==1?2.6:1)]);
  lamps.push([-3.5,-7.1,.91,.82],[4.3,-7.1,.91,.81],[0,-2.64,3.18,1.41],[-6.1,-106,1.021,1.167],[6.1,-106,1.021,1.267],[-164.673,76.332,2.822,.865]);
  const lamps2=lamps.flat();
  this.lampN=world.lights.filter(e=>e[4]!=2).length;
  this.lampVAO=g.createVertexArray();g.bindVertexArray(this.lampVAO);
  this.lampVBO=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.lampVBO);
  g.bufferData(g.ARRAY_BUFFER,new Float32Array(lamps2),g.STATIC_DRAW);attr(0,4,g.FLOAT,16,0);
  g.bindVertexArray(null);
  let grid=Array.from({length:192*176},()=>[]);
  lamps.forEach(([x,y,z,l],i)=>{
   const cx=(x+300)/4,cy=(y+320)/4;
   for(let a=Math.max(0,Math.floor(cx-4));a<=Math.min(191,Math.floor(cx+4));a++)
   for(let b=Math.max(0,Math.floor(cy-4));b<=Math.min(175,Math.floor(cy+4));b++){
    const dist=(cx-a-.5)**2+(cy-b-.5)**2;
    grid[a+b*192].push([dist/l,i])
   }
  });
  let dl=new Float32Array(192*176*16);
  grid.forEach((cell,i)=>cell.sort((a,b)=>a[0]-b[0]).slice(0,4).forEach(([d,n],j)=>dl.set(lamps[n],i*16+j*4)));
  this.lmap=this.newTex(192*4,176,g.RGBA32F,g.RGBA,g.FLOAT,g.NEAREST,false,dl);
  this.pal=this.newTex(256,2,g.RGBA32F,g.RGBA,g.FLOAT,g.NEAREST,false,pal);
  this.fallback=this.newTex(1,1,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,g.NEAREST,false,new Uint8Array([90,112,138,255]));
  onStep('正在点亮窗灯');
  const images=await skyImages;
  this.skies=images.slice(-2).map(im=>{
   const t=g.createTexture();this.bind(12,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);
   g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);return t
  });
  this.atlas=g.createTexture();this.bind(2,this.atlas,g.TEXTURE_2D_ARRAY);
  let a=g.TEXTURE_2D_ARRAY;
  g.texStorage3D(a,10,g.RGBA8,512,512,images.length);
  for(let j=0;j<images.length-2;j++)g.texSubImage3D(a,0,0,0,j,512,512,1,g.RGBA,g.UNSIGNED_BYTE,images[j]);
  g.texSubImage3D(a,0,0,0,19,512,512,1,g.RGBA,g.UNSIGNED_BYTE,twigAtlas());
  g.texSubImage3D(a,0,0,0,20,512,512,1,g.RGBA,g.UNSIGNED_BYTE,pineAtlas());
  g.texParameteri(a,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.generateMipmap(a);
  let ext=g.getExtension('EXT_texture_filter_anisotropic');
  if(ext)g.texParameterf(a,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(1,g.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  for(const m of world.geo){
   m.ext=m.hi.map((v,i)=>(v-m.lo[i])*.5+.029);
   if(!m.t)continue;
   m.backdrop=m.t==='市树'||m.t.startsWith('绿篱  /');
   m.offset=V.len(m.mid)+m.rad;
   m.isTree=m.stage==19&&m.t!=='庭灯'&&m.t!=='路灯'&&m.t!=='广场灯';
  }
  this.topProj=ortho([63,6,0],[0,0,1],792);
  this.feet=new Float32Array(64).fill(-1111);
  this.reset(this.compact?.65:1);
  return world;
 }
 reset(level){
  const change=(this.quality>=1)!=(level>=1)||this.quality>1.5||level>1.5;
  this.quality=level;
  if(!this.far||change){
   for(let q of [this.far,this.near,this.top])this.discard(q);
   const n=level>1.6?4096:level>.8?3072:1536;
   this.far=this.fbo(n,n,0,true);this.near=this.fbo(level>1.6?3072:level>.8?1792:1024,level>1.6?3072:level>.8?1792:1024,0,true);
   this.top=this.fbo(level>1.6?3072:level>=1?2048:1536,level>1.6?3072:level>=1?2048:1536,0);
  }
  this.shadowP=null;this.tinyP=null;this.heightDone=false;this.lastMirror=null;
 }
 size(w,h){
  w=Math.max(2,w|0);h=Math.max(2,h|0);
  if(!this.target||this.target.w!==w||this.target.h!==h||this.target.level!==this.quality){
   this.discard(this.target);this.discard(this.refl);this.discard(this.geom);
   this.forgetHistory();
   this.canvas.width=w;this.canvas.height=h;
   this.geom=this.fbo(w,h,2);this.target=this.fbo(w,h,2);this.target.level=this.quality;
   let f=this.quality>1.5?.783:this.quality>=.9?.462:.286;
   this.refl=this.fbo(Math.max(16,Math.round(w*f)),Math.max(16,Math.round(h*f)),1);this.lastMirror=null;
  }
 }
 terrain(un,cam,pass=0,wire=false){
  const g=this.gl,prog=wire?this.wire:pass>1?this.light:!pass&&this.inDeferred?this.gpass:this.solid;
  g.bindVertexArray(this.vao);g.bindBuffer(g.ARRAY_BUFFER,this.instances);
  this.use(prog,un);
  const f=cam.dir,p=cam.p,q=this.quality,film=q>1.55,ds=this.fast?.774:1;
  const cutoff=Math.sqrt(1+cam.A*cam.A+cam.B*cam.B);
  let drawn=0,tries=0,calls=0;
  const lodscale=(pass==1?(film?.812:.577):pass>1?.74:1)*(film?1.49:q<.86?.742:1)*ds;
  const L=[1600,168*lodscale,61*lodscale,23*lodscale,10*lodscale];
  const treeL=[film?850:pass==1?258:q<.8?312:435,103*lodscale,32*lodscale,14*lodscale];
  const isMap=pass===4,shadow=pass>1;
  const radius=pass===2?395:pass===3?68:952;
  const stride=this.mem;
  let lastStage=-1,lastCoverage=1;
  const planes=shadow?[]:[V.add(V.mul(f,cam.A),cam.r),V.sub(V.mul(f,cam.A),cam.r),V.add(V.mul(f,cam.B),cam.u),V.sub(V.mul(f,cam.B),cam.u)];
  for(const t of planes)t.push(Math.abs(t[0]),Math.abs(t[1]),Math.abs(t[2]));
  visible:
  for(const m of this.world.geo){
   if(m.l<0)continue;
   if(m.twigs&&(pass||!this.inDeferred||wire||!un.canopy))continue;
   const coverage=m.k===1?un.foliage:m.k===2?1-un.foliage:1;
   if(coverage<.0001||shadow&&coverage<.5)continue;
   if(m.k==3&&pass!==0||m.k>=4&&shadow)continue;
   if(isMap&&(m.stage>=19||m.k==1||m.l>0))continue;
   if(pass===2&&m.l>=2||pass===3&&m.l>=3||pass===1&&m.l>=2&&!film)continue;
   const slot=[.008,.643,.486,.272,.282,.046,.108,.314,.39,.433,.522,.56,.594,.153,.232,.21,.24,.264,.27,.827,.492][m.stage]??.494;
   if(un.build<.999&&slot>un.build+.131)continue;
   if(m.backdrop&&shadow)continue;
   const D=m.isTree?treeL:L;
   let count=0;
   if(!m.list){
    const dx=m.mid[0]-p[0],dy=m.mid[1]-p[1],dz=(pass===1?2*un.waterZ-m.mid[2]:m.mid[2])-p[2],r=m.rad;
    const d2=dx*dx+dy*dy+dz*dz;
    if(d2>(D[m.l]+r)**2)continue;
    if(m.l>0){
     let e=m.ext,a=Math.max(0,Math.abs(dx)-e[0]),b=Math.max(0,Math.abs(dy)-e[1]),c=Math.max(0,Math.abs(dz)-e[2]);
     if(a*a+b*b+c*c>(D[m.l]+.08)**2)continue
    }
    if(shadow){if(!isMap&&d2>(radius+r)**2)continue}
    else{
     if(dx*f[0]+dy*f[1]+dz*f[2]+r<0)continue;
     const ex=m.ext;
     for(const t of planes)if(dx*t[0]+dy*t[1]+dz*t[2]+ex[0]*t[3]+ex[1]*t[4]+ex[2]*t[5]<-.12)continue visible;
    }
    stride[0]=stride[1]=stride[2]=stride[3]=0;stride[4]=stride[5]=stride[6]=1;stride[7]=slot;
    count=1;
   }else{
    const limit=m.twigs?70:D[m.l],size=m.offset;
    for(const o of m.list){
     const x=o[0]-p[0],y=o[1]-p[1],z=(pass===1?2*un.waterZ-o[2]:o[2])-p[2];
     let r=size*Math.max(o[4],o[5]);
     let d2=x*x+y*y+z*z;
     if(d2>(limit+r)**2)continue;
     if(shadow){
      if(!isMap&&d2>(radius+r)**2)continue;
     }else{
      let d=x*f[0]+y*f[1]+z*f[2];
      if(d+r*cutoff<0)continue;
      if(Math.abs(x*cam.r[0]+y*cam.r[1]+z*cam.r[2])>Math.max(0,d)*cam.A+r*cutoff)continue;
      if(Math.abs(x*cam.u[0]+y*cam.u[1]+z*cam.u[2])>Math.max(0,d)*cam.B+r*cutoff)continue;
     }
     if(m.isTree&&m.l>0&&pass===1&&d2>2200&&!film)continue;
     let j=count*8;
     stride[j]=o[0];stride[j+1]=o[1];stride[j+2]=o[2];stride[j+3]=o[3];stride[j+4]=o[4];stride[j+5]=o[5];stride[j+6]=o[6];stride[j+7]=slot+.036*(.5+.5*Math.sin(o[0]*3.66+o[1]));
     count++;
    }
    if(!count)continue;
   }
   if(prog.u.layerCoverage&&lastCoverage!==coverage){
    g.uniform1f(prog.u.layerCoverage.loc,coverage);lastCoverage=coverage
   }
   if(lastStage!==m.stage){if(prog.u.stage)g.uniform1f(prog.u.stage.loc,m.stage);lastStage=m.stage;}
   const off=this.iHead;
   g.bufferSubData(g.ARRAY_BUFFER,off,stride,0,count*8);
   g.vertexAttribPointer(3,4,g.FLOAT,false,32,off);g.vertexAttribPointer(4,4,g.FLOAT,false,32,off+16);
   this.iHead+=count*32;
   g.drawElementsInstanced(wire?g.LINES:g.TRIANGLES,m.count,g.UNSIGNED_INT,m.idx,count);
   tries+=m.count*count/3;drawn+=count;calls++;
  }
  if(prog.u.layerCoverage&&lastCoverage!==1)g.uniform1f(prog.u.layerCoverage.loc,1);
  if(this.props&&!wire&&pass<=1){
   if(prog.u.layerCoverage)g.uniform1f(prog.u.layerCoverage.loc,1);
   this.props.draw(prog)
  }
  if(pass===0&&!wire)this.stats={tries,calls,drawn};
 }
 pass(fbo){
  let g=this.gl;g.bindFramebuffer(g.FRAMEBUFFER,fbo?fbo.f:null);
  g.viewport(0,0,fbo?fbo.w:this.canvas.width,fbo?fbo.h:this.canvas.height);
  g.clearColor(.66,.75,.83,1);g.clearDepth(1);
  g.depthMask(true);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.CULL_FACE);g.disable(g.BLEND);
  g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
 }
 full(prog,un){
  let g=this.gl;g.bindVertexArray(this.empty);this.use(prog,un);g.drawArrays(g.TRIANGLES,0,3)
 }
 expose(ctx,frame,w,h,n){
  // Capture multiple positions within a pixel, while keeping time, motion,
  // lens and animation fixed at the instant the shutter was pressed.
  const pattern=n===1?[[0,0]]:n===4?[[1,-3],[3,1],[-1,3],[-3,-1]]:[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]];
  const count=pattern.length;
  this.size(w,h);
  ctx.save();
  try{
   for(let i=0;i<count;i++){
    const jitter=pattern[i].map(x=>.5*x/count);
    this.draw({...frame,director:true,jitter});
    ctx.globalAlpha=1/(i+1);ctx.drawImage(this.canvas,0,0,w,h)
   }
  }finally{ctx.restore()}
 }
 forgetHistory(){
  if(this.cache)for(const f of this.cache)this.discard(f);
  this.cache=null;this.wasAA=false;this.histCount=0
 }
 colourBuffer(w,h){
  const g=this.gl,f=g.createFramebuffer();
  g.bindFramebuffer(g.FRAMEBUFFER,f);
  const colour=this.newTex(w,h,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,g.LINEAR);
  g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,colour,0);
  if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE){
   g.deleteTexture(colour);g.deleteFramebuffer(f);throw Error('历史缓冲不可用')
  }
  return{f,w,h,z:null,cols:[colour]}
 }
 smoothFrames(w,h){
  if(!this.smooth||this.quality<.74||w*h>4860000)return false;
  try{
   if(!this.comp){
    GLSL['moving.frag']='#define HUAYI_TAA 1\n'+GLSL['finish.frag'];
    this.comp=this.program('quad.vert','moving.frag')
   }
   if(!this.cache){
    this.cache=[];this.cache.push(this.colourBuffer(w,h));this.cache.push(this.colourBuffer(w,h));
    this.offsets=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]].map(p=>p.map(x=>x/16));
   }
  }catch(e){
   this.forgetHistory();this.smooth=false;console.warn('基础画面模式',e.message);return false
  }
  return true
 }
 draw(state){
  const g=this.gl,target=this.target,w=target.w,h=target.h;
  this.iHead=0;g.bindBuffer(g.ARRAY_BUFFER,this.instances);
  g.bufferData(g.ARRAY_BUFFER,this.iCap,g.STREAM_DRAW);
  // A small 8-tap subpixel pattern when the view settles. Fast pans and
  // offscreen production renders have different sampling and never use it.
  const aa=!state.actors?.length&&!this.noAA&&!this.out&&!state.director&&!state.jitter&&!this.fast&&this.deferred&&this.smoothFrames(w,h);
  const pristine=camera(state.cam,w,h,state.jitter||[0,0]);
  const delta=aa&&this.wasAA?V.len(V.sub(pristine.p,this.last.p))+.96*V.len(V.sub(pristine.dir,this.last.dir))+Math.abs(this.last.A-pristine.A):99;
  const stable=aa&&delta<.291&&Math.abs((state.snow??1)-this.lastSnow)<.18&&Math.abs((state.night||0)-this.lastLight)<.21;
  this.histCount=stable?Math.min(25,this.histCount+1):0;
  const jitter=stable?this.offsets[this.counter%8]:state.jitter;
  const cam=stable?camera(state.cam,w,h,jitter):pristine;
  if(this.props)this.props.list=state.props||[];
  this.inDeferred=this.deferred&&!(state.proof>.95);
  let s=state.snow??1,n=state.night??0,sec=state.time||0;
  let sun=V.norm(state.sun||[-.567,-.751,.31+.093*s]);
  const un={actorSight:state.actorSight||[0,0,0,0],canopy:this.world.sprays&&this.canopy!==false&&this.quality>=.96?1:0,layerCoverage:1,foliage:state.foliage??smooth((s-.074)/.857),VP:cam.vp,eye:cam.p,forward:cam.dir,rightDir:cam.r,upDir:cam.u,sun,
   focal:[cam.A,cam.B],res:[w,h],sec,season:s,dusk:n,waterZ:this.world.params.water,
   quality:this.quality,mirror:0,proof:state.proof||0,build:state.build??1,stage:0,wind:state.wind??1,wet:state.wet??s,
   rings:state.rings||[0,0,0,0],trail0:state.trail0||[0,0,0,0],trail1:state.trail1||[0,0,0,0],eclipse:0,shift:[0,0],accent:state.accent||[0,0,0,0],bars:state.bars||0,
   lmap:14,focus:state.cam.focus??8,aperture:state.cam.aperture??0,grade:state.grade??.95,ev:state.exposure??1,
   skyA:0,skyB:1,skins:2,palette:3,smA:4,smB:5,reflection:6,heightField:7,color0:8,zbuf:9,nbuf:10,
   topProj:this.topProj,strength:state.strength??s,steps:state.steps||0,footprints:state.feet||this.feet};
  this.bind(14,this.lmap);this.bind(0,this.skies[1]);this.bind(1,this.skies[0]);this.bind(2,this.atlas,g.TEXTURE_2D_ARRAY);this.bind(3,this.pal);
  if(!this.heightDone){
   this.pass(this.top);this.terrain({...un,VP:this.topProj,wind:0,season:0,build:1},cam,4);
   this.heightDone=true;
  }
  let season=un.foliage>=.5?2:0;
  if(!this.shadowP||V.len(V.sub(this.shadowP,cam.p))>148||season!==this.shadowSeason||V.len(V.sub(sun,this.lastSun))>.119){
   this.shadowP=cam.p.slice();this.lastSun=sun.slice();this.shadowSeason=season;
   this.lightFar=ortho([cam.p[0],cam.p[1],0],sun,583);
   this.pass(this.far);this.terrain({...un,VP:this.lightFar,wind:0,build:1},cam,2)
  }
  if(!this.tinyP||V.len(V.sub(this.tinyP,cam.p))>11||season!==this.tinySeason||V.len(V.sub(sun,this.tinySun))>.04){
   this.tinyP=cam.p.slice();this.tinySun=sun.slice();this.tinySeason=season;
   this.lightNear=ortho([cam.p[0],cam.p[1],Math.min(cam.p[2],15)],sun,74);
   this.pass(this.near);this.terrain({...un,VP:this.lightNear,wind:0,build:1},cam,3)
  }
  un.grounding=state.ground||EMPTY_GROUND;un.lightTime=state.lightTime||0;un.tray=state.tray||EMPTY_GROUND.subarray(0,4);un.filmPrint=state.filmPrint||0;un.afterRain=state.afterRain||EMPTY_TRACKS.subarray(0,12);un.solePos=state.soles||EMPTY_TRACKS.subarray(0,16);
  un.prints=state.traces||EMPTY_TRACKS;
  un.tracks=state.trackCount||0;
  un.lightFar=this.lightFar;un.lightNear=this.lightNear;
  this.bind(4,this.far.z);this.bind(5,this.near.z);this.bind(7,this.top.z);
  const closeToPools=(cam.p[0]<125&&cam.p[0]>-193&&cam.p[1]>-50&&cam.p[1]<162)||cam.p[2]>12;
  if((!this.lastMirror||!this.fast||this.counter%2===0||state.director)&&un.proof<.97){
   const fb=this.refl;this.bind(6,this.fallback);
   this.pass(fb);
   const reflected={...un,mirror:1,res:[fb.w,fb.h]};
   this.full(this.atmos,reflected);
   if(closeToPools||un.wet>.21&&this.quality>=.9)this.terrain(reflected,cam,1);
   this.lastMirror=true;
  }
  this.bind(6,this.refl.cols[0]);
  if(this.inDeferred){
   this.pass(this.geom);this.terrain(un,cam);
   this.pass(target);g.disable(g.DEPTH_TEST);
   this.bind(9,this.geom.z);this.bind(11,this.geom.cols[0]);this.bind(13,this.geom.cols[1]);
   this.full(this.resolve,{...un,gvec:11,gmeta:13,sampleOffset:jitter?[jitter[0]/w,jitter[1]/h]:[0,0]})
  }else{
  this.pass(target);this.full(this.atmos,un);
  if(un.proof>.96){g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.6,1.5)}
  this.terrain(un,cam);
  if(un.proof>.96){
   g.disable(g.POLYGON_OFFSET_FILL);this.terrain(un,cam,0,true)
  }
  }
  if(state.actors?.length&&this.students)this.students.compose(state,cam);
  this.pass(aa?this.cache[0]:this.out||null);
  g.disable(g.DEPTH_TEST);this.bind(8,target.cols[0]);this.bind(9,this.inDeferred&&!state.actors?.length?this.geom.z:target.z);this.bind(10,target.cols[1]);
  if(aa){
   const conf=stable?Math.min(.848,this.histCount/(this.histCount+1))*(1-.48*smooth(delta/.32)):0;
   this.bind(15,this.cache[1].cols[0]);
   const stillness=(1-smooth(delta*184.))*((state.rings||state.props?.length) ? .33 : .956);
   this.full(this.comp,{...un,prevColor:15,weight0:conf,stillness,previous:stable?this.previous:pristine.vp});
   // The snowflakes and lamp halos are composited after history resolve to
   // avoid the streaks of a long exposure on moving particles.
   g.bindFramebuffer(g.DRAW_FRAMEBUFFER,null);
   g.blitFramebuffer(0,0,w,h,0,0,w,h,g.COLOR_BUFFER_BIT,g.NEAREST);
   g.bindFramebuffer(g.FRAMEBUFFER,null);
   this.cache.reverse();this.previous=pristine.vp;this.lastSnow=s;this.lastLight=n
  }else this.full(this.post,un);
  this.wasAA=aa;
  if(un.strength>.013&&un.proof<.2&&un.build>.954){
   g.bindVertexArray(this.snowVAO);this.use(this.ice,un);g.enable(g.BLEND);
   g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);
   g.drawArrays(g.POINTS,0,Math.floor(this.snowCount*(.75+.25*Math.min(1,this.quality))));g.disable(g.BLEND)
  }
  if((n>.008||s>.02)&&un.proof<.16&&un.build>.88){
   g.bindVertexArray(this.lampVAO);this.use(this.halo,un);g.enable(g.BLEND);
   g.blendFunc(g.ONE,g.ONE);g.drawArrays(g.POINTS,0,this.lampN);g.disable(g.BLEND)
  }
  this.last=cam;this.counter++;
 }
}
