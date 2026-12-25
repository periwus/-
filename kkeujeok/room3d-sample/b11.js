import {ep,PPL,town,officeB,dusk,G3,mx,ex,io,cl1,light,pops,ib,ic,is,cart,lunch,spinach,talk,title2d,at,run,std,THREE,put} from './e2.js';
const K=await ep('',{bg:'#ff9a7a'}),{S,scene,hero,L}=K;const Tn=town(scene,'dusk',{trees:[-8.6]}),O=officeB(scene),d=O.desk([0,0,.6]);d.pc.visible=d.kb.visible=false;const gran=PPL.gran();scene.add(gran);
const A=.2,SL=G3(scene,[0,.8,0],[0,0,A]);ib(26,3,3.4,'#b8a0d8',SL,[0,-1.5,0]);ib(26,.06,.16,'#ffe9b0',SL,[0,.03,1.55]);ib(26,.5,.16,'#ff9a6a',SL,[0,.25,-1.6]);for(let i=0;i<11;i++)ib(.1,.95,.1,'#ffe600',SL,[-11+i*2.2,.6,-1.6]);
const ct=cart(SL);SL.add(hero,gran);const bx=G3(scene);ib(.62,.13,.42,'#3ad06a',bx,[0,.065,0]);for(let i=0;i<8;i++){const q=spinach(bx);q.position.set(-.21+.14*(i%4),.1,-.08+.16*(i/4|0));q.rotation.set(-.5,.4*i,0)}
const P=pops(K,scene,{77:{p:[.72,1.75,.75],s:.32,c:'#3ad06a',f:.45,e:1.8}});
// 비탈을 오른 거리
const D=t=>{const a=K.tm(80),b=K.tm(81);if(t<a)return 0;const u=t-a,st=Math.min(1,u/(b-a));return .25*(u-Math.sin(u*3.2)/3.2*.9)+(t>b?.12*(t-b):0)};
K.play({shots:[
 {n:77,cam:(v,u)=>{const k=io(u);return{p:mx([.5,1.75,2.3],[-.1,1.55,2.2],k),q:mx([0,1.1,.4],[0,1.3,.1],k),f:48}}},
 {n:78,cam:(v,u)=>{const k=io(u);return{p:mx([-4.6,2.2,8.2],[-2.2,1.4,5.4],k),q:mx([.3,1.3,0],[-.4,.9,0],k),f:48}}},
 {n:79,cam:(v,u)=>({p:mx([-2.3,1.3,2.5],[-2.5,1.2,2.2],u),q:[-2.75,.8,0],f:44})},
 {n:80,cam:(v,u,t)=>{const x=D(t);return{p:mx([-3.6+x,1.0,3.3],[-1.0+x,1.35,3.4],io(u)),q:[-1.1+x,.75+x*A,0],f:46}}},
 {n:80,f:.55,cam:(v,u,t)=>{const x=D(t);return{p:[-1.6+x,.95+x*A,1.75],q:[-2.0+x,.82+x*A,0],f:44,r:.03*Math.sin(v*3.2)}}},
 {n:81,cam:(v,u,t)=>{const x=D(t);return{p:mx([.7+x,1.55+x*A,2.7],[.5+x,1.6+x*A,2.3],u),q:[.75+x,1.45+x*A,-.1],f:44}}},
 {n:82,cam:(v,u,t)=>{const x=D(t),k=io(u);return{p:mx([-1.4+x,1.05+x*A,2.0],[-1.2+x,1.7+x*A,6.0],k),q:mx([-1.95+x,.95+x*A,0],[-.2+x,1.9+x*A,0],k),f:44+4*k}}}].map(o=>o.n>77?{...o,cam:(...a)=>{const c=o.cam(...a);c.p[1]+=.8*(o.n===78?.6:1);c.q[1]+=.8;return c}}:o),
 world:(t,s,v)=>{const n=s.n,o=n===77;O.visible=o;Tn.visible=SL.visible=!o;bx.visible=o;if(o){if(hero.parent!==scene)scene.add(hero);scene.background.set('#8fc4ff')}else{if(hero.parent!==SL)SL.add(hero);scene.background.set('#ff9a7a')}const X=-2.0+D(t);
  if(o){L.sun.color.set('#ffffff');L.hemi.color.set('#ffffff')}else{dusk(L);L.freeze(0,[0,4,0],[0,0,0],{sun:3.4,env:.5})}light(L,o?[0,.7,.3]:[X+1,X*A+1.6,0],o?[3,6,5]:[-5,4,4.5],3.8);
  let h={t,look:[0,0],mouth:'smile',brow:-.2,browH:.3},p=[0,0,0],ry=0;
  if(o){at(bx,[0,.69,.62],[.0,0,0],1);h={...h,look:[0,-.7],mouth:v>1.3?'wavy':'smile',brow:v>1.3?-.8:0,browH:.4,hL:[-.34,.12,.42],hR:[.34,.12,.42]}}
  const step=Math.max(0,1-Math.cos((t-K.tm(80))*3.2))/2;
  if(!o){ct.position.set(X+1.75,0,0);ct.wh.forEach(w=>w.rotation.z=-D(t)/.3);p=[X,0,0];ry=Math.PI/2;
   if(n===78){p=[X-1.5+Math.min(.9,v*.36),0,.5];h={...h,...(v<2.9?run(t,6,.15):{}),look:[0,.2],mouth:'o',browH:.6}}
   if(n===79){p=[X-.6,0,.35];ry=.4;h={...h,look:[0,-.8],pitch:.15,mouth:'flat',brow:-.7,hL:[-.16,.36,.42],hR:[.16,.36,.42],gL:'open',gR:'open',dL:[.2,.4,.9],dR:[-.2,.4,.9]}}
   const pu=n>=80;if(pu){const g=t<K.tm(81);h={...h,lean:g?.42:.1,look:[0,g?.3:0],mouth:g?(step>.5?'wavy':'gasp'):'grin',open:g?(step>.5?.05:.8):1,brow:g?1:-.3,browH:g?-.2:.4,blush:g?1:.7,sweat:1,hL:[-.17,g?.12:.2,.46],hR:[.17,g?.12:.2,.46],gL:'open',gR:'open',dL:[0,.8,.5],dR:[0,.8,.5],fL:[-.12,.055+.12*step,-.22+.3*step],fR:[.12,.055,-.3+.05*step]};
    if(n===82){h={...h,mouth:v>1.4?'smile':'o',open:v>1.4?.9:1,wet:.6,lean:.03,look:[0,.1],hL:[-.3,.05,.2],hR:v>1.6?[.12,.75,.38]:[.3,.05,.2],fL:undefined,fR:undefined,brow:-.4,browH:.4};ry=.75}}}
  gran.visible=!o;const gb=n<=79;gran.position.set(X+(gb?.55-.55:2.95),0,n>=80?-.55:-.05);if(gb)gran.position.set(X+.0,0,0);gran.rotation.y=gb?Math.PI/2:n===80?-1.0:-.55;gran.pose(gb?{t,lean:.35,look:[0,-.2],mouth:'wavy',brow:-.8,sweat:1,hL:[-.17,.12,.45],hR:[.17,.12,.45],gL:'fist',gR:'fist'}:n===81||n===82?{t,look:[-.2,-.1],mouth:n===81&&talk(t)?'grin':'smile',open:n===81&&v<1?.05:1,blush:.8,brow:-.5,browH:.4,hL:[-.12,.5,.38],hR:[.12,.5,.38],gL:'open',gR:'open',dL:[.4,.9,.2],dR:[-.4,.9,.2]}:{t,look:[-.4,0],mouth:'o',brow:-.7,browH:.5,hL:[-.15,.5,.35],hR:[.15,.5,.35]});
  hero.position.set(...p);hero.rotation.set(0,ry,0);hero.pose(h);P(t)},over:t=>title2d(t,K.title,.1)});
