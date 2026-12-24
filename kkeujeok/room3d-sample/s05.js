// 5장. 목요일 커피 내기 (21.6초): 컵 글씨 -> 여섯 명 -> 김 대리 머릿속 가위바위보 -> 집에 가고 싶다 -> 영수증
import {THREE,V,tex,chMat,mesh,sweep,person,soft,box,put,std,io,ex,mx,col,jamo,kit,wear,boxRoom,pic,cityDraw,plant,chair,lamp,cup,cyl,lathe,ball,G3,T,INK,NC,basic,W1,VI,light} from './kit.js';
import {hand} from './cast.js';
const K=await kit('목요일은자신있어요.커피내기가위바보김대리속만들으면무조건이죠완전사캐야지아니다,씨저람눈치챘잠깐그럼근데집에고싶아오일분내저러노답젠장여섯잔에삼만천원당카드로영수증합계아메리노휴게실다방×=₩32000',{stand:true}),{S,scene,cam,L,yk,ck,hero,go,at}=K;
const R=boxRoom(scene,{b:[-3.6,3.6,-3,3.6],h:3,wall:['dot','#22d8c4','#5cf0dc'],low:'#ffe14a',floor:['wood','#ff9a4a','#e06a20'],ceil:'#e6fff8'});
pic(scene,2.3,1.4,[-1.5,1.9,-2.98],[0,0,0],cityDraw('day'),{fr:'#fff',cross:1});pic(scene,.9,.9,[2.9,2.1,-2.97],[0,0,.05],(g,w,h)=>{g.fillStyle='#ff4f9a';g.fillRect(0,0,w,h);T(g,'커피는',w/2,h*.33,230,'#fff');T(g,'이긴 자의 것',w/2,h*.66,170,'#ffe600')},{fr:'#fff'});
const ct=G3(scene,[1.35,0,-2.6]);box(2.1,.95,.6,std('#ffffff',{roughness:.4}),ct,[0,.475,0]);for(let i=0;i<4;i++)box(.46,.72,.03,std(i%2?'#ff7ab8':'#ff5fa6'),ct,[-.78+i*.52,.46,.31]);box(2.2,.06,.68,std('#6a35e6',{roughness:.3}),ct,[0,.98,0]);box(.55,.6,.42,std('#ff2f5e',{roughness:.3}),ct,[-.55,1.31,0]);box(.4,.2,.02,std('#24104f'),ct,[-.55,1.44,.215]);cyl(.03,.03,.1,std('#c9cce6',{metalness:.9}),ct,[-.55,1.24,.2]);for(let i=0;i<5;i++){const c=cup(ct,['#fff','#ffe600','#00d5ff'][i%3]);c.position.set(.05+i*.2,1.01,(i%2)*.15-.05)}
plant(scene,[-3.1,0,-2.5],1.3);plant(scene,[3.1,0,2.9],1.3);for(const x of[-1.6,1.6])lamp(scene,[x,2.35,-1.6],'#ff4fa3',.6);
/* 여섯 사람 */
const Q=1.25,PL=[180,-120,-60,0,60,120].map(d=>d*Math.PI/180),plc=(g,a,r=Q)=>{g.position.set(Math.cos(a)*r,0,Math.sin(a)*r);g.rotation.y=Math.atan2(-Math.cos(a),-Math.sin(a))};
const c1=person({id:'c1',p:[0,0,0],stand:true,pants:'#2a6cff',cuff:'#ef3fa6',hair:'bob',lash:true,ph:2}),boss=person({id:'boss',p:[0,0,0],stand:true,pants:'#33327a',cuff:'#ffffff',hair:'comb',mus:true,old:true,bw:.056,rx:.043,ry:.062,shoe:INK,ph:1}),kim=person({id:'c2',p:[0,0,0],stand:true,pants:'#33327a',cuff:'#00a08a',hair:'short',glasses:true,ph:3}),
 e1=person({id:'e1',...wear('tee','#ff7a2e','#ffe600','#ff2f5e'),p:[0,0,0],stand:true,pants:'#2a2f9a',cuff:'#ff7a2e',hair:'short',hc:['#7a3a1a','#d8803a'],ph:4}),e2=person({id:'e2',...wear('shirt','#7fd0ff','#4aa8ff'),p:[0,0,0],stand:true,pants:'#5a2bd6',cuff:'#fff',hair:'bob',hc:['#1f4fa8','#5fa8ff'],pin:'#ff4fa3',lash:true,ph:5});
