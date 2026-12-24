// 9장. 옆자리 서연 씨 (13.4초). 담백하게, 천천히
import {V,io,ex,mx,W1,VI,kit} from './kit.js';import {office} from './office.js';
const K=await kit('어느날은옆자리서연씨한테써봤어요.저사람요즘이상해말할때얼굴을안봐시계만봐…'),{S,scene,cam,yk,ck,hero,go}=K,{rm,boss,c1,c2,mood}=office(K);
const PRESS=3.3,BACK=10.2,CH=[-.38,1.36,-.98];
const shots=[
 {a:0,cam:v=>{const k=io(v/2.6);return{p:mx([-1.45,1.62,.1],[-.55,1.46,.62],k),q:mx([.2,1.15,-.9],[.3,1.16,-.95],k),f:46-2*k,r:.02}}},
 {a:2.6,cam:v=>({p:[1.5-.1*v,1.33,.28],q:[.88,1.08,-.8],f:46-2*v,r:-.03})},
 {a:4.05,cam:v=>{const k=io(v/1.25);return{p:mx([1.05,1.25,-.05],[-.3,1.36,.12],k),q:mx([.75,1.05,-.75],[-.38,1.33,-.98],k),f:46-1.2*v,r:.04*Math.sin(k*3.14)}}},
 {a:6.3,cam:v=>{const k=io(v/2.1);return{p:[-.2,1.42,-.3+.02*v],q:[.92,1.22,-.86],f:47-3*k,r:-.02}}},
 {a:8.45,cam:v=>({p:[-.34,1.36,-.0-.05*v],q:[-.38,1.35,-.98],f:44-1.6*v,r:0})},
 {a:10.2,cam:v=>{const k=io((v-1.3)/1.7);return{p:mx([1.0,1.3,.42],[.35,1.75,1.75],k),q:mx([.9,1.17,-.95],[.28,1.02,-.95],k),f:45+3*k,r:0}}}];
function world(t,i,v,{fz,tf,on}){const mem=i===3,f=mem?0:fz;S.frz=f;mood(f,CH);boss.visible=false;c2.tint.copy(W1).lerp(VI,f*.8);hero.tint.copy(W1).lerp(VI,f*.5);c1.tint.copy(W1).lerp(VI,t<4.3?f*.6:f*.05);c1.aura(on&&!mem&&t>4.6);
  rm.memo.t!=='이번 달 매출'&&(rm.memo.t='이번 달 매출',rm.graph.redraw());
  c2.pose({t:tf,yaw:.5,look:[.2,-.5],pitch:.12,mouth:'flat',hL:[-.17,.31,.42],hR:[.17,.31,.42],dL:[.1,-.15,1],dR:[-.1,-.15,1]});
  let h={t,look:[.35,-.8],yaw:.28,pitch:.16,mouth:'flat',open:.8,hL:[-.12,.42,.4],hR:[.2,.42,.4],gL:'open',gR:'open',dL:[.5,.5,.5],dR:[-.4,.5,.6]},put=[1.0,.99,-.5],rot=[-.35,-.05,0],s=.72;
  if(i===1||i===2){const k=io((v-.15)/.4);h={...h,yaw:i===2?-.75:.28-1.0*k,pitch:.05,look:i===2?[-.6,.1]:[.35-1.0*k,-.8+.9*k],mouth:'smile',hR:[.19,t>PRESS?.57:.63,.38],gR:'point',dR:[-.25,-1,.2]}}
  if(mem)h={...h,yaw:.35,pitch:.2,look:[.4,-.9],mouth:v>1.1?'smile':'flat',roll:.04};
  if(i===5){const d=io((v-1.25)/.75);h={t,yaw:-.62*io((v-.2)/.5)*(1-io((v-1.2)/.5)),pitch:.04+.16*d,look:[-.4*io((v-.2)/.5)*(1-io((v-1.2)/.5)),-.1-.6*d],mouth:'flat',brow:-.75,browH:.2,open:.85-.12*d,hL:mx([-.12,.42,.4],[-.1,.34,.42],d),hR:mx([.2,.42,.4],[.22,.36,.42],d),gL:'open',gR:'open',dL:[.4,-.1,.9],dR:[-.3,-.1,.9]};put=mx([1.0,.99,-.5],[1.0,.79,-.46],d);rot=[-.35-1.15*d,-.05,0]}
  hero.pose(h);ck.at(scene,put,rot,s);ck.set(t<PRESS+.07?60:t<BACK?Math.max(1,60-Math.floor((t-PRESS)*8)):0);ck.visible=true;
  // 서연 씨
  const base={t:tf,hL:[-.17,.31+.012*Math.sin(tf*18),.42],hR:[.17,.31+.012*Math.sin(tf*18+2),.42],dL:[.1,-.15,1],dR:[-.1,-.15,1],gL:'rest',gR:'rest'};
  c1.visible=!(i===1);let c={...base,look:[0,-.6],pitch:.1,mouth:'flat',open:.9};if(i===2||i===4)c={...base,t,look:[0,0],yaw:.04,mouth:'flat',brow:i===4?-.55:-.15,browH:.1,open:i===4?.82:.95,hL:[-.15,.3,.4],hR:[.15,.3,.4],roll:i===4?.05:0};if(mem)c={...base,t,yaw:1.0,look:[.7,0],mouth:Math.sin(t*13)>0&&v<1.3?'o':'flat',brow:v>1.3?-.6:-.2,hR:[.3,.45,.36],gR:'open',dR:[.2,.7,.6]};if(i===5)c={...base,look:[-.1,-.6],pitch:.12,yaw:-.15,brow:-.35,mouth:'flat'};
  c1.pose(c);
  if(i===1||i===2){yk.draw([[.98,.98,-.62],[.62,1.12,-.42],[.2,1.3,-.38],[-.02,1.42,-.6],[-.12,1.36,-.93]],ex((t-PRESS-.15)/1.2),t,.014,.0075)}if(i===4)yk.draw([[1.1,1.05,-.4],[.5,1.2,-.5],[.1,1.42,-.75],[-.12,1.36,-.93]],1,t,.012,.0075);if(on&&!mem&&t>4.9)yk.wave([-.38,1.36,-1.1],t-4.9,.6);yk.press([1.0,1.2,-.5],t-PRESS)}
go({END:13.4,PRESS,BACK,shots,world,hits:[],lines:[[0,'어느 날은 옆자리 서연 씨한테 써 봤어요.'],[4.05,''],[10.3,'…']],
 thinks:[{a:4.6,b:6.3,s:'저 사람 요즘 이상해.',x:500,y:200,w:920,z:92,p:[-.42,1.68,-.98]},{a:6.32,b:8.45,s:'말할 때 얼굴을 안 봐.',x:560,y:170,w:960,z:90},{a:8.47,b:10.2,s:'시계만 봐.',x:480,y:200,w:600,z:98,p:[-.42,1.68,-.98]}]});
