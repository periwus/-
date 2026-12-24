// 13장. 엄마 집 부엌 (56초). 이 편의 가운데. 담백하게, 천천히
import {THREE,V,tex,chMat,mesh,sweep,person,soft,box,put,std,io,ex,mx,col,kit,wear,boxRoom,pic,cityDraw,chair,plant,cyl,lathe,ball,G3,T,INK,NC,basic,W1,VI,light} from './kit.js';
const K=await kit('왜연락도없이와.밥은?아직엄마가국을떠서,당신앞에놓아요그때시계눌러외롭다고하면어떡하지디아프국이짠가얼굴빠졌네물어보면또괜찮그러겠목리잘울파란실로할까하다가루만더자고면좋바쁘니말…왜맛있어나래며뭘그렇게서불두채내네월화수목금토일설날추석0123456789',{stand:true,bg:'#dff0ff'}),{S,scene,cam,L,yk,ck,hero,go}=K;
const PRESS=9.6,BACK=40.4;
/* ---------- 부엌 ---------- */
const R=G3(scene),rm=boxRoom(R,{b:[-2.4,2.4,-1.75,2.7],h:2.6,wall:['dot','#ffd3dc','#ffe6ea'],low:'#4fc0a4',floor:['wood','#e0a066','#c98348'],ceil:'#fff4e8'});
pic(R,1.15,.8,[-.75,1.72,-1.72],[0,0,0],cityDraw('snow'),{fr:'#fff',cross:1});for(const s of[-1,1])put(new THREE.PlaneGeometry(.26,1.0),std('#ffb84a',{side:2,roughness:.9}),R,[-.75+s*.6,1.7,-1.62],[0,s*.2,0]);
// 싱크대, 가스불, 냄비, 선반
box(3.0,.82,.6,std('#ff8a5a',{roughness:.5}),R,[-.1,.41,-1.42]);box(3.06,.06,.64,std('#fff6e6',{roughness:.3}),R,[-.1,.85,-1.42]);for(let i=0;i<4;i++){box(.68,.6,.02,std('#ffa070',{roughness:.5}),R,[-1.2+i*.74,.42,-1.11],[0,0,0],{rad:.01});ball(.022,std('#ffe600'),R,[-1.2+i*.74+.24,.6,-1.09])}
box(.62,.05,.46,std('#4a4a78',{roughness:.3,metalness:.4}),R,[.62,.905,-1.42]);cyl(.17,.17,.025,std(INK),R,[.62,.94,-1.42]);const pot=G3(R,[.62,.955,-1.42]);cyl(.2,.18,.2,std('#ff4a5a',{roughness:.25}),pot,[0,.1,0]);cyl(.187,.187,.01,std('#e8b060',{roughness:.1}),pot,[0,.192,0]);put(new THREE.TorusGeometry(.2,.012,10,40),std('#fff'),pot,[0,.2,0],[Math.PI/2,0,0]);for(const s of[-1,1])put(new THREE.TorusGeometry(.04,.014,8,20),std('#fff'),pot,[s*.225,.14,0]);
cyl(.012,.012,1.0,std('#d0d4f0',{metalness:.8,roughness:.2}),R,[.62,1.62,-1.62],[0,0,Math.PI/2]);const ladle=(x,z,to=R)=>{const g=G3(to,[x,1.6,z]);cyl(.009,.009,.26,std('#d0d4f0',{metalness:.7,roughness:.25}),g,[0,-.13,0]);put(new THREE.SphereGeometry(.05,24,14,0,Math.PI*2,Math.PI/2,Math.PI/2),std('#d0d4f0',{metalness:.7,roughness:.25,side:2}),g,[.03,-.25,0]);return g};ladle(.58,-1.42);cyl(.008,.008,.22,std('#d0d4f0',{metalness:.7}),R,[.58,1.62,-1.52],[Math.PI/2,0,0]);ladle(.95,-1.6);
const drops=[0,1].map(()=>ball(.021,std('#ffc040',{roughness:.05,emissive:'#ffb040',emissiveIntensity:.4}),R,[0,0,0],[.8,1.25,.8]));
box(1.5,.045,.28,std('#c97a3a'),R,[.75,2.02,-1.6]);for(let i=0;i<6;i++){const c=['#5aa8ff','#ffe600','#ff8fc0','#7ddc8a','#fff','#b08aff'][i];lathe([[.001,0],[.045,0],[.085,.09],[.078,.09],[.04,.014],[.001,.014]],std(c,{roughness:.25,side:2}),R,[.15+i*.24,2.045,-1.6])}
box(.75,1.75,.62,std('#e8f4ff',{roughness:.35}),R,[1.98,.875,-1.4],[0,0,0],{rad:.05});box(.71,.03,.02,std('#a8c0e0'),R,[1.98,1.15,-1.085]);for(const y of[1.35,.9])box(.03,.22,.04,std('#8aa0c8'),R,[1.7,y,-1.07]);for(const[x,y,c]of[[2.0,1.5,'#ff5f8a'],[2.15,1.38,'#ffd21a'],[1.9,.8,'#12c8a0']])box(.09,.09,.02,std(c),R,[x,y,-1.075],[0,0,.15]);
// 식탁
const TT=.72;box(1.16,.05,.86,std('#d98a48',{roughness:.45}),R,[0,TT-.025,.1],[0,0,0],{rad:.02});for(const x of[-.5,.5])for(const z of[-.26,.46])cyl(.03,.024,TT-.05,std('#b8682c'),R,[x,(TT-.05)/2,z]);chair(R,[-.88,0,.1],Math.PI/2,'#5ab0ff');chair(R,[1.02,0,.72],-2.3,'#ff9a5a');
const dish=(x,z,r,c,f)=>{const g=G3(R,[x,TT,z]);lathe([[.001,0],[r*.6,0],[r,.03],[r*.95,.034],[r*.55,.01],[.001,.01]],std(c,{roughness:.2,side:2}),g);f(g);return g};dish(.12,.36,.11,'#fff',g=>{for(let i=0;i<7;i++)box(.05,.018,.035,std(i%3?'#ff4a2a':'#ffe0b0'),g,[Math.cos(i*2)*.035,.025+i*.005,Math.sin(i*2)*.03],[.2,i,.1],{rad:.005})});dish(.2,-.12,.1,'#fff',g=>{for(let i=0;i<6;i++)box(.045,.02,.045,std('#ffd84a'),g,[Math.cos(i*1.05)*.04,.024,Math.sin(i*1.05)*.04],[0,i,0],{rad:.006})});
const rice=G3(R,[-.24,TT,-.14]);lathe([[.001,0],[.045,0],[.08,.075],[.074,.075],[.001,.02]],std('#8fc8ff',{roughness:.2,side:2}),rice);ball(.07,std('#ffffff',{roughness:.8}),rice,[0,.07,0],[1,.55,1]);cyl(.006,.006,.2,std('#e0e4f8',{metalness:.7,roughness:.2}),R,[-.36,TT+.008,.3],[Math.PI/2,0,.1]);ball(.022,std('#e0e4f8',{metalness:.7,roughness:.2}),R,[-.345,TT+.01,.2],[1,.35,1.5]);
const soup=G3(scene);lathe([[.001,0],[.055,0],[.06,.02],[.115,.085],[.107,.085],[.055,.024],[.001,.02]],std('#fff',{roughness:.15,side:2}),soup);put(new THREE.TorusGeometry(.111,.004,8,40),std('#2a6cff'),soup,[0,.086,0],[Math.PI/2,0,0]);cyl(.1,.09,.006,std('#e8a850',{roughness:.06}),soup,[0,.068,0]);for(let i=0;i<9;i++)put(new THREE.TorusGeometry(.011,.0045,8,14),std('#3fd05a'),soup,[Math.cos(i*2.4)*(.02+.007*i),.073,Math.sin(i*2.4)*(.02+.007*i)],[Math.PI/2,0,0]);for(let i=0;i<4;i++)box(.03,.014,.03,std('#fff6e0'),soup,[Math.cos(i*1.6+.5)*.05,.073,Math.sin(i*1.6+.5)*.05],[0,i,0]);
// 실 바구니 (의자 옆)
const BK=G3(R,[-1.75,0,-.75]);cyl(.24,.24,.04,std('#c97a3a'),BK,[0,.42,0]);for(let i=0;i<3;i++){const a=i*2.09;cyl(.02,.02,.42,std('#a85a22'),BK,[Math.cos(a)*.16,.21,Math.sin(a)*.16])}lathe([[.001,0],[.15,0],[.2,.16],[.19,.16],[.14,.015],[.001,.015]],std('#e8b070',{roughness:.8,side:2}),BK,[0,.44,0]);for(let k=0;k<4;k++)put(new THREE.TorusGeometry(.162+k*.012,.009,8,40),std('#c98a48'),BK,[0,.465+k*.04,0],[Math.PI/2,0,0]);
const yb=(p,r,c,d)=>{const g=G3(BK,p);ball(r,std(c,{roughness:.85}),g,[0,0,0]);for(let i=0;i<9;i++)put(new THREE.TorusGeometry(r*.985,r*.075,8,40),std(i%2?c:d,{roughness:.85}),g,[0,0,0],[i*.7,i*1.1,i*.4]);return g};yb([-.06,.62,.05],.095,'#ffe000','#ffb800');yb([.08,.6,-.05],.075,'#ffe000','#ffb800');yb([.09,.62,.09],.07,'#2a8cff','#1060e0');for(const s of[-1,1])cyl(.006,.006,.36,std('#ff5fae'),BK,[-.06+s*.03,.72,.04],[.5,0,s*.5]);put(sweep([V(-.15,.64,.1),V(-.2,.6,.16),V(-.2,.47,.2),V(-.24,.44,.26),V(-.12,.43,.32)],.008,.008),std('#ffe000'),BK);
// 달력
const CAL=pic(R,.62,.8,[-2.37,1.62,.75],[0,Math.PI/2,0],(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#ff4a5a';g.fillRect(0,0,w,h*.2);T(g,'9월',w/2,h*.11,h*.13,'#fff','Black Han Sans');'일월화수목금토'.split('').forEach((q,i)=>T(g,q,w*(.09+i*.137),h*.26,h*.05,i?i===6?'#2a6cff':INK:'#ff1f4b'));for(let d=1;d<=(window.JAG?31:30);d++){const n=d+1,x=w*(.09+(n%7)*.137),y=h*(.36+(n/7|0)*.125);T(g,''+d,x,y,h*.062,n%7?n%7===6?'#2a6cff':INK:'#ff1f4b');if(d===(window.JAG?15:25)){g.strokeStyle='#ff1f4b';g.lineWidth=w*.012;g.lineCap='round';g.beginPath();g.ellipse(x,y,w*.075,h*.058,.1,.2,6.6);g.stroke();T(g,'추석',x,y+h*.075,h*.046,'#ff1f4b','Gaegu',{w:700})}}},{std:1,px:1000});box(.02,.06,.66,std('#c97a3a'),R,[-2.36,2.04,.75]);
// 이불장
const CL=G3(R,[2.08,0,.55]);box(.62,2.1,.04,std('#b8682c'),CL,[0,1.05,-.72]);box(.62,2.1,.04,std('#b8682c'),CL,[0,1.05,.72]);box(.62,.05,1.48,std('#b8682c'),CL,[0,2.1,0]);box(.04,2.1,1.44,std('#8a4a1c'),CL,[.29,1.05,0]);for(const y of[.1,1.0])box(.6,.04,1.44,std('#b8682c'),CL,[0,y,0]);const quilt=(to,p,c,d,s=[.5,.17,.95])=>{const g=G3(to,p),t=tex(256,256,k=>{k.fillStyle=c;k.fillRect(0,0,256,256);k.fillStyle=d;for(let i=0;i<4;i++)for(let j=0;j<4;j++){k.beginPath();k.arc(32+i*64,32+j*64,j%2^i%2?16:9,0,7);k.fill()}});box(...s,std('#fff',{map:t,roughness:.95}),g,[0,0,0],[0,0,0],{rad:.07});return g};for(const[y,c,d]of[[.23,'#7ab8ff','#fff'],[.41,'#ffd0e0','#ff7aa8'],[1.12,'#fff2c0','#ffb84a']])quilt(CL,[-.02,y,0],c,d,[.5,.17,1.3]);const q0=[quilt(CL,[-.02,1.31,0],'#ff8fb8','#fff',[.5,.19,1.3]),quilt(CL,[-.02,1.51,0],'#6ac0ff','#ffe600',[.5,.19,1.3])],dr=[-1,1].map(s=>{const g=G3(CL,[-.33,1.05,s*.72]);box(.03,2.04,.71,std('#f0a050',{roughness:.45}),g,[0,0,-s*.355],[0,0,0],{rad:.01});ball(.03,std('#ffe600'),g,[-.03,0,-s*.62]);return g});
const Q=G3(scene),qa=quilt(Q,[0,0,0],'#ff8fb8','#fff',[1.05,.27,.5]),qb=quilt(Q,[.02,.27,0],'#6ac0ff','#ffe600',[1.0,.27,.48]);
// 현관문과 바깥 눈
pic(R,1.0,2.1,[.0,1.05,2.67],[0,Math.PI,0],cityDraw('snow'),{fr:'#b8682c'});const DR=G3(scene,[-.62,0,1.72]);box(1.26,2.2,.06,std('#2aa0e8',{roughness:.45}),DR,[.63,1.1,0],[0,0,0],{rad:.01});for(const y of[.6,1.55])box(.9,.7,.03,std('#5ac0ff'),DR,[.63,y,.03],[0,0,0],{rad:.02});ball(.045,std('#ffe600',{metalness:.5,roughness:.2}),DR,[1.14,1.05,.08]);
/* 김 */
const stT=tex(128,256,g=>{g.setTransform(1,0,0,2,0,-128);const s=g.createRadialGradient(64,128,3,64,128,60);s.addColorStop(0,'rgba(255,255,255,.75)');s.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(0,0,128,256)});const puff=()=>put(new THREE.PlaneGeometry(1,1.7),basic({map:stT,...soft()}),scene,[0,0,0],[0,0,0],NC),sA=[...Array(6)].map(puff),sB=[...Array(6)].map(puff),sC=[...Array(5)].map(puff);const steam=(a,p,w,h,tf,al)=>a.forEach((m,n)=>{const k=(tf*.27+n/a.length)%1;m.position.set(p[0]+Math.sin(n*2.1+k*5)*w*.3,p[1]+k*h,p[2]+Math.cos(n*1.7+k*4)*w*.2);m.lookAt(cam.position);m.scale.setScalar(w*(.6+k));m.material.opacity=al*Math.sin(k*3.14)});
/* 엄마 */
const mom=person({id:'mom',...wear('apron','#c9a4f2','#ff6f96','#ffe4ec'),p:[.92,0,.1],face:-Math.PI/2,stand:true,pants:'#6a5aa8',cuff:'#c9a4f2',hair:'perm',hc:['#4a3a6e','#a898c8'],lash:true,old:true,shoe:'#ff8fb0',ph:1});scene.add(mom);
/* ---------- 시간표 ---------- */
const HM=[-.84,1.32,.1],MM=[.92,1.5,.1],EAR=[.95,1.5,.42];
const shots=[
 {a:0,cam:v=>{const k=io((v-.35)/2.2);return{p:mx([.05,1.52,2.52],[.12,1.48,1.3],k),q:mx([.1,1.3,-1],[.5,1.3,-1.1],k),f:54-6*k,r:0}}},
 {a:2.9,cam:v=>({p:[.18,1.5,.62],q:[.02,1.4,2.1],f:45-2*v,r:0})},
 {a:4.15,cam:v=>{const k=io((v-1.6)/1.6);return{p:[-.74,1.42,.1],q:mx([.6,1.16,.1],[.02,.8,.1],k),f:58-8*k,r:0}}},
 {a:8.05,cam:v=>({p:[-.12+.03*v,1.24,1.02],q:[-.68,.98,.12],f:45-1.5*v,r:-.02})},
 {a:9.95,cam:v=>({p:[.3+.12*v,1.36,-.62],q:[.61,1.2,-1.42],f:42-2*v,r:.02})},
 {a:11.35,cam:v=>({p:[.0,1.36,.62],q:[-.84,1.27,.12],f:43-1.6*v,r:0})},
 {a:14.0,cam:v=>{const k=io(v/2.8);return{p:mx([-.5,1.36,1.35],[.25,1.42,1.45],k),q:mx([-.4,1.02,.1],[.5,1.2,.15],k),f:45,r:0}}},
 {a:16.85,cam:v=>({p:[.02,1.38,.72],q:[.86,1.3,.1],f:47-1.2*v,r:0})},
 {a:19.3,cam:v=>({p:[.42-.05*v,1.47,.16],q:[-.84,1.28,.1],f:40-1.4*v,r:0})},
 {a:24.8,cam:v=>({p:[-.18,1.2,.62],q:[-.8,.99,.14],f:42-2*v,r:.02})},
 {a:27.3,cam:v=>({p:[-1.2-.05*v,1.12-.02*v,.0],q:[-1.76,.62,-.74],f:40-1.5*v,r:-.02})},
 {a:30.1,cam:v=>({p:[-1.1-.1*v,1.6,.62+.03*v],q:[-2.37,1.56,.75],f:42-1.6*v,r:.01})},
 {a:34.15,cam:v=>({p:[-.02+.03*v,1.5,.5],q:[.9,1.6,.1],f:47-1.6*v,r:0})},
 {a:38.45,cam:v=>({p:[-.02,1.42,.8],q:[.86,1.36,.1],f:45,r:0})},
 {a:39.85,cam:v=>({p:[-.05,1.16,.92],q:[-.4,.9,.1],f:44-1.5*v,r:0})},
 {a:41.15,cam:v=>({p:[-.06,1.35,.42],q:[-.84,1.3,.12],f:43-2*v,r:0})},
 {a:42.4,cam:v=>({p:[.14,1.46,.5],q:[.92,1.46,.1],f:46-2*v,r:.02})},
 {a:43.9,cam:v=>({p:[.0,1.36,2.5-.08*v],q:[.02,1.12,.1],f:44,r:0})},
 {a:47.85,cam:v=>({p:[.5+.06*v,1.48,1.75],q:[1.62,1.22,.5],f:49-1.2*v,r:0})},
 {a:50.55,cam:v=>{const k=io((v-1.4)/3.6);return{p:mx([-.35,1.35,1.25],[-.75,1.62,2.35],k),q:mx([1.05,1.12,.5],[.25,.98,.2],k),f:46+2*k,r:0}}}];
function world(t,i,v,{fz,tf,on}){S.frz=fz;light(L,i===0||i===18||i===19?[.5,1,.2]:[0,1,.1],[-2.4,4.2,4.2],4.4);const who=i===8||i===5||i===9?HM:i===10?[-1.75,1.32,-.75]:i===11?[-2.2,1.5,.75]:MM;L.freeze(fz,i===10?[-.7,2.3,.6]:i===11?[-.4,2.1,1.1]:[who[0]*.4,2.5,1.7],i===10?[-1.75,.6,-.75]:i===11?[-2.37,1.6,.75]:[who[0],1.2,.1],{sun:3.3,key:1.25,env:.55});L.sun.color.set('#ffd9a0');if(i===10)L.spot.intensity*=.6;if(i===11)L.spot.intensity*=.3;
  const mc=(m,k)=>m.tint.copy(W1).lerp(VI,k);mc(hero,fz*(i===5||i===8||i===9?.12:.4));mc(mom,fz*.05);mom.aura(on&&t>16.6&&i!==8&&t<40.3);
  steam(sA,[.62,1.17,-1.42],.3,.62,tf,.8);const sp=i===2?mx([.3,1.0,.1],[-.06,TT,.1],io((v-.9)/1.1)):[-.12,TT,.1];if(i<2)soup.visible=false;else{soup.visible=true;soup.position.set(...sp)}steam(sB,[sp[0],sp[1]+.1,sp[2]],.16,.42,tf,i<2?0:.85);sC.forEach((m,n)=>{const k=cl((t-.45-n*.08)/1.5);m.visible=i===0&&k>0&&k<1;m.position.set(.1+(n-2)*.22,1.25+.3*k,1.2+.5*k);m.lookAt(cam.position);m.scale.setScalar(.7+1.1*k);m.material.opacity=.25*Math.sin(k*3.14)});
  drops.forEach((d,n)=>{const k=((tf*.9+n*.5+.62)%1);d.position.set(.61,1.33-.2*k*k*1.4,-1.42);d.visible=k>.05&&t<41});
  DR.visible=i===0;DR.rotation.y=-1.75*io((t-.3)/.75)*-1;
  const sit={rise:-.2,fL:[-.12,.05,.38],fR:[.12,.05,.38],kn:[[-.12,.52,.36],[.12,.52,.36]]};hero.visible=i!==0&&i!==2;
  // 주인공
  const talk=(a,b,s=17)=>t>a&&t<b&&Math.sin(t*s)>-.15;let h;
  if(i===1){hero.position.set(.0,0,2.05);hero.rotation.y=Math.PI;h={t,mouth:talk(3.05,3.7)?'o':'smile',look:[0,0],brow:-.35,browH:.15,blush:.6,hL:[-.22,.02,.1],hR:[.22,.02,.1]}}
  else{hero.position.set(-.84,0,.1);hero.rotation.y=Math.PI/2;h={t,...sit,hL:[-.17,.24,.34],hR:[.17,.24,.34],mouth:'flat',look:[0,.1],brow:-.35};
   if(i===3){const p=t>PRESS-.35?ex((t-PRESS+.35)/.2):0;h={...h,look:[.1,-.65+.5*io((v-.55)/.4)-.35*p],pitch:.12,brow:-.75,browH:.15,hL:[-.17,.25,.31],hR:[.0,t>PRESS?.56:.62,.38],gL:'open',gR:'point',dL:[.5,.4,.5],dR:[-.1,-1,.1]}}
   if(i===5)h={...h,look:[.15,-.05],brow:-.95,browH:.25,mouth:'wavy',open:.95,roll:.03*Math.sin(t*1.5),hL:[-.16,.26,.36],hR:[.16,.26,.36]};
   if(i===6)h={...h,brow:-.9,browH:.2,mouth:'wavy'};
   if(i===8){const k=io((v-2.4)/.8);h={...h,look:[0,.05-.35*k],brow:-.75,browH:.2,mouth:k>.5?'flat':'wavy',pitch:.05+.07*k,open:.9-.12*k}}
   if(i===9)h={...h,mouth:'flat',brow:-.6,look:[0,-.4],hR:mx([.17,.24,.34],[.12,.42,.32],io((v-.5)/.7)),gR:'open',dR:[-.5,.4,.6]};
   if(i===14)h={...h,look:[.1,-.55],pitch:.1,brow:-.8,hL:[-.24,.24,.24],hR:[.18,.24,.34]};
   if(i===15)h={...h,look:[0,.1],brow:-.85,browH:.3,wet:1,open:1,mouth:talk(41.25,41.85)?'o':'wavy',hL:[-.16,.26,.36],hR:[.16,.26,.36]};
   if(i===17)h={...h,wet:v<2?1:0,mouth:talk(43.95,44.35)||talk(44.5,45.2)||talk(45.5,47.3)?'o':'smile',brow:-.4,browH:.2,open:1,blush:.6,look:[0,.1],hR:mx([.17,.24,.34],[.14,.3,.38],io(v/.4))};
   if(i>=18)h={...h,mouth:'smile',look:[0,.05],yaw:-.25,blush:.6,brow:-.45,browH:.1,wet:i===19?.6:0}}
  hero.pose(h);const cs=t<PRESS+.07?60:t<BACK?Math.max(1,59-Math.floor((t-PRESS)*1.92)):0;ck.set(cs);if(i===3)ck.at(hero.body,[-.06,.33,.42],[-.12,-.62,0],.62);else if(i===14)ck.at(R,[-.36,TT+.115,.24],[-.12,.5,0],.62);else if(i>=5&&i<18&&i!==9)ck.at(R,[-.4,TT+.06,.4],[-1.0,.3,0],.42);else ck.visible=false;if(i>=18)ck.at(R,[-.4,TT+.06,.4],[-1.0,.3,0],.42);
  // 엄마
  mom.visible=true;mom.position.set(.92,0,.1);mom.rotation.y=-Math.PI/2;let m={t:on?tf:t,look:[0,.05],mouth:'smile',brow:-.25,open:.9,hL:[-.13,.24,.26],hR:[.13,.24,.26]};
  const wipe={hL:[-.07,.2,.27],hR:[.07,.24,.29],gL:'rest',gR:'rest',dL:[.8,-.2,.4],dR:[-.8,-.1,.4]};
  if(i===0){const k=io((t-.95)/.45);mom.position.set(.62,0,-.72);mom.rotation.y=Math.PI*(1-k)-.12*k;m={...m,mouth:t>1.15&&talk(1.15,2.75,16)?'o':t>1.3?'smile':'flat',brow:t<1.7?-.1:-.45,browH:t<1.8?.7*k:.2,open:1,look:[-.2*k,.05],hL:[-.24,.12,.2],hR:mx([.2,.4,.3],[.3,.42,.28],k),gR:'fist',dR:[.1,.8,.4]}}
  if(i===2){const k=io((v-.9)/1.1),b=io((v-2.4)/.6);mom.position.x=.86;m={...m,lean:.16*k*(1-b),pitch:.12*k*(1-b),look:[0,-.45*k*(1-b)],mouth:'smile',blush:.3,hL:mx(mx([-.13,.36,.42],[-.13,.13,.62],k),[-.13,.22,.26],b),hR:mx(mx([.13,.36,.42],[.13,.13,.62],k),[.13,.22,.26],b),gL:'open',gR:'open',dL:[.45,.1,.8],dR:[-.45,.1,.8]}}
  if(i>=3&&i<=8)m={...m,...wipe,look:[0,-.25],mouth:'flat',brow:-.35,pitch:.05};
  if(i>=7&&i<=16)m={...m,...wipe};if(i===7)m={...m,look:[-.15,-.45],brow:-.45,browH:.1,mouth:'flat',pitch:.08};if(i===12||i===13)m={...m,look:[0,-.05],mouth:'smile',brow:-.55,browH:.05,open:.8,blush:.4};if(i===14)m={...m,mouth:'smile',look:[0,-.1]};
  if(i===16)m={...m,open:1,look:[0,.05],brow:-.55,browH:.75,mouth:talk(42.45,42.8)||talk(43.1,43.6)?'o':'flat',lean:.06};
  if(i===17)m={...m,...wipe,mouth:v<1?'flat':'smile',look:[0,-.15],brow:-.45,browH:v>1.6?.5*io((v-1.6)/.3):.1,open:1,blush:v>2?.5:0};
  const op=i===18?io((v-.35)/.6):i===19?1:0;dr.forEach((g,n)=>g.rotation.y=(n?1:-1)*-1.9*op);q0.forEach(q=>q.visible=i<19);Q.visible=i===19;
  if(i===18){mom.position.set(1.28,0,.55);mom.rotation.y=Math.PI/2;const k=io((v-.85)/.8);m={...m,yaw:-.95*(1-io((v-1.55)/.4)),look:[-.5,.05],mouth:talk(47.95,50.1)?'o':'smile',brow:-.35,blush:.6,hL:mx([-.24,.45,.3],[-.2,.6,.5],k),hR:mx([.24,.45,.3],[.2,.6,.5],k),gL:'open',gR:'open',dL:[0,.2,1],dR:[0,.2,1]}}
  if(i===19){const w=io(v/3.4),b=Math.sin(v*9)*(1-w);mom.position.set(1.42-.34*w,Math.abs(b)*.02,.55);mom.rotation.y=-Math.PI/2+.42;const a=mom.rotation.y,f=.4;Q.position.set(mom.position.x+Math.sin(a)*f,.98+Math.abs(b)*.02,mom.position.z+Math.cos(a)*f);Q.rotation.set(0,a,.02*b);m={...m,hL:[-.3,.16,.5],hR:[.3,.16,.5],gL:'open',gR:'open',dL:[.3,.1,.9],dR:[-.3,.1,.9],roll:.05*b,mouth:'smile',blush:.6}}
  mom.pose(m);
  // 노란 실
  if(on){const j=.012+.02*(t<16.7?1:.25);if(i===3)yk.draw([[-.66,1.0,.26],[-.45,1.12,.45],[-.2,1.16,.4],[.1,1.2,.35]],(t>PRESS+.1?.14:0)+ex((t-PRESS-.1)/1.2)*.4,t,.02,.0075);if(i===5)yk.draw([[-.66,1.0,.24],[-.5,1.08,.42],[-.3,1.1,.46],[.05,1.16,.4]],.55+.1*Math.sin(t*2)+.05*v,t*1.6,j,.0075);if(i===6)yk.draw([[-.66,1.0,.26],[-.4,1.1,.45],[0,1.12,.42],[.5,1.3,.45],EAR],.3+.7*io(v/2.5),t*1.6,j,.008);if(i===7||i===12||i===13){yk.draw([[-.3,1.1,.5],[.15,1.06,.5],[.55,1.28,.5],EAR],1,t,.012,.0075);yk.wave([1.05,1.45,.1],t-16.7,.62)}}
  yk.press([-.45,1.0,.2],t-PRESS)}
go({END:56,PRESS,BACK,shots,world,hits:[],lines:[[0,''],[1.05,'왜 연락도 없이 와. 밥은?'],[2.95,'아직.'],[4.15,'엄마가 국을 떠서, 당신 앞에 놓아요.'],[8.05,'그때, 당신은 시계를 눌러요.'],[11.35,'외롭다고 하면 어떡하지.'],[14.0,'어디 아프다고 하면 어떡하지.'],[16.85,''],[41.15,'엄마.'],[42.4,'왜. 짜?'],[43.9,'아니. 맛있어.'],[45.45,'나 하루 더 자고 갈까?'],[47.85,'바쁘다며. 뭘 자고 가.'],[50.55,'말은 그렇게 하면서, 이불을 두 채나 꺼내네요.']],
 thinks:[{a:17.1,b:19.3,s:'국이 짠가.',x:470,y:210,w:620,z:98,p:[.86,1.86,.1]},{a:19.45,b:21.7,s:'얼굴이 빠졌네.',x:470,y:190,w:760,z:96},{a:21.8,b:24.8,s:'물어보면 또 괜찮다 그러겠지.',x:720,y:150,w:1340,z:88},{a:24.95,b:27.25,s:'목도리 잘 어울리네.',x:560,y:180,w:1000,z:94},{a:27.35,b:30.1,s:'파란 실로 할까 하다가.',x:620,y:170,w:1120,z:90},{a:30.4,b:34.15,s:'하루만 더 자고 가면 좋겠는데.',x:760,y:140,w:1400,z:88},{a:34.4,b:38.45,s:'바쁘다니까, 말하지 말아야지.',x:700,y:130,w:1320,z:86},{a:38.6,b:39.85,s:'…국이 짠가.',x:470,y:210,w:700,z:96,p:[.86,1.86,.1]}]});
