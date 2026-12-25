import {ep,PPL,officeB,G3,mx,ex,io,cl1,light,pops,twin,poof,papers,talk,title2d,at} from './e2.js';
const K=await ep(''),{S,scene,hero,L}=K;const O=officeB(scene),D=[-1.5,0,1.5].map(x=>O.desk([x,0,.75]));const tw=[0,1,2,3].map(i=>twin({ph:i}));tw.forEach(q=>scene.add(q));const pf=tw.map(()=>poof(scene)),pp=[[-1.5,.75],[-.45,.72],[.45,.8],[1.5,.7],[1.05,.95],[-1.05,.95]].map(([x,z],i)=>{const g=papers(scene,16+(i*5)%9,1.15);g.position.set(x,.69,z);return g});
const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2,X=[0,-.85,.85,-1.7,1.7];
const P=pops(K,scene,{39:{p:[0,2.2,.4],s:.3,f:.05,e:1.8},41:{p:[0,1.75,.9],s:.36,f:.25,e:2,j:.12},43:{p:[0,2.1,.5],s:.34,c:'#ff4fa3',f:.6,e:2}});
K.play({shots:[
 {n:38,cam:(v,u)=>{const k=io(u);return{p:mx([1.6,1.2,2.8],[.3,1.75,2.7],k),q:mx([.4,1.0,.7],[0,1.35,0],k),f:50}}},
 {n:39,cam:(v,u)=>{const k=ex(v/.7);return{p:mx([0,1.6,1.9],[0,1.65,3.0],k),q:[0,1.38,-.1],f:58}}},
 {n:40,cam:(v,u)=>({p:mx([-1.2,1.55,2.1],[1.2,1.55,2.1],io(u)),q:mx([-.7,1.45,-.1],[.7,1.45,-.1],io(u)),f:48})},
 {n:41,cam:(v,u)=>({p:mx([0,2.3,2.7],[0,2.05,3.0],u),q:[0,.95,.3],f:56})},
 {n:42,cam:(v,u)=>{const k=ex((v-1.4)/.4);return{p:mx([0,1.7,2.9],[0,2.1,1.9],k),q:mx([0,1.4,0],[0,1.05,.35],k),f:56}}},
 {n:43,cam:(v,u)=>({p:mx([-.9,1.45,2.2],[.6,1.5,2.4],u),q:mx([-.6,1.35,0],[.4,1.35,0],u),f:52})}],
 hits:[[41,.1,0,.02],[42,.55,0,.015]],
 world:(t,s,v)=>{const n=s.n;light(L,[0,.8,.3],[3,6,5],4.2);const all=[hero,...tw];pp.forEach((g,i)=>{g.visible=n<40||i!==4&&i!==5&&n!==41;g.scale.y=n>38?.5:1.15});D.forEach(d=>{d.pc.visible=n<39});
  all.forEach((q,i)=>{const a=i?v-.25-.16*i:9,on=n>39||n===39&&a>.05||!i;q.visible=on;if(i&&n===39)pf[i-1].go(a,[X[i],1.2,.1],1.3);else if(i)pf[i-1].go(-1);q.position.set(X[i],0,-.05);q.rotation.set(0,0,0);q.scale.setScalar(n===39&&i?Math.max(.01,pop(cl1((a-.05)/.25))):1);
   let h={t:t+i*.7,look:[0,0],mouth:'smile',brow:-.2,browH:.3};
   if(n===38)h={...h,mouth:v>1.8?'smug':'wavy',brow:v>1.8?.4:-.8,sweat:v>1.8?0:1,look:v>1.8?[0,0]:[.6*Math.sin(t*2),.2],hR:v>1.8?[.3,.75,.3]:undefined,gR:'point',dR:[0,1,0]};
   if(n===39)h={...h,mouth:talk(t+i)?'grin':'smile',brow:.3,open:1,hL:[-.24,.1,.3],hR:[.24,.1,.3]};
   if(n===40){const w=Math.floor(v*1.6+i)%2?1:-1;h={...h,mouth:['flat','o','flat','wavy','flat'][i],yaw:.45*w,look:[.8*w,0],hR:i%2?[.12,.55,.42]:undefined,gR:'point',dR:[w,.1,.4]}}
   if(n===41)h={...h,open:.03,mouth:'sleep',lean:.95,pitch:.35,roll:(i%2?-.25:.25),hL:[-.3,.3,.42],hR:[.3,.3,.42],rise:-.12+.02*Math.sin(t*2.2+i)};
   if(n===42){const k=v>1.35?1:0,m=Math.abs(Math.sin(v*7));h={...h,mouth:k?'gasp':'o',brow:k?-.7:.7,browH:.4,look:[-Math.sign(X[i])*.5,-.5],hL:[-.24,.1,.25],hR:k?[.05,.36,.62]:[.24,.45+.2*m,.35],gR:'fist',lean:.12}}
   if(n===43)h={...h,mouth:'wavy',open:.45,brow:-.7,browH:.1,sweat:1,roll:.1*Math.sin(t*1.5+i),lean:.15,hR:[.12,.3+.03*Math.sin(t*3+i),.5],gR:'fist',hL:[-.2,.02,.3]};q.pose(h)});P(t)},over:t=>title2d(t,K.title,.1)});