const ALL=[hero,boss,c1,kim,e1,e2];ALL.forEach((g,n)=>{if(n)scene.add(g);plc(g,PL[n])});
/* 머리 위 가위바위보 */
const glove=chMat('#fff4a8',{value:col('#fff')}),rps=['two','fist','open'].map((n,i)=>{const G=G3(scene),h=hand(chMat(['#fff27a','#ffb0d8','#9af0ff'][i],{value:col('#fff')}),[]);h.show(n);h.rotation.x=-Math.PI/2;h.rotation.z=0;G.add(h);return G});
/* 소제목 컵 */
const big=G3(scene,[0,.95,2.55]);const bt=tex(4096,1024,g=>{g.fillStyle='#fff';g.fillRect(0,0,4096,1024);g.fillStyle='#ff2f7a';g.fillRect(0,150,4096,724);g.fillStyle='#ffe600';g.fillRect(0,130,4096,24);g.fillRect(0,870,4096,24);for(const x of[1024,3072]){T(g,'목요일,',x,350,240,'#ffe600','Black Han Sans',{sw:40,sc:INK});T(g,'커피 내기 ㄱㄱ',x,660,205,'#fff','Black Han Sans',{sw:44,sc:INK})}});put(new THREE.CylinderGeometry(.42,.3,1.0,64,1,true),std('#fff',{map:bt,roughness:.5,side:2}),big,[0,.5,0]);cyl(.45,.45,.09,std('#5a2bd6',{roughness:.3}),big,[0,1.02,0]);cyl(.36,.42,.08,std('#5a2bd6',{roughness:.3}),big,[0,1.1,0]);const steam=[0,1,2].map(()=>put(new THREE.PlaneGeometry(.3,.5),basic({map:tex(128,256,g=>{const s=g.createRadialGradient(64,128,4,64,128,62);s.addColorStop(0,'rgba(255,255,255,.7)');s.addColorStop(1,'rgba(255,255,255,0)');g.setTransform(1,0,0,2,0,-128);g.fillStyle=s;g.fillRect(0,0,128,256)}),...soft()}),scene,[0,0,0],[0,0,0],NC));
/* 여섯 잔과 영수증 */
const carry=G3(hero.body,[0,.02,.34]);box(.62,.035,.36,std('#8a4a1a'),carry,[0,0,0]);const cs=[];for(let i=0;i<6;i++){const c=cup(carry,'#fff',{lid:['#ff2f5e','#00c8d6','#ffb300'][i%3]});cs.push(c);c.position.set(-.2+(i%3)*.2,.02,-.08+(i/3|0)*.17)}
const RC=G3(scene,[60,0,0]);put(new THREE.PlaneGeometry(9,6),std('#fff',{map:tex(512,512,g=>{g.fillStyle='#5a2bd6';g.fillRect(0,0,512,512);g.fillStyle='#6f42ea';for(let i=0;i<4;i++)g.fillRect(i*128,0,64,512)},{rep:[3,2]})}),RC,[0,1,-1.2],[0,0,0],NC);put(new THREE.PlaneGeometry(9,5),std('#ff8a3a'),RC,[0,-.05,.8],[-Math.PI/2,0,0],NC);
const pap=put(new THREE.PlaneGeometry(.72,1.5),basic({side:2,map:tex(1000,2083,(g,w,h)=>{g.fillStyle='#fffef6';g.fillRect(0,0,w,h);T(g,'영 수 증',w/2,150,150,INK,'Black Han Sans');g.strokeStyle=INK;g.lineWidth=7;g.setLineDash([22,16]);for(const y of[270,1130,1420]){g.beginPath();g.moveTo(60,y);g.lineTo(w-60,y);g.stroke()}for(let i=0;i<6;i++){T(g,'커피',90,370+i*128,88,INK,'Jua',{align:'left'});T(g,['4,500','5,000','5,500','5,500','5,500','6,000'][i],w-90,370+i*128,88,INK,'Jua',{align:'right'})}T(g,'합계',90,1275,130,'#ff1f4b','Black Han Sans',{align:'left'});T(g,'32,000원',w-80,1275,140,'#ff1f4b','Black Han Sans',{align:'right'});g.setLineDash([]);T(g,'ㅠㅠ',w/2,1730,460,'#2a6cff','Black Han Sans',{sw:40,sc:INK})})}),RC,[0,0,0],[-.12,0,0]);
const mc=G3(RC,[0,.0,.02]);box(1.15,.5,.6,std('#ff2f7a',{roughness:.3}),mc,[0,.25,.32],[0,0,0],{rad:.08});box(.9,.04,.1,std(INK),mc,[0,.5,.06]);pic(mc,.5,.2,[-.2,.3,.625],[0,0,0],(g,w,h)=>{g.fillStyle='#0f2a3a';g.fillRect(0,0,w,h);T(g,'32,000',w/2,h/2,240,'#3affb0','Black Han Sans')});for(let i=0;i<6;i++)box(.07,.05,.03,std(['#ffe600','#fff'][i%2]),mc,[.2+(i%3)*.12,.35-(i/3|0)*.1,.62]);box(.42,.02,.27,std('#00c8ff',{roughness:.3}),RC,[.75,.03,.85],[0,.4,0]);box(.38,.022,.05,std(INK),RC,[.78,.032,.79],[0,.4,0]);
/* ---------- 시간표 ---------- */
const PRESS=5.65,BACK=16.7,KH=[Q,1.55,0];
const shots=[
 {a:0,cam:v=>({p:[.35-.15*v,1.62,4.75-.12*v],q:[0,1.52,2.5],f:42,r:-.05+.03*v})},
 {a:1.6,cam:v=>({p:[.2,4.9-.5*io(v/1.6),.25],q:[0,.9,0],f:46,r:-.5+.55*io(v/1.7)})},
 {a:3.3,cam:v=>{const k=ex(v/.35);return{p:mx([.3,1.3,1.5],[-.45,1.5,.78],k),q:[-Q,1.5,0],f:46-3*k-2*v,r:-.09+.05*k}}},
 {a:5.2,cam:v=>{const k=ex(v/.35),m=io((v-.6)/.7);return{p:mx(mx([-2.6,1.4,1.7],[-2.15,1.75,1.25],k),[-.4,1.75,1.5],m),q:mx([-.9,1.25,.1],[1.1,1.45,0],m),f:50-5*m,r:.06-.05*m}}},
 {a:6.76,cam:v=>({p:[-1.0+.1*v,1.5,.35-.18*v],q:[Q,1.76,0],f:46-1.5*v,r:.04*Math.sin(v*2.2)})},
 {a:9.0,cam:v=>{const k=ex(v/.25);return{p:mx([-.4,1.4,.8],[.28,1.53,.28],k),q:[Q,1.56,0],f:46-3*k-2*v,r:.1*(1-k)-.03*v}}},
 {a:10.3,cam:v=>{const k=ex(v/.2);return{p:mx([-.4,1.3,-.6],[-.95,1.45,-.3],k),q:[Q,1.78,0],f:46,r:-.07}}},
 {a:11.09,cam:v=>{const k=ex(v/.3);return{p:mx([-1.1,1.7,1.2],[-1.0,1.55,.5],k),q:[Q,1.74,.02],f:47-2*v,r:.05*(1-k)+.02*Math.sin(v*3)}}},
 {a:13.55,cam:v=>{const k=ex(v/.35);return{p:mx([-.2,1.6,.6],[.2,1.5,.38],k),q:[Q,1.47,0],f:47-3*k-2*v,r:-.05+.03*v}}},
 {a:15.15,cam:v=>{const k=ex(v/.3);return{p:mx([-.2,1.4,1.1],[-.42,1.5,.45],k),q:[-Q,1.5,0],f:46-4*k,r:.08*(1-k)}}},
 {a:16.62,cam:v=>{const k=ex(v/.3);return{p:mx([.2,3.0,1.6],[.1,2.25,1.15],k),q:[-.05,1.02,0],f:52-6*k,r:.2-.14*k}}},
 {a:17.91,cam:v=>({p:[.15-.1*v,1.25,3.1-.12*v],q:[0,1.15,.6],f:47,r:.05*Math.sin(v*4)})},
 {a:20.2,cam:v=>{const k=ex(v/.3);return{p:mx([60.6,1.3,3.4],[60.05,.85,2.6],k),q:[60,.72,0],f:46-3*k,r:.07*(1-k)-.02}}}];
