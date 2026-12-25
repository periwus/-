// 엄마 반찬 편 썸네일: 인물을 한 명씩 찍어 오려 낸 뒤, 색 바탕 위에 흰 테두리로 붙인다. render(0~) 로 오려 내고 compose(안, 일본판?) 으로 완성
import {ep,PPL,twin,THREE,tub,fire,chop,hand,G3,is,ib,light,at,smoke,hairs,palm} from '../e2b.js';
import {big} from './lib.js';
const KT='먹기 전먹은 후엄마, 뭐 넣었어?섞지 마!',JT='食べる前食べた後母さん、何入れた？混ぜるな！';
const K=await ep(KT),{S,scene,cam,hero,L}=K;await Promise.all([document.fonts.load('400 60px "Mochiy Pop One"',JT),document.fonts.load('400 60px "Black Han Sans"',KT),document.fonts.load('400 60px "Jua"',KT)]);
const boss=PPL.boss(),fr=fire(scene),f2=fire(scene),ks=chop(scene),kb=is(.055,'#ff3a1a',scene,[0,0,0],[1.4,.6,1]),tu=[0,1,2,3,4,5,6].map(i=>tub(scene,i)),str=hairs(scene),sm=smoke(scene,9);scene.add(boss);
const all=()=>[hero,boss,fr,f2,ks,kb,str,...tu],base={sc:1,hs:1.18,t:.3};
const SH=[ // [보일 것, 카메라, 자세]
 // 0 평범한 주인공: 김치를 집어 든다
 {k:()=>[hero,ks,kb],c:{p:[0,1.42,2.35],q:[0,1.36,0],f:36},w(){hero.pose({...base,open:.62,ol:[.62,.62],look:[.5,-.25],mouth:'flat',brow:-.3,bq:[[-.4,.2],[-.4,.2]],hR:[.2,.36,.5],gR:'fist',hL:[-.24,.1,.3]});at(ks,[.27,1.36,.56],[.35,0,.25],1);at(kb,[.2,1.14,.62],[0,0,.2]);kb.scale.set(.09,.05,.07)}},
 // 1 불 뿜는 주인공
 {k:()=>[hero,fr,f2],c:{p:[.15,1.36,2.6],q:[.12,1.4,0],f:40},w(){hero.rotation.y=.5;hero.pose({...base,eb:1.2,ps:.42,blood:1,open:1,look:[.35,.15],mouth:'scream',bq:[[-1.2,1.6],[-1.2,1.6]],hL:[-.5,.62,.25],hR:[.5,.5,.1],gL:'open',gR:'open',sway:.06});at(fr,[.17,1.31,.42],[.12,.85,0],1);fr.go(1,2.13,1.15,1.35);at(f2,[.17,1.31,.42],[.05,.75,0],1);f2.go(1,5.31,1.3,1.15)}},
 // 2 부장님 큰 얼굴 (위에서 살짝)
 {k:()=>[boss],c:{p:[0,1.86,2.1],q:[0,1.5,0],f:33},w(){boss.pose({t:.4,sc:1,hs:1.05,open:.8,ol:[.8,.8],lid:.5,look:[0,.95],mouth:'frown',bq:[[1.1,-.4],[1.1,-.4]],vein:1,pitch:-.05,hL:[-.3,-.1,.1],hR:[.3,-.1,.1]})}},
 // 3 머리카락에 매달린 주인공
 {k:()=>[hero,str],c:{p:[-.1,1.1,2.9],q:[.02,1.06,0],f:42},w(){hero.pose({...base,eb:1.22,ps:.4,blood:1,open:1,look:[.75,.45],mouth:'scream',bq:[[-1.3,1.7],[-1.3,1.7]],tear:2,hL:[.3,.72,.28],hR:[.36,.44,.32],gL:'fist',gR:'fist',roll:-.12,lean:0,twist:-.1,fL:[-.05,.16,.12],fR:[.2,.26,.2]});str.set([[[.5,-.25,.05],[.42,.5,.3],[.36,1.15,.42],[.3,1.55,.4],[.34,2.2,.3]]],.05)}},
 // 4 입에 다 넣은 주인공
 {k:()=>[hero],c:{p:[0,1.35,2.5],q:[0,1.38,0],f:38},w(){hero.pose({...base,eb:1.24,ps:.38,blood:1,open:1,look:[-.1,-.1],mouth:'scream',bq:[[-1.1,1.8],[1.1,1.3]],hL:[-.46,.72,.25],hR:[.46,.72,.25],gL:'open',gR:'open',sweat:1,vein:1})}},
 // 5~8 반찬통
 ...[0,1,2,4,5,6].map((i,j)=>({k:()=>[tu[i]],c:{p:[.25,.55,1.35],q:[0,.14,0],f:36},w(){at(tu[i],[0,0,0],[0,(j%2?-.35:.35),j%2?.12:-.12],1);tu[i].lid.visible=false}})),
 // 부장님 손가락
 {k:()=>[boss],c:{p:[.45,1.25,2.2],q:[.45,1.25,0],f:30},w(){boss.pose({t:.4,hR:[.45,.6,.4],gR:'point',dR:[-.75,.35,.2]})}}];
