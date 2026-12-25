import {ep,PPL,officeB,lunch,tub,potato,chop,aura,G3,mx,ex,io,cl1,light,pops,ib,is,pic,cityDraw,std,basic,NC,put,THREE,talk,title2d,at,chair,town} from './e2b.js';import {cat} from './cat.js';
const K=await ep(''),{S,scene,cam,hero,L}=K;const O=officeB(scene),d=O.desk([-.0,0,.65]);d.pc.visible=d.kb.visible=false;ib(.9,.06,.7,'#fff',d,[1.1,.66,0]);ib(.9,.06,.7,'#fff',d,[-1.1,.66,0]);const boss=PPL.boss();scene.add(boss);const lu=lunch(scene),tb=tub(scene,7),po=potato(scene),ks=chop(scene),au=aura(scene,[.55,1.5,-.5],3);tb.lid.visible=false;
// 진짜로 뚫린 창문: 고양이가 바깥을 지나간다
const W=G3(scene,[0,0,-40]);const sk=pic(W,9,5,[0,2.2,-3],[0,0,0],cityDraw('day'),{px:2048});const wm=std('#8fc4ff'),bw=(w,h,x,y)=>put(new THREE.BoxGeometry(w,h,.2),wm,W,[x,y,0],[0,0,0]);bw(3,5,-2.9,2);bw(3,5,2.9,2);bw(3,1.1,0,.45);bw(3,1.6,0,3.6);for(const[w,h,x,y]of[[2.95,.12,0,1.0],[2.95,.12,0,2.8],[.12,1.9,-1.42,1.9],[.12,1.9,1.42,1.9],[.07,1.8,0,1.9]])ib(w,h,.28,'#ffffff',W,[x,y,.03]);const kt=cat();W.add(kt);
const P=pops(K,scene,{163:{p:[1.45,2.1,.3],s:.32,f:.5,e:1.8},168:{p:[.75,2.45,-39.6],s:.26,c:'#ffb300',f:.75,e:2.4}});const HX=-.6,BX=.55;
K.play({shots:[
 {n:160,cam:(v,u)=>({p:mx([-1.2,1.6,3.6],[-.2,1.5,3.0],io(u)),q:[0,1.2,.2],f:48})},
 {n:161,cam:(v,u)=>({p:mx([1.15,1.5,2.0],[.95,1.5,1.7],u),q:[BX,1.38,.1],f:42})},
 {n:162,cam:(v,u)=>({p:mx([.85,1.5,1.55],[.75,1.5,1.35],u),q:[BX,1.45,.05],f:40})},
 {n:163,cam:(v,u)=>({p:mx([.1,1.4,2.7],[.0,1.3,3.1],ex(v/.5)),q:[.0,1.4,.1],f:50})},
 {n:164,cam:(v,u)=>({p:mx([-.2,1.5,1.9],[-.35,1.5,1.6],u),q:[HX,1.45,.05],f:42})},
 {n:165,cam:(v,u)=>({p:mx([0,1.5,2.4],[.0,1.7,3.6],io(u)),q:mx([0,1.4,.1],[0,1.35,0],io(u)),f:48})},
 {n:166,cam:(v,u)=>({p:mx([-.5,1.5,2.2],[HX,1.47,1.6],io(u)),q:[HX,1.43,.05],f:42})},
 {n:167,cam:(v,u)=>({p:mx([-.35,1.45,1.8],[HX+.05,1.45,1.25],io((v-1.8)/2)),q:[HX,1.45,.05],f:42})},
 {n:168,cam:(v,u)=>({p:mx([.2,1.6,-36.3],[.1,1.7,-36.6],io(u)),q:[0,1.8,-40],f:44})}],
 world:(t,s,v)=>{const n=s.n,w=n===168;W.visible=w;O.visible=!w;boss.visible=!w;light(L,w?[0,1.6,-39]:[0,.9,.3],[3,6,5],w?4:3.2);[lu,tb].forEach(q=>q.visible=!w);ks.visible=po.visible=false;const gr=n<163?1:1+.22*(n===163?ex((v-K.line(163).v*.5)/.4):1);boss.scale.setScalar(gr);boss.position.set(BX,0,-.02);hero.position.set(HX,0,-.02);hero.rotation.set(0,0,0);at(lu,[HX,.69,.74],[0,0,0],1);lu.open(1.52);at(tb,[BX,.69,.62],[0,0,0],1);if(w)lu.visible=tb.visible=false;
  let b={t,look:[0,-.4],mouth:'smile',brow:-.4,browH:.3,blush:.3,hL:[-.2,.06,.42],hR:[.2,.06,.42]},h={t,look:[.5,0],mouth:'smile',hL:[-.2,.06,.42],hR:[.2,.06,.42]};
  if(n===160){b.look=[-.3,-.5];h.yaw=.2;h.hR=[.2,.3+.08*Math.abs(Math.sin(t*3)),.42];h.gR='fist'}
  if(n===161){const e=v>.9;b={...b,look:[0,-.2],mouth:e?(talk(t)?'o':'flat'):'gasp',open:e?.05:.9,brow:.1,hR:e?[.2,.2,.42]:[.1,.7,.42],gR:'fist'};if(!e){at(po,[BX+.03,1.36,.44],[0,.4,0],.8);at(ks,[BX+.1,1.53,.5],[.4,0,.35],.85)}}
  if(n===162)b={...b,look:[0,-.1],mouth:talk(t)&&v<1.2?'o':'smile',wet:1,brow:-.9,browH:.5,blush:.6};
  if(n===163){const g=gr>1.02;b={...b,look:[0,0],mouth:g?'o':'smile',open:1,browH:g?.9:.3,sq:g?.03*Math.sin(t*20)*Math.exp(-(v-1)*2):0};h={...h,mouth:g?'gasp':'smile',browH:.7,yaw:.35,look:[.5,.3]}}
  if(n===164)h={...h,mouth:talk(t)?'gasp':'o',open:1,browH:.9,brow:-.4,look:[.5*Math.sin(t*2),.4],hR:[.12,.6,.42],gR:'open',dR:[0,1,.1]};
  if(n===165){h={...h,mouth:'smile',wet:.8,yaw:.2,brow:-.6,browH:.5};b={...b,mouth:'smile',open:.05,blush:.8};au.position.set(BX,1.6,-.6);au.go(.95*io(v/1.5)+.04*Math.sin(t*2),t,cam)}else au.go(0,t);
  if(n===166)h={...h,look:[0,0],mouth:talk(t)&&v<3?'o':'smile',brow:-.3,browH:.5,blush:.5,hR:[.24,.5+.03*Math.sin(t*4),.44],gR:'open',dR:[0,.3,1]};
  if(n===167){const q=v>2.2;h={...h,look:q?[0,0]:[-.5,.5],mouth:q?'seal':'o',open:1,brow:q?-1:-.2,browH:q?.9:.5,sweat:q?1:0,hR:q?[.2,.06,.4]:[.1,.55,.42],gR:q?'rest':'point',dR:[0,1,.1]}}
  if(w){hero.position.set(-.75,0,-38.3);hero.rotation.y=Math.PI-.35;h={...h,look:[0,.2],hL:[-.3,.1,.2],hR:v>K.line(168).v*.3?[.3,.85+.05*Math.sin(t*12),.25]:[.3,.1,.1],gR:'open'};const x=-1.9+1.0*v;kt.position.set(x,1.55+.1*Math.sin(t*2.2),-.7);kt.rotation.set(0,.5,.12*Math.sin(t*1.7));kt.scale.setScalar(1.15);kt.pose({t,eye:'glare',open:.7,look:[.1,-.2],yaw:.2,mouth:v>2.2&&v<3.2?.4:0,swing:1.6})}
  hero.pose(h);boss.pose(b);P(t)},over:t=>title2d(t,K.title,.1)});
