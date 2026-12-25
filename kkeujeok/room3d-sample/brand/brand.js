// 채널 아이콘과 배너: 인물을 한 명씩 배경 없이 찍어(cut) 큰 그림판에 겹쳐 붙인다
import {THREE,person,kit,wear,INK} from '../kit.js';import {cat} from '../cat.js';import {inkT} from '../cast.js';
const JF='"Mochiy Pop One"',JT='もしも、あなたなら？ラーメンえっ！おやつご飯は';await document.fonts.load(`400 60px ${JF}`,JT);
const TXT='만약에,당신이라면?짜장짬뽕츄르내놔반했네밥은먹었니들켰다ㅋ딸깍…!';
const K=await kit(TXT,{stand:true}),{S,scene,L,ck,hero}=K,{R}=S;await Promise.all(['Jua','"Black Han Sans"','Gaegu'].map(f=>document.fonts.load(`700 60px ${f}`,TXT)));
const boss=person({id:'boss',p:[0,0,0],stand:true,pants:'#33327a',cuff:'#ffffff',hair:'comb',mus:true,old:true,bw:.056,rx:.043,ry:.062,shoe:INK,ph:1}),
 date=person({id:'date',...wear('knit','#fff3a8','#ff9ac4','#ffc93a'),p:[0,0,0],stand:true,pants:'#ff6fa8',cuff:'#fff3a8',hair:'bob',hc:['#8a2f1a','#f08a4a'],pin:'#12e08a',lash:true,shoe:'#ff2f5e',ph:2}),
 mom=person({id:'mom',...wear('apron','#c9a4f2','#ff6f96','#ffe4ec'),p:[0,0,0],stand:true,pants:'#6a5aa8',cuff:'#c9a4f2',hair:'perm',hc:['#4a3a6e','#a898c8'],lash:true,old:true,shoe:'#ff8fb0',ph:1}),kt=cat();
const all=[hero,boss,date,mom,kt,ck];scene.add(boss,date,mom,kt);
K.yk.off();ck.btn.kids.forEach(k=>k.visible=false);const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},cam=S.cam;
// objs만 남기고 찍는다. 배경을 두 색으로 찍어 바뀐 곳을 배경으로 보고 비운다
function cut(objs,{p,q,f=30,ink=1,r=0}){all.forEach(o=>o.visible=objs.includes(o));scene.fog=null;cam.position.set(...p);cam.up.set(0,1,0);cam.fov=f;cam.lookAt(...q);cam.rotateZ(r);cam.updateProjectionMatrix();cam.updateMatrixWorld();const d=Math.hypot(...p.map((v,i)=>v-q[i]));inkT.value=.0044*Math.tan(f*Math.PI/360)/Math.tan(.4)*ink;
  L.aim(L.sun,q,[2.2,4,6],4);L.aim(L.key,q,[-3,3,5],4);L.freeze(0,[0,4,2],[0,1,0]);R.shadowMap.needsUpdate=true;
  const px=c=>{scene.background=new THREE.Color(c);R.setRenderTarget(null);const tm=R.toneMapping;R.toneMapping=THREE.NoToneMapping;R.render(scene,cam);R.toneMapping=tm;const k=cv(1920,1080),g=k.getContext('2d',{willReadFrequently:true});g.drawImage(R.domElement,0,0);return g.getImageData(0,0,1920,1080)};
  const A=px('#ff0000'),B=px('#0000ff');scene.background=new THREE.Color(INK);S.fx.draw(scene,cam,d*3,0);const k=cv(1920,1080),g=k.getContext('2d');g.drawImage(R.domElement,0,0);const m=cv(1920,1080),h=m.getContext('2d'),D=h.createImageData(1920,1080);for(let i=0;i<D.data.length;i+=4){const e=Math.abs(A.data[i]-B.data[i])+Math.abs(A.data[i+2]-B.data[i+2]);D.data[i+3]=255-Math.min(255,e/2)}h.putImageData(D,0,0);
  const n=cv(1920,1080),o=n.getContext('2d');o.filter='blur(.8px)';o.drawImage(m,0,0);o.filter='none';o.globalCompositeOperation='source-in';o.drawImage(k,0,0);return n}
