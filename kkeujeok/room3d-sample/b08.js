import {ep,PPL,officeB,G3,mx,ex,io,cl1,light,pops,chop,tub,lunch,extin,bulb,aura,talk,title2d,at,ib,wind} from './e2.js';
const K=await ep(''),{S,scene,cam,hero,L}=K;const O=officeB(scene),d=O.desk([0,0,.65]),d2=O.desk([-1.95,0,-2.2]);[d,d2].forEach(q=>{q.pc.visible=q.kb.visible=false});const kim=PPL.kim(),boss=PPL.boss();scene.add(kim,boss);
const tb=tub(scene,0),t2=tub(scene,3),ks=chop(scene,'#00c2ff'),km=ib(.09,.03,.08,typeof JAD==='undefined'?'#ff3a1a':'#e08a2a',ks,[0,-.27,0]),ex1=extin(scene),bb=bulb(scene),lu=lunch(scene),au=aura(scene,[-1.95,.95,-2.1],1.3);tb.lid.visible=false;
const P=pops(K,scene,{52:{p:[-.05,2.0,.6],s:.34,c:'#ff4fa3',f:.3},56:{p:[-1.55,1.95,-1.9],s:.34,c:'#ffe600',f:.62,e:1.4},57:{lim:4,p:[-1.25,1.95,-2.0],s:.24,c:'#b06aff',f:.3,e:2.2}});const BP=[-1.95,0,-2.75];
K.play({shots:[
 {n:51,cam:(v,u)=>({p:mx([-.5,1.25,2.2],[-.1,1.45,2.35],io(u)),q:mx([0,.95,.5],[.15,1.3,.3],io(u)),f:48})},
 {n:52,cam:(v,u)=>{const k=ex((v-K.line(52).v*.5)/.35);return{p:mx([.75,1.5,1.9],[-.35,1.5,2.0],k),q:mx([.62,1.42,.2],[-.6,1.38,.2],k),f:44}}},
 {n:53,cam:(v,u)=>({p:mx([.6,1.5,2.05],[.6,1.5,1.7],u),q:[.62,1.42,.2],f:44})},
 {n:54,cam:(v,u)=>({p:mx([0,1.5,2.7],[-.35,1.6,2.25],io(u)),q:mx([0,1.3,.3],[-.55,1.6,.2],io(u)),f:48})},
 {n:55,cam:(v,u)=>{const k=io(u);return{p:mx([.6,1.6,1.6],[-.3,1.6,.6],k),q:mx([-1.0,1.2,-1.5],[-1.9,1.15,-2.5],k),f:46}}},
 {n:56,cam:(v,u)=>{const k=ex((v-K.line(56).v*.6)/.2);return{p:mx([-2.75,1.75,-.75],[-2.2,1.45,-1.05],k),q:mx([-1.65,1.2,-2.3],[-1.95,1.15,-2.5],k),f:48}}},
 {n:57,cam:(v,u)=>({p:mx([-1.95,1.5,-1.1],[-1.95,1.52,-1.35],u),q:[-1.95,1.48,-2.7],f:44})}],
 hits:[[56,.62,0,.03],[52,.3,0,.012]],
 world:(t,s,v)=>{const n=s.n,far=n>=55;light(L,far?[-1.9,.9,-2.3]:[0,.8,.3],[3,6,5],3.2);
  hero.position.set(...(n===56?[-1.0,0,-1.55]:[-.62,0,.12]));hero.rotation.y=n===56?-2.4:.2;kim.position.set(.62,0,.12);kim.rotation.y=-.2;let h={t,look:[.4,0],mouth:'smile',brow:-.2,browH:.3},k={t,look:[-.4,-.2],mouth:'smile',brow:-.5,browH:.4};
  at(tb,[-.45,.69,.62],[0,.1,0],.8);at(t2,[-.95,.69,.7],[0,-.2,0],.6);ks.visible=n<=52;ex1.visible=n===52||n===53;bb.visible=n===54&&t>K.tm(54,.42);km.visible=n===52;
  if(n===51){const a=io((v-.3)/1.2);k={...k,mouth:talk(t)?'o':'wavy',brow:-1,browH:.7,wet:1,look:[-.6,-.2],lean:.12,hR:undefined,hL:mx([-.3,.15,.3],[-.62,.26,.42],a),gL:'fist',aL:.275+.12*a};at(ks,mx([.3,1.0,.6],[-.18,1.03,.6],a),[0,0,-.75],.85);h={...h,yaw:.25,look:[.5,-.4],mouth:v>1?'gasp':'smile',brow:v>1?-.6:-.2}}
  if(n===52){const e=t<K.tm(52,.3);k={...k,mouth:e?'gasp':'smile',open:e?1:.05,blush:.6,hL:[-.12,.72,.42],gL:'fist'};at(ks,[.52,1.62,.62],[.4,0,.3],.85);if(!e)km.visible=false;h={...h,mouth:'gasp',brow:-1,browH:.8,sweat:1,look:[.7,0],yaw:.5,hL:[-.1,.45,.42],hR:[.22,.42,.42],gL:'fist',gR:'fist'};at(ex1,[-.56,.92,.62],[0,.9,.1],.85)}
  if(n===53){k={...k,mouth:v<1?'gasp':'grin',open:v<1?.05:1,blush:.7,brow:.1,look:[0,0],hR:[.32,.72,.34],gR:'fist'};h={...h,mouth:'wavy',look:[.7,0],yaw:.5,hL:[-.1,.45,.42],hR:[.22,.42,.42],gL:'fist',gR:'fist'};at(ex1,[-.56,.92,.62],[0,.9,.1],.85)}
  if(n===54){const a=t>K.tm(54,.42);k={...k,mouth:'smile',look:[0,0],hR:[.3,.3,.4]};h={...h,yaw:a?0:.4,look:a?[0,.5]:[.6,0],mouth:a?(talk(t)?'o':'smile'):'flat',open:1,browH:a?.8:.3,brow:-.2,hR:a?[.32,.85,.25]:undefined,gR:'open',dR:[0,1,.1]};const b=ex((t-K.tm(54,.42))/.25);if(a){at(bb,[-.62,1.98,.12],[0,0,.08*Math.sin(t*5)],b);bb.r.forEach((q,i)=>q.scale.y=1+.4*Math.sin(t*12+i))}}
  // 구석의 부장님
  boss.visible=far||n<55;boss.position.set(...BP);const op=n===55||n===56&&t<K.tm(56,.6);at(lu,[-1.95,.69,-2.2],[0,0,0],1);lu.open(op?1:0);au.go(op?.55+.06*Math.sin(t*5):0,t,cam);let b={t,look:[0,-.7],mouth:'smile',blush:.6,brow:-.5,browH:.3,open:.7,pitch:.12,hL:[-.22,.06,.44],hR:[.16,.3+.1*Math.abs(Math.sin(t*2.4)),.46],gR:'fist'};if(far)boss.rotation.y=0;
  if(n===56&&!op||n===57)b={t,look:n===57?[.5*Math.sin(v*1.4),0]:[.5,.2],mouth:n===57&&talk(t)&&v<1.7?'o':'flat',brow:1,browH:-.2,open:.6,lid:.5,sweat:1,hL:[-.24,.1,.5],hR:[.24,.1,.5],gL:'open',gR:'open',dL:[.6,-.1,.6],dR:[-.6,-.1,.6]};
  if(n===56)h={...h,look:[0,-.2],mouth:'o',yaw:0,lean:.2,hR:[.2,.5,.42],gR:'point',dR:[0,-.1,1]};if(n>=55)kim.visible=n===55;else kim.visible=true;hero.visible=n!==57;
  hero.pose(h);kim.pose(k);boss.pose(b);P(t)},over:t=>title2d(t,K.title,.1)});
