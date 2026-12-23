// 쓰는 법: node render.js            -> out/sample.mp4
//          node render.js 1.2 5 9.4  -> 그 시각의 정지 그림을 out/stills 에 저장
const{chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
const FPS=30,N=4,args=process.argv.slice(2).map(Number);
(async()=>{const b=await chromium.launch(),url='file://'+encodeURI(path.join(__dirname,'index.html'))+(process.env.STYLE?'?style='+process.env.STYLE:'');
  const open=async()=>{const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.error('page:',e.message));await p.goto(url);return[p,await p.evaluate(()=>window.ready)]};
  const grab=(p,t)=>p.evaluate(t=>{render(t);return document.getElementById('o').toDataURL('image/jpeg',.96)},t).then(s=>Buffer.from(s.split(',')[1],'base64'));
  if(args.length){const[p,T]=await open();console.log('길이',T);fs.mkdirSync('out/stills',{recursive:true});for(const t of args)fs.writeFileSync(`out/stills/${t.toFixed(2).padStart(5,'0')}.jpg`,await grab(p,t));return b.close()}
  fs.mkdirSync('out',{recursive:true});const ps=await Promise.all([...Array(N)].map(open)),total=Math.round(ps[0][1]*FPS);
  const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','17','-preset','medium','-movflags','+faststart','out/sample.mp4'],{stdio:['pipe','inherit','inherit']});
  for(let i=0;i<total;i+=N){const fr=await Promise.all(ps.slice(0,Math.min(N,total-i)).map(([p],k)=>grab(p,(i+k)/FPS)));for(const f of fr)if(!ff.stdin.write(f))await new Promise(r=>ff.stdin.once('drain',r))}
  ff.stdin.end();await new Promise(r=>ff.on('close',r));await b.close();console.log('완료',total,'장')})();
