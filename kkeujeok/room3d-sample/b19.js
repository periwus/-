import {ep,PPL,hall,five,ladle,palm,tub,poof,smoke,G3,mx,ex,io,cl1,light,pops,ib,ic,is,aura,talk,title2d,at,conf} from './e2b.js';
const K=await ep('송년회 장기 자랑일등 상품 휴가 일주일!'),{S,scene,cam,hero,L}=K;const H=hall(scene),boss=PPL.boss(),mom=PPL.mom();scene.add(boss,mom);const V5=five(scene,hero),A=V5.A,pm=palm(scene),la=ladle(scene),fk=G3(scene),pf=poof(scene),pf2=poof(scene),sp=tub(scene,3),au=aura(scene,[0,0,0],1.4),al=aura(scene,[4.8,1.4,2.2],3.2);ic(.075,.075,.3,'#00a8d8',fk,[0,.15,0]);ic(.078,.078,.05,'#ffe600',fk,[0,.18,0]);ic(.055,.06,.08,'#ff4fa3',fk,[0,.34,0]);
const P=pops(K,scene,{141:{p:[3.6,2.45,2.9],s:.42,c:'#ff2f5e',f:.02,e:1.5,sh:.02},147:{near:.6,p:[1.98,2.15,3.4],s:.3,f:.05,e:1.5}});
const G=2.4,s0=.16,DR=[4.35,0,2.2],PL=[2.6,1.36,3.3];const BP=[1.35,0,1.6];
const sit=(c,t,ry,f)=>A.forEach((g,i)=>{const x=(i-2)*.135,z=i%2?-.06:.05,C=Math.cos(ry),q=Math.sin(ry);g.visible=true;g.scale.setScalar(s0);g.position.set(c[0]+x*C+z*q,c[1],c[2]-x*q+z*C);g.rotation.set(0,ry,0);g.pose({t:t+i*.7,...f(i)})});
K.play({shots:[
 {n:141,cam:(v,u)=>{const k=ex(v/.35);return{p:mx([1.2,1.8,3.6],[2.2,1.6,3.1],k),q:[4.9,1.35,2.2],f:46}}},
 {n:142,cam:(v,u)=>({p:mx([3.0,.7,3.1],[2.75,1.2,2.9],io(u)),q:[4.35,1.3,2.2],f:48})},
 {n:143,cam:(v,u)=>({p:mx([1.55,3.12,3.55],[1.5,3.1,3.45],u),q:[.6,3.0,2.8],f:42})},
 {n:144,cam:(v,u)=>({p:mx([3.2,1.45,3.4],[3.3,1.45,3.1],u),q:[4.3,1.42,2.2],f:42})},
 {n:145,cam:(v,u)=>({p:mx([2.45,1.95,4.9],[2.7,1.8,4.7],u),q:[2.95,1.45,3.2],f:40})},
 {n:146,cam:(v,u)=>({p:mx([2.6,1.75,4.4],[2.6,1.7,4.2],u),q:[2.6,1.48,3.3],f:36})},
 {n:147,cam:(v,u)=>({p:mx([2.3,1.5,5.4],[2.4,1.45,5.2],u),q:[2.6,1.2,3.3],f:44})},
 {n:148,cam:(v,u)=>({p:mx([2.6,1.3,7.4],[1.8,1.4,5.6],io(u*1.2)),q:mx([1.5,2.4,1.6],[1.35,1.15,1.6],io(u*1.2)),f:50})},
 {n:149,cam:(v,u)=>({p:mx([3.6,1.45,4.9],[3.45,1.45,4.6],u),q:[2.62,1.4,3.3],f:42})},
 {n:150,cam:(v,u)=>({p:mx([2.6,1.45,4.9],[2.75,1.45,4.5],u),q:[3.5,1.4,3.1],f:42})},
 {n:151,cam:(v,u)=>({p:mx([3.0,1.5,4.9],[3.05,1.4,4.4],io(u)),q:[3.05,1.2,3.2],f:44})}],
 hits:[[141,0,.05,.04],[147,0,.05,.02]],
 world:(t,s,v)=>{const n=s.n;H.go(t,.1);H.cr.forEach(c=>c.visible=false);V5.free();V5.fire(0,t);V5.vis(0);[pm,la,fk,sp].forEach(q=>q.visible=false);au.go(0,t);al.go(0,t);pf.go(-1);pf2.go(-1);const od=n===141?ex((v-.02)/.18):1;H.door.h.rotation.y=-1.9*od;
  const D=n<145;light(L,D&&n!==143?[4,1,2.4]:n===143?[1,2.6,3]:n===148?[1.4,1.4,2]:[2.8,1,3.2],[2,6,5],n===148?4.6:3.2);
  mom.visible=n!==143&&n!==148;boss.visible=n===143||n===145||n===148||n>=149;boss.scale.setScalar(G);boss.position.set(...BP);boss.rotation.y=.5;let b={t,look:[.5,-.5],pitch:.2,mouth:'o',browH:.6,open:1},m={t,look:[0,0],mouth:'flat'};
  const dir=D?-Math.PI/2+.55:-.35;mom.position.set(...(D?DR:[3.55,0,3.05]));mom.rotation.y=D?dir:n===145?-1.0:n===149?-1.1:n===150?-.55:-.5;
  const loc=(x,y,z)=>{const a=mom.rotation.y;return[mom.position.x+x*Math.cos(a)+z*Math.sin(a),y,mom.position.z-x*Math.sin(a)+z*Math.cos(a)]};
  if(n===141||n===142||n===144){const w=n===144;m={...m,mouth:w||n===141?(talk(t)?'gasp':'flat'):'flat',brow:1,browH:.1,open:.85,look:w?[0,.4]:[0,.2],hL:[-.34,w?.3:.55,.32],hR:[.3,.12,.34],gL:'fist',gR:'fist',rise:n===141?.04*Math.exp(-v*5):0,lean:w?.08:0};at(la,loc(-.34,w?1.0:1.24,.36),[0,dir,.25],1);at(fk,loc(.3,.78,.4),[0,dir,0],1);if(n!==144){al.go((n===141?od:1)*(.85+.05*Math.sin(t*2)),t,cam)}}
  if(n===143){const y=2.86;at(pm,[.6,y,2.8],[0,.9,0],1.05);boss.position.set(-.1,0,1.2);sit([.6,y+.04,2.8],t,1.1,i=>({mouth:talk(t+i*.02)?'gasp':'o',open:1,browH:.9,brow:-.5,look:[0,-.2],hL:[-.4,.55,.15],hR:[.4,.55,.15],gL:'open',gR:'open'}))}
  if(n===145||n===146){const y=PL[1]-.04;at(pm,[PL[0],y,PL[2]],[0,2.4,0],1.05);const e=n===145,j=Math.min(4,Math.floor(v/(K.line(145).v+.2)*5));const mg=n===146?io((t-K.tm(146,.55))/.6):0;sit(PL,t,0,i=>({mouth:e?(i===j?'gasp':i<j?'smile':'o'):'smile',open:e&&i!==j?1:.05,blush:i<j||!e?.8:0,look:e?[.7,.5]:[0,0],hL:[-.12,.3,.32],hR:[.12,.3,.32]}));if(mg>0)A.forEach((g,i)=>g.position.lerp({x:PL[0],y:PL[1]+.05*mg,z:PL[2]},mg));if(n===146){au.position.set(PL[0],PL[1]+.15,PL[2]-.2);au.go(mg,t,cam)}
   if(e){const x=PL[0]+(j-2)*.135;m={...m,look:[-.2,-.5],mouth:talk(t)&&v<2?'o':'smile',brow:-.2,lean:.12,hR:undefined,hL:[-.12,.62,.5],gL:'fist',hR:[.28,.12,.34],gR:'fist'};at(la,[x+.12,PL[1]+.17,PL[2]+.02],[0,0,-.95],.95);at(fk,loc(.3,.78,.4),[0,0,0],1)}else mom.visible=false}
  const one=n>=147;if(one){V5.vis(1);hero.scale.setScalar(1);hero.position.set(2.6,0,3.3);hero.rotation.set(0,n===149||n===151?.7:0,0);let h={t,look:[0,0],mouth:'smile'};if(n===147){pf.go(v,[2.6,.9,3.2],.8);hero.scale.setScalar(Math.max(.05,ex((v-.02)/.16)));h={...h,mouth:v<1.6?'o':'grin',open:1,browH:.7,look:v>1?[0,-.7]:[0,0],hL:[-.3,.35,.3],hR:[.3,.35,.3],gL:'open',gR:'open'};m={...m,mouth:'smile',look:[-.4,0]};mom.rotation.y=-1.0;boss.visible=false}
   if(n===149)h={...h,mouth:talk(t)&&v<2.4?'o':'flat',brow:.3,browH:.4,look:[.5,0],yaw:.15,hR:[.12,.5,.42],gR:'fist',dR:[.3,1,.1]};if(n===149)m={...m,look:[-.3,0]};
   if(n===150){hero.rotation.y=1.3;m={...m,mouth:talk(t)&&v<2.6?'o':'smile',brow:-.2,browH:.5,open:.9,look:[-.1,0],hR:[.34+.04*Math.sin(t*8),.55,.3],gR:'open',hL:[-.28,.05,.2]};h.look=[.3,0]}
   if(n===151){hero.rotation.y=.35;h={...h,look:[.4,-.6],mouth:'smile',wet:.8,brow:-.6,browH:.5,hL:[-.12,.34,.44],hR:[.22,.34,.44],gL:'open',gR:'open'};mom.rotation.y=-.75;m={...m,mouth:'smile',open:.05,blush:.6};const q=[2.6+.05+.46*Math.sin(.35),1.0,3.3+.46*Math.cos(.35)];at(sp,q,[0,.35,0],.75);sp.lid.visible=false;au.position.set(q[0],q[1]+.12,q[2]-.12);au.go(.75+.08*Math.sin(t*2.2),t,cam)}
   if(n!==148)hero.pose(h);if(n>=149){boss.scale.setScalar(1);boss.visible=n===149;boss.position.set(.9,0,1.6);b={t,look:[.4,0],mouth:'smile'}}}
  if(n===148){V5.vis(0);const k=io((v-.25)/1.5);boss.scale.setScalar(G+(1-G)*k);boss.position.set(...BP);boss.rotation.y=.2;b={t,look:[0,k>.95?-.6:0],mouth:k<1?'o':'flat',brow:-.4,browH:.6,sq:-.03*Math.sin(v*18)*(1-k),hL:[-.4,.4-.3*k,.2],hR:[.4,.4-.3*k,.2],gL:'open',gR:'open'}}
  mom.pose(m);boss.pose(b);P(t)},over:t=>title2d(t,K.title,.1)});
