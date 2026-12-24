import * as THREE from 'three';
import {V,tex,chMat,mesh,sweep,dyn,person,inkT,soft} from './cast.js';
import {build,box,put,std,bowl} from './room.js';
import {finish} from './fx.js';
import {outline} from './stage.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const out=document.getElementById('c'),o2=out.getContext('2d');
const R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(1920,1080,false);R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=THREE.PCFSoftShadowMap;
await Promise.all(['400 60px Jua','700 60px Gaegu','400 60px "Black Han Sans"'].map(f=>document.fonts.load(f,'월요일아침,회의시간.부장님표정이영안좋네요에이여기다1분써볼게아고까운내짜장냐…짬뽕번달매출실힘내자보고서!는짧게벌써칼퇴하고싶죠근데누구나를자쫄린당신은슬쩍눌러요하미치겠네에라귀한을날렸현타오점심후보ㅠㅋㄷ0:123456789')));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,16/9,.05,60),rm=build(scene,R),fx=finish(R);scene.background=new THREE.Color('#8fe0ff');
/* ---------- 사람들 ---------- */
const hero=person({id:'hero',p:[.9,0,-.98],pants:'#3a2bd8',cuff:'#3a2bd8',hair:'three',scarf:true,shoe:'#ff2f5e'}),boss=person({id:'boss',p:[2.72,0,0],face:-Math.PI/2,stand:true,pants:'#33327a',cuff:'#ffffff',hair:'comb',mus:true,old:true,bw:.056,rx:.043,ry:.062,shoe:'#24104f',ph:1}),
 c1=person({id:'c1',p:[-.38,0,-.98],pants:'#2a6cff',cuff:'#ef3fa6',hair:'bob',lash:true,ph:2}),c2=person({id:'c2',p:[-1.0,0,1.0],face:Math.PI,pants:'#33327a',cuff:'#00a08a',hair:'short',glasses:true,ph:3});scene.add(hero,boss,c1,c2);
