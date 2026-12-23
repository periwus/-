const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.error(e.message));await p.goto('file://'+encodeURI(__dirname+'/refsheet.html'));
fs.writeFileSync('out/끄적이_기준그림.png',Buffer.from((await p.evaluate(()=>cv.toDataURL())).split(',')[1],'base64'));await b.close()})();
