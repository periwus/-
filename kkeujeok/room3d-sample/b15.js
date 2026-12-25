import {ep,PPL,hall,mic,G3,mx,ex,io,cl1,light,pops,ib,ic,is,tub,lunch,fire,omelet,twin,paper,noteDraw,conf,talk,title2d,at,INK,ink,THREE,run} from './e2b.js';
const K=await ep('송년회 장기 자랑일등 상품 휴가 일주일!- 엄마 -한 번에 하나씩만 먹어라섞어 먹지 말고'),{S,scene,hero,L}=K;const H=hall(scene),mc=PPL.mc(),kim=PPL.kim(),seo=PPL.seo(),boss=PPL.boss();[mc,kim,seo,boss].forEach(q=>scene.add(q));
const mi=mic(scene),cf=conf(scene,110,[4,3.2,2]),tu=[0,1,2,3,4,5,6].map(i=>tub(scene,i)),lu=lunch(scene),fl=[-1,1].map(s=>{const g=G3(scene);ic(.018,.026,.5,'#ff8a1a',g,[0,-.25,0]);for(let i=0;i<4;i++)is(.01,INK,g,[0,-.14-.08*i,.022]);return g});
const pl=[...Array(12)].map((_,i)=>{const g=G3(scene),st=ic(.012,.012,1,'#ffe600',g,[0,.5,0]),d=G3(g,[0,1,0]);ic(.2,.09,.05,['#ff2f5e','#ffffff','#00c2ff','#7dff5a'][i%4],d,[0,.03,0]);is(.05,'#ffe600',d,[.1,.06,0],[1,.4,1]);g.st=st;g.d=d;return g});
const F=fire(scene),om=omelet(scene,1.5),mn=twin({ph:3});scene.add(mn);const nt=G3(scene);paper(nt,.62,.42,noteDraw('한 번에 하나씩만 먹어라.','섞어 먹지 말고.'));
const P=pops(K,scene,{105:{p:[.85,2.45,-.2],s:.34,c:'#00d5ff',f:.5,e:1.7,sh:.014},106:{p:[1.9,2.95,-.2],s:.34,c:'#ff4fa3',f:.45,e:2},111:{p:[2.55,2.2,.3],s:.3,c:'#ff8a1a',f:.72,e:1.3}});
const HX=1.9;
K.play({shots:[
 {n:104,cam:(v,u)=>{const k=ex(v/1.4);return{p:mx([3.4,3.6,7.4],[.4,1.9,4.6],k),q:mx([0,1.8,-1],[0,1.6,-.6],k),f:54}}},
 {n:105,cam:(v,u)=>({p:mx([-.8,1.9,1.9],[.5,1.95,1.6],io(u)),q:[0,1.9,-.4],f:44})},
 {n:106,cam:(v,u)=>{const k=io(u);return{p:mx([-2.4,1.5,2.6],[.6,1.9,3.4],k),q:mx([-.4,2.1,-.6],[0,1.95,-.6],k),f:54}}},
 {n:107,cam:(v,u)=>({p:mx([2.6,2.0,2.1],[2.3,1.95,1.7],u),q:[HX,1.9,-.5],f:44})},
 {n:108,cam:(v,u)=>({p:mx([-1.9,1.7,3.0],[-2.9,1.4,3.0],io(u)),q:[-4.2,1.15,1.6],f:46})},
 {n:109,cam:(v,u)=>({p:[-.7,1.9,1.6],q:[.1,1.9,-.4],f:46,r:-.04})},
 {n:110,cam:(v,u)=>({p:mx([HX,2.05,2.3],[HX,2.05,2.0],u),q:[HX,2.12,-.5],f:48})},
 {n:111,cam:(v,u)=>({p:mx([HX-1.0,1.7,1.7],[HX-.5,1.8,1.7],u),q:[HX,2.05,-.4],f:50})},
 {n:112,cam:(v,u)=>({p:[0,1.9,2.4-.9*ex(v/.35)],q:[0,1.9,0],f:44,r:.04*Math.sin(v*9)})},
 {n:113,cam:(v,u)=>({p:mx([HX,1.95,1.2],[HX,1.95,.7],u),q:[HX,1.95,-.4],f:42})}],
 hits:[[104,0,.1,.012],[112,0,.05,.03]],
 world:(t,s,v)=>{const n=s.n;light(L,n===108?[-3.6,.8,1.6]:n>=110||n===107?[HX,1.2,-.3]:[0,1.4,-.2],[3,6,5],n===104||n===106?5:3.4);H.go(t,n>111?.2:1);cf.go(n===104||n===106?t:0,[0,.6,.6]);H.cr.forEach(c=>c.visible=n===104||n===106||n===108&&false);
  mc.visible=n===104||n===109;kim.visible=n===105;seo.visible=n===106;boss.visible=n===108||n===104;lu.visible=n===108;hero.visible=n===107||n>=110&&n!==112;fl.forEach(q=>q.visible=n===105);pl.forEach(q=>q.visible=n===106);F.go(0,t);om.visible=mn.visible=false;nt.visible=n===112;tu.forEach(q=>q.visible=false);mi.visible=mc.visible;
  mc.position.set(0,.5,-.4);const mk=talk(t);mc.pose({t,mouth:mk?'gasp':'grin',open:1,brow:-.2,browH:.6,look:n===109?[.8,0]:[0,0],yaw:n===109?.5:0,rise:.04*Math.abs(Math.sin(t*6)),hL:n===109?[-.05,.5,.42]:[-.12,.56,.42],gL:'fist',hR:n===109?[.62,.62,.2]:[.42,.95,.1],aR:n===109?.36:undefined,gR:n===109?'point':'open',dR:n===109?[1,.1,.1]:[.3,1,0]});at(mi,[n===109?-.05:-.12,1.86,.12],[.5,0,0],1);
  if(n===105){kim.position.set(0,.5,-.4);const b=.06*Math.sin(t*9);kim.pose({t,mouth:'seal',blush:1,open:.7,brow:.6,browH:.5,lean:.05,roll:b,hL:[-.13,.44,.52],hR:[.13,.44,.52],gL:'fist',gR:'fist'});fl.forEach((q,i)=>at(q,[(i?.04:-.04)-b*1.3,1.93,-.4+.31],[-.75,0,i?.16:-.16],1))}
  if(n===106){seo.position.set(0,.5,-.5);seo.pose({t,mouth:'grin',open:.05+.95*(Math.sin(t*1.3)>-.6),blush:.7,brow:-.3,browH:.4,roll:.05*Math.sin(t*3),hL:[-.42,.75,.15],hR:[.42,.75,.15],gL:'fist',gR:'fist'});pl.forEach((g,i)=>{const hd=i<2,s2=i%2?1:-1,j=(i-2)>>1,x=hd?s2*.45:s2*(.95+.45*j),z=hd?-.35:-.7+.22*(j%2),y0=hd?1.95:.5,l=hd?.75:1.5+.28*((j*3)%4)/2;g.position.set(x,y0,z);const w=.05*Math.sin(t*5+i);g.rotation.set(0,0,w);g.st.scale.y=l;g.st.position.y=l/2;g.d.position.y=l;g.d.rotation.set(.14*Math.sin(t*11+i),t*15,.14*Math.cos(t*11+i),'YXZ')})}
  if(n===108){boss.position.set(-4.2,0,1.5);boss.rotation.y=.55;const q=[.0,.32,.38];boss.pose({t,look:[.3*Math.sin(t*.9),-.4],mouth:'wavy',brow:-.6,browH:.3,lean:.12,roll:.05,hL:[-.17,.27,.42],hR:[.17,.27,.42],gL:'open',gR:'open',dL:[.6,.3,.5],dR:[-.6,.3,.5]});at(lu,[-4.2+.3*Math.sin(.55),.96,1.5+.3*Math.cos(.55)],[.15,.55,0],.75);lu.open(0)}else if(n===104){boss.position.set(-4.2,0,1.5);boss.rotation.y=.55;boss.pose({t,mouth:'flat'})}
  hero.position.set(HX,.5,-.45);let h={t,look:[0,0],mouth:'flat'};
  if(n===107)h={...h,look:[-.8,0],yaw:-.45,mouth:talk(t)?'gasp':'wavy',brow:-1,browH:.8,sweat:1,open:1,hL:[-.25,.55,.35],hR:[.25,.55,.35],gL:'fist',gR:'fist'};
  if(n===110){const u=Math.min(2,Math.floor((t-K.tm(110))/(K.line(110).v/3))),X=[-.62,0,.62];h={...h,look:[[-.8,0,.8][u],.6],yaw:[-.2,0,.2][u],mouth:'wavy',brow:-.6,browH:.5,sweat:1,hL:[-.1,.4,.4],hR:[.1,.4,.4],gL:'fist',gR:'fist'};const y=i=>2.42+(u===i?.09*Math.abs(Math.sin(t*9)):0)-(i===1?-.16:0),z=-.3;F.position.set(HX+X[0],y(0)-.12,z);F.rotation.set(-Math.PI/2,0,0);F.go(u===0?1.1:.75,t,.42,.75);mn.visible=true;at(mn,[HX+X[1],y(1)-.12,z],[0,0,0],u===1?.2:.15);mn.pose({t,mouth:'grin',hL:[-.4,.9,.1],hR:[.4,.9,.1],gL:'open',gR:'open'});at(om,[HX+X[2],y(2),z],[0,0,.2*Math.sin(t*3)],u===2?1.7:1.25)}
  if(n===111){const g=t>K.tm(111,.45),e=t>K.tm(111,.7);h={...h,mouth:g?(e?'seal':'gasp'):'wavy',open:g?.04:1,pitch:g&&!e?-.32:0,brow:.8,browH:.3,blush:e?1:0,hL:[-.24,.88,.28],hR:[.24,.88,.28],gL:'open',gR:'open',sq:e?.03*Math.sin(t*14):0};tu.forEach((b,i)=>{const a=v-.25-K.line(111).v*.35-i*.11,u=cl1(a/.4);b.visible=u<1;const x=-.72+.24*i;at(b,mx([HX+x,2.75+.06*Math.sin(t*6+i),-.05],[HX,2.08,-.12],u*u),[u*2.4+.2,0,x*u],.42*(1-.5*u));b.lid.visible=false})}
  if(n===112){at(nt,[0,1.9,.2],[0,0,.03*Math.sin(t*14)],1.25);L.freeze(.8,[0,4,0],[0,0,0],{sun:3,env:.9})}
  if(n===113)h={...h,mouth:v<.5?'o':'seal',open:1,brow:-1,browH:.9,sweat:1,look:[0,0],hL:[-.3,.02,.1],hR:[.3,.02,.1],sway:0};
  hero.pose(h);mi.visible=mc.visible;tu.forEach((b,i)=>{const a=t-K.tm(111,.35,.25+i*.11);b.visible=n===111&&a<.4});P(t)},over:t=>title2d(t,K.title,.1)});