function world(t,i,v,{fz,tf,on}){const cu=i===0,rc=i===12,cr=i===11;RC.visible=rc;big.visible=cu;carry.visible=cr;R.visible=!rc;
  light(L,rc?[60,.5,0]:cr?[0,.8,.6]:[0,.8,cu?1.6:0],[3,7,4.5],rc?3:4);L.freeze(fz,[1.6,4,1.8],[Q,1.2,0],{sun:3.8});R.ceil.material.emissiveIntensity=.3*(1-fz);
  if(cu)big.rotation.y=-Math.PI/2-1.7*(1-ex(t/.5))+.16*(t-.8);steam.forEach((m,n)=>{const k=(t*.8+n/3)%1;m.visible=cu;m.position.set(.08*Math.sin(n*2+t*3),2.15+.5*k,2.6);m.material.opacity=.8*Math.sin(k*3.14)});
  ALL.forEach((g,n)=>{g.visible=!rc&&!cu||cu&&n===3;if(!rc)plc(g,PL[n]);if(n)g.tint.copy(W1).lerp(VI,fz*(n===3&&t>6.5?.04:.6))});if(cu)ALL.forEach(g=>g.visible=true);
  if(i>=2&&i<=9){e1.visible=e2.visible=false}if(i>=4&&i<=8)c1.visible=boss.visible=false;
  const beat=Math.abs(Math.sin(tf*7)),out=i===10,fist=n=>({hL:[-.28,.05,.12],hR:[.1,out?.42:.18+.14*beat,out?.52:.4],gR:'fist',dR:[-.1,-.1,1]});
  ALL.forEach((g,n)=>{if(!n)return;let p={t:tf+n,...fist(n),mouth:['','flat','smile','flat','grin','smile'][n],brow:[0,.7,-.1,-.2,0,-.2][n],roll:.04*Math.sin(tf*5+n*2),lean:out?.14:.05};if(out)p.mouth='grin',p.brow=-.3,p.pitch=.15;if(cr)g.visible=false;if(n===3&&t>6.5&&!out){const m=i===4?0:i===5?1:i===6?2:i===7?3:4;p={t,hL:m===4?[-.2,-.12,.1]:[-.1,.36,.26],hR:m===4?[.2,-.12,.1]:[.12,.38,.26],gL:'fist',gR:m===4?'rest':['two','fist','open'][Math.floor(t*4)%3],dR:[-.2,1,.2],dL:[.3,.8,.3],mouth:['o','wavy','flat','gasp','flat'][m],brow:[-.3,-1,.8,-1,-1][m],browH:m===4?.4:.3,sweat:m!==2,look:m===1?[.9*Math.sin(t*13),0]:m===4?[0,-.6]:[.5*Math.sin(t*5),.7],yaw:m===1?.12*Math.sin(t*9):0,pitch:m===4?.12:-.08,lean:m===4?.1:.02,open:m===4?.45:1,roll:m===3?.07*Math.sin(t*14):0,blush:m===1?.6:0,tear:m===4?1:0}}g.pose(p)});kim.aura(on&&t>6.7);
  // 머리 위에서 도는 가위바위보
  const ro=t>6.8&&t<13.5;rps.forEach((g,n)=>{if(!ro){g.visible=false;return}const pick=t<8?0:t<9?2:t<10.3?-1:t<11.09?0:t<12.3?1:2,sp=t*(t<11?2.2:4.5)+n*2.094,k=pop((t-6.8-n*.08)/.25),s=(n===pick?2.1:1.25)*k,hi=n===pick;at(g,hi?[Q-.25,2.1+.03*Math.sin(t*12),0]:[Q+Math.cos(sp)*.18,2.1+.05*Math.sin(t*5+n),Math.sin(sp)*.62],[0,-Math.PI/2+.25*Math.sin(t*6+n),.12*Math.sin(t*8+n)],s)});
  let h={t,...fist(0),mouth:'smile',brow:-.1,look:[0,0]};if(i===2)h={t,...fist(0),mouth:'smirk',brow:.6,open:.7,look:[.5,0],yaw:.12,pitch:-.04};
  if(i===3||i>=4&&i<=8){h={t,hL:[-.3,.12,.24],gL:'fist',dL:[-.4,.2,.8],hR:[.1,.3,.35],gR:'fist',mouth:'smirk',brow:.6,open:.75,yaw:-.1};ck.at(hero.body,[-.36,.2,.33],[0,-1.15,0],.8)}
  if(i>=4&&i<=8)hero.visible=false,ck.visible=false;if(i===7)ck.at(scene,[.35,1.42,.8],[0,-Math.PI/2+.3,0],.62);
  if(i===9)h={t,hL:[-.24,.0,.15],hR:[.1,.6,.2],gR:'open',dR:[-.3,1,.1],mouth:v<.5?'gasp':'frown',brow:.9,browH:-.2,lid:.5,open:.6,vein:1,roll:.05*Math.sin(t*18),yaw:.05*Math.sin(t*3)};
  if(out)h={t,hL:[-.28,.05,.12],hR:[.1,.42,.52],gR:'two',dR:[-.05,.15,1],mouth:'gasp',brow:-.8,browH:.7,sweat:1,lean:.14,pitch:.12};
  if(cr){const w=Math.sin(t*5),st=t*9;hero.position.set(.22*w,0,.7+.12*v);hero.rotation.y=.15*w;h={t,hL:[-.3,.02,.34],hR:[.3,.02,.34],gL:'open',gR:'open',dL:[.6,.3,.8],dR:[-.6,.3,.8],mouth:'wavy',brow:-1,browH:.4,sweat:1,tear:2,roll:-.12*w,sway:.08*w,look:[0,-.5],pitch:.1,fL:[-.14,.05+.1*Math.max(0,Math.sin(st)),.05],fR:[.14,.05+.1*Math.max(0,-Math.sin(st)),.05]};carry.rotation.z=.1*w;cs.forEach((c,n)=>c.rotation.z=.12*Math.sin(t*11+n))}
  hero.pose(h);
  if(t>PRESS+.02&&t<BACK&&i>=3&&i<=8)yk.draw(i===3?[[-Q+.25,1.2,.1],[-.7,1.75,.5],[0,1.3,.75],[.8,1.75,.65],[Q,1.55,.3]]:[[-.9,1.0,1.3],[.3,1.15,1.25],[.95,1.65,.95],[Q,1.55,.3]],ex((t-PRESS-.1)/.7),t,.018,i>3?.007:.0085);if(on&&t>6.6&&i<9)yk.wave([Q+.2,1.55,0],t-6.6,.85);yk.press([-Q+.33,1.15,.36],t-PRESS);
  ck.set(t<FZ0?60:i===7?(t<12.3?3:t<13.2?2:1):50);
  if(rc){const k=io(v/1.0);pap.position.set(0,.5-.78+1.42*Math.min(1,Math.floor(k*14+.001)/14+.02*Math.sin(t*60)),.0)}}
