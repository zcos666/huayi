'use strict';
// H.264 software path, local only. Carry AVC samples from the temporary,
// silent file into the final MP4 with the same soundtrack as the WebCodecs path.
function videoTrack(bytes,mux,expected){
 const reader=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const n=i=>reader.getUint32(i,false);
 function boxes(from,until){
  let indexes={};
  for(let i=from;i+8<=until;){
   let size=n(i);if(size===0)size=until-i;
   if(size<8||i+size>until)throw Error('视频索引损坏');
   const kind=String.fromCharCode(bytes[i+4],bytes[i+5],bytes[i+6],bytes[i+7]);
   indexes[kind]={start:i+8,end:i+size};i+=size
  }
  return indexes
 }
 const children=b=>boxes(b.start,b.end);
 const top=boxes(0,bytes.length);
 const media=children(children(children(top.moov).trak).mdia);
 const table=children(children(media.minf).stbl);
 const sizes=table.stsz.start,spacing=n(sizes+4),count=n(sizes+8);
 if(count!==expected)throw Error('短片帧数不完整');
 let {start,end}=table.stsd;
 const avc=boxes(start+8,end).avc1;
 const avcc=boxes(avc.start+78,avc.end).avcC;
 const extra=bytes.slice(avcc.start,avcc.end);
 const config={decoderConfig:{codec:'avc1.'+Array.from(extra.slice(1,4),k=>k.toString(16).padStart(2,'0')).join(''),description:extra}};
 const sync=new Set();
 if(table.stss){let s=table.stss.start;for(let i=0;i<n(s+4);i++)sync.add(n(s+8+i*4)-1)}
 const st=table.stsc.start,nRows=n(st+4);
 let map=[];
 for(let j=0;j<nRows;j++)map.push([n(st+8+j*12),n(st+12+j*12)]);
 const offsets=table.stco.start,chunks=n(offsets+4);
 let j=0,f=0;
 for(let k=0;k<chunks;k++){
  if(j+1<map.length&&k+1>=map[j+1][0])j++;
  let cursor=n(offsets+8+k*4);
  for(let i=0;i<map[j][1]&&f<count;i++){
   let L=spacing||n(sizes+12+f*4),key=sync.size?sync.has(f):f%50===0;
   if(L<4||cursor+L>bytes.length)throw Error('图像帧损坏');
   mux.addVideoChunkRaw(bytes.subarray(cursor,cursor+L),key?'key':'delta',f*40000,40000,f===0?config:undefined);
   cursor+=L;f++
  }
 }
 if(f!==expected)throw Error('短片帧数不足')
}
async function softwareEncode(movie,c,mux,W,H,check,progress){
 await script('vendor/hme.js');check();
 const enc=await HME.createH264MP4Encoder();
 const ctx=c.getContext('2d',{alpha:false,willReadFrequently:true});
 try{
  enc.width=W;enc.height=H;enc.frameRate=25;enc.speed=8;
  enc.groupOfPictures=50;enc.quantizationParameter=23;enc.temporalDenoise=false;
  enc.initialize();
  const count=Math.round(FILM_LENGTH*25);
  for(let j=0;j<count;j++){
   check();
   movie.render(c,j/25,W,H);
   enc.addFrameRgba(ctx.getImageData(0,0,W,H).data);
   if(j%3===0){progress(j/count);await pauseFor(1)}
  }
  check();enc.finalize();
  let bytes=enc.FS.readFile(enc.outputFilename);
  videoTrack(bytes,mux,count)
 }finally{enc.delete()}
}
