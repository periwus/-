import {ep,PPL,hall,mic,G3,mx,ex,io,cl1,light,pops,ib,ic,is,pic,T,INK,conf,aura,talk,title2d,at} from './e2b.js';
const K=await ep('송년회 장기 자랑일등 상품 휴가 일주일!휴가증'),{S,scene,cam,hero,L}=K;const H=hall(scene),mc=PPL.mc(),seo=PPL.seo(),boss=PPL.boss(),kim=PPL.kim(),mom=PPL.mom();scene.add(mc,seo,boss,kim,mom);const mi=mic(scene),cf=conf(scene,120,[3.4,3,1.8]),au=aura(scene,[.5,2.0,-1.2],3),en=G3(scene);ib(.44,.27,.02,'#ffe600',en);pic(en,.4,.23,[0,0,.012],[0,0,0],(g,w,h)=>{g.fillStyle='#fff6c0';g.fillRect(0,0,w,h);T(g,'휴가 일주일',w/2,h*.53,h*.36,'#ff2f5e','Black Han Sans')});
const pl=[0,1].map(i=>{const g=G3(scene);ic(.012,.012,.6,'#ffe600',g,[0,.3,0]);const d=G3(g,[0,.6,0]);ic(.2,.09,.05,i?'#00c2ff':'#ff2f5e',d,[0,.03,0]);is(.05,'#ffe600',d,[.1,.06,0],[1,.4,1]);g.d=d;return g});
const P=pops(K,scene,{153:{p:[.3,1.96,2.6],s:.22,f:.35,e:1.8},156:{p:[.2,2.35,-.3],s:.3,c:'#00d5ff',f:.5,e:2.6}});
K.play({shots:[
 {n:152,cam:(v,u)=>{const k=ex((v-K.line(152).v*.5)/.4);return{p:mx([-.9,1.9,1.9],[.5,1.9,3.0],k),q:mx([-.75,1.9,-.4],[.2,1.85,-.5],k),f:46}}},
 {n:153,cam:(v,u)=>({p:mx([-.4,1.5,4.9],[-.1,1.5,4.6],u),q:[-.2,1.4,2.6],f:46})},
 {n:154,cam:(v,u)=>({p:mx([-1.0,1.95,2.6],[-.5,1.95,2.2],io(u)),q:[.0,1.8,-.4],f:46})},
 {n:155,cam:(v,u)=>({p:mx([.3,1.95,1.5],[.15,1.95,1.2],u),q:[-.5,1.92,-.4],f:42})},
 {n:156,cam:(v,u)=>({p:mx([1.3,1.95,2.3],[1.6,1.95,1.9],io(u)),q:[.55,1.85,-.4],f:44})}],
 world:(t,s,v)=>{const n=s.n;H.go(t,1);H.cr.forEach(c=>c.visible=false);cf.go(n<=153?t:0,[0,.6,n===153?1.8:.2]);light(L,n===153?[0,.8,2.6]:[0,1.4,-.3],[3,6,5],3.6);mc.visible=n===152;seo.visible=n!==153;boss.visible=n>=154;hero.visible=kim.visible=mom.visible=n===153;pl.forEach(q=>q.visible=n===152);en.visible=n>=154;const hi=t>K.tm(152,.5);au.go(n===152&&hi?.9:0,t,cam);
  if(n===152){mc.position.set(-.8,.5,-.5);mc.rotation.y=.2;mc.pose({t,mouth:talk(t)?'gasp':'grin',open:1,browH:.7,look:hi?[.8,0]:[0,0],yaw:hi?.4:0,hL:[-.12,.56,.42],gL:'fist',hR:hi?[.55,.6,.2]:[.3,.7,.3],gR:hi?'open':'point',dR:hi?[1,.2,.2]:[0,1,.1],rise:.04*Math.abs(Math.sin(t*7))});at(mi,[-.8-.12*Math.cos(.2)+.42*Math.sin(.2),1.86,-.5+.12*Math.sin(.2)+.52*Math.cos(.2)],[.5,0,0],1);
   seo.position.set(.6,.5,-.5);seo.rotation.y=0;const bw=hi?.35*Math.max(0,Math.sin((v-1.6)*2.2)):0;seo.pose({t,mouth:'grin',open:1,blush:.8,lean:bw*.6,pitch:bw*.4,hL:[-.42,.75,.15],hR:[.42,.75,.15],gL:'fist',gR:'fist'});pl.forEach((g,i)=>{g.position.set(.6+(i?.45:-.45),1.93,-.33);g.rotation.z=.05*Math.sin(t*5+i);g.d.rotation.set(.12*Math.sin(t*11+i),t*15,0,'YXZ')})}
  mi.visible=n===152;
  if(n===153){const c=.07+.1*Math.abs(Math.sin(t*10));[[hero,-.2,0,1],[kim,-1.0,1,0],[mom,.62,2,0]].forEach(([g,x,i,f])=>{g.position.set(x,0,2.6);g.rotation.y=0;g.pose({t:t+i,mouth:f?(talk(t)?'grin':'smile'):'grin',look:[0,.2],brow:f?-.4:-.2,browH:.4,blush:.4,open:i===2?.05:1,hL:[-c,.4,.42],hR:[c,.4,.42],gL:'open',gR:'open',dL:[.1,1,.1],dR:[-.1,1,.1],rise:.02*Math.abs(Math.sin(t*10+i))})})}
  if(n>=154){const a=io(v/.8);seo.position.set(-.5,.5,-.4);seo.rotation.y=n===155?.55:1.0;boss.position.set(.55,.5,-.4);boss.rotation.y=n===156?1.35:-1.0;
   seo.pose({t,mouth:n===155&&talk(t)&&v<1.8?'o':'smile',open:n===155&&v>1.6?.05:1,blush:.7,look:[.2,0],brow:-.3,browH:.4,hR:n===154?mx([.2,.2,.3],[.06,.45,.5],a):[.1,.3,.34],hL:n===154?mx([-.2,.2,.3],[-.06,.45,.5],a):[-.1,.3,.34],gL:'open',gR:'open'});
   const w=.03*Math.sin(t*9);boss.pose(n===156?{t,mouth:'wavy',brow:-1,browH:.6,open:.05,tear:1,pitch:.1,hR:[.13+w,.72,.36],gR:'fist',hL:[-.18,.28,.34],gL:'fist'}:{t,mouth:'o',brow:-.8,browH:.8,open:1,look:[0,-.3],wet:n===155?1:.4,hL:[-.12,.35,.4],hR:[.12,.35,.4],gL:'open',gR:'open'});
   if(n===154)at(en,[-.5+.55*Math.sin(1.0)*a+.05,1.72,-.4+.55*Math.cos(1.0)*a],[-.3,.5,.05],1);else if(n===155)en.visible=false;else at(en,[.55+.36*Math.sin(1.35)-.0,1.5,-.4+.36*Math.cos(1.35)+.2],[-.2,.9,.1],.85)}
  P(t)},over:t=>title2d(t,K.title,.1)});
