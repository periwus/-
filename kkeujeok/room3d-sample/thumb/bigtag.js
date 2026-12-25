// 통 앞면 종이표를 크게 바꿔 붙이고 글씨 새기기: node thumb/bigtag.js  → bap-main/썸네일/엄마반찬_한국.jpg, _일본.jpg
const{chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const V=process.argv[2]||''; // '기운_' 처럼 판 이름
const R=path.join(__dirname,'../..'),F='file://'+R+'/sokmaeum-sample/node_modules/@fontsource/',W=process.env.TMP2||'/tmp/bigtag';fs.mkdirSync(W,{recursive:true});
execFileSync('python3',['-I',path.join(__dirname,'bigtag.py'),'paper',R+'/room3d-sample/thumb/art/반찬_'+V+'일본.jpg',W+'/paper.png']);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1260,height:740}});
 for(const[k,a,f,z]of[['한국','엄마 김치','Black Han Sans',190],['일본','母のきんぴら','Mochiy Pop One',150]]){
  fs.writeFileSync(W+'/l.html',`<meta charset=utf-8>${['black-han-sans/index','mochiy-pop-one/index','mochiy-pop-one/japanese'].map(x=>`<link rel=stylesheet href="${F}${x}.css">`).join('')}<style>body{margin:0;width:1260px;height:740px;background:url(paper.png);background-size:100% 100%;position:relative;overflow:hidden}
  div{position:absolute;left:0;width:1260px;text-align:center;white-space:nowrap;line-height:1}</style><div id=a style="top:52px;font:400 ${z}px '${f}';line-height:1;color:#24104f;-webkit-text-stroke:3px #24104f">${a}</div><svg width=1260 height=740 style="position:absolute;inset:0"><text id=n x=630 y=655 text-anchor=middle font-family="Black Han Sans" font-size=470 fill=#e3062a stroke=#e3062a stroke-width=9 textLength=1130 lengthAdjust=spacingAndGlyphs>500kg</text></svg>`);
  await p.goto('file://'+W+'/l.html');await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:W+'/l.png'});
  execFileSync('python3',['-I',path.join(__dirname,'bigtag.py'),'put',R+`/room3d-sample/thumb/art/반찬_${V}${k}.jpg`,W+'/l.png',R+`/bap-main/썸네일/엄마반찬_${V}${k}.jpg`],{stdio:'inherit'})}
 await b.close()})();