window.ST=[];const cv=()=>{const k=document.createElement('canvas');k.width=1920;k.height=1080;return k};
const mask=keep=>{const {R}=S,GR=new THREE.Color(0,1,0),ks2=new Set(),sv=[],bg=scene.background,tm=R.toneMapping;for(const q of keep){q.traverse(m=>ks2.add(m));q.traverseAncestors(m=>ks2.add(m))}scene.traverse(m=>{if((m.isMesh||m.isGroup)&&!ks2.has(m)&&m.visible){sv.push(m);m.visible=false}});scene.background=GR;R.toneMapping=THREE.NoToneMapping;R.setRenderTarget(null);R.render(scene,cam);const k=cv(),g=k.getContext('2d');g.drawImage(R.domElement,0,0);const d=g.getImageData(0,0,1920,1080),D=d.data;for(let i=0;i<D.length;i+=4){const b=D[i+1]>200&&D[i]<60&&D[i+2]<60;D[i]=D[i+1]=D[i+2]=255;D[i+3]=b?0:255}g.putImageData(d,0,0);sv.forEach(m=>m.visible=true);scene.background=bg;R.toneMapping=tm;return k};
S.run({shots:SH.map((s,i)=>({a:i,cam:()=>({r:0,...s.c})})),hits:[],world:(t,i)=>{K.yk.off();K.ck.visible=false;hero.position.set(0,0,0);hero.rotation.set(0,0,0);boss.position.set(0,0,0);boss.rotation.set(0,0,0);all().forEach(q=>q.visible=false);sm(0,[0,0,0]);SH[i].k().forEach(q=>q.visible=true);SH[i].w();light(L,[0,1.3,0]);L.freeze(0,[0,4,0],[0,0,0],{sun:3.6,env:.7})},
 overlay:t=>{const i=Math.floor(t+.01);if(!SH[i])return;const m=mask(SH[i].k()),k=cv(),g=k.getContext('2d');g.filter='saturate(1.35) contrast(1.12)';g.drawImage(S.o2.canvas,0,0);g.filter='none';g.globalCompositeOperation='destination-in';
   const a=cv(),h=a.getContext('2d');h.filter='blur(1.1px)';h.drawImage(m,0,0);g.drawImage(a,0,0);ST[i]=k}});
// ---------- 붙이기 ----------
const sil=(k,c)=>{const q=cv(),g=q.getContext('2d');g.drawImage(k,0,0);g.globalCompositeOperation='source-in';g.fillStyle=c;g.fillRect(0,0,1920,1080);return q};
function stick(o,k,x,y,s,{r=0,w=16,flip=0,f='',aura='#fff'}={}){const W=sil(k,aura),B=sil(k,'#160a33');const put=(im,dx=0,dy=0)=>{o.save();o.translate(x+dx,y+dy);o.rotate(r);o.scale(flip?-s:s,s);o.drawImage(im,-960,-540);o.restore()};
 o.save();o.shadowColor='rgba(20,0,60,.55)';o.shadowBlur=40;put(W,0,14);o.restore();if(w)for(let i=0;i<36;i++)put(W,Math.cos(i*Math.PI/18)*w,Math.sin(i*Math.PI/18)*w);for(let i=0;i<16;i++)put(B,Math.cos(i*Math.PI/8)*6,Math.sin(i*Math.PI/8)*6);if(f)o.filter=f;put(k);o.filter='none'}
