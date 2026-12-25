import {ep,myroom,G3,mx,ex,io,cl1,light,pops,ib,tub,lunch,growl,markX,markO,paper,noteDraw,talk,title2d,at,T,pic} from './e2.js';
const K=await ep('- 엄마 -한 번에 하나씩만 먹어라섞어 먹지 말고배달'),{S,scene,hero,L}=K;myroom(scene,{mode:'night'});const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
const gr=growl(scene),st=[-1.15,0,1.15].map((x,i)=>{const g=G3(scene,[x,0,.6]);ib(.8,.55,.6,['#ff8ac0','#8fd8ff','#ffe600'][i],g,[0,.275,0]);return g}),lu=lunch(scene),bag=G3(scene),tu=tub(scene,1);ib(.5,.42,.3,'#3ad0c0',bag,[0,.21,0]);ib(.3,.03,.03,'#ffffff',bag,[0,.47,0]);pic(bag,.36,.22,[0,.22,.155],[0,0,0],(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);T(g,'배달',w/2,h*.55,h*.7,'#ff2f5e','Black Han Sans')});
const X=[markX(scene),markX(scene)],O=markO(scene),nt=G3(scene);paper(nt,.62,.42,noteDraw('한 번에 하나씩만 먹어라.','섞어 먹지 말고.'));
const P=pops(K,scene,{23:{p:[.72,1.35,.9],s:.32,c:'#ff4fa3',f:.55,e:1.5}});
K.play({shots:[
 {n:23,cam:(v,u)=>({p:mx([1.3,1.1,3.0],[1.0,1.3,2.9],u),q:[0,1.55,.2],f:52})},
 {n:23,f:.52,cam:(v,u)=>{const k=ex((v-.95)/.25);return{p:mx([.55,1.5,1.9],[.8,1.1,2.7],k),q:mx([0,1.75,.2],[0,.5,.3],k),f:50}}},
 {n:24,cam:(v,u)=>{const f=u;const x=f<.33?-1.15:f<.66?0:1.15,k=f<.33?0:f<.66?io((f-.33)/.08):1+io((f-.66)/.08);return{p:[-1.0+1.0*k,1.25,2.75],q:[-1.15+1.15*k,.85,.6],f:44}}},
 {n:25,cam:(v,u)=>({p:mx([0,1.4,2.3],[0,1.4,1.75],io(u)),q:[0,1.36,.4],f:44})},
 {n:26,cam:(v,u)=>({p:mx([.5,1.45,2.1],[.3,1.45,1.95],u),q:[0,1.35,.1],f:44,r:-.03})}],
 hits:[[23,.52,1.12,.03],[24,.27,0,.012],[24,.58,0,.012]],
 world:(t,s,v)=>{const n=s.n;light(L,[0,.6,.3],[3,6,5],3.6);let h={t,look:[0,0],mouth:'smile'},p=[0,0,.1],r=[0,0,0];const m=n===24;[...st,lu,bag,tu].forEach(q=>q.visible=m);X.forEach(q=>q.visible=false);O.visible=false;nt.visible=n===25;hero.visible=!m;gr.go(0);
  if(n===23){const f=!!s.f,d=f?v-.72:-1,y=d>0?Math.max(0,1.05-6*d*d):1.05+.05*Math.sin(t*2.2),dn=d>.42;p=[0,y,.15];h={...h,mouth:f?(dn?'wavy':'gasp'):'grin',open:f?1:.05,blush:f?0:.7,brow:f?-1:-.2,browH:.6,look:f&&!dn?[0,-.9]:[0,0],hL:[-.5,f&&!dn?.75:.4,.1],hR:[.5,f&&!dn?.75:.4,.1],gL:'open',gR:'open',fL:dn?undefined:[-.15,.08,-.1],fR:dn?undefined:[.15,.1,-.1]};if(dn){p=[0,-.42,.3];h={...h,fL:[-.2,.47,.55],fR:[.2,.47,.55],hL:[-.3,-.05,.1],hR:[.3,-.05,.1],sq:.06*Math.exp(-(d-.42)*6)}}
   if(f){const g=v;gr.position.set(0,p[1]+.95,.42);gr.go(g<2?g+.01:0,.75)}}
  if(m){const q=[[lu,-1.15,.17],[bag,0,.5],[tu,1.15,.8]];q.forEach(([g,x,f],i)=>{const a=t-K.tm(24,[0,.33,.66][i]);at(g,[x,.555+.25*Math.max(0,1-a/.2)*(a>0),.6],[0,.12*Math.sin(t*1.5+i),0],i===2?1.15+.05*Math.sin(t*8):1.15);if(i<2){const k=pop(cl1((t-K.tm(24,f*.95+.02))/.16));X[i].visible=k>0;at(X[i],[x,.86,1.05],[0,0,.05*Math.sin(t*30)*Math.exp(-a)],Math.max(.01,.85*k))}else{const k=pop(cl1((t-K.tm(24,.78))/.2));if(k>0)at(O,[x,.86,1.05],[0,0,0],1.05*k)}});lu.open(1);X[0].visible=X[0].visible&&t>K.tm(24,.18);X[1].visible=X[1].visible&&t>K.tm(24,.48)}
  if(n===25){at(nt,[0,1.4+.01*Math.sin(t*3),.85],[0,0,.03*Math.sin(t*2)],1.1);h={...h,mouth:'flat',look:[0,-.2],hL:[-.32,.62,.4],hR:[.32,.62,.4],gL:'fist',gR:'fist'}}
  if(n===26){const k=pop(cl1((v-.25)/.25));h={...h,mouth:'flat',open:.6,brow:-.4,browH:.5*k,roll:.12*k,rise:.02*k,look:[.2,.1],hL:[-.46,.42*k+.05,.25],hR:[.46,.42*k+.05,.25],gL:'open',gR:'open',dL:[-.7,.5,.4],dR:[.7,.5,.4]}}
  hero.position.set(...p);hero.rotation.set(...r);hero.pose(h);P(t)},over:t=>title2d(t,K.title,.1)});
