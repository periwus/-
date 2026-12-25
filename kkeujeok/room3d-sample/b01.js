import {ep,PPL,officeB,G3,mx,ex,io,cl1,light,pops,sweep,dyn,M,THREE,INK} from './e2.js';
const K=await ep('',{bg:'#8fc4ff'}),{S,scene,hero,L}=K;officeB(scene);const boss=PPL.boss();scene.add(boss);
const P=pops(K,scene,{2:{p:[.42,1.72,.35],s:.13,c:'#ff4fa3',f:.45,e:2.2,sh:.012}}),HS=.085;
// 매달릴 머리카락 한 올
const str=dyn(scene,M('#2a1a66')),V3=(...a)=>new THREE.Vector3(...a);
K.play({shots:[
 {n:1,cam:(v,u)=>{const k=io(u);return{p:mx([.2,1.98,.3],[.16,1.9,.5],k),q:mx([.06,1.87,.02],[.05,1.82,.05],k),f:42,r:.05*(1-k)}}},
 {n:1,f:.5,cam:(v,u)=>{const k=ex(v/.7);return{p:mx([.12,1.9,.6],[.22,1.62,1.75],k),q:mx([.05,1.82,.02],[0,1.58,0],k),f:44}}},
 {n:2,cam:(v,u)=>({p:mx([-.45,1.45,1.3],[-.25,1.5,1.15],u),q:[.04,1.63,0],f:46,r:-.04})},
 {n:3,cam:(v,u)=>({p:[.2-.05*u,1.99,.36],q:[.07,1.89,.02],f:44,r:.06*Math.sin(v*9)*Math.exp(-v)})},
 {n:4,cam:(v,u)=>({p:mx([.09,1.94,.42],[.06,1.94,.27],io(u)),q:[.06,1.885,.02],f:40})}],
 hits:[[2,.35,0,.012],[3,0,0,.012]],
 world:(t,s,v)=>{light(L,[0,1.4,0],[3,6,5],3);const n=s.n,sw=.05*Math.sin(t*6);
  hero.position.set(.06,1.795,.02);hero.scale.setScalar(HS);hero.rotation.z=n===4?0:sw;
  const X=.06+.028,top=[X+.012*Math.sin(t*6),1.955,.045];str.set(sweep([V3(X+.02,1.79,.03),V3(X+.004,1.86,.05),V3(...top),V3(top[0]+.03,top[1]+.02,.05)],.005,.005,{side:V3(0,0,1),n:18,m:8}));
  hero.pose({t,mouth:n===4?(t>K.tm(4,.12)?'wavy':'o'):Math.sin(t*19)>0?'gasp':'o',open:1,brow:-1,browH:.6,sweat:n===4?0:1,tear:n===4?1:0,wet:n===4?1:0,hL:[.16,.62,.36],hR:[.32,.8,.34],gL:'fist',gR:'fist',look:n===3?[.5,.3]:[0,0],yaw:n===4?0:.15,roll:n===4?.05*Math.sin(t*2):0});
  const r=io((t-K.tm(2,.25))/.7),wig=.03*Math.sin(t*22)*(n<4?1:0);
  boss.pose({t,look:n>1?[.35,.9]:[0,0],brow:n===2?.2:.9,browH:n===2?.4:-.2,mouth:n===2&&Math.sin(t*16)>0&&v<2?'o':'flat',open:n===2?1:.75,roll:n===2?-.05:0,hL:[-.32,.05,.2],hR:n<2?[.32,.05,.2]:mx([.32,.1,.3],n===3?[.3+wig,1.3,.12]:[.42+wig,1.2,.12],r),gR:n<2?'rest':'open',dR:[-.75,.35,.1],aR:.275+.3*r});P(t)}});