// 테두리 빛
const ring=(im,r,c)=>{const q=cv(im.width+240,im.height+240),h=q.getContext('2d');for(let i=0;i<48;i++)h.drawImage(im,120+Math.cos(i*Math.PI/24)*r,120+Math.sin(i*Math.PI/24)*r);h.globalCompositeOperation='source-in';h.fillStyle=c;h.fillRect(0,0,q.width,q.height);return q};
function put(o,im,x,y,s,{fl=0,rot=0,edge,glow,wide=10,line=4}={}){o.save();o.translate(x,y);o.rotate(rot);o.scale(fl?-s:s,s);const dx=-im.width/2,dy=-im.height/2;if(glow){o.save();o.shadowColor=glow;o.shadowBlur=60*s;o.drawImage(ring(im,wide+line+4,glow),dx-120,dy-120);o.drawImage(ring(im,wide+line+4,glow),dx-120,dy-120);o.restore()}if(edge){o.drawImage(ring(im,wide+line,edge),dx-120,dy-120);o.drawImage(ring(im,line,INK),dx-120,dy-120)}o.drawImage(im,dx,dy);o.restore()}
function rays(o,cx,cy,rad,n,a,b,off=0){for(let i=0;i<n;i++){o.fillStyle=i%2?a:b;const t0=off+i/n*Math.PI*2,t1=off+(i+1.02)/n*Math.PI*2;o.beginPath();o.moveTo(cx,cy);o.lineTo(cx+Math.cos(t0)*rad,cy+Math.sin(t0)*rad);o.lineTo(cx+Math.cos(t1)*rad,cy+Math.sin(t1)*rad);o.fill()}}
function dots(o,x0,y0,x1,y1,st,c,fn){o.fillStyle=c;for(let j=0,y=y0;y<y1;y+=st*.5,j++)for(let x=x0+(j%2)*st/2;x<x1;x+=st){const r=fn(x,y)*st*.36;if(r>.6){o.beginPath();o.arc(x,y,r,0,7);o.fill()}}}
function word(o,s,x,y,z,c,{font='Jua',ink=.27,fat=.03,al='center',sh=.07}={}){o.font=`400 ${z}px ${font}`;o.textAlign=al;o.textBaseline='alphabetic';o.lineJoin='round';const m=o.measureText(s),Y=y+(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)/2;o.strokeStyle='#160a33';o.lineWidth=z*ink;o.strokeText(s,x,Y+z*sh);o.strokeText(s,x,Y);o.fillStyle=o.strokeStyle=c;o.lineWidth=z*fat;o.strokeText(s,x,Y);o.fillText(s,x,Y)}
function think(o,x,y,w,h,s,z,to,F='"Black Han Sans"'){o.save();o.fillStyle='#fff';o.strokeStyle='#160a33';const P=[];for(let i=0;i<13;i++){const a=i/13*Math.PI*2;P.push([x+Math.cos(a)*w*.42,y+Math.sin(a)*h*.36,Math.min(w,h)*.3])}for(const q of[1,0]){for(const[a,b,r]of P){o.beginPath();o.arc(a,b,r+(q?12:0),0,7);o.fillStyle=q?'#160a33':'#fff';o.fill()}}o.beginPath();o.ellipse(x,y,w*.42,h*.36,0,0,7);o.fill();for(const[k,r]of[[.66,21],[.92,13]]){const X=x+(to[0]-x)*k,Y=y+(to[1]-y)*k;o.lineWidth=12;o.beginPath();o.arc(X,Y,r,0,7);o.stroke();o.fill()}o.fillStyle='#160a33';o.font=`400 ${z}px ${F}`;o.textAlign='center';o.textBaseline='middle';o.fillText(s,x,y+z*.05);o.restore()}
const vivid=(o,f)=>{const c=o.canvas,k=cv(c.width,c.height);k.getContext('2d').drawImage(c,0,0);o.save();o.filter=f;o.drawImage(k,0,0);o.restore()};
const HERO={t:0,sc:1,open:.6,ol:[.58,.76],lid:.08,look:[.1,.12],bq:[[.3,-.5],[-.15,1.45]],mouth:'smirk',roll:.1,yaw:.1};
const zero=(o,ry=0)=>{o.position.set(0,0,0);o.rotation.set(0,ry,0);o.scale.setScalar(1)},BC={p:[0,1.25,4.3],q:[0,1.17,0],f:32,ink:1.05};
const heads={
 icon(){zero(hero);hero.pose({...HERO,hL:[-.4,.6,.2],hR:[.31,.3,.46],gL:'open',gR:'fist',dL:[.28,1,.05],dR:[-.55,1,.05]});ck.at(scene,[.2,1.165,.4],[.05,-.12,-.14],.72);ck.set(60);return cut([hero,ck],{p:[0,1.5,2.9],q:[0,1.47,0],f:23.6,ink:1.15})},
 hero(){zero(hero);hero.pose({...HERO,look:[.35,.1],hL:[-.4,.6,.2],hR:[.4,.46,.34],gL:'open',gR:'fist',dL:[.28,1,.05],dR:[.1,1,.2]});ck.at(scene,[.44,1.33,.42],[.05,-.2,-.16],.86);ck.set(60);return cut([hero,ck],BC)},
 boss(){zero(boss,.25);boss.pose({t:.4,sc:1,hL:[-.2,.34,.32],hR:[.2,.34,.32],gL:'fist',gR:'fist',dL:[.8,.5,.3],dR:[-.8,.5,.3],bq:[[1.7,-1.2],[1.7,-1.2]],open:.66,lid:1.1,look:[.35,.1],mouth:'frown',vein:1,lean:.08});return cut([boss],BC)},
 date(){zero(date,.2);date.pose({t:0,sc:1,open:.95,lid:0,look:[.7,.1],bq:[[-.8,.9],[-.8,.9]],mouth:'gasp',blush:1,roll:-.06,hL:[-.17,.43,.36],hR:[.17,.43,.36],gL:'open',gR:'open',dL:[.15,1,.1],dR:[-.15,1,.1]});return cut([date],BC)},
 mom(){zero(mom,-.25);mom.pose({t:0,sc:1,open:.8,lid:-.1,look:[-.5,.1],bq:[[-.3,.6],[-.3,.6]],mouth:'smile',blush:1,roll:.07,hL:[-.12,.3,.36],hR:[.12,.3,.36],gL:'fist',gR:'fist',dL:[.8,.5,.3],dR:[-.8,.5,.3]});return cut([mom],BC)},
 cat(){zero(kt,-.15);kt.pose({t:0,eye:'glare',open:.6,lid:.55,look:[-.6,-.05],pupil:.22,mouth:0,pitch:.04,roll:.06,swing:0});return cut([kt],{p:[0,.46,2.3],q:[0,.2,0],f:40,ink:1.05})}};
