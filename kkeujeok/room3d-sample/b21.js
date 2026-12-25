import {ep,myroom,fridge,tub,G3,mx,ex,io,cl1,light,pops,ib,paper,noteDraw,aura,talk,title2d,at} from './e2b.js';
const K=await ep('- 엄마 -이건 부장님 드려라.감자조림이다.'),{S,scene,cam,hero,L}=K;const R=myroom(scene,{mode:'day'}),F=fridge(scene);F.position.set(-.2,0,-1.45);F.scale.setScalar(1.12);const tu=[0,1,2,3,4,5,6,7].map(i=>tub(scene,i)),nt=G3(scene);paper(nt,.62,.42,noteDraw('이건 부장님 드려라.','감자조림이다.'));const au=aura(scene,[-.2,.4,-1.1],1.5);const dr=F.door||F.dr||F.d;const P=pops(K,scene,{});
K.play({shots:[
 {n:157,cam:(v,u)=>{const k=io(u);return{p:mx([1.7,1.6,2.0],[.5,1.35,1.35],k),q:mx([.1,1.1,-.8],[-.1,1.05,-1.3],k),f:50}}},
 {n:158,cam:(v,u)=>{const k=io((v-.9)/.8);return{p:mx([.9,1.3,1.5],[.35,.75,.35],k),q:mx([.35,1.2,-.5],[-.15,.32,-1.2],k),f:46}}},
 {n:159,cam:(v,u)=>({p:mx([.2,1.35,1.75],[.2,1.33,1.5],u),q:[.2,1.12,-.2],f:44})}],
 world:(t,s,v)=>{const n=s.n;light(L,[0,.8,-.8],[3,6,5],3.2);const o=n===157?ex((v-.5)/.35):1;if(dr)dr.rotation.y=-1.9*o;let h={t,look:[0,0],mouth:'smile'};
  tu.forEach((b,i)=>{const Y=[.045,.51,.91,1.31];const p=i===7?[-.2,.08,-1.32]:i<3?[-.42+.23*i,1.35,-1.3]:i<5?[-.38+.36*(i-3),.92*1.12,-1.3]:[-.38+.36*(i-5),.52*1.12,-1.3];at(b,p,[0,0,0],i===7?.75:i<3?.42:.62)});nt.visible=n===159;au.go(n===158?io((v-1.2)/.6)*(.7+.08*Math.sin(t*3)):0,t,cam);
  if(n===157){hero.position.set(.85,0,-.55);hero.rotation.y=-1.9+.5*o;h={...h,mouth:o>.5?'grin':'smile',browH:.6,open:1,look:[-.2,.1],hL:[-.3,.5,.3],hR:[.3,.5,.3],gL:'open',gR:'open'}}
  if(n===158){hero.position.set(.75,-.2,-.35);hero.rotation.y=-1.7;h={...h,mouth:'o',browH:.8,look:[0,-.7],lean:.3,pitch:.15,hL:[-.15,.1,.4],hR:[.15,.1,.4]}}
  if(n===159){hero.position.set(.2,0,-.25);hero.rotation.y=0;at(nt,[.2,1.1,.42],[-.15,0,.02*Math.sin(t*2)],.92);h={...h,look:[0,-.6],mouth:'smile',wet:.7,brow:-.6,browH:.5,hL:[-.3,.36,.44],hR:[.3,.36,.44],gL:'fist',gR:'fist'}}
  hero.pose(h);P(t)},over:t=>title2d(t,K.title,.1)});
