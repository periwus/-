// 15장. 또 월요일 회의 ㅠㅠ (22.1초). 첫 장면과 같은 길로 들어가서, 시계 없이 끝난다
import {THREE,V,tex,chMat,mesh,sweep,soft,box,put,std,io,ex,mx,col,jamo,kit,cyl,ball,G3,T,INK,NC,basic,W1} from './kit.js';import {office} from './office.js';import {bowl} from './room.js';import {cat} from './cat.js';
const K=await kit('또월요일회의ㅠㅠ다시아침역칼퇴하고싶죠부장님은누구나자를표정이에시계제없어그래서당신냥물봐점심짬짜면떠세…네혹천재인가?도한테는오늘분있볼래야츄르.,ㄷㅇㅈㅊㄹ',{bg:'#8fe0ff'}),{S,scene,cam,yk,ck,hero,go}=K,{rm,boss,c1,c2,mood}=office(K);ck.visible=false;const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
/* 소제목 판 */
const subT=tex(2100,420,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='250px "Black Han Sans"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const[lw,c]of[[74,'#24104f'],[40,'#fff']]){g.lineWidth=lw;g.strokeStyle=c;g.strokeText('또 월요일 회의 ㅠㅠ',w/2,h/2+8)}g.fillStyle='#ff1f6b';g.fillText('또 월요일 회의 ㅠㅠ',w/2,h/2+8)}),sub=put(new THREE.PlaneGeometry(2.9,.58),basic({map:subT,side:2,...soft()}),scene,[-.35,2.06,-.1],[0,-Math.PI/2,0],NC);
const dd=[0,1].map(()=>jamo(scene,'ㄷ','#00d5ff')),jj=jamo(scene,'ㅈ','#ff1f4b'),oo=window.JAG?jamo(scene,'ㅇ','#ff1f4b'):G3(scene);if(!window.JAG)mesh(new THREE.TorusGeometry(.38,.14,18,48),chMat('#ff1f4b',{value:col('#fff')}),{ink:true,to:oo});const cr=[jamo(scene,'ㅊ','#ff4fa3'),jamo(scene,'ㄹ','#ff4fa3')];
/* 짬짜면: 짜장 반, 짬뽕 반 */
const BW=G3(scene),half=k=>{const b=bowl(BW,k),s=k?1:-1;for(const c of[...b.children]){const g=c.geometry,p=g?.parameters;if(g?.type==='LatheGeometry'){c.visible=!k;continue}if(p&&p.radiusTop===.262){c.geometry=new THREE.CylinderGeometry(.262,.262,.02,48,1,false,k?0:Math.PI,Math.PI);continue}if(p&&(p.radius===.284||p.radius===.268)){c.visible=!k;continue}let x=c.position.x;if(g){g.computeBoundingBox();if(c.position.lengthSq()<1e-6)x=(g.boundingBox.min.x+g.boundingBox.max.x)/2}c.userData.off=x*s<.03;c.visible=!c.userData.off}return b},hb=[half(0),half(1)];put(new THREE.BoxGeometry(.018,.1,.53),std('#ffffff',{roughness:.2,emissive:'#fff',emissiveIntensity:.3}),BW,[0,.185,0]);
const rays=put(new THREE.PlaneGeometry(4.6,4.6),basic({map:tex(1024,1024,g=>{g.translate(512,512);for(let i=0;i<20;i++){g.rotate(Math.PI/10);const s=g.createRadialGradient(0,0,40,0,0,510);s.addColorStop(0,'rgba(255,240,90,1)');s.addColorStop(.6,'rgba(255,200,30,.75)');s.addColorStop(1,'rgba(255,180,0,0)');g.fillStyle=s;g.beginPath();g.moveTo(0,0);g.arc(0,0,510,-.09,.09);g.fill()}}),...soft()}),scene,[3.35,1.5,0],[0,-Math.PI/2,0],NC);
/* 창가의 고양이 */
const SX=.38;box(1.5,.05,.42,std('#ffffff',{roughness:.45}),rm.room,[SX,1.17,-2.68]);const kt=cat();scene.add(kt);kt.position.set(SX+.1,1.195,-2.68);kt.scale.setScalar(.66);const paw=G3(scene),pm=chMat('#ff9a2e',{value:col('#fff')}),pw=chMat('#ffffff',{value:col('#fff')});mesh(sweep([V(0,0,0),V(-.08,.015,.05),V(-.18,0,.09)],.036,.036),pm,{ink:true,to:paw});mesh(new THREE.SphereGeometry(.05,22,16),pw,{ink:true,to:paw,p:[-.2,0,.1],s:[1.1,.85,1]});
/* ---------- 시간표 ---------- */
const BH=[2.72,1.6,0],orb=(c,r,a,y)=>[c[0]-Math.cos(a)*r,y,c[2]+Math.sin(a)*r],SUB=1.4,sl=r=>r<SUB?r*r/(2*SUB):r-SUB/2,HP=[.9,1.31,-.98];
const shots=[
 {a:0,cam:v=>{const u=sl(v),k=io(u/1.7);return{p:mx([-3.05,1.72,.12],[1.5,1.45,.92],k),q:mx([2.4,1.3,0],[1.0,1.2,-.95],Math.min(1,k*1.15)),f:52-4*k,r:-.05*Math.sin(k*3.1)}}},
 {a:2.35,cam:v=>{const k=ex(v/.35);return{p:[1.05,1.34,.55-.1*k],q:[.92,1.26,-.95],f:50-7*k,r:.05*(1-k)}}},
 {a:3.14,cam:v=>{const k=ex(v/1.1);return{p:orb(BH,1.75,-1.0+1.4*k+v*.1,.95),q:[2.72,1.36,0],f:47,r:.07-.1*k}}},
 {a:4.5,cam:v=>{const k=ex(v/.45);return{p:[.95,1.5,.12],q:mx([2.72,1.35,0],[2.72,1.5,0],k),f:42-(21+v*2)*k,r:-.03+.12*k}}},
 {a:5.2,cam:v=>{const k=ex(v/.4);return{p:mx([2.1,1.5,.75],[1.35,1.34,.72],k),q:[1.1,1.22,-.95],f:47,r:.08-.1*k}}},
 {a:6.47,cam:v=>({p:[1.05,1.42-.02*v,.2],q:[.92,.98,-.78],f:47-2*v,r:.02})},
 {a:8.3,cam:v=>{const k=io((v-.3)/.9);return{p:mx([1.0,1.1,.25],[1.1,1.32,.42],k),q:mx([.9,1.1,-.95],[.92,1.26,-.95],k),f:44,r:-.02}}},
 {a:10.2,cam:v=>{const k=ex(v/.6);return{p:mx([1.15,1.45,.55],[.35,1.95,2.45],k),q:mx([.9,1.3,-.98],[.95,1.08,-.35],k),f:46+3*k,r:.03*(1-k)}}},
 {a:12.64,cam:v=>({p:orb(BH,1.25,.1,1.5),q:[2.72,1.5,0],f:44-3*v,r:0})},
 {a:13.36,cam:v=>{const k=ex(v/.35);return{p:orb(BH,2.15,.12-.08*v,1.42),q:[2.62,1.27,0],f:58-9*k,r:-.06*(1-k)}}},
 {a:14.98,cam:v=>{const k=io(v/3.4);return{p:mx([1.25,1.42,1.0],[1.0,1.36,.42],k),q:[.82,1.24,-.95],f:44,r:0}}},
 {a:18.61,cam:v=>({p:[.98-.02*v,1.35,.36-.05*v],q:[.86,1.23,-.95],f:43,r:0})},
 {a:20.46,cam:v=>{const k=ex(v/.3);return{p:[.3,1.5,-1.55-.12*k],q:[SX-.05,1.42,-2.65],f:52-8*k,r:.04*(1-k)}}}];
function world(t,i,v){S.frz=0;mood(0);const hm=t>=14.98,j=i===9;hero.tint.copy(W1);
  // 소제목, ㄷㄷ
  const sk=pop(t/.22);sub.visible=t<1.95&&sk>0;sub.scale.setScalar(Math.max(.001,sk));sub.position.y=2.06+.02*Math.sin(t*7);
  dd.forEach((m,n)=>{const k=i===4?pop((v-.06-n*.05)/.12)*(1-io((v-1.15)/.1)):0;m.visible=k>.05;m.scale.setScalar(.15*Math.max(.001,k));m.position.set(1.42+n*.215+.011*Math.sin(t*95+n*2),1.5-n*.03+.009*Math.cos(t*81+n),-.8);m.rotation.set(0,.15,-.12+.1*Math.sin(t*70+n*3))});
  // 주인공
  const talk=(a,b)=>t>a&&t<b&&Math.sin(t*17)>-.15,base={t,hL:[-.27,.3,.36],hR:[.27,.3,.34],dL:[-.1,-.12,1],tail:[[-.1,.42,.17],[-.14,.33,.25],[-.13,.27,.36],[-.17,.268,.53]]};let h={...base,yaw:.72,look:[.6,.1],mouth:'wavy',brow:-.6,browH:.5,sweat:1};hero.position.x=.9;hero.rotation.z=0;
  if(i===1)h={...base,look:[.1,-.3],yaw:.05,mouth:'flat',open:.55,lid:-.3,brow:-.6,roll:.06,sq:.02};
  if(i===4){hero.position.x=.9+.007*Math.sin(t*92);hero.rotation.z=.006*Math.sin(t*77);h={...h,yaw:.6}}
  if(i===5){const k=io(v/.45);h={...base,look:[0,-.95],pitch:.26,brow:-.3,browH:.2,mouth:'flat',hL:mx([-.27,.3,.36],[-.13,.34,.44],k),hR:mx([.27,.3,.34],[.13,.34,.44],k),gL:'open',gR:'open',dL:[.35,.35,.85],dR:[-.35,.35,.85],tail:[[-.1,.42,.17],[-.2,.33,.22],[-.27,.28,.3],[-.33,.268,.42]]}}
  if(i===6){const k=io((v-.35)/.6);h={...base,look:[.35*k,-.85+.95*k],pitch:.22-.22*k,yaw:.45*k,brow:-.3+.15*k,browH:.25,mouth:v>1?'smile':'flat',open:.8+.2*k,hL:[-.17,.31,.42],hR:mx([.13,.34,.44],[.2,.31,.42],k)}}
  if(i===7){const k=ex((v-.05)/.3);h={...base,yaw:.62,look:[.45,.1],mouth:talk(10.3,10.8)||talk(11,12.45)?'o':'smile',brow:-.3,browH:.35,open:1,blush:.35,hL:[-.17,.31,.42],hR:mx([.27,.3,.34],[.34,.98,.14],k),gR:'open',dR:[0,1,.1]}}
  if(hm)h={...base,yaw:.05,look:[0,0],mouth:t<18.4&&t>15.1&&Math.sin(t*15)>.1&&i===10?'smile':'smile',brow:-.2,browH:.15,open:1,blush:.55,hL:[-.15,.31,.42],hR:[.15,.31,.42],roll:.025*Math.sin(t*1.3)};
  hero.pose(h);
  // 부장님
  const bt=t>=13.36,sf=i===8||i===9;let b={t,hL:[-.24,.0,.12],hR:[.24,.0,.12],gL:'fist',gR:'fist',lean:.08,yaw:t<4.4?.12*Math.sin(t*2):0,pitch:.05,look:[.15*Math.sin(t*3),0],brow:1,browH:-.35+(i===3&&Math.sin(t*50)>.4?.2:0),open:.66,lid:.8,mouth:'frown',vein:i===2||i===3,tap:Math.max(0,Math.sin(t*14))};
  if(i===7){const k=io((v-.9)/.35);b={...b,vein:false,yaw:-.45*k,look:[-.3*k,0],tap:0,brow:1-.9*k,browH:-.35+.6*k,lid:.8-.8*k,open:.66+.34*k,mouth:k>.5?'flat':'frown'}}
  if(sf)b={t,hL:bt?[-.26,.26,.44]:[-.12,.34,.24],hR:bt?[.26,.26,.44]:[.12,.34,.24],gL:'open',gR:'open',dL:bt?[.2,.5,.8]:[.5,.6,.2],dR:bt?[-.2,.5,.8]:[-.5,.6,.2],look:[0,bt?.1:0],brow:-.95,browH:.55,open:1,wet:1,tear:v>.12||bt?1:0,blush:.6,mouth:bt?(Math.sin(t*18)>-.1&&t<14.7?'gasp':'smile'):v<.45&&Math.sin(t*18)>0?'o':'wavy',roll:bt?.03*Math.sin(t*5):0};
  if(hm)b={...b,vein:false,brow:-.3,browH:.3,lid:0,open:1,mouth:'smile',yaw:-.4,look:[-.3,0],tap:0,blush:.5};boss.pose(b);
  BW.visible=j;rays.visible=j;const bk=pop((v-.05)/.3);if(j){BW.position.set(2.05,.9+.02*Math.sin(t*4),0);BW.rotation.order='YXZ';BW.rotation.set(0,-Math.PI/2,0);BW.rotateX(.62);BW.scale.setScalar(Math.max(.001,1.15*bk));hb.forEach(q=>{q.tick?.(t);q.children.forEach(c=>{if(c.userData.off)c.visible=false})});rays.rotation.z=t*.5;rays.scale.setScalar(Math.max(.001,bk));rays.material.opacity=.95}
  const st=v-.62,kk=j&&st>0?1+1.6*(1-ex(st/.16)):0;[oo,jj].forEach((m,n)=>{m.visible=kk>0;m.scale.setScalar(.25*kk||.001);m.position.set(1.95-.5*(kk-1),1.66-n*.02,.5+n*.31);m.rotation.set(0,-Math.PI/2,-.16)});
  // 동료들
  const lk=i===7?io((v-.35)/.3):hm?1:0;c1.visible=!(i===10||i===11)||true;c1.pose({t,ph:2,yaw:lk?.9*lk+.75*(1-lk):.75,look:[.7,0],brow:lk?-.2:-.8,browH:.3+.3*lk,mouth:hm?'smile':lk>.5?'gasp':'wavy',sweat:lk?0:1,blush:.35,hL:[-.17,.31+.012*Math.sin(t*22),.42],hR:[.17,.31+.012*Math.sin(t*22+2),.42],dL:[.1,-.15,1],dR:[-.1,-.15,1],gL:'point',gR:'rest'});c2.pose({t,yaw:-.95+.25*lk,look:[-.6,0],brow:-.6+.4*lk,browH:.4,mouth:lk>.5?'o':'flat',hL:[-.17,.31,.42],hR:[.17,.31,.42],dL:[.1,-.15,1],dR:[-.1,-.15,1]});
  // 화면 쪽으로 오는 노란 실
  if(i===11){const c=cam.position,k=io(v/1.75);yk.draw([[.76,.98,-.68],[.58,1.0,-.5],[.42,1.14,-.42],[.5,1.33,-.25],[c.x-.21,1.4,c.z-.42],[c.x-.125,c.y+.005,c.z-.25]],.12+.88*k,t*.7,.012,.0065)}
  // 고양이
  const ct=hm;kt.visible=ct;paw.visible=i===12;const ps=i===12?io((v-.72)/.16)*(1-.6*io((v-1.0)/.3)):0;if(ct){kt.pose({t,eye:'glare',open:i===12?.62:.8,lid:.45,look:i===12?(v>.6&&v<1?[-.8,-.5]:[0,0]):[0,0],yaw:i===12&&v>.6&&v<1.05?-.35:0,roll:.05*Math.sin(t*1.5)})}
  paw.position.set(SX+.05-.17*ps,1.33,-2.52+.02*ps);paw.rotation.z=.15-.1*ps;
  cr.forEach((m,n)=>{m.visible=i===12;const k=pop((v-.12-n*.1)/.2),f=Math.max(0,v-.84-n*.08),x0=SX-.52+n*.2;m.scale.setScalar(.16*Math.max(.001,k));m.position.set(x0-f*.35,1.285-4.9*f*f+.35*f,-2.53+f*.5);m.rotation.set(f*3,.1,f*7+(n?-.06:.08))})}
go({END:22.1,shots,world,hits:[[4.53,.012],[13.38,.014],[14.0,.03],[21.32,.01]],lines:[[0,'다시 월요일 아침 회의.'],[1.75,'역시 칼퇴하고 싶죠.'],[3.14,'부장님은 또, 누구 하나 자를 표정이에요.'],[6.47,'시계는 이제 없어요.'],[8.3,'그래서 당신은, 그냥 물어봐요.'],[10.2,'부장님. 점심, 짬짜면 어떠세요?'],[12.64,'…자네.'],[13.36,'혹시 천재인가?'],[14.98,'시계가 없어도요,'],[16.35,'당신한테는 오늘 일 분이 있어요.'],[18.61,'누구한테, 물어볼래요?'],[20.46,'']],
 thinks:[{a:20.55,b:22.2,s:'야. 츄르.',x:480,y:200,w:560,z:104,p:[SX+.05,1.72,-2.62]}]});