window.icon=(bg=0)=>{const W=1600,c=cv(W,W),o=c.getContext('2d'),[a,b,d,gl]=[['#7a1cff','#8f3bff','#4b00c8','#00eaff'],['#ff1f7d','#ff3f95','#c8005c','#ffffff'],['#00a6ff','#22b8ff','#0066e0','#ffffff']][bg];
  rays(o,800,800,1400,28,a,b,.06);dots(o,0,0,W,W,64,d,(x,y)=>Math.max(0,Math.min(1,(Math.hypot(x-800,y-800)-520)/420)));put(o,heads.icon(),800,800,1.5,{edge:'#ffffff',glow:gl,wide:9,line:6});vivid(o,'saturate(1.22) contrast(1.1)');return c.toDataURL('image/png')};
// 배너: 2560x1440. 컴퓨터는 가운데 띠(2560x423), 휴대전화는 그 가운데 1546칸만 보인다
window.bannerja=g=>window.banner(g,1);
window.banner=(guide=0,ja=0)=>{const F=ja?JF:'"Black Han Sans"',W=2560,H=1440,c=cv(W,H),o=c.getContext('2d'),Y=720,
  P=[[-200,330,'#ff4a1f','#ff6a2e','#d81b00'],[330,610,'#ff2f9a','#ff57b2','#d4006e'],[610,2030,'#6a14ff','#8433ff','#3d00b8'],[2030,2300,'#00c2b2','#1fdcc6','#008a90'],[2300,2760,'#ffb400','#ffc933','#ff8a00']],K1=130;
  P.forEach(([x0,x1,a,b,d],i)=>{const q=new Path2D(),t=(x,y)=>x+(Y-y)/Y*K1;q.moveTo(t(x0,0),0);q.lineTo(t(x1,0),0);q.lineTo(t(x1,H),H);q.lineTo(t(x0,H),H);q.closePath();o.save();o.clip(q);const cx=i===2?860:(x0+x1)/2;rays(o,cx,Y+40,2600,i===2?44:26,a,b,.05);dots(o,x0-200,0,x1+200,H,52,d,(x,y)=>Math.max(0,Math.min(1,(Math.abs(y-Y)-120)/620)));o.restore();P[i].q=q});
  P.forEach(([x0,x1],i)=>{if(i<4){const t=y=>x1+(Y-y)/Y*K1;for(const[w,k]of[[30,'#160a33'],[15,'#fff']]){o.strokeStyle=k;o.lineWidth=w;o.beginPath();o.moveTo(t(-20),-20);o.lineTo(t(H+20),H+20);o.stroke()}}});
  const at=(im,x,s,cy=905,e={})=>put(o,im,x,cy,s,{edge:'#fff',wide:7,...e});
  // 텔레비전에서만 보이는 위아래: 속마음 구름, 물음표, 고양이가 앉은 담
  for(const[t,x,y,z,r,k]of[['?',900,250,330,-.2,'#ffe600'],['?',1320,190,190,.15,'#fff'],['!',1640,300,250,.12,'#ffe600'],['?',1900,150,220,-.12,'#ff5fc0'],['!',1140,390,120,-.15,'#00eaff']]){o.save();o.translate(x,y);o.rotate(r);word(o,t,0,0,z,k);o.restore()}
  at(heads.boss(),132,1.19);at(heads.date(),448,1.13);at(heads.mom(),2458,1.17);
  o.save();const rp=new Path2D();rp.addPath(P[3].q);rp.addPath(P[4].q);o.clip(rp);o.lineJoin='round';o.strokeStyle='#160a33';o.lineWidth=12;for(let j=0;j<4;j++)for(let i=-1;i<9;i++){o.fillStyle=['#ff8ac4','#ff6fb4','#ff9ed0'][(i*2+j+5)%3];o.beginPath();o.roundRect(1930+i*110+(j%2)*55,1180+j*76,110,76,8);o.fill();o.stroke()}o.fillStyle='#7a3bff';for(let i=-1;i<10;i++){o.beginPath();o.roundRect(1900+i*92,1130,92,58,[26,26,8,8]);o.fill();o.stroke()}o.restore();
  at(heads.cat(),2168,.892,987);at(heads.hero(),845,1.23,905,{glow:'#00eaff',wide:8});
  think(o,205,330,250,170,ja?'ラーメン？':'짬뽕?',ja?50:72,[165,500],F);think(o,520,250,240,170,ja?'えっ！':'어머!',ja?66:72,[455,480],F);think(o,2235,300,250,170,ja?'おやつ！':'츄르!',ja?54:72,[2190,520],F);think(o,2410,125,220,160,ja?'ご飯は？':'밥은?',ja?46:66,[2440,470],F);
  o.save();o.translate(1618,Y-4);o.rotate(-.03);ja?(word(o,'もしも、',-140,-92,150,'#fff',{font:JF,fat:.01}),word(o,'あなたなら？',2,80,130,'#ffe600',{font:JF,fat:.01})):(word(o,'만약에,',-150,-98,172,'#fff'),word(o,'당신이라면?',0,84,175,'#ffe600'));o.restore();
  vivid(o,'saturate(1.18) contrast(1.08)');
  if(guide){o.strokeStyle='#0f0';o.lineWidth=6;o.strokeRect(0,508,2560,423);o.strokeStyle='#f00';o.strokeRect(507,508,1546,423)}return c.toDataURL('image/png')};
window.ready=1;
