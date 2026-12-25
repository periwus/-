import {ep,PPL,town,dusk,G3,mx,ex,io,cl1,light,pops,omelet,growl,leaves,hearts,run,wind,talk,title2d,at,is} from './e2.js';
const K=await ep('',{bg:'#ff9a7a'}),{S,scene,hero,L}=K;town(scene,'dusk');dusk(L);K.sun={sun:3.4,env:.5};const seo=PPL.seo();scene.add(seo);
const om=[omelet(scene,1),omelet(scene,1)],gr=growl(scene),lv=leaves(scene,190,1.9,.95),ht=hearts(scene),wd=wind(scene);lv.position.set(0,0,0);const fl=[...Array(26)].map((_,i)=>is(.1,['#ff8a1a','#ffc21a','#ff5a2a'][i%3],scene,[0,0,0],[1.2,.3,.85]));
const P=pops(K,scene,{64:{p:[0,2.15,.3],s:.3,c:'#ff4fa3',f:.5,e:2,j:.05},67:{near:.6,p:[1.05,2.3,.4],s:.3,f:.5,e:1.6},73:{p:[.0,7.72,.75],s:.26,c:'#ff4fa3',f:.2,e:1.6},74:{p:[0,8.05,.4],s:.3,c:'#00d5ff',f:.6,e:1.4,sh:.012},75:{p:[0,2.05,.6],s:.38,c:'#ffe600',f:.42,e:1.5}});
const Y=t=>{const a=t-K.tm(67,.3);if(a<0)return 0;const u=io(a/(K.tm(69,0)-K.tm(67,.3)));return 5.6*u+.06*Math.sin(t*1.8)*Math.min(1,a)};
K.play({shots:[
 {n:64,cam:(v,u)=>{const k=io(u);return{p:mx([2.6,1.2,3.6],[.6,1.45,3.0],k),q:mx([0,1.3,0],[0,1.3,0],k),f:48}}},
 {n:65,cam:(v,u)=>({p:mx([-1.0,1.4,1.8],[-.7,1.0,1.3],io(u*1.6)),q:mx([-.4,1.4,0],[-.3,.85,.2],io(u*1.6)),f:46})},
 {n:66,cam:(v,u)=>({p:mx([.5,1.5,1.9],[.25,1.5,1.6],u),q:[-.38,1.42,0],f:44})},
 {n:67,cam:(v,u)=>({p:[.2,.6,2.5],q:[0,.6+Y(K.tm(67)+v),0],f:56,r:.04})},
 {n:68,cam:(v,u,t)=>{const y=Y(t);return{p:[3.0-1.5*u,y+1.9-.5*u,3.6-.3*u],q:[0,y+1.0,0],f:58}}},
 {n:69,cam:(v,u,t)=>({p:mx([1.1,7.2,2.2],[.8,7.15,1.9],u),q:[.2,6.95,0],f:46})},
 {n:70,cam:(v,u)=>({p:[-.55,7.1,1.6],q:[-.38,7.02,0],f:42,r:-.03})},
 {n:71,cam:(v,u)=>({p:mx([.3,7.1,1.6],[.33,7.08,1.35],u),q:[.38,7.02,0],f:40})},
 {n:72,cam:(v,u)=>({p:mx([-.1,7.1,2.2],[-.25,7.05,1.45],io(u)),q:mx([0,6.98,0],[-.35,7.02,0],io(u)),f:44})},
 {n:73,cam:(v,u)=>{const k=ex(v/.3);return{p:mx([-.35,6.9,1.4],[0,7.0,2.7],k),q:mx([-.38,6.5,0],[0,6.9,0],k),f:50}}},
 {n:74,cam:(v,u)=>{const k=ex((v-K.line(74).v*.62)/.3);return{p:mx([0,7.2,2.4],[.6,9.4,1.5],k),q:mx([0,7.0,0],[0,5,0],k),f:50+12*k}}},
 {n:75,cam:(v,u)=>{const k=ex((v-K.line(75).v*.33)/.35);return{p:mx([1.6,1.5,4.2],[1.2,1.3,3.4],k),q:[0,1.0,0],f:54}}},
 {n:76,cam:(v,u)=>({p:mx([.5,1.35,2.6],[.3,1.3,2.2],u),q:[0,1.0,0],f:46})}],
 hits:[[75,.33,0,.05],[73,.15,0,.015]],
 world:(t,s,v)=>{const n=s.n,air=n>=67&&n<=74;let y=air?Y(t):0;const fall=n===74?Math.max(0,v-K.line(74).v*.62):0;y-=fall*fall*5;if(n===75){const a=v-K.line(75).v*.33;y=a<0?-a*12:-.28+.25*Math.exp(-a*6)*Math.abs(Math.sin(a*9))}if(n===76)y=-.3;light(L,[0,y+.8,0],[-5,4,4],3.6);K.L.key&&0;
  const lf=n>=75;lv.visible=lf;om.forEach((o,i)=>{o.visible=n===65&&v>.8;at(o,[-.42+.12*i,.98+.1*ex((v-.8)/.4),.36],[0,.2,0],.9)});gr.go(0);wd.go(0);ht(n===64||n===69?1:0,t,[0,y+1.7,-.1]);
  hero.position.set(-.38,y,0);seo.position.set(.38,y,0);hero.rotation.set(0,.12,0);seo.rotation.set(0,-.12,0);const hold=n>=67&&n<75,f=air&&y>.1,ft=(q,s2)=>f?{fL:[-.13,.05,-.13+.07*Math.sin(t*2.4+q)],fR:[.13,.08,-.13-.07*Math.sin(t*2.4+q)]}:{};
  let h={t,look:[.3,0],mouth:'smile',blush:.6,brow:-.3,browH:.3,...ft(0)},e={t,look:[-.3,0],mouth:'smile',blush:.5,brow:-.3,browH:.3,...ft(2)};if(hold){h.hR=[.33,.42,.16];e.hL=[-.33,.42,.16];h.gR='fist';e.gL='fist';h.hL=[-.5,.5+.05*Math.sin(t*3),.1];e.hR=[.5,.5-.05*Math.sin(t*3),.1];h.gL=e.gR='open'}
  if(n===64){const r=run(t,6,.16);h={...h,...r,yaw:.25};e={...e,...run(t+.5,6,.16),yaw:-.25,mouth:'smile'};h.look=[Math.sin(t*2)>0?.5:-.1,0]}
  if(n===65){h={...h,mouth:v>.8?'smug':'smile',look:v>.8?[0,0]:[0,-.6],brow:.3,hL:[-.02,.18,.36],gL:'open',yaw:-.1};}
  if(n===66){h={...h,blush:1,mouth:talk(t)&&v<2.4?'o':'wavy',look:[.4,-.1],yaw:.35,brow:-.8,browH:.6,sweat:1,hR:mx([.3,.05,.1],[.42,.42,.32],io((v-1)/.6)),gR:'open',dR:[1,.1,.2]};e={...e,look:[-.5,0],yaw:-.3}}
  if(n===67){const a=y>.02;e={...e,mouth:a?'gasp':'o',open:1,brow:-.6,browH:.8,look:[0,a?-.9:0]};h={...h,mouth:'grin'}}
  if(n===68){e={...e,mouth:'gasp',look:[.4*Math.sin(t),-.6],browH:.7,open:1};h={...h,mouth:'grin',look:[.5,0],open:1}}
  if(n===69){e={...e,mouth:talk(t)?'o':'smile',wet:.7,look:v>1?[-.5,0]:[.4,-.2],yaw:v>1?-.35:.2,blush:.8};h={...h,look:[.6,0],yaw:.3}}
  if(n===70)h={...h,mouth:talk(t)&&v<1.1?'o':'smirk',brow:.5,open:.8,look:[.2,0],yaw:.2,browH:.2};
  if(n===71)e={...e,mouth:'flat',open:1,brow:0,browH:.5,look:[-.3,0],yaw:-.15,blush:.2};
  if(n===72){h={...h,mouth:talk(t)&&v>1.5?'o':'wavy',open:v<.9?.05:1,brow:-.8,browH:.6,blush:1,sweat:1,look:[.4,.1],yaw:.25,sq:-.02};e={...e,look:[-.5,0],yaw:-.3,browH:.5,mouth:'smile'}}
  if(n===73){gr.position.set(-.38,y+.95,.42);gr.go(v<2?v+.01:0,.8);h={...h,mouth:'seal',open:1,look:[0,-.6],brow:-1,browH:.8};e={...e,mouth:'o',look:[-.5,-.5],browH:.6}}
  if(n===74){const d=fall>0;h={...h,mouth:d?'gasp':'flat',look:[0,d?-.9:0],brow:-1,browH:.8,open:1};e={...e,mouth:d?'gasp':'flat',look:[0,d?-.9:0],brow:-1,browH:.8,open:1};if(!d&&v>.9){h.look=e.look=[0,-.9]}if(d){h.hL=[-.45,1.0,.1];e.hR=[.45,1.0,.1];wd.position.set(0,y+2.6,0);wd.rotation.x=-Math.PI/2;wd.go(1,t,2,.8)}}
  const a=n===75?v-K.line(75).v*.33:9;fl.forEach((q,i)=>{const g=i*2.4,k=a;q.visible=n===75&&a>0&&a<2.6||n===76;if(n===75)q.position.set(Math.cos(g)*(.6+1.5*k),Math.max(.1,.6+4.2*k*(.7+.5*((i*7)%5)/5)-3.6*k*k),Math.sin(g)*(.5+1.0*k));else q.position.set(Math.sin(g)*1.7,.2+((i*.37-t*.25)%1+1)%1*2.4,Math.cos(g)*1.2-.3);q.rotation.set(t*3+i,t*2+i,i)});
  if(lf){const g=n===75&&a<0;h={...h,fL:undefined,fR:undefined,mouth:g?'gasp':'wavy',open:g?1:.8,brow:-.8,browH:.5,look:n===76?[.5,.1]:[0,0],yaw:n===76?.3:0,hL:g?[-.45,1.0,.1]:[-.4,.4,.35],hR:g?[.45,1.0,.1]:[.36,.4,.35],gL:'open',gR:'open',blush:n===76?1:.3};e={...e,fL:undefined,fR:undefined,mouth:g?'gasp':n===76?(talk(t)?'grin':'smile'):'o',open:n===76&&v<.7?.05:1,look:n===76?[-.5,0]:[0,0],yaw:n===76?-.3:0,hL:g?[-.45,1,.1]:n===76?[-.1,.62,.42]:[-.36,.4,.35],hR:g?[.45,1,.1]:[.4,.4,.35],gR:'open',blush:.8,brow:-.3,browH:.5};if(n===76){fl[0].position.set(-.4,1.56,.05);fl[0].rotation.set(.2,.3,.2);fl[1].position.set(.42,1.60,.02);fl[1].rotation.set(-.1,1,.15)}}
  if(n!==65||v<=.8)om.forEach(o=>o.visible=false);hero.pose(h);seo.pose(e);P(t)},over:t=>title2d(t,K.title,.1)});
