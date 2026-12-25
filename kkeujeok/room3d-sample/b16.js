import {ep,PPL,hall,five,mic,lunch,G3,mx,ex,io,cl1,light,pops,poof,growl,aura,wind,lotus,holes,talk,title2d,at,conf} from './e2b.js';
const K=await ep('송년회 장기 자랑일등 상품 휴가 일주일!'),{S,scene,cam,hero,L}=K;const H=hall(scene),mc=PPL.mc(),boss=PPL.boss();scene.add(mc,boss);const V5=five(scene,hero),A=V5.A,pf=A.map(()=>poof(scene)),gr=growl(scene,4),au=aura(scene,[0,1.35,.3],.9),lu=lunch(scene),al=aura(scene,[-4,1.2,1.9],1.5),wd=wind(scene);const FN=[.6,4.32,.6];
const P=pops(K,scene,{115:{p:[0,2.75,.2],s:.34,f:.12,e:1.8},116:{p:[-1.25,2.95,.3],s:.3,c:'#ff8a1a',f:.4,e:2},121:{p:[.6,3.55,1.35],s:.26,c:'#ff4fa3',f:.45,e:1.4}});
const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2,X=[0,-.62,.62,-1.24,1.24],s0=.2;
const KN=t=>{const a=K.tm(117),b=K.tm(120),c=K.tm(125,0,1);const y=t<b?2.75+.05*Math.sin(t*2):2.75+1.2*Math.min(1,(t-b)/(c-b))**1.3,k=cl1((t-b)/3);return[mx([.1],[FN[0]],k)[0]+.1*Math.sin(t*2.2),y,mx([.3],[FN[2]],k)[0]+.06*Math.cos(t*2.2)]};
K.play({shots:[
 {n:114,cam:(v,u)=>({p:mx([.5,1.9,2.2],[.1,1.7,1.6],u),q:[0,1.75,-.2],f:46})},
 {n:115,cam:(v,u)=>({p:mx([0,1.8,3.0],[0,1.9,3.8],u),q:[0,1.55,-.2],f:50})},
 {n:115,f:.55,cam:(v,u)=>{const k=ex((v-.35)/.6);return{p:mx([0,1.8,3.4],[.2,1.0,1.7],k),q:mx([0,1.4,-.2],[0,.72,-.1],k),f:46}}},
 {n:116,cam:(v,u)=>{const a=-.7+1.5*u;return{p:[Math.sin(a)*1.7,2.05+.2*u,.2+Math.cos(a)*1.7],q:[0,2.1,.2],f:48}}},
 {n:117,cam:(v,u,t)=>{const k=KN(t);return{p:[k[0]+.35-.4*u,2.4,1.75-.2*u],q:[k[0],2.42,k[2]],f:44}}},
 {n:118,cam:(v,u)=>({p:[-1.9,1.95,1.7],q:[-1.5,1.95,-.6],f:46})},
 {n:119,cam:(v,u,t)=>{const k=KN(t);return{p:[k[0]-.1,2.35,1.35-.1*u],q:[k[0],2.4,k[2]],f:44,r:.05*Math.sin(v*9)}}},
 {n:120,cam:(v,u,t)=>{const k=KN(t);return{p:[k[0]-1.0,1.6,2.6],q:[k[0]+.1,3.0,.4],f:50}}},
 {n:121,cam:(v,u,t)=>({p:mx([-.7,1.5,2.3],[-.1,2.0,1.9],u),q:[.6,4.1,.6],f:54,r:.05})},
 {n:122,cam:(v,u,t)=>{const k=KN(t);return{p:[k[0]+1.3,2.2,2.0],q:[k[0],k[1]+.05,k[2]],f:50}}},
 {n:123,cam:(v,u,t)=>{const k=KN(t);return{p:[1.05,4.25,1.0],q:[k[0],k[1]-.4,k[2]],f:62,r:.15}}},
 {n:124,cam:(v,u,t)=>{const k=KN(t);return{p:[k[0]-.1,k[1]-.4,1.75],q:[k[0],k[1]-.32,k[2]],f:42}}},
 {n:125,cam:(v,u)=>({p:mx([-3.0,1.4,3.5],[-3.3,1.4,3.1],ex(v/.2)),q:[-4.1,1.35,1.6],f:46,r:-.05})}],
 hits:[[115,.12,0,.02],[115,.55,.3,.025],[121,0,0,.01],[122,0,0,.012],[123,0,0,.016],[124,0,0,.02],[125,0,.1,.035]],
 world:(t,s,v)=>{const n=s.n;H.go(t,n>=119?.2:1);H.cr.forEach(c=>c.visible=n===118||n===120);V5.free();V5.fire(0,t);pf.forEach(f=>f.go(-1));gr.go(0);au.go(0,t);al.go(0,t);wd.go(0,0);mc.visible=n===118;boss.visible=lu.visible=n===125;let nV=n<115?1:5;V5.vis(nV);const tied=n>=117&&n<125&&n!==118;
  light(L,n===125?[-4,1,1.7]:n<116?[0,.9,-.2]:[0,2.1,.3],[3,6,5],n===115?4:3.2);H.fan.b.rotation.y=t*(n>=121?14:9);
  if(n===114){const h=v>1.4;hero.position.set(0,.5,-.45);hero.rotation.set(0,0,0);hero.scale.setScalar(1);const k=cl1(v/1.2);au.position.set(0,1.32,0);au.go(k*.9+.1*Math.sin(t*12),t,cam);gr.position.set(0,1.32,.05);gr.go(v+.01,.45);hero.pose({t,look:[0,-.8],mouth:h?'wavy':'smile',blush:.8,brow:h?-1:-.3,browH:h?.7:.3,open:1,sweat:h?1:0,hL:[-.2,.2,.36],hR:[.2,.2,.36],gL:'open',gR:'open',sq:.03*Math.sin(t*16)})}
  if(n===115){const sh=!!s.f,c=t-K.tm(115,.12),q=sh?1-(1-s0)*ex((v-.35)/.25):1;A.forEach((g,i)=>{const a=c-i*.16,on=!i||a>0;g.visible=on;const k=!i?1:Math.max(.01,pop(cl1(a/.25)));g.scale.setScalar(k*q);const x=X[i]*(sh?mx([1],[s0*1.15],ex((v-.35)/.25))[0]:1);g.position.set(x,.51,-.35);g.rotation.set(0,0,0);if(i&&!sh)pf[i].go(a,[X[i],1.4,-.1],1.1);if(sh)pf[i].go(v-.3,[x,.7,-.1],.8);g.pose({t:t+i,mouth:sh&&v>.5?'gasp':'o',open:1,brow:-.8,browH:.8,look:[i%2?.7:-.7,sh?.5:0],yaw:(i%2?.35:-.35)*(sh?0:1),hL:[-.35,sh?.8:.5,.2],hR:[.35,sh?.8:.5,.2],gL:'open',gR:'open'})})}
  if(n===116||n===118){A.forEach((g,i)=>{const w=t*1.7+i*1.2566,r=.62;g.scale.setScalar(s0);g.position.set(Math.cos(w)*r,1.85+.16*Math.sin(t*2.4+i*2)-.25*(1-io(v/1)),.2+Math.sin(w)*r);g.rotation.set(.35,-w,.2*Math.sin(t*3+i));g.pose({t:t+i,mouth:'gasp',open:1,brow:-1,browH:.8,hL:[-.45,.5+.3*Math.sin(t*9+i),.1],hR:[.45,.5-.3*Math.sin(t*9+i),.1],gL:'open',gR:'open',fL:[-.15,.1,-.15*Math.sin(t*7+i)],fR:[.15,.1,.15*Math.sin(t*7+i)]})});V5.fire(cl1(.55+.6*Math.sin(t*2.6)),t)}
  if(n===118){mc.position.set(-1.5,.5,-.7);mc.rotation.y=.2;const c=.09+.09*Math.abs(Math.sin(t*11));mc.pose({t,mouth:talk(t)?'gasp':'grin',open:1,blush:.6,browH:.7,look:[.7,.4],yaw:.3,hL:[-c,.42,.42],hR:[c,.42,.42],gL:'open',gR:'open',dL:[.1,1,.1],dR:[-.1,1,.1],rise:.03*Math.abs(Math.sin(t*8))})}
  if(tied){const k=KN(t),hug=n===124;V5.tie(k,s0,t,hug?.2:.24,hug?.24:.5,hug?.3:1);A.forEach((g,i)=>{const y=n===119;g.pose({t:t+i*.6,mouth:y?(talk(t+.0)?'gasp':'o'):n===120?'flat':n===117?['wavy','gasp','o','gasp','wavy'][i]:hug?'wavy':'gasp',open:hug?.04:1,tear:y||n>=121&&!hug?1:0,brow:-1,browH:.8,look:n>=120&&n<124?[0,.9]:[0,0],hL:hug?[-.5,.35,.2]:[-.42,y?.85:.5+.2*Math.sin(t*8+i),.15],hR:hug?[.5,.35,.2]:[.42,y?.85:.5-.2*Math.sin(t*8+i),.15],gL:'open',gR:'open',fL:[-.15,.1,.12*Math.sin(t*8+i)],fR:[.15,.1,-.12*Math.sin(t*8+i)]})});V5.fire(n===117?cl1(Math.sin(t*3)-.3):0,t);if(n>=121){wd.position.set(k[0],k[1]-.9,k[2]);wd.rotation.x=-Math.PI/2;wd.go(1,t,1.6,.5)}}
  if(n===125){const o=ex((v-.12)/.2);boss.position.set(-4.15,0,1.5);boss.rotation.y=.55;boss.pose({t,mouth:'gasp',brow:1,browH:.1,open:1,look:[.2,.3],hL:[-.22,.34,.44],hR:[.24,.62,.4],gL:'open',gR:'fist'});at(lu,[-4.15+.36*Math.sin(.55),1.02,1.5+.36*Math.cos(.55)],[.1,.55,0],.8);lu.open(o);al.position.set(-4.15+.3*Math.sin(.55),1.18,1.5+.3*Math.cos(.55));al.go(o,t,cam);V5.vis(0)}
  P(t)},over:t=>{title2d(t,K.title,.1);const a=K.tm(120,.45),b=K.tm(121);if(t>=a&&t<b)holes(t,1.02)}});