const FZ0=PRESS+.07;
go({END:21.6,PRESS,BACK,shots,world,hits:[[.05,.02],[1.62,.012],[3.32,.012],[8.0,.016],[9.02,.022],[10.32,.025],[11.1,.016],[12.3,.016],[13.2,.016],[15.17,.02],[16.72,.035],[17.95,.012],[20.22,.014],[21.05,.025]],
 lines:[[0,'목요일은 자신 있어요.'],[1.6,'커피 내기 가위바위보.'],[3.3,'김 대리 속만 들으면 무조건 이기죠.'],[5.2,'완전 사기캐.'],[6.76,''],[15.15,'아오, 일 분 내내 저러고 있어요.'],[16.62,'노답.'],[17.91,'젠장. 여섯 잔에 삼만 이천 원.'],[20.2,'당신 카드로요.']],
 thinks:[{a:6.8,b:8.0,s:'가위 내야지.',x:430,y:330,w:640,p:KH,z:94},{a:8.0,b:9.0,s:'아니다, 보.',x:430,y:330,w:600,p:KH,z:98},{a:9.02,b:10.3,s:'아 씨, 저 사람 눈치챘어.',x:610,y:165,w:1120,p:[Q,1.8,0],z:88},{a:10.32,b:11.09,s:'가위.',x:430,y:330,w:420,p:KH,z:120},{a:11.12,b:12.3,s:'잠깐, 그럼 바위?',x:500,y:250,w:760,p:KH,z:92},{a:12.3,b:13.55,s:'아니 근데 보가…',x:500,y:250,w:780,p:KH,z:92},{a:13.6,b:15.15,s:'아, 집에 가고 싶다.',x:560,y:190,w:900,p:[Q,1.75,0],z:92}]});
