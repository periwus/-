const{chromium}=require('playwright'),fs=require('fs');const css=process.argv[2],S=__dirname+'/';
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1920,height:1080}});fs.writeFileSync(S+'글씨.html',`<meta charset=utf-8><link rel=stylesheet href="file://${css}"><body style="margin:0"><canvas id=c width=1920 height=1080></canvas><img id=i src="썸네일_글씨없음.png" style="display:none">`);
await p.goto('file://'+S+'글씨.html');await p.evaluate(async()=>{await document.fonts.load('400 100px "Black Han Sans"','강아지예요!?');const x=c.getContext('2d');x.drawImage(i,0,0);
// 말풍선
x.save();x.translate(335,165);x.rotate(-.045);const bub=()=>{x.beginPath();x.ellipse(0,0,312,140,0,.62*Math.PI,2.5*Math.PI);x.lineTo(-20,232);x.closePath()};x.lineJoin='round';bub();x.lineWidth=30;x.strokeStyle='#fff';x.stroke();x.lineWidth=16;x.strokeStyle='#1c0f3a';x.stroke();x.fillStyle='#fff';x.fill();x.font='400 130px "Black Han Sans"';x.textAlign='center';x.textBaseline='middle';x.lineWidth=0;x.fillStyle='#e8102a';x.fillText('강아지예요',0,8);x.restore();
// 놀람 표시
x.save();x.lineJoin='round';for(const[a,l]of[[-.75,105],[-.35,125],[.05,105]]){x.save();x.translate(1700,345);x.rotate(a+.12);x.beginPath();x.moveTo(-13,-45);x.lineTo(-24,-45-l);x.lineTo(24,-45-l);x.lineTo(13,-45);x.closePath();x.lineWidth=16;x.strokeStyle='#1c0f3a';x.stroke();x.fillStyle='#ffe600';x.fill();x.restore()}x.restore()});
await p.screenshot({path:S+'썸네일_큰.png'});await b.close()})()
