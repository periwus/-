import {ep,PPL,wear,hall,five,lunch,palm,potato,kitchen,officeB,chop,G3,mx,ex,io,cl1,light,pops,ib,ic,is,M,ink,THREE,aura,talk,title2d,at} from './e2b.js';
const K=await ep('송년회 장기 자랑일등 상품 휴가 일주일!'),{S,scene,cam,hero,L}=K;const H=hall(scene),Q=kitchen(scene,{mode:'dusk'}),O=officeB(scene),d=O.desk([0,0,.6]);d.pc.visible=d.kb.visible=false;const boss=PPL.boss(),gm=PPL.gran({...wear('knit','#2ab0a0','#7ae0d0','#fff')});scene.add(boss,gm);const V5=five(scene,hero),A=V5.A,pm=palm(scene),lu=lunch(scene),ks=chop(scene),po=potato(scene),au=aura(scene,[0,0,0],1.1),kn=G3(scene);ib(.03,.09,.26,'#dfe6ff',kn);ib(.035,.05,.14,'#ff8a1a',kn,[0,.02,.2]);
const bx=G3(scene);ib(.9,.06,.66,'#8a4a2a',bx,[0,.03,0]);for(const s of[-1,1]){ib(.9,.2,.04,'#c0703a',bx,[0,.1,s*.33]);ib(.04,.2,.66,'#c0703a',bx,[s*.45,.1,0])}const ps=[...Array(12)].map((_,i)=>{const q=potato(bx,.98);q.position.set(-.3+.2*(i%4),.15,-.2+.2*(i/4|0));q.rotation.set(0,i*1.3,.2);return q});
const fg=G3(scene);ink(new THREE.CapsuleGeometry(.075,.55,8,22),M('#ffffff'),fg,[0,.36,0]);ic(.12,.13,.2,'#ffffff',fg,[0,.85,0]);ic(.15,.2,.6,'#33327a',fg,[0,1.2,0]);
const P=pops(K,scene,{});const G=2.4,s0=.16,BZ=2.0,PZ=3.45;
const sit=(c,t,f)=>A.forEach((g,i)=>{g.visible=true;g.scale.setScalar(s0);g.position.set(c[0]+(2-i)*.135,c[1],c[2]+(i%2?.06:-.05));g.rotation.set(0,Math.PI,0);g.pose({t:t+i*.7,...f(i)})});
const A1=(v,u)=>({p:mx([.3,3.42,2.55],[.15,3.36,2.65],u),q:[0,3.06,3.45],f:38}),B1=(v,u)=>({p:mx([.4,3.52,5.45],[.2,3.5,5.1],u),q:[0,3.36,2.4],f:46});
K.play({shots:[
 {n:133,cam:A1},{n:134,cam:B1},
 {n:135,cam:(v,u)=>({p:mx([-1.4,1.6,2.7],[-.8,1.4,2.1],io(u)),q:mx([0,1.2,0],[.05,1.15,.1],io(u)),f:44})},
 {n:136,cam:(v,u)=>({p:mx([.55,1.65,1.55],[.25,1.5,1.35],io(u)),q:[0,.78,.6],f:44})},
 {n:137,cam:(v,u)=>({p:mx([-1.5,1.6,4.0],[-.9,1.5,3.2],io(u)),q:[0,1.05,.2],f:44})},
 {n:138,cam:(v,u)=>({p:mx([.6,1.45,1.9],[.35,1.45,1.55],u),q:[.03,1.38,.1],f:42})},
 {n:139,cam:(v,u)=>({p:mx([.12,3.2,2.75],[.05,3.18,2.85],u),q:[0,3.12,3.45],f:32})},
 {n:140,cam:(v,u)=>({p:mx([.1,3.52,5.4],[-.1,3.5,5.0],io(u)),q:[0,3.38,2.4],f:46})}],
 world:(t,s,v)=>{const n=s.n,k=n===135,o=n>=136&&n<=138,h=!k&&!o;H.visible=h;Q.visible=k;O.visible=o;O.nt.visible=n===136;[pm,lu,ks,po,kn,bx,fg].forEach(q=>q.visible=false);gm.visible=k;boss.visible=n===134||n===137||n===138||n===140;au.go(0,t);V5.free();V5.fire(0,t);V5.vis(0);H.go(t,.1);H.cr.forEach(c=>c.visible=false);boss.scale.setScalar(1);boss.rotation.y=0;
  light(L,h?[0,2.9,3]:[0,.8,.4],h?[2,6,3]:[3,6,5],3.2);L.freeze(h?.18:.12,[0,4,0],[0,0,0],{sun:3.0,env:.55});let b={t,look:[0,0],mouth:'flat'};
  if(h){const y=2.86+.02*Math.sin(t*1.4),c=[0,y+.04,PZ];at(pm,[0,y,PZ],[0,.9,0],1.05);boss.scale.setScalar(G);boss.position.set(0,0,BZ);const cr=n===139;const sk=n===140?Math.sin(v*2.6):0;sit(c,t,i=>({look:n===139?[0,.35]:[0,.6],pitch:n>=139?-.08:-.12,mouth:(n===133||n===139)&&talk(t)?(i===2?'o':'flat'):n===140?'smile':'wavy',brow:-.9,browH:.6,wet:n===133?.4:1,tear:cr?1:0,open:n===140&&v>1.4?.05:1,blush:n===140?.7:0,roll:n===140&&i===2?.12*sk:0,hL:cr?[-.1,.42,.36]:[-.3,.06,.12],hR:cr?[.1,.42,.36]:[.3,.06,.12]}));b={...b,pitch:.22,look:[0,-.55],mouth:n===134?(talk(t)&&v<1.6?'o':'smile'):talk(t)&&v<3.4?'o':'smile',brow:-.7,browH:.4,wet:n===140?.6:.2,open:.85,hL:[-.3,.1,.1],hR:[.32,.3,.35]};if(n===140)at(fg,[.015*sk+.0,y+.04+1.83*s0+.01,PZ-.05],[-.25,0,-.75+.12*sk],1)}
  if(k){const sh=.012*Math.sin(t*37)+.008*Math.sin(t*23);gm.position.set(0,0,0);gm.pose({t,look:[0,-.6],pitch:.12,lean:.12,mouth:'wavy',brow:-.8,browH:.4,open:.7,hL:[-.12,.12,.46],hR:[.14+sh,.24+sh,.46],gL:'open',gR:'fist'});at(kn,[.1+sh,.93+sh,.62],[0,.15,sh*4],1);at(po,[-.1,.82,.62],[0,.4,0],1)}
  if(n===136){at(bx,[0,.69,.6],[0,.1,0],1);const c=Math.min(11,Math.floor(v/(K.line(136).v*.95)*12));ps.forEach((q,i)=>{q.visible=i>=c;q.position.y=.15+(i===c?.12*io(((v/(K.line(136).v*.95)*12)%1)*1.2):0)})}
  if(n===137||n===138){boss.position.set(0,0,-.05)}
  if(n===137){const cl=v>1.5;at(lu,[0,.69,.62],[0,0,0],1);lu.open(cl?1-ex((v-1.5)/.2):1);b={...b,look:[cl?.5*Math.sin(v*2):0,cl?0:-.7],mouth:'flat',brow:cl?.6:-.4,browH:.2,hL:[-.24,.1,.48],hR:[.24,.1,.48],gL:'open',gR:'open',lean:.1}}
  if(n===138){const y=1.3+.01*Math.sin(t*2);at(po,[.3,y,.6],[0,.3,.1],.85);at(ks,[.37,y+.17,.64],[.35,0,.35],.85);au.position.set(.3,y,.5);au.go(.55+.05*Math.sin(t*3),t,cam);b={...b,look:[.25,-.5],pitch:.05,mouth:'smile',brow:-.8,browH:.4,wet:.8,hR:[.4,.74,.44],gR:'fist',hL:[-.2,.06,.42]}}
  boss.pose(b);P(t)},over:t=>title2d(t,K.title,.1)});
