import {ep,PPL,myroom,G3,mx,ex,io,cl1,light,pops,ib,tub,paper,noteDraw,chop,fire,poof,smoke,talk,title2d,at,T,INK,ink,THREE,M,put,basic,NC,pic,table,std,box} from './e2.js';
const K=await ep('- 엄마 -한 번에 하나씩만 먹어라섞어 먹지 말고'),{S,scene,hero,L}=K;const R=myroom(scene,{mode:'night'});const cu=PPL.courier();scene.add(cu);cu.rotation.y=Math.PI/2;
// 상자
const bx=G3(scene);ib(.95,.62,.72,'#e8a860',bx,[0,.31,0]);ib(.97,.05,.16,'#ffe600',bx,[0,.6,0]);pic(bx,.5,.34,[0,.33,.367],[0,0,0],(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);T(g,'엄마가',w/2,h*.5,h*.5,'#ff2f5e','Gaegu',{w:700})});const lid=[-1,1].map(s=>{const g=G3(bx,[0,.63,s*.36]);ib(.95,.03,.36,'#f0b870',g,[0,0,-s*.18]);return g});
const tb=table(scene,[.6,0,.35],1.9),tubs=[0,1,2,3,4,5,6].map(i=>tub(scene,i));
const nt=G3(scene);paper(nt,.62,.42,noteDraw('한 번에 하나씩만 먹어라.','섞어 먹지 말고.'),{p:[0,0,0]});
const ks=chop(scene),km=ib(.09,.03,.08,typeof JAD==='undefined'?'#ff3a1a':'#e08a2a',ks,[0,-.27,0]);const F=fire(scene),pf=smoke(scene,14);
const br=G3(scene,[.98,.665,.75]);const bm=['#fff0d0','#c87a2a'].map(c=>new THREE.Color(c)),bmt=M('#fff');ink(new THREE.CapsuleGeometry(.13,.08,6,20),bmt,br,[0,.2,0],[0,0,0],[1.15,1,.32]);
const P=pops(K,scene,{7:{p:[-1.25,2.0,1.0],s:.26},12:{p:[1.55,1.75,.6],s:.42,c:'#ff8a1a',f:.4,e:1.6}});
const HX=.6;
K.play({shots:[
 {n:5,cam:(v,u)=>{const k=io(u);return{p:mx([2.4,1.7,2.4],[.4,1.45,2.6],k),q:mx([-.5,1.1,-.2],[-2.2,1.1,.2],k),f:50}}},
 {n:6,cam:(v,u)=>({p:mx([-.7,1.35,2.75],[-.9,1.3,2.4],u),q:[-1.75,1.0,.3],f:50,r:.03})},
 {n:6,f:.55,cam:(v,u)=>({p:[-.55,1.35,1.5],q:[-2.3,1.35,.35],f:44})},
 {n:7,cam:(v,u)=>({p:[-2.05,1.45,1.05],q:[-.75,1.42,.5],f:46,r:-.04})},
 {n:8,cam:(v,u)=>{const k=ex(v/.6);return{p:mx([.6,2.5,1.6],[.6,1.75,2.55],k),q:mx([.6,.7,.35],[.6,1.05,.2],k),f:48}}},
 {n:9,cam:(v,u)=>({p:mx([.6,1.35,1.75],[.6,1.33,1.45],u),q:[.6,1.3,.6],f:42})},
 {n:10,cam:(v,u)=>({p:[1.2,1.35,1.75],q:[.6,1.3,-.4],f:44,r:.04})},
 {n:11,cam:(v,u)=>{const k=io(u);return{p:mx([.1,1.2,1.6],[.45,1.5,1.25],k),q:mx([.6,1.0,.1],[.6,1.5,-.4],k),f:44}}},
 {n:12,cam:(v,u)=>{const k=ex(v/.4);return{p:mx([2.0,1.5,1.6],[2.5,1.4,1.9],k),q:[.75,1.25,.15],f:50}}},
 {n:13,cam:(v,u)=>({p:mx([.6,1.5,1.9],[.6,1.5,1.6],u),q:[.62,1.4,-.4],f:44})}],
 hits:[[6,0,.2,.012],[8,.0,.05,.014],[12,.35,0,.03]],sfx:[],
 world:(t,s,v)=>{const n=s.n,early=n<8;light(L,early?[-1.6,0,.4]:[.6,.6,0],[3,6,5],3.6);
  cu.visible=n>=5&&n<8;cu.position.set(-2.55,0,.3);const w=n===6;cu.pose({t,mouth:talk(t)&&w?'gasp':'wavy',sweat:1,brow:-.6,browH:.4,look:[.1,w&&v>3?-.6:0],lean:.12,hL:[-.24,.12,.4],hR:[.24,w&&v>2?.75:.12,.4],gR:'open'});
  bx.visible=early;const j=n<8?Math.max(0,Math.sin(t*7))**6:0;bx.position.set(-1.72,.09*j,.34);bx.rotation.set(0,.05*Math.sin(t*31)*j,.07*Math.sin(t*23)*j);
  tb.visible=!early;hero.position.set(early?-.75:HX,0,early?.5:-.42);hero.rotation.y=early?-Math.PI/2:0;let h={t,look:[0,-.2],mouth:'flat',brow:-.3,browH:.3};
  if(n<7)h={...h,yaw:.1,look:[0,-.6],mouth:'o',brow:-.5,browH:.6};
  if(n===7)h={...h,yaw:.5,look:[.2,.1],mouth:'grin',brow:-.2,browH:.3,hR:[.34+.09*Math.sin(t*16),.72,.25],gR:'open',dR:[0,1,.2]};
  if(n===8)h={...h,mouth:v>.3?'gasp':'o',open:1,brow:-.6,browH:.7,hL:[-.4,.75,.1],hR:[.4,.75,.1],gL:'open',gR:'open',dL:[-.2,1,0],dR:[.2,1,0]};
  if(n===9)h={...h,look:[0,-.2]};
  if(n===10)h={...h,mouth:talk(t)&&v<1.6?'o':'drool',brow:.3,hL:[-.12,.12,.27],hR:[.12,.12,.27],look:[.2,-.7],gL:'open',gR:'open'};
  const eat=n===11,k1=io((t-K.tm(11,0))/.7),k2=io((t-K.tm(11,.2))/.35);if(eat)h={...h,mouth:t>K.tm(11,.62)?'wavy':t>K.tm(11,.27)?'smile':'gasp',open:t>K.tm(11,.27)&&t<K.tm(11,.6)?.05:1,blush:t>K.tm(11,.5)?1:.4,sweat:t>K.tm(11,.6)?1:0,hR:mx([.3,.2,.45],[.16,.72,.42],k1),gR:'fist',look:[0,-.3]};
  const f=n===12?ex(v/.25)*(1-io((t-K.tm(12,.8))/.25)):0;if(n===12)h={...h,mouth:'gasp',open:1,brow:-1,browH:.8,blush:.6,yaw:.35,pitch:.05,hL:[-.38,.5,.1],hR:[.4,.5,.1],gL:'open',gR:'open'};
  if(n===13)h={...h,mouth:talk(t)&&v<1.6?'gasp':'wavy',brow:-.9,browH:.7,look:[.6*Math.sin(t*2.4),-.5],hR:[.2,.62,.4],gR:'open',dR:[0,1,.2]};
  hero.pose(h);F.position.set(HX+.05,1.42,-.02);F.rotation.set(.38,.62,0);F.go(f,t,1.3,.75);pf(n===13?(v*.5)%1:-1,[1.0,1.12,.45],.32,.09);
  tubs.forEach((b,i)=>{const a=v-.12-i*.13,u=cl1(a/.35);b.visible=n>=8&&(n>8||a>0);if(n>8)at(b,[HX-.72+.24*i,.655+(i%2)*0,.1+(i%2)*.0],[0,0,0],.42);const row=i<4?[HX-.6+.4*i,.655,.45]:[HX-.4+.4*(i-4),.95,.45];if(n===8)at(b,[HX+(row[0]-HX)*u,.655+(row[1]-.655)*u+1.3*Math.sin(Math.PI*u)*.6,row[2]],[0,(1-u)*5,0],.75)});
  if(n===11||n===10||n>11)tubs.forEach((b,i)=>at(b,[HX-.78+.26*i,.655,.52],[0,0,0],.46));if(n>=11)tubs[0].lid.visible=false;
  nt.visible=n===8&&v>1.6||n===9;at(nt,n===9?[.6,1.32,.62]:[.6,1.55,.55],[0,0,.03*Math.sin(t*3)],n===9?1:Math.max(.01,ex((v-1.6)/.3)*.7));nt.visible=n===9||n===8&&t>K.tm(8,.62);
  ks.visible=eat&&k2<1||eat&&t<K.tm(11,.35);if(ks.visible)at(ks,mx([.98,1.15,.52],[.7,1.66,.12],k1),[.5,0,.35],1);km.visible=t<K.tm(11,.27);
  br.visible=n>=12;br.position.set(n===13?1.0:1.32,.655,n===13?.45:.78);const bk=n===13?1:io((v-.4)/.9);bmt.uniforms.c.value.copy(bm[0]).lerp(bm[1],bk);if(n===12&&bk>.9)br.position.y+=.25*Math.max(0,Math.sin((v-1.3)*6));
  P(t)},over:t=>title2d(t,K.title,.15)});
