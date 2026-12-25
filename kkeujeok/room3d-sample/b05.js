import {ep,PPL,officeB,town,G3,mx,ex,io,cl1,light,pops,ib,poof,wind,talk,title2d,at,run,tub,smoke,V} from './e2.js';
const K=await ep(''),{S,scene,hero,L}=K;const O=officeB(scene),Tn=town(scene);const boss=PPL.boss(),seo=PPL.seo();scene.add(boss,seo);const d=O.desk([0,0,.78]);const d2=O.desk([-1.7,0,-.9],0,'#ffe9b0');
const pf=poof(scene),wd=wind(scene),fin=G3(scene),fi=tub(scene,6);
const P=pops(K,scene,{27:{p:[.75,1.9,.5],s:.42,c:'#ff3a5a',f:.55,e:1.6},32:{p:[.62,2.0,.35],s:.24,c:'#00d5ff',f:.4,e:1.4},35:{near:.55,p:[.32,2.05,.1],s:.09,c:'#ff4fa3',f:.3,e:2},37:{p:[.55,1.85,.6],s:.2,f:.6,e:2}});
const HS=.085,HEAD=[.03,1.86,.02];
K.play({shots:[
 {n:27,cam:(v,u)=>({p:[2.2-.5*u,1.3,2.9],q:[0,1.15,.0],f:50,r:.03*Math.sin(v*8)})},
 {n:28,cam:(v,u)=>{const k=ex(v/.5);return{p:mx([-1.15,1.75,4.1],[-.95,1.6,3.7],k),q:[.3,1.25,.3],f:46}}},
 {n:29,cam:(v,u)=>({p:mx([-1.0,1.35,3.9],[-.75,1.2,3.6],u),q:[.1,1.15,2.3],f:48})},
 {n:29,f:.5,cam:(v,u)=>{const k=ex(v/.5);return{p:mx([-.75,1.2,3.6],[-.3,.16,2.75],k),q:mx([.1,1.15,2.3],[.1,.1,2.3],k),f:46}}},
 {n:30,cam:(v,u)=>({p:[-.42,.1,.55-.25*u],q:[0,.1,-.1],f:58,r:.04})},
 {n:30,f:.36,cam:(v,u)=>({p:[-.6,.35,2.3],q:[0,.62,1.0],f:48})},
 {n:30,f:.66,cam:(v,u)=>({p:mx([-.36,.92,1.5],[.05,.92,1.45],u),q:mx([-.2,.74,.95],[.2,.74,.95],u),f:44})},
 {n:31,cam:(v,u)=>({p:mx([-.75,1.35,1.5],[-.62,1.35,1.25],u),q:[.05,1.4,.25],f:48})},
 {n:32,cam:(v,u)=>({p:[-1.1,1.45,1.5],q:[0,1.45,.35],f:54,r:.05*Math.sin(v*30)*Math.exp(-3*Math.abs(v-1))})},
 {n:33,cam:(v,u)=>{const k=io((v-.6)/1.4);return{p:mx([.12,2.0,.32],[.25,1.85,1.3],k),q:mx([.03,1.9,.02],[0,1.68,0],k),f:44}}},
 {n:34,cam:(v,u)=>({p:mx([-.35,1.95,1.35],[-.25,1.95,1.2],u),q:[.28,1.68,.05],f:48})},
 {n:35,cam:(v,u)=>({p:mx([-.17,1.95,.2],[-.12,1.94,.17],u),q:[.3,1.88,.03],f:56})},
 {n:36,cam:(v,u)=>({p:[-.05,2.0,.7],q:[.12,1.86,.05],f:46})},
 {n:37,cam:(v,u)=>({p:[-.12,1.5,.42],q:[0,1.5,0],f:44,r:.1*Math.sin(v)})}],
 hits:[[28,0,0,.02],[30,0,.25,.012],[30,0,.75,.012],[32,.45,0,.04]],
 world:(t,s,v)=>{const n=s.n,out=n===27;Tn.visible=out;O.visible=!out;boss.visible=!out&&!(n===37);seo.visible=n>=34&&n<37;d.visible=n<33&&!out;light(L,out?[0,.6,0]:n>=33?[0,1.4,0]:[0,.6,1],[3,6,5],3.4);if(!out)scene.background.set('#8fc4ff');
  let h={t,look:[0,0],mouth:'gasp',brow:-.8,browH:.6,open:1,sweat:1},p=[0,0,0],ry=0,rz=0,hs=1,rx=0;let b={t,look:[0,-.1],brow:.9,browH:-.2,open:.75,mouth:'flat',lid:.3,hL:[-.1,.26,.3],hR:[.12,.3,.32],gL:'fist',gR:'fist'},bp=[0,0,0];wd.go(0);pf.go(-1);fi.visible=false;
  if(out){const a=t*10;p=[0,.04,.1];ry=.5;Tn.position.x=-((t*3.4)%3.7);h={...h,...run(t,11,.3),lean:.22,hL:[-.32,.25,.3*Math.cos(a)],hR:[.32,.25,-.3*Math.cos(a)],gL:'fist',gR:'fist'}}
  if(n===28||n===29){p=[n===28?.55:.1,0,2.35];ry=Math.PI;if(n===28){h={...h,hL:[-.3,.6,.2],hR:[.3,.6,.2]}}else if(!s.f){ry=-.5;fi.visible=true;at(fi,[-.1,1.1,2.72],[0,-.5,0],.45);h={...h,sweat:0,mouth:'smug',brow:.5,browH:.3,open:.8,look:[.3,0],yaw:.4,hL:[-.12,.42,.42],hR:[.2,.42,.42],gL:'open',gR:'open'}}else{ry=-.55;const k=1-(1-HS)*ex((v-.18)/.2);hs=k;pf.go(v-.1,[.1,.12,2.32],.9);h={...h,sweat:0,mouth:'grin',brow:.3,open:1,browH:.4,hL:[-.3,.15,.15],hR:[.35,.85,.1],gR:'fist'};}}
  if(n===30){hs=HS;h={...h,...run(t,17,.3),lean:.15};if(!s.f){p=[-.32+.17*Math.sin(v*2.3),0,.62-.32*v];ry=Math.PI-.2;b.fL=[-.12,.055+.22*Math.abs(Math.sin(v*6.3)),.05];b.fR=[.12,.055+.22*Math.abs(Math.cos(v*6.3)),.0]}
   else if(s.f<.5){const q=(v*1.6)%1;p=[.0,.05+.6*io(v/1.0),1.15];ry=Math.PI;h={...h,hL:[-.2,.9+.12*Math.sin(t*16),.2],hR:[.2,.9-.12*Math.sin(t*16),.2],gL:'fist',gR:'fist'}}
   else{p=[-.25+.42*v,.735+.05*Math.abs(Math.sin(t*9)),.96];ry=Math.PI/2}}
  if(n===31||n===32){hs=HS;bp=[0,0,0];const sn=n===32,a=sn?v-(K.line(32).v*.42):-1,g=a>0;b={...b,brow:-.9,browH:.8,open:sn&&!g?.05:g?.02:.6+.3*Math.sin(t*9),mouth:g&&a<.5?'gasp':'o',pitch:g?.35*Math.exp(-a*3):-.22-.1*Math.sin(t*6)*(sn?1:.4),roll:.02*Math.sin(t*20),look:[0,.5],hL:[-.3,.1,.2],hR:[.3,.1,.2]};
   const base=[-.02,1.235,.62];p=base;ry=Math.PI;h={...h,hL:[-.3,.7,.2],hR:[.3,.7,.2]};if(g){wd.position.set(0,1.42,.35);wd.go(a<.7?1:0,t);const k=a;p=[base[0]-.5*k,base[1]+1.6*k-1.1*k*k,base[2]+1.0*k];rz=k*13;rx=k*9}}
  if(n>=33&&n<37){hs=HS;p=[...HEAD];b={...b,brow:.3,hL:[-.3,.05,.2],hR:[.3,.05,.2],look:n>=34?[.7,.7]:[0,.4],mouth:'flat',yaw:n>=34?.12:0};
   if(n===33){rz=Math.PI;p=[HEAD[0],HEAD[1]+.13+.35*Math.max(0,1-v/.18),HEAD[2]];h={...h,mouth:'wavy',look:[0,0],fL:[-.2,.05,.25*Math.sin(t*9)],fR:[.2,.05,-.25*Math.sin(t*9)],hL:[-.4,.7,.1],hR:[.4,.7,.1]}}
   else{p=[HEAD[0],HEAD[1]-.055,HEAD[2]];ry=n===35?1.45:1.0;h={...h,hL:[-.2,.8,.3],hR:[.2,.8,.3],gL:'fist',gR:'fist',mouth:n===35?'seal':'gasp'}}
   seo.position.set(n===35?.62:.72,n===35?.36:.02,n===35?.0:.12);seo.rotation.y=-Math.PI/2+.25;const c=n===36;const fl=io((v-K.line(36).v*.35)/.12);seo.pose({t,look:[-.1,.35],pitch:-.05,lean:.12,mouth:n===34?(talk(t)?'o':'smile'):c?(talk(t)&&v<1.2?'o':'smile'):'flat',open:1,brow:-.3,browH:n===35?.7:.3,blush:.5,hL:c?mx([-.2,1.05,.42],[-.2,1.12,.6],fl):n===34?[-.15,1.0,.36]:[-.25,.1,.2],hR:[.25,.1,.2],gL:'point',dL:[0,.3,1]});
   if(c&&fl>.5){const a=v-K.line(36).v*.35-.08;p=[HEAD[0]-1.6*a,HEAD[1]+.8*a,HEAD[2]+.4*a];rz=a*15}}
  if(n===37){hs=HS;p=[0,1.45,0];rz=.5*Math.sin(v*1.3);rx=.25;h={...h,sweat:0,mouth:v>1.8?'wavy':'flat',brow:-.2,browH:.4,look:[.5*Math.sin(v*1.2),.5],tear:v>2.4?1:0,hL:[-.12,.2,.34],hR:[.06,.62,.38],gR:'two',fL:[-.13,.3,.2],fR:[.13,.35,.25]};O.position.z=(v*4.2)%2.2;wd.position.set(0,1.5,-1.6);wd.rotation.set(0,0,0);wd.go(1,t,3,.7)}else O.position.z=0;
  hero.position.set(...p);hero.rotation.set(rx,ry,rz);hero.scale.setScalar(hs);hero.pose(h);boss.position.set(...bp);boss.pose(b);P(t)},over:t=>title2d(t,K.title,.1)});