/* 초시계 */
let lab='1:00',fr=1;const wt=tex(512,512,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,512,512);g.fillStyle='#ff1f4b';g.beginPath();g.moveTo(256,256);g.arc(256,256,214,-Math.PI/2,-Math.PI/2+Math.PI*2*fr);g.fill();g.strokeStyle='#24104f';g.lineCap='round';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=i%3?7:13;g.beginPath();g.moveTo(256+Math.cos(a)*222,256+Math.sin(a)*222);g.lineTo(256+Math.cos(a)*240,256+Math.sin(a)*240);g.stroke()}g.font='180px "Black Han Sans"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=34;g.strokeStyle='#fff';g.lineJoin='round';g.strokeText(lab,256,268);g.fillStyle=fr>0?'#24104f':'#ff1f4b';g.fillText(lab,256,268)});
const wT={value:new THREE.Color(1,1,1)},ym=chMat('#ffe600',wT),rmat=chMat('#ff1f4b',wT),W3=new THREE.Group(),K={ink:true,to:W3};W3.position.set(1.33,.972,-.6);W3.rotation.set(-.12,-.1,0);W3.scale.setScalar(.78);scene.add(W3);mesh(new THREE.CylinderGeometry(.17,.17,.07,56),ym,{...K,r:[Math.PI/2,0,0]});mesh(new THREE.TorusGeometry(.158,.016,14,60),ym,{...K,ink:false,p:[0,0,.036]});const wf=new THREE.MeshBasicMaterial({map:wt,...soft()});mesh(new THREE.CircleGeometry(.146,56),wf,{to:W3,p:[0,0,.0385],shadow:false});const btn=mesh(new THREE.CylinderGeometry(.036,.036,.07,24),rmat,{...K,p:[0,.2,0]});for(const s of[-1,1]){mesh(new THREE.SphereGeometry(.034,18,14),rmat,{...K,p:[s*.125,.14,0]});mesh(new THREE.SphereGeometry(.024,16,12),ym,{...K,p:[s*.09,-.165,.01]})}
box(.36,.045,.26,std('#0a84ff'),rm.room,[1.33,.767,-.6],[0,.12,0]);box(.33,.045,.24,std('#ff2f8a'),rm.room,[1.33,.812,-.6],[0,-.08,0]);for(const[y,r]of[[.767,.12],[.812,-.08]])box(.325,.033,.235,std('#fff8e8'),rm.room,[1.342,y,-.592],[0,r,0]);
const ring=put(new THREE.TorusGeometry(1,.02,10,80),new THREE.MeshBasicMaterial({color:'#fff200',...soft(1)}),scene,[1.33,1.13,-.6],[Math.PI/2,0,0],{cast:false});
/* 목도리에서 풀려 나온 노란 실: 마음의 소리를 듣는 줄 */
const yarn=dyn(scene,new THREE.MeshBasicMaterial({color:'#fff200'}),{ink:true,shadow:false}),glow=dyn(scene,new THREE.MeshBasicMaterial({color:'#ffd000',opacity:.3,...soft(1)}),{ink:false,shadow:false});
const pulses=[0,1,2].map(()=>put(new THREE.TorusGeometry(1,.022,10,72),new THREE.MeshBasicMaterial({color:'#fff200',...soft(1)}),scene,[2.72,1.5,0],[0,0,0],{cast:false}));
const jj=bowl(scene,0),jb=bowl(scene,1);
/* 글자를 장면 속 물건으로: 소제목은 떠 있는 판, 추임새는 진짜 입체 글자 */
const JM={'ㄷ':[[0,0],[1,0],[1,.27],[.29,.27],[.29,.73],[1,.73],[1,1],[0,1]],'ㅋ':[[.77,0],[1,0],[1,1],[0,1],[0,.79],[.77,.79],[.77,.56],[.04,.56],[.04,.35],[.77,.35]]};
const jamo=(c,col)=>{const ja=window.JAG?.(c),s=ja?outline(ja):new THREE.Shape(JM[c].map(([x,y])=>new THREE.Vector2(x-.5,y-.5))),g0=new THREE.ExtrudeGeometry(s,{depth:.2,bevelThickness:.03,bevelSize:.03,bevelSegments:3,steps:1});g0.translate(0,0,-.1);g0.deleteAttribute('uv');g0.deleteAttribute('normal');const g=mergeVertices(g0,1e-4);g.computeVertexNormals();return mesh(g,chMat(col,{value:new THREE.Color(1,1,1)}),{ink:true,to:scene})};
const dd=[0,1].map(()=>jamo('ㄷ','#00d5ff')),kk=['#ff4fa3','#ffe600','#12e08a','#00d5ff'].map(c=>jamo('ㅋ',c));
const subT=tex(1760,420,(g,w,h)=>{g.clearRect(0,0,w,h);g.font='250px "Black Han Sans"';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(const[lw,c]of[[74,'#24104f'],[40,'#fff']]){g.lineWidth=lw;g.strokeStyle=c;g.strokeText('월요일 회의 ㅠㅠ',w/2,h/2+8)}g.fillStyle='#ff1f6b';g.fillText('월요일 회의 ㅠㅠ',w/2,h/2+8)}),sub=put(new THREE.PlaneGeometry(2.5,.597),new THREE.MeshBasicMaterial({map:subT,side:THREE.DoubleSide,...soft()}),scene,[-.35,2.06,-.1],[0,-Math.PI/2,0],{cast:false});
/* ---------- 시간표 ---------- */
export const T={slam:5.15,world:5.3,back:9.35,end:12};const io=k=>{k=cl(k);return k*k*k*(k*(6*k-15)+10)},ex=k=>k>=1?1:1-Math.pow(2,-9*cl(k)),mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
// 말소리에 맞추기: [실제 시간, 이야기 시간] 짝을 부드럽게 잇는다. 줄 시작(LN)은 ../sokmaeum-main/timeline.json 1장
const J1=window.JA1,LN=J1?.LN||[0,2.71,5.95,8.22,11.36],END=J1?.END||15.35,HT=J1?.HT||13.95,KT=J1?.KT||12.5,KEY=J1?.KEY||[[0,0],[1.4,.62],[2.71,1.8],[3.95,3.15],[4.85,3.95],[5.0,4.12],[6.0,4.24],[6.1,4.3],[7.55,5.15],[7.7,5.3],[7.9,5.45],[8.22,5.85],[9.25,6.35],[9.4,6.45],[10.3,7.35],[10.85,8.35],[11.38,9.35],[12.5,9.95],[12.95,10.35],[HT,11],[END,12]];
const mono=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));for(let i=0;i<n;i++)m.push(i===0?0:i===n-1?d[n-2]:2*d[i-1]*d[i]/(d[i-1]+d[i]));return r=>{if(r<=K[0][0])return K[0][1];if(r>=K[n-1][0])return K[n-1][1];let i=0;while(r>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(r-K[i][0])/h,a=u*u,b=a*u;return K[i][1]*(2*b-3*a+1)+h*m[i]*(b-2*a+u)+K[i+1][1]*(3*a-2*b)+h*m[i+1]*(b-a)}};
const remap=mono(KEY);let RT=0;
const orb=(c,r,a,y)=>[c[0]-Math.cos(a)*r,y,c[2]+Math.sin(a)*r];const BH=[2.72,1.6,0];
const shots=[
 {a:0,cam:v=>{const k=io(v/1.7);return{p:mx([-3.05,1.72,.12],[1.5,1.45,.92],k),q:mx([2.4,1.3,0],[1.0,1.2,-.95],Math.min(1,k*1.15)),f:52-4*k,r:-.05*Math.sin(k*3.1)}}},
 {a:1.8,cam:v=>{const k=ex(v/1.1);return{p:orb(BH,1.75,-.15+.55*k+v*.1,.95),q:[2.72,1.36,0],f:47,r:.07-.1*k}}},
 {a:3.15,cam:v=>{const k=ex(v/.45);return{p:[.95,1.5,.12],q:mx([2.72,1.35,0],[2.72,1.5,0],k),f:42-(21+v*2)*k,r:-.03+.12*k}}},
 {a:3.95,cam:v=>{const k=ex(v/.5),m=ex((v-1.2)/.3);return{p:mx(mx([2.1,1.5,.75],[1.32,1.34,.85],k),[1.36,1.24,.5],m),q:mx([1.06,1.18,-.95],[1.14,1.06,-.7],m),f:47,r:.08-.1*k}}},
 {a:5.45,cam:v=>{const k=io(v/.85);return{p:mx([-.05,2.0,-.15],[1.0,1.48,.8],k),q:mx([1.33,1.05,-.6],[2.72,1.42,0],k),f:62-16*k,r:.16*(1-k)}}},
 {a:6.35,cam:v=>{return{p:orb(BH,2.15,.36-.24*v,1.36+.05*v),q:[2.72,1.55,0],f:47,r:.03*Math.sin(v*1.4)}}},
 {a:8.35,cam:v=>{const k=ex(v/.3);return{p:orb(BH,1.95,-.1+v*.18,1.32),q:[2.72,1.6,0],f:52-12*k,r:-.08}}},
 {a:9.35,cam:v=>{const k=ex(v/.35);return{p:[1.12,1.36,.92],q:[1.06,1.17,-.95],f:56-11*k,r:.05*(1-k)}}},
 {a:10.35,cam:v=>{const k=io(v/1.5);return{p:mx([1.12,1.38,.96],[.2,2.55,2.6],k),q:mx([1.06,1.17,-.95],[1.05,.95,-.45],k),f:45+4*k,r:-.05*k}}}];
