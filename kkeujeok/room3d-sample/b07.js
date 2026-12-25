import {ep,PPL,officeB,G3,mx,ex,io,cl1,light,pops,lotus,holes,talk,title2d,at,col} from './e2.js';import {cup} from './kit.js';
const K=await ep(''),{S,scene,hero,L}=K;const O=officeB(scene),d=O.desk([0,0,.6]);d.pc.visible=d.kb.visible=false;const kim=PPL.kim(),boss=PPL.boss();scene.add(kim,boss);const lo=lotus(scene),cs=[...Array(10)].map((_,i)=>{const c=cup(scene,['#ffffff','#ffe9b0','#ffd1ec'][i%3],{lid:['#ff2f5e','#7a4ae6','#00c2ff'][i%3]});c.scale.setScalar(1.15);return c});const pop=k=>k<=0?0:k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
const P=pops(K,scene,{46:{p:[0,1.78,.9],s:.34,f:.45,e:1.7,j:.08},48:{free:1,p:[-.95,2.1,-.1],s:.26,c:'#ff4fa3',f:.75,e:2,sh:.014},49:{p:[.0,1.9,.2],s:.26,c:'#ff4fa3',f:.7,e:1.6}});
const HP=[-.62,0,.45],KP=[.62,0,.45];
K.play({shots:[
 {n:44,cam:(v,u)=>({p:mx([-.5,1.5,2.6],[-.15,1.5,2.4],u),q:[.25,1.4,.3],f:46})},
 {n:45,cam:(v,u)=>({p:mx([.7,1.5,1.9],[.35,1.5,1.7],io(u)),q:[-.5,1.42,.4],f:44})},
 {n:45,f:.55,cam:(v,u)=>({p:[-.55,1.5,.75],q:[.62,1.38,.42],f:52})},
 {n:46,cam:(v,u)=>{const k=ex(v/.6);return{p:mx([-.4,1.35,1.9],[0,1.65,3.0],k),q:mx([-.5,1.4,.4],[0,1.35,.4],k),f:50}}},
 {n:47,cam:(v,u)=>({p:mx([.1,1.5,1.9],[.3,1.5,1.55],u),q:[.62,1.44,.4],f:44})},
 {n:48,cam:(v,u)=>({p:mx([-1.35,1.5,2.05],[-1.1,1.5,1.75],u),q:[-.55,1.42,.4],f:44})},
 {n:48,f:.55,cam:(v,u)=>({p:[-.62,1.5,1.35],q:[-.62,1.5,-.6],f:40})},
 {n:49,cam:(v,u)=>({p:mx([.05,1.35,2.6],[.05,1.4,2.3],io(u)),q:[.0,1.42,-.2],f:50})},
 {n:50,cam:(v,u)=>({p:mx([.4,1.5,2.3],[.1,1.5,1.6],io(u)),q:[0,1.45,.0],f:46})}],
 hits:[[46,0,.1,.015],[49,0,0,.03]],
 world:(t,s,v)=>{const n=s.n,N=n===50;light(L,[0,.8,.3],[3,6,5],3.2);if(N)L.freeze(.85,[0,4,0],[0,0,0],{sun:1.1,env:.25});lo.visible=n===45&&!s.f||n===47||n===48&&!s.f;cs.forEach((c,i)=>{const a=n===46?v-.35-i*.09:9;c.visible=n>=46&&a>0;c.position.set(-.55+.122*i*1.0,.69+.6*Math.max(0,1-a/.15),.72+(i%2)*.13);c.rotation.z=N?1.5:0;if(N)c.position.set(-.62+.14*i,.75,.7+(i%3)*.08)});
  hero.visible=kim.visible=!N;let h={t,look:[.5,0],mouth:'smile',brow:-.1,browH:.3,yaw:.35},k={t,look:[-.5,0],yaw:-.35,mouth:'smile',brow:.2,browH:.2};hero.position.set(...HP);kim.position.set(...KP);hero.rotation.y=.35;kim.rotation.y=-.35;
  if(n===44){k={...k,yaw:-.1,look:[-.3,0],mouth:talk(t)?'grin':'smirk',brow:.4,hR:[.26,.62+.1*Math.abs(Math.sin(t*6)),.35],gR:'fist',hL:[-.3,.05,.15]}}
  if(n===45){const a=io((t-K.tm(45,.05))/.6);h={...h,yaw:.2,mouth:'smug',brow:.5,open:.85,wink:v>1.2?.05:1,hR:mx([.3,.0,.1],[.26,.68,.42],a),gR:'fist'};at(lo,mx([-.3,.75,.6],[-.40,1.52,.86],a),[0,.5,0],.62);if(s.f){k={...k,mouth:'gasp',open:1,brow:.8,hL:[-.1,.6,.4],gL:'open',dL:[0,1,.2],look:[-.2,0]}}}
  if(n===46){h={...h,yaw:0,look:[0,0],mouth:'grin',brow:.3,open:1,rise:.05*Math.abs(Math.sin(t*8)),hL:[-.34,.9+.04*Math.sin(t*12),.1],hR:[.34,.9-.04*Math.sin(t*12),.1],gL:'two',gR:'two'};k={...k,yaw:0,look:[-.1,-.8],mouth:'wavy',brow:-.9,browH:.6,sweat:1,lean:.12}}
  if(n===47){k={...k,yaw:-.3,mouth:talk(t)&&v<1.8?'o':'flat',open:.55,lid:.4,brow:.7,look:[-.7,-.1],lean:.18,hR:[.1,.5,.42],gR:'point',dR:[-1,.1,.3]};at(lo,[-.15,1.2,.85],[0,-.4,0],.6);h={...h,hR:[.3,.45,.42],mouth:'wavy',sweat:1}}
  if(n===48){const a=1;h={...h,yaw:-.3,look:[-.2,0],mouth:v>1.7?'gasp':'flat',brow:v>1.7?-1:0,browH:.5,open:1,sweat:v>1.7?1:0,hR:[.05,.7,.46],gR:'fist'};at(lo,[-.7,1.52,.92],[0,-.45,0],.66);if(s.f)hero.visible=false}
  if(n===49){h={...h,yaw:0,look:[0,0],mouth:'seal',brow:-1,browH:.8,sweat:1,open:1};k={...k,yaw:0,look:[0,0],mouth:'seal',brow:-1,browH:.8,sweat:1};hero.rotation.y=kim.rotation.y=0}
  boss.visible=n>=48;const bk=n===49;boss.position.set(...(N?[0,0,.05]:n===48?[-.62,0,-.75]:[0,0,-.35]));boss.pose(N?{t,open:1,browH:1,brow:-.6,look:[.12*Math.sin(t*23),.05*Math.sin(t*31)],mouth:'seal',sq:.01*Math.sin(t*40),hL:[-.26,.1,.36],hR:[.26,.1,.36],sway:0}:{t,look:n===49?[0,-.7]:[0,0],brow:1,browH:-.3,open:.6,lid:.6,mouth:bk&&talk(t)&&v<1.8?'o':'flat',hL:[-.1,.26,.3],hR:[.12,.3,.32],gL:'fist',gR:'fist',rise:bk?.12:0});hero.pose(h);kim.pose(k);O.nt.visible=N;lo.visible=lo.visible&&!s.f;P(t)},
 over:t=>{title2d(t,K.title,.1);const a=K.tm(45,.55),b=K.tm(46,0),c=K.tm(48,.55),d2=K.tm(49,0);if(t>=a&&t<b||t>=c&&t<d2)holes(t,1.02)}});