function burst(o,X0,X1,cx,cy,a,b,n=22,rot=.1){o.save();o.beginPath();o.rect(X0,0,X1-X0,1080);o.clip();o.fillStyle=a;o.fillRect(X0,0,X1-X0,1080);o.fillStyle=b;for(let i=0;i<n;i++){const q=i/n*Math.PI*2+rot,d=Math.PI/n*.5;o.beginPath();o.moveTo(cx,cy);o.lineTo(cx+Math.cos(q-d)*2400,cy+Math.sin(q-d)*2400);o.lineTo(cx+Math.cos(q+d)*2400,cy+Math.sin(q+d)*2400);o.fill()}o.restore()}
function lines(o,cx,cy,r0,c,n=70,X0=0,X1=1920){o.save();o.beginPath();o.rect(X0,0,X1-X0,1080);o.clip();o.fillStyle=c;for(let i=0;i<n;i++){const q=i*2.399,r=r0*(1+.35*((i*7)%5)/5),d=.006+.012*((i*3)%4)/4;o.beginPath();o.moveTo(cx+Math.cos(q)*r,cy+Math.sin(q)*r*.75);o.lineTo(cx+Math.cos(q-d)*2300,cy+Math.sin(q-d)*2300);o.lineTo(cx+Math.cos(q+d)*2300,cy+Math.sin(q+d)*2300);o.fill()}o.restore()}
// 기울인 큰 글씨: 두꺼운 검은 테두리와 진한 그림자
function shout(o,ja,s,z,x,y,c,rot=-.04){const f=ja?'"Mochiy Pop One"':'"Black Han Sans"';o.save();o.translate(x,y);o.rotate(rot);o.transform(1,0,-.12,1,0,0);o.font=`400 ${z}px ${f}`;o.textAlign='center';o.textBaseline='middle';o.lineJoin='round';o.strokeStyle='#160a33';o.fillStyle='#160a33';o.lineWidth=z*.26;for(let i=10;i>=0;i--)o.strokeText(s,i*1.2,i*2.2);let P=Array.isArray(c)?c:[[s,c]],W=o.measureText(s).width,X=-W/2;o.textAlign='left';for(const[p,q]of P){o.lineWidth=z*.025;o.strokeStyle=o.fillStyle=q;o.strokeText(p,X,0);o.fillText(p,X,0);X+=o.measureText(p).width}o.restore()}
window.compose=(k,ja)=>{const o=S.o2;o.setTransform(1,0,0,1,0,0);o.globalAlpha=1;o.filter='none';o.clearRect(0,0,1920,1080);
 if(k==='a'){const D=60;burst(o,0,1920,1420,560,'#ff8a00','#ffd800',24);lines(o,1420,560,560,'rgba(255,255,255,.75)',60);
  o.save();o.beginPath();o.moveTo(0,0);o.lineTo(900+D,0);o.lineTo(900-D,1080);o.lineTo(0,1080);o.clip();burst(o,0,1000,440,640,'#2b4a86','#355a9c',18);stick(o,ST[0],430,640,.98,{w:12,f:'saturate(.55) brightness(.86)',aura:'#c8d8ff'});o.restore();
  stick(o,ST[1],1330,610,1.12);o.save();o.lineWidth=30;o.strokeStyle='#160a33';o.beginPath();o.moveTo(900+D,-20);o.lineTo(900-D,1100);o.stroke();o.lineWidth=14;o.strokeStyle='#fff';o.stroke();o.restore();
  shout(o,ja,ja?'食べる前':'먹기 전',ja?170:215,430,140,'#fff');shout(o,ja,ja?'食べた後':'먹은 후',ja?190:240,1370,150,'#ffe600')}
 if(k==='b'){burst(o,0,1920,980,430,'#ff9d00','#ffd900',26);lines(o,980,430,640,'rgba(255,255,255,.7)',60);stick(o,ST[2],1060,1010,1.62,{w:14});stick(o,ST[3],700,520,1.0,{r:-.1});shout(o,ja,ja?'母さん、何入れた？':'엄마, 뭐 넣었어?',ja?170:225,960,140,ja?[['母さん、','#fff'],['何入れた？','#ffe600']]:[['엄마, ','#fff'],['뭐 넣었어?','#ffe600']],-.03)}
 if(k==='c'){burst(o,0,1920,960,600,'#00b8d8','#14d8e8',24);lines(o,960,600,640,'rgba(255,255,255,.75)',60);o.save();o.translate(960,620);o.lineWidth=120;o.strokeStyle='#160a33';o.beginPath();o.arc(0,0,440,0,7);o.moveTo(-311,-311);o.lineTo(311,311);o.stroke();o.lineWidth=92;o.strokeStyle='#ff1f3a';o.beginPath();o.arc(0,0,440,0,7);o.moveTo(-311,-311);o.lineTo(311,311);o.stroke();o.restore();
  [[210,560,.52,-.25],[300,900,.6,.15],[1690,520,.52,.25],[1560,800,.55,-.12],[560,360,.36,-.4],[1370,350,.36,.35]].forEach(([x,y,s,r],i)=>stick(o,ST[5+i],x,y,s,{r,w:10}));stick(o,ST[4],950,660,1.12,{f:'hue-rotate(0deg)'});shout(o,ja,ja?'混ぜるな！':'섞지 마!',ja?235:290,960,150,ja?[['混ぜるな','#ffe600'],['！','#fff']]:[['섞지 ','#fff'],['마!','#ffe600']])}
 return document.getElementById('c').toDataURL('image/jpeg',.96)};
window.NS=SH.length;const pr=window.ready;window.ready=(async()=>{render(0);return NS})();