const hits=[[3.18,.012],[T.slam,.045],[6.45,.012],[7.35,.012],[9.36,.012]];
const camAt=t=>{let i=shots.length-1;while(t<shots[i].a-1e-6)i--;const c=shots[i].cam(t-shots[i].a);c.p=[...c.p];c.p[0]+=Math.sin(t*2.3)*.006;c.p[1]+=Math.cos(t*2.9)*.006;for(const[h,a]of hits){const v=t-h;if(v>=0&&v<.5){const e=a*Math.exp(-v*9);c.p[1]+=Math.cos(v*80)*e;c.p[0]+=Math.sin(v*93)*e*.7;c.r+=Math.sin(v*70)*e*.5}}c.i=i;return c};
let foc=2;const setCam=c=>{foc=Math.hypot(c.p[0]-c.q[0],c.p[1]-c.q[1],c.p[2]-c.q[2]);cam.position.set(...c.p);cam.up.set(0,1,0);cam.fov=c.f;cam.lookAt(...c.q);cam.rotateZ(c.r);cam.updateProjectionMatrix();cam.updateMatrixWorld();inkT.value=.0044*Math.tan(c.f*Math.PI/360)/Math.tan(.4)};
const bl=(t,...a)=>a.some(x=>t>x&&t<x+.12)?1:0,C=c=>new THREE.Color(c),mixc=(o,a,b,k)=>o.copy(a).lerp(b,k),W1=C('#ffffff'),VI=C('#5a45d8'),SKY=C('#3a2bb0'),CE=C('#e9e4ff'),CD=C('#2a1a80');let frz=0;
function world(t){const fz=frz=io((t-T.world)/.35)*(1-io((t-T.back)/.2)),tf=t<T.world?t:T.world+Math.max(0,t-T.back); // 멈춘 세상의 시간
  rm.sun.intensity=4.6*(1-fz);rm.key.intensity=1.35-1.15*fz;rm.hemi.intensity=.75-.45*fz;mixc(rm.hemi.color,W1,VI,fz);scene.environmentIntensity=.62-.5*fz;rm.spot.intensity=34*fz;rm.raym.opacity=.2*(1-fz);mixc(rm.sky.color,W1,SKY,fz);mixc(rm.ceil.color,CE,CD,fz);rm.ceil.emissiveIntensity=.35*(1-fz);rm.gm.emissiveIntensity=.18-.1*fz;
  for(const p of[hero,c1,c2])mixc(p.tint,W1,VI,fz*.82);mixc(wT.value,W1,VI,fz*.5);wf.color.copy(wT.value);boss.aura(t>T.world+.12&&t<T.back);
  const down=t>=T.slam&&t<T.back,raise=io((t-4.55)/.35),s=t>=T.slam;btn.position.y=down?.172:.2;const hit=t-T.slam,sq=hit>=0&&hit<.5?.1*Math.exp(-hit*9)*Math.cos(hit*30):0;W3.scale.set(.78*(1+sq*.8),.78*(1-sq*1.4),.78);
  let hR=[.27,.3,.34],gR='rest',dR;if(t>4.5&&t<T.back){hR=s?[.405,.69,.335]:mx([.27,.3,.34],[.43,.83,.2],raise);gR=s?'open':raise>.5?'open':'rest';if(raise>.3)dR=s?[.12,-.5,.75]:[.1,.35,.9]}
  const sad=t>=T.back,q=t-T.back,toBoss=t<3.9||(t>=T.world&&!sad),drop=sad?.028*io((q-.15)/.3):0;
  hero.pose({t:tf,hL:[-.27,.3,.36],dL:[-.1,-.12,1],hR,gR,dR,tail:[[-.1,.42,.17],[-.14,.33,.25],[-.13,.27,.36],[-.17,.268,.53]],sway:sad?.05*Math.exp(-q*3)*Math.sin(q*18):sq*.4,sq:sq*.35+(t>4.5&&!s?-.03*raise:0)+drop,lean:s&&!sad?.07:sad?.05*io(q/.4):0,
    yaw:sad?0:lerp(toBoss?(t<T.world?.72:1.0):.95,.12,t<T.world?io((t-4.25)/.25):1),pitch:sad?.12:t>4.3&&t<T.world?.08:0,roll:sad?.12*io((q-.5)/.4):t>4.4&&t<T.world?-.05:0,look:sad?[.35*Math.sin(Math.min(q,1.2)*1.3),-.35]:toBoss?[.6,.1]:[lerp(.9,.35,io((t-4.25)/.2)),t>4.3?-.45:0],
    brow:sad?-.95:t>4.4?.9:-.6,browH:sad?.35:t>4.4?-.35:.5,open:sad?.72:t>4.4?.68:1,lid:sad?-.9:t>4.4?.75:0,mouth:sad?'wavy':t>=T.slam?'grin':t>4.4?'smirk':'wavy',blush:t>4.6&&!sad?.55:0,sweat:t<4.3||sad?1:0,blink:bl(t,.9,9.95,10.1,11.3)});{const q=pop((t-4.02)/.1)*(1-cl((t-4.25)/.08));hero.position.x=.9+.007*q*Math.sin(RT*92);hero.rotation.z=.006*q*Math.sin(RT*77)}
  const L=t<T.world?60:t<T.back?Math.max(0,Math.ceil(60-(t-T.world)*15.2)):0,nl=L>=60?'1:00':'0:'+String(L).padStart(2,'0');if(nl!==lab){lab=nl;fr=L/60;wt.redraw()}
  const a=pop((t-6.45)/.3),b=pop((t-7.35)/.3),fin=t>=8.35,show=t>=6.4&&t<T.back,v=t-8.35,lk=!show?0:fin?(Math.floor(v*4.5)%2?1:-1):t<6.45?0:t<7.35?-1:1,pk=show?Math.exp(-Math.max(0,t-(t<7.35?6.45:7.35))*7):0;
  boss.pose({t,hL:show?(fin?[-.24,.5,.27]:lk<0?[-.3,.42,.33]:[-.13,.27,.3]):[-.24,.0,.12],hR:show?(fin?[.24,.5,.27]:lk>0?[.3,.42,.33]:[.13,.27,.3]):[.24,.0,.12],gL:show?(fin||lk<0?'open':'rest'):'fist',gR:show?(fin||lk>0?'open':'rest'):'fist',dL:show&&(fin||lk<0)?[-.35,.75,.5]:undefined,dR:show&&(fin||lk>0)?[.35,.75,.5]:undefined,
    lean:show?.05:t<3.95?.08:.03,sq:show?-.03*pk+(fin?.012*Math.sin(v*28):0):0,roll:show?lk*.07:0,yaw:show?lk*.34:t<3.1?.12*Math.sin(tf*2):0,pitch:t>3.15&&t<3.95?.05:0,look:[lk*1.1||.15*Math.sin(tf*3),lk?.25:0],brow:show?(fin?-.95:-.25):1,browH:show?(fin?.6:.45):-.35+(t>3.5&&t<3.95&&Math.sin(t*50)>.4?.2:0),open:show?1:.66,lid:show?0:.8,mouth:show?(fin?'wavy':'drool'):'frown',blush:show?.6:0,sweat:fin?1:0,vein:!show&&t>1.8&&t<T.world+.2,tap:t<T.world?Math.max(0,Math.sin(t*14)):0,blink:bl(t,2.5,8.2)});
  c1.pose({t:tf,ph:2,yaw:.75,look:[.7,0],brow:-.8,browH:.3,mouth:t>=T.slam&&t<T.back?'gasp':'wavy',sweat:1,blush:.35,hL:[-.17,.31+.012*Math.sin(tf*22),.42],hR:[.17,.31+.012*Math.sin(tf*22+2),.42],dL:[.1,-.15,1],dR:[-.1,-.15,1],gL:'point',gR:'rest',blink:bl(tf,.5)});c2.pose({t:tf,yaw:-.95,look:[-.6,0],brow:-.6,browH:.4,mouth:'flat',hL:[-.17,.31,.42],hR:[.17,.31,.42],dL:[.1,-.15,1],dR:[-.1,-.15,1],blink:bl(tf,.8,3)});
  for(const[g,z,k,ph]of[[jj,-.72,a,0],[jb,.72,b,2]]){g.visible=show&&k>0;g.scale.setScalar(Math.max(.001,1.12*k*(fin?1+.08*Math.sin(v*20+ph):1)));g.position.set(2.45,1.42+Math.sin(t*3+ph)*.03,z*(fin?.96:1.04));g.rotation.order='ZYX';g.rotation.set(0,t*1.3+ph,.62);g.tick(t)}
  // 노란 실이 목도리에서 부장님 머리까지 날아간다
  const yk=ex((t-5.5)/.75),yo=t>=5.47&&t<T.back;yarn.visible=glow.visible=yo;if(yo){const A=V(.78,.79,-.44),E=V(2.66,1.5,-.31),P=[];for(let i=0;i<=14;i++){const u=i/14*Math.max(.02,yk),p=A.clone().lerp(E,u);p.y=.79+.71*Math.pow(u,1.7)+Math.sin(u*20-t*13)*.022*Math.sin(u*Math.PI);p.z+=-.2*Math.sin(u*Math.PI)+Math.cos(u*17-t*11)*.022*Math.sin(u*Math.PI);P.push(p)}yarn.set(sweep(P,.0085,.0085,{n:70,m:8}));glow.set(sweep(P,.028,.028,{n:50,m:10}))}
  pulses.forEach((m,i)=>{const k=((t-5.5)*1.1+i/3)%1;m.visible=yo&&yk>.93;if(m.visible){m.position.set(2.75,1.5,0);m.lookAt(cam.position);m.scale.setScalar(.42+.75*k);m.material.opacity=.55*(1-k)}});
  // 소제목과 추임새
  const sk=pop(RT/.22);sub.visible=t<1.2&&sk>0;sub.scale.setScalar(Math.max(.001,sk));sub.position.y=2.06+.02*Math.sin(RT*7);
  dd.forEach((m,i)=>{const k=pop((t-4.0-i*.05)/.1)*(1-io((t-4.3)/.12));m.visible=k>.1;m.scale.setScalar(.15*Math.max(.001,k));m.position.set(1.42+i*.215+.011*Math.sin(RT*95+i*2),1.47-i*.03+.009*Math.cos(RT*81+i),-.8);m.rotation.set(0,.15,-.12+.1*Math.sin(RT*70+i*3))});
  kk.forEach((m,i)=>{const v=RT-KT-i*.13,G=9.5,h0=1.15,f=Math.sqrt(2*h0/G);let y=h0,r=0;m.visible=v>0;if(v>0){let u=v,e=h0;y=0;if(u<f)y=h0-G*u*u/2;else{u-=f;for(let b=0;b<3;b++){e*=.16;const d=2*Math.sqrt(2*e/G);if(u<d){y=Math.sqrt(2*G*e)*u-G*u*u/2;break}u-=d}}r=Math.exp(-v*3.2)*Math.sin(v*17+i)*.5}m.scale.setScalar(.15);m.position.set([.46,.65,.84,1.03][i],.744+.08+y,[-.38,-.32,-.36,-.3][i]);m.rotation.set(0,[.2,-.12,.15,-.2][i],r+[.07,-.06,.05,-.09][i])});
  const mt=t>=T.world&&t<T.back+.1?'오늘 점심 후보':'이번 달 매출';if(rm.memo.t!==mt){rm.memo.t=mt;rm.graph.redraw()}
  const w=(t-T.slam)/.55;ring.visible=w>0&&w<1;ring.scale.setScalar(.1+4*ex(w));ring.material.opacity=1-cl(w)}
