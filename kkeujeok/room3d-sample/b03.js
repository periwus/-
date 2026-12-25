import {ep,myroom,G3,mx,ex,io,cl1,light,pops,ib,ic,is,tub,table,twin,hairs,poof,lotus,remote,spinach,holes,chop,omelet,talk,title2d,at,cyl,std,THREE,box} from './e2.js';
import {hulk,giant,dream,puff} from './muscle.js';import {ladle,PPL,aura} from './e2b.js';
const K=await ep('엄마 김치 500kg 母のきんぴら'),{S,scene,hero,L}=K;const R=myroom(scene,{mode:'night'});const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
const tb=table(scene,[0,0,1.0],1.6);const tubs=[0,1,2,3,4,5,6].map(i=>tub(scene,i));const tw=[0,1,2,3].map(i=>twin({ph:i}));tw.forEach(q=>scene.add(q));const pf=[0,1,2,3].map(()=>poof(scene));
const hr=hairs(scene),rc=remote(scene),lo=lotus(scene),sp=spinach(scene),ks=chop(scene),sill=ib(1.3,.09,.16,'#ff8a2a',scene,[-1.4,.045,.6]);const eg=omelet(scene,1);
const sh=G3(scene,[1.75,0,-.1]);ib(.5,.95,.4,'#ff4fa3',sh,[0,.475,0]);
// 근육맨 상상 (썸네일 장면)
const DR=dream(scene),HK=hulk(scene),GI=giant(scene),mom=PPL.mom();scene.add(mom);const ld=ladle(scene),au=aura(scene,[0,1.4,-.7],2.6);const IM=t=>t-K.tm(21,1);
const lift=(t,e=0)=>({t,k:1,tilt:.03,L:{e:[-.8,.98,.02],w:[-.72,1.4,.03],g:'open',d:[0,.12,1],up:[0,1,0]},R:{e:[.76,.3,-.12],w:[.42,.12,.2],g:'fist',d:[-.8,-.2,.5]},face:{look:[.55,.05],yaw:.22,mouth:'smile',brow:.1,browH:.25,roll:.06,...(e?{lid:.45}:{})}});
const P=pops(K,scene,{15:{p:[.75,2.15,.5],s:.26,f:.3},16:{p:[0,2.2,.6],s:.34,f:.15},19:{p:[-.62,1.6,1.0],s:.34,c:'#ff3a4a',f:.12},20:{p:[.75,1.75,.8],s:.26,f:.62,e:2}});
K.play({shots:[
 {n:14,cam:(v,u)=>{const a=-.9+1.5*io(u);return{p:[2.7*Math.sin(a),1.75,.3+2.6*Math.cos(a)],q:[0,1.25,.3],f:50}}},
 {n:15,cam:(v,u)=>{const k=io(u*1.3);return{p:mx([-.7,1.6,2.9],[.25,1.6,3.1],k),q:mx([.2,1.5,0],[.7,1.35,0],k),f:48}}},
 {n:16,cam:(v,u)=>{const k=ex(v/.8);return{p:mx([0,1.5,2.2],[0,1.55,3.12],k),q:[0,1.18,-.2],f:58,r:.02*Math.sin(v*3)}}},
 {n:17,cam:(v,u)=>{const k=io(u);return{p:mx([.55,1.5,1.9],[.12,1.5,1.35],k),q:[.06,1.5,.2],f:42}}},
 {n:18,cam:(v,u)=>({p:[-1.4,1.25,3.0],q:[-1.4,1.05,.4],f:50})},
 {n:19,cam:(v,u)=>{const k=ex(v/.3);return{p:mx([-.3,.35,1.6],[-.35,.95,2.7],k),q:mx([-1.35,.25,.55],[-1.4,1.1,.4],k),f:52,r:-.05}}},
 {n:20,cam:(v,u)=>({p:mx([.25,.98,1.75],[.12,.86,1.52],io(u*2)),q:[0,.76,1.0],f:42})},
 {n:20,f:.42,cam:(v,u)=>{const k=io(u*1.3);return{p:mx([1.7,1.2,2.8],[1.3,.95,2.95],k),q:mx([0,1.4,.2],[0,1.75,.1],k),f:52}}},
 {n:21,cam:(v,u)=>({p:mx([0,1.5,1.9],[0,1.5,1.6],u),q:[0,1.45,.0],f:42})},
 {n:21,f:1,s:.55,k:'a',cam:(v,u)=>{const k=ex((v-.5)/.35);return{p:mx([0,1.35,2.5],[.2,1.2,3.1],k),q:mx([0,1.3,0],[0,1.86,0],ex((v-.45)/.12)),f:48,r:.03*Math.sin(v*4)}}},
 {n:21,f:1,s:2.15,k:'b',cam:(v,u)=>{const k=ex(v/.55),z=io((v-.6)/1.8);return{p:mx(mx([-.5,.5,3.6],[.15,1.0,6.3],k),[.1,1.0,5.45],z),q:mx([-.7,2.4,0],[.1,1.98,0],k),f:48,r:.02}}},
 {n:21,f:1,s:4.5,k:'c',cam:(v,u)=>{const k=io((v-.5)/.35);return{p:mx([1.0,1.55,2.35],[-.15,1.9,2.3],k),q:mx([1.45,1.5,.2],[-.5,2.12,0],k),f:44}}},
 {n:21,f:1,s:5.75,k:'d',cam:(v,u)=>({p:[0,1.5,1.75],q:[0,1.45,.0],f:42})},
 {n:22,cam:(v,u)=>({p:[.0,1.45,3.1],q:[0,1.35,0],f:44})}],
 hits:[[21,1,1.05,.03],[21,1,2.3,.07],[19,0,.05,.03],[16,.12,0,.012]],
 world:(t,s,v)=>{const n=s.n;light(L,[n===18||n===19?-1.4:0,.6,.2],[3,6,5],3.6);let p=[0,0,.2],ry=0,rx=0,h={t,look:[0,0],mouth:'smile',brow:-.2,browH:.3};
  tb.visible=n>=20&&!(n===20&&s.f);tubs.forEach((b,i)=>{b.visible=n===14;const a=i/7*6.283+t*1.1;if(n===14)at(b,[.98*Math.sin(a),1.05+.08*Math.sin(t*3+i*2),.3+.98*Math.cos(a)],[0,a,0],.85*pop(cl1((v-.03*i)/.3)))});
  sill.visible=n===18||n===19;rc.visible=n===15;sh.visible=n===15;tw.forEach(q=>q.visible=false);pf.forEach(q=>q.visible=false);lo.visible=n===17;sp.visible=n>=21;ks.visible=n===20&&!s.f;eg.visible=false;hr.set(null);
  if(n===14)h={...h,look:[.8*Math.sin(t*2),-.1],yaw:.5*Math.sin(t*2),mouth:'drool',brow:.4,hL:[-.15,.5,.33],hR:[.15,.5,.33],gL:'fist',gR:'fist'};
  if(n===15){const k=io((t-K.tm(15,.12))/.9),b=io((t-K.tm(15,.62))/.8),rp=mx([1.75,1.1,.05],[.5,1.42,.5],b),B=[0,1.80,.2];rc.position.set(...rp);rc.rotation.set(0,0,.3-.5*b);const tip=mx([.1,2.0,.22],rp,k);
   hr.set(k<.02?null:[0,1,2].map(i=>{const w=(i-1)*.07,s2=.09*Math.sin(t*5+i*2);return[[B[0]+w*.4,B[1],B[2]],[B[0]+w,B[1]+.3*k+.05,B[2]+w*.4],[(B[0]+tip[0])/2+w,Math.max(B[1],tip[1])+.42*k+s2,B[2]+w],[tip[0]+w*.7,tip[1]+.13*k,tip[2]+w*.4],[tip[0]+w*.3*(1-k),tip[1]-.03,tip[2]+w*.5]]}),.02);
   h={...h,look:[.75,.35-.3*b],yaw:.35,mouth:b>.6?'grin':'gasp',open:1,browH:.8,brow:-.5,hR:mx([.3,.05,.12],[.42,.6,.34],b),gR:'open',dR:[0,.6,.8]}}
  if(n===16){h={...h,mouth:'grin',open:1,brow:.2,browH:.4,hL:[-.24,.1,.3],hR:[.24,.1,.3],gL:'two',gR:'two'};tw.forEach((q,i)=>{const x=[-.78,.78,-1.56,1.56][i],a=v-.55-.28*i;pf[i].go(a,[x,.9,.1],1.4);q.visible=a>0.05;q.position.set(x,0,.05-.15*(i>1));const c=pop(cl1((a-.05)/.25));q.scale.setScalar(Math.max(.01,c));q.pose({t:t+i,look:[-Math.sign(x)*.7,0],yaw:-Math.sign(x)*.3,mouth:['grin','o','smile','gasp'][i],brow:[-.4,.3,-.2,-.8][i],browH:.4,hR:[.32,.75+.05*Math.sin(t*12+i),.2],gR:'open',dR:[0,1,.2]})});if(v<.5)h.mouth='o'}
  if(n===17){const k=io(v/.6);lo.position.set(.115,1.53+.2*(1-k)-.2*(1-k),.62);lo.position.set(...mx([.45,1.1,.55],[.13,1.535,.66],k));lo.scale.setScalar(.95);h={...h,wink:.05,look:[0,0],mouth:t>K.tm(17,.6)?'gasp':'flat',browH:.4,hR:mx([.45,.4,.35],[.36,.66,.42],k),gR:'fist'}}
  const hop=n===18||n===19;if(hop){const a=n===19?v-.05:v-.2,j=Math.abs(Math.sin(a*7.5));p=[-1.4+(a>0?.12*Math.sin(a*3):0),a>0?.2*j:0,.3];h={...h,mouth:'gasp',open:Math.sin(a*9)>.3?.05:1,brow:-1,browH:.7,tear:1,sweat:1,roll:.08*Math.sin(a*8),fR:[.2,.55,.5],hL:[.05,-.06,.46],hR:[.3,-.06,.46],gL:'fist',gR:'fist',lean:0};if(n===18&&a<0)h={...h,mouth:'smile',tear:0,sweat:0,fR:undefined,lean:0,hL:undefined,hR:undefined,open:1}}
  if(n===20&&!s.f){p=[0,.655,1.0];hero.scale.setScalar(.09);h={...h,mouth:'gasp',look:[.5,.6],brow:-.7,browH:.7,hL:[-.3,.7,.15],hR:[.3,.7,.15],gL:'open',gR:'open',yaw:.4*Math.sin(t*2.5)};ks.position.set(.16,.68,1.02);ks.rotation.set(Math.PI/2,0,.15);ks.scale.setScalar(.9)}else hero.scale.setScalar(1);
  if(n===20&&s.f){const k=io(v/1.6);p=[.05*Math.sin(t),1.12*k+.05*Math.sin(t*2.2),.15];h={...h,mouth:'grin',open:k>.6?.05:1,blush:.8,browH:.6,hL:[-.52,.42+.06*Math.sin(t*3),.1],hR:[.52,.42-.06*Math.sin(t*3),.1],gL:'open',gR:'open',fL:[-.13,.07,-.12+.08*Math.sin(t*3)],fR:[.13,.1,-.12-.08*Math.sin(t*3)]};rx=.12;eg.visible=false}
  if(n>=21){const e=n===21;const k=io((v-.9)/.4);sp.position.set(...(e?mx([.42,1.2,.75],[.1,1.33,.62],k):[.4,1.12,.72]));sp.rotation.z=e?.2:-.1;sp.scale.setScalar(e?.8:.7);h={...h,mouth:e&&v>1.3?(Math.sin(t*14)>0?'flat':'wavy'):'flat',look:e?[0,0]:[-.35+.7*(Math.floor(v*1.4)%2),.1],open:e?1:.62,brow:.05,browH:e?.3:0,hR:e?mx([.42,.4,.5],[.2,.52,.45],k):[.36,.32,.48],gR:'fist'}}
  const im=s.k&&s.k!=='d'?s.k:0,z=IM(t);R.visible=!im;if(im)tb.visible=false;DR.visible=!!im;HK.visible=GI.visible=mom.visible=ld.visible=false;au.go(0,t);DR.rock(-1);
  if(s.k==='d'){sp.position.set(.21,1.13,.62);sp.rotation.z=-.25;sp.scale.setScalar(.7);h={...h,hR:[.22,.4,.42],mouth:'flat',lid:.4};pf[0].visible=true;pf[0].go(v+.06,[0,1.3,-.9],1.1)}
  if(im){light(L,[0,1.4,.2],[-3.5,7,6],4.6);sp.visible=false;
   if(im==='a'){const w=v-.5;hero.visible=w<0;if(w<0){sp.visible=true;sp.position.set(.2,1.14,.6);sp.rotation.z=-.25;sp.scale.setScalar(.75);h={...h,hR:[.22,.4,.42],mouth:'drool',open:1,browH:.8,brow:-.3,sq:.03*Math.sin(v*40)};au.position.set(0,1.3,-.8);au.go(.5+v*1.2,t,S.cam)}else{const kk=[0,.22,.48].reduce((a,b)=>a+(1/3)*pop(cl1((w-b)/.2)),0);HK.visible=true;HK.position.set(0,0,0);HK.rotation.y=.12*Math.sin(w*3);HK.go({t,k:kk,rise:.02*Math.sin(w*26)*(w<.7),L:{e:[-.86,.72,.05],w:[-.7,1.12,.12],g:'fist',d:[.3,.8,.2]},R:{e:[.86,.72,.05],w:[.7,1.12,.12],g:'fist',d:[-.3,.8,.2]},face:{look:[0,0],mouth:w>.75?'smile':'o',open:1,browH:.5,brow:w>.75?.2:-.4,lid:w>.75?.4:0}});au.position.set(0,1.7,-1.1);au.go(1.3,t,S.cam);pf[1].visible=true;pf[1].go(w+.05,[0,1.5,-1.3],1.9)}}
   else{const c=im==='c',w=z-2.15,d=pop(cl1((w+.02)/.3)),bob=.012*Math.sin(t*4);HK.visible=GI.visible=true;hero.visible=false;HK.position.set(-.55,0,0);HK.rotation.y=.1;HK.go(lift(t,c));GI.position.set(-1.33+.02*Math.sin(t*2),2.63+bob+.9*(1-d),.08);GI.rotation.set(0,.1,.05+.02*Math.sin(t*2.4));GI.lid.position.y=1.26+.16*Math.exp(-w*2.2)*Math.abs(Math.sin(w*16));DR.rock(w-.12);
    const j=Math.max(0,Math.sin(Math.min(1,w/.55)*Math.PI))*.35;mom.visible=ld.visible=true;mom.position.set(1.5+.12*cl1(w/.5),j,.35);mom.rotation.y=-.42;mom.pose({t,sc:1,ps:.5+.04*Math.sin(t*30),look:[-.6,.45],yaw:-.25,pitch:-.1,mouth:'scream',open:1,brow:-.9,browH:.3,sweat:1,hL:[-.46,.62+.03*Math.sin(t*22),.2],hR:[.46,.66+.03*Math.sin(t*24),.2],gL:'open',gR:'open',dL:[-.2,1,.2],dR:[.2,1,.2],lean:-.1,fL:[-.2,.055,.1],fR:[.24,.055+.22*(c?0:1)*Math.abs(Math.sin(Math.min(w,1.2)*4)),-.02]});const lu=Math.min(w,.95);ld.position.set(2.15+.35*lu,Math.max(.09,1.5+2.4*lu-3.9*lu*lu),.6);ld.rotation.set(0,0,lu<.95?-lu*9:-1.57);if(c&&v>.5)HK.go({...lift(t,1),face:{look:[.1,0],yaw:.12,mouth:'grin',brow:.2,browH:.5,lid:.45,wink:0,roll:.05}})}}
  hero.position.set(...p);hero.rotation.set(rx,ry,0);hero.pose(h);P(t)},
 over:t=>{title2d(t,K.title,.1);{const z=IM(t);if(z>=.55&&z<5.75)puff(ctx,t,ex((z-.55)/.3))}const a=K.tm(18,0),b=K.tm(19,0);if(t>=a-.02&&t<b)holes(t,.96)}});
