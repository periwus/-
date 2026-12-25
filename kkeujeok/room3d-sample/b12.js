import {ep,PPL,myroom,kitchen,table,G3,mx,ex,io,cl1,light,pops,tub,phone,omelet,burner,pan,smoke,ib,ic,is,INK,chop,talk,title2d,at,M,ink,THREE} from './e2b.js';
const K=await ep(''),{S,scene,hero,L}=K;const R=myroom(scene,{mode:'night'}),Q=kitchen(scene,{mode:'night'}),mom=PPL.mom();scene.add(mom);const tb=table(scene,[0,0,.55],2.1),tu=[0,1,2,3,4,5,6].map(i=>tub(scene,i)),ph=phone(scene),pm=phone(scene,'#7a4ae6');
const sc=G3(scene);ib(.34,.12,.28,'#00c2ff',sc,[0,.06,0]);ic(.03,.03,.06,INK,sc,[0,.14,0]);ic(.2,.14,.04,'#fff',sc,[0,.19,0]);const gg=ink(new THREE.CircleGeometry(.075,24),'#fff',sc,[0,.06,.145]);const nd=ib(.01,.06,.01,'#ff2f5e',sc,[0,.075,.155]);const sp=G3(scene);ic(.012,.012,.26,'#c8d0f0',sp,[0,.13,0]);is(.05,'#c8d0f0',sp,[0,0,0],[1,.4,1.3]);is(.036,'#ffffff',sp,[0,.02,0],[1,.6,1.2]);
const br=burner(scene),pn=pan(scene),sm=smoke(scene,14),s2=smoke(scene,14),pl=G3(scene);ic(.24,.16,.03,'#ffffff',pl,[0,.015,0]);const ch=G3(pl,[0,.13,0]);ink(new THREE.CapsuleGeometry(.09,.24,8,24),'#2a2235',ch,[0,0,0],[0,0,Math.PI/2]);for(let i=0;i<5;i++)is(.03,'#4a3a55',ch,[-.14+i*.07,.06+.02*(i%2),.05]);const ks=chop(scene);
const P=pops(K,scene,{83:{p:[.75,1.7,.6],s:.32,c:'#ff4fa3',f:.45,e:1.6},89:{p:[.78,2.0,.5],s:.3,c:'#ff2f5e',f:.72,e:1.1},92:{p:[.72,1.8,.5],s:.3,c:'#00d5ff',f:.55,e:1.8}});
const MM=[85,87,89];
K.play({shots:[
 {n:83,cam:(v,u)=>({p:mx([-.9,1.6,1.7],[.7,1.5,1.75],io(u)),q:mx([-.6,.7,.5],[.5,.75,.4],io(u)),f:46})},
 {n:83,f:.5,cam:(v,u)=>({p:mx([.1,1.4,2.6],[.05,1.4,2.1],u),q:[0,1.3,0],f:46})},
 {n:84,cam:(v,u)=>({p:[-.6,1.45,1.9],q:[.05,1.45,0],f:42,r:.02})},
 {n:85,cam:(v,u)=>({p:mx([.7,1.5,2.4],[.5,1.5,2.1],u),q:[0,1.35,0],f:46})},
 {n:86,cam:(v,u)=>({p:mx([.35,1.45,1.6],[.3,1.45,1.35],u),q:[.02,1.46,0],f:42})},
 {n:87,cam:(v,u)=>({p:mx([-.8,1.5,2.4],[-.4,1.5,2.0],u),q:[0,1.35,0],f:46})},
 {n:88,cam:(v,u)=>({p:[.4,1.3,1.8],q:[-.05,1.2,.3],f:46})},
 {n:89,cam:(v,u)=>({p:mx([0,1.45,1.5],[0,1.47,1.0],ex(v/.3)),q:[0,1.47,0],f:44})},
 {n:90,cam:(v,u)=>{const k=io(u);return{p:mx([-1.3,1.5,2.2],[.9,1.6,2.1],k),q:[0,1.15,.3],f:50}}},
 {n:91,cam:(v,u)=>({p:mx([0,1.5,2.0],[0,1.4,1.55],ex(v/.3)),q:[0,1.32,.3],f:44})},
 {n:92,cam:(v,u)=>({p:mx([.6,1.45,1.9],[.3,1.45,1.5],u),q:[0,1.43,0],f:44})},
 {n:93,cam:(v,u)=>({p:mx([-.7,1.35,2.0],[-.4,1.3,2.5],u),q:[.05,1.1,.2],f:44})}],
 hits:[[89,.7,0,.02],[91,0,.1,.012]],
 world:(t,s,v)=>{const n=s.n,m=MM.includes(n);R.visible=hero.visible=!m;Q.visible=mom.visible=m;light(L,[0,.7,.3],[3,6,5],3.4);tb.visible=!m;const ck=n===90;[br,pn].forEach(q=>q.visible=ck);pl.visible=n===91||n===92;ph.visible=[84,86,88].includes(n);pm.visible=m;sc.visible=sp.visible=n===88;sm(-1,[0,0,0]);s2(-1,[0,0,0]);ks.visible=n===92;
  tu.forEach((b,i)=>{const j=i<3?i:i-1;const p=i===3?[0,.655,.48]:[-.87+(j<3?j:j+1)*.29,.655,.62];at(b,p,[0,0,0],i===3?.95:.5);b.lid.visible=n>83;if(n===83||n===84||n===86){b.lid.visible=false;b.food.forEach((f,k)=>f.visible=i===3||k===4)}else b.lid.visible=true;b.visible=n===83||n===84||n===86||n===93});
  if(n===93)tu.forEach((b,i)=>{at(b,[-.87+.29*i,.655,.5],[0,0,0],.5);b.lid.visible=false;b.food.forEach((f,k)=>f.visible=i===3||k===4)});
  let h={t,look:[0,0],mouth:'flat'},q={t,look:[0,0],mouth:'smile',brow:-.1};const call={hR:[.36,.66,.12],gR:'fist',roll:-.08};
  if(ph.visible)at(ph,[.35,1.43,.13],[0,.5,.12],1);if(m)at(pm,[.35,1.43,.13],[0,.5,.12],1);
  if(n===83)h={...h,look:s.f?[0,0]:[0,-.8],mouth:s.f?'gasp':'smile',open:1,brow:s.f?-1:-.2,browH:s.f?.9:.3,hL:s.f?[-.32,.6,.25]:undefined,hR:s.f?[.32,.6,.25]:undefined,gL:'open',gR:'open'};
  if(n===84)h={...h,...call,mouth:talk(t)?'o':'smile',brow:-.5,browH:.4};
  if(n===85)q={...q,...call,mouth:talk(t)?'gasp':'flat',brow:.5,browH:.5,hL:[-.3,.05,.2],look:[.2,.2]};
  if(n===86)h={...h,...call,mouth:v>.6&&talk(t)?'o':'wavy',look:[-.9,.1],yaw:-.4,sweat:1,brow:-.8,browH:.4};
  if(n===87)q={...q,...call,mouth:talk(t)?'o':'smirk',brow:.4,open:.8,hL:[-.2+.08*Math.sin(t*9),.35+.05*Math.cos(t*9),.42],gL:'fist'};
  if(n===88){h={...h,...call,mouth:talk(t)&&v<1.2?'o':'wavy',look:[-.5,-.6],brow:-.9,browH:.6,sweat:1,hL:[-.22,.44,.45],gL:'fist'};at(sc,[-.3,.655,.6],[0,.15,0],1.1);nd.rotation.z=.8*Math.sin(t*9);at(sp,[-.24,1.2,.58],[.3,0,.4],1)}
  if(n===89){const c=t>K.tm(89,.72);q={...q,...call,mouth:c?'flat':talk(t)?'gasp':'flat',brow:1,open:.7,lid:.4,look:[0,0]};if(c)pm.visible=false}
  if(ck){const p=Math.floor(t*3);at(br,[0,.655,.55],[0,0,0],1.1);at(pn,[.0,.83+.12*Math.max(0,Math.sin(t*6)),.55],[0,.25,.12*Math.sin(t*6)],1.1);sm((t*.55)%1,[.5,1.15,.25],.55,.3);s2((t*.55+.5)%1,[-.55,1.35,.1],.6,.3);h={...h,mouth:'grin',brow:v>2?-.9:.6,browH:.4,open:v>2?.6:1,sweat:v>2?1:0,hL:[-.3,.5+.2*Math.sin(t*7),.3],hR:[.4,.26+.1*Math.max(0,Math.sin(t*6)),.5],gR:'fist',look:[0,-.6]};if(v>2)h.mouth='wavy'}
  if(n===91){at(pl,[0,1.08,.62],[.25,0,0],1);ch.visible=true;h={...h,mouth:v<1.1?'grin':'flat',open:v<1.1?1:.5,brow:v<1.1?-.2:0,hL:[-.24,.36,.48],hR:[.24,.36,.48],gL:'open',gR:'open',look:[0,v<1.1?0:-.6]};sm((v*.5)%1,[.28,1.12,.6],.2,.07)}
  if(n===92){const e=t<K.tm(92,.3);at(pl,[-.05,.67,.6],[0,0,0],1);ch.position.set(0,.13,0);h={...h,mouth:e?'gasp':'seal',open:e?1:.6,brow:-1,browH:.8,tear:e?0:1,blush:.6,hR:[.14,.72,.42],gR:'fist',look:[0,0]};if(e)at(ks,[.1,1.62,.6],[.4,0,.3],.85);else ks.visible=false}
  if(n===93){L.freeze(.35,[0,4,0],[0,0,0],{sun:2.6,env:.45});h={...h,mouth:'smile',wet:.8,brow:-.7,browH:.4,look:[0,-.7],pitch:.12,hL:[-.24,.03,.38],hR:[.24,.03,.38],gL:'open',gR:'open'}}
  hero.pose(h);mom.pose(q);P(t)},over:t=>title2d(t,K.title,.1)});