const proj=p=>{const v=V(...p).project(cam);return[(v.x*.5+.5)*1920,(-v.y*.5+.5)*1080]};
const cap=r=>r<LN[1]?'월요일 아침 회의. 벌써 칼퇴하고 싶죠.':r<LN[2]?'근데 부장님 표정이, 누구 하나 자를 표정이에요.':r<LN[3]?'쫄린 당신은 슬쩍, 시계를 눌러요.':r>=HT?'현타 오죠.':r>=LN[4]?'에라이. 귀한 1분을 짬뽕에 날렸네요.':'';
function overlay(t){ctx=o2;boil=Math.floor(t*7)%4;sid=0;const fl=t-T.slam;if(fl>=0&&fl<.12){o2.fillStyle=`rgba(255,240,180,${.75*(1-fl/.12)})`;o2.fillRect(0,0,1920,1080)}
  if(t>=5.85&&t<6.5){const k=pop((t-5.85)/.2)*(1-io((t-6.38)/.1)),[x,y]=proj([2.72,2.0,0]);group(cl(x-330,300,1620),Math.max(170,y-60),k,-.03,()=>{cloud(0,0,560,220,{n:11,to:[260,120],ts:.9});txt('하, 미치겠네.',0,4,86,{font:'Gaegu',weight:700})})}
  if(t>=6.35&&t<T.back){const H=proj([2.72,1.95,0]);for(const[s,a,p,dx]of[['짜장이냐…',6.5,[2.42,1.9,-.74],-1],['짬뽕이냐…',7.4,[2.42,1.9,.74],1]]){const k=pop((t-a)/.28);if(k<=0)continue;let[x,y]=proj(p);if(t>=8.35){x=960+dx*620;y=190}else y=Math.max(165,y-90);x=cl(x,300,1620);group(x,y,k,Math.sin(t*4+dx)*.02,()=>{cloud(0,0,520,230,{n:11,to:[(H[0]-x)*.85,(H[1]-y)*.85+20],ts:.9});txt(s,0,4,92,{font:'Gaegu',weight:700})})}}
  caption(cap(RT))}
