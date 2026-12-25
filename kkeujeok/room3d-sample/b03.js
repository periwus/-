import {ep,PPL,myroom,G3,mx,ex,io,cl1,light,pops,ib,ic,is,tub,table,twin,hairs,poof,lotus,remote,spinach,holes,chop,omelet,talk,title2d,at,cyl,std,THREE,box} from './e2.js';
const K=await ep(''),{S,scene,hero,L}=K;const R=myroom(scene,{mode:'night'});const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
const tb=table(scene,[0,0,1.0],1.6);const tubs=[0,1,2,3,4,5,6].map(i=>tub(scene,i));const tw=[0,1,2,3].map(i=>twin({ph:i}));tw.forEach(q=>scene.add(q));const pf=[0,1,2,3].map(()=>poof(scene));
const hr=hairs(scene),rc=remote(scene),lo=lotus(scene),sp=spinach(scene),ks=chop(scene),sill=ib(1.3,.09,.16,'#ff8a2a',scene,[-1.4,.045,.6]);const eg=omelet(scene,1);
const sh=G3(scene,[1.75,0,-.1]);ib(.5,.95,.4,'#ff4fa3',sh,[0,.475,0]);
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
 {n:22,cam:(v,u)=>({p:[.0,1.45,3.1],q:[0,1.35,0],f:44})}],
 hits:[[19,0,.05,.03],[16,.12,0,.012]],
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
  hero.position.set(...p);hero.rotation.set(rx,ry,0);hero.pose(h);P(t)},
 over:t=>{title2d(t,K.title,.1);const a=K.tm(18,0),b=K.tm(19,0);if(t>=a-.02&&t<b)holes(t,.96)}});
