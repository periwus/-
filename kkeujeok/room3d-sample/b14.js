import {ep,PPL,kitchen,ladle,G3,mx,ex,io,cl1,light,pops,ib,ic,smoke,talk,title2d,at} from './e2b.js';
const K=await ep(''),{S,scene,hero,L}=K;const Q=kitchen(scene,{mode:'dusk'}),mom=PPL.mom();scene.add(mom);const kn=G3(scene);ib(.03,.09,.26,'#dfe6ff',kn,[0,0,0]);ib(.035,.05,.14,'#ff8a1a',kn,[0,.02,.2]);const la=ladle(scene),s1=smoke(scene,12),s2=smoke(scene,12);
const P=pops(K,scene,{102:{p:[-.55,2.12,-1.3],s:.14,f:.55,e:2.2}});
K.play({shots:[
 {n:100,cam:(v,u)=>({p:mx([2.1,1.9,3.0],[.9,1.55,2.6],io(u)),q:mx([.6,1.2,-.3],[0,1.2,.2],io(u)),f:50})},
 {n:101,cam:(v,u)=>({p:mx([-.5,1.45,2.1],[-.3,1.45,1.8],u),q:[0,1.35,.1],f:44})},
 {n:102,cam:(v,u)=>{const k=io((v-K.line(102).v*.34)/.7);return{p:mx([.4,1.5,1.9],[-.75,1.75,.05],k),q:mx([0,1.42,0],[-.98,1.8,-1.55],k),f:46}}},
 {n:103,cam:(v,u)=>({p:mx([1.9,1.5,2.4],[1.1,1.4,2.4],io(u)),q:mx([.95,1.0,.6],[.4,1.25,.2],io(u)),f:46})}],
 world:(t,s,v)=>{const n=s.n;hero.visible=false;light(L,[0,.8,.3],[3,6,5],3.2);la.visible=n===103;let h={t,look:[0,-.7],mouth:'smile',brow:-.2,browH:.3},x=0;kn.visible=n===100;s1(-1,[0,0,0]);s2(-1,[0,0,0]);
  if(n===100){const c=Math.abs(Math.sin(t*7));h={...h,hL:[-.22,.08,.46],hR:[.08,.1+.12*c,.48],gR:'fist'};at(kn,[.06,.83+.12*c,.6],[0,0,0],1)}
  if(n===101){const k=Math.min(6,Math.floor(v*1.9));h={...h,look:[.2,.1],mouth:talk(t)?'o':'flat',brow:.5,open:.75,yaw:.1,hL:[-.1,.42,.42],gL:'open',dL:[.2,1,.1],hR:[.02+.03*(k%3),.52+.05*Math.abs(Math.sin(v*6)),.46],gR:'point',dR:[-1,.1,0]}}
  if(n===102){mom.visible=true;h={...h,look:[-.7,.3],yaw:-.35*io(v/1.5),mouth:talk(t)?'grin':'smirk',brow:.2,hR:[.12,.55,.42],gR:'fist',hL:[-.1,.28,.3]}}
  if(n===103){x=.55;h={...h,look:[.4,-.6],yaw:.25,mouth:'smile',brow:.5,hR:[.3+.05*Math.cos(t*4),.42,.45+.03*Math.sin(t*4)],gR:'fist',hL:[-.1,.22,.42]};at(la,[.95+.06*Math.cos(t*4),.96,.6+.06*Math.sin(t*4)],[-.1,0,.15],1);s1((t*.45)%1,[1.1,1.12,.6],.32,.14);s2((t*.45+.5)%1,[1.14,1.25,.6],.36,.16)}
  mom.position.set(x,0,-.02);mom.pose(h);P(t)},over:t=>title2d(t,K.title,.1)});