const gl=document.createElement('canvas');gl.width=240;gl.height=135;const gx=gl.getContext('2d');
window.render=r=>{RT=r;const t=remap(r),a=camAt(t);setCam(a);world(t);R.shadowMap.needsUpdate=true;const t0=Math.max(shots[a.i].a,remap(Math.max(0,r-.012))),b=camAt(t0);setCam(b);const m=V(...a.q).project(cam),mv=(Math.hypot(m.x*960,m.y*540)+Math.abs(a.f-b.f)*14+Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2])*420),n=mv<26?1:Math.round(cl(mv/7,4,16));
  for(let j=0;j<n;j++){const c=n>1?camAt(lerp(t0,t,j/(n-1))):a;setCam(c);fx.draw(scene,cam,foc,frz);o2.globalAlpha=1/(j+1);o2.drawImage(R.domElement,0,0)}o2.globalAlpha=1;
  gx.filter='brightness(.62) contrast(2.6) blur(5px)';gx.drawImage(out,0,0,240,135);gx.filter='none';o2.globalCompositeOperation='screen';o2.globalAlpha=.2;o2.imageSmoothingQuality='high';o2.drawImage(gl,0,0,1920,1080);o2.globalCompositeOperation='source-over';o2.globalAlpha=1;setCam(a);overlay(t)};
window.ready=(async()=>{wt.redraw();render(0);return END})();
