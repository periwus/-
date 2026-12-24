// 4장. 수요일 소개팅 (19.9초): 네온 간판 -> 탁자 밑 시계 -> 속마음 -> 고춧가루 -> 갑분싸
import {THREE,V,tex,chMat,mesh,sweep,person,soft,box,put,std,io,ex,mx,col,jamo,kit,wear,boxRoom,pic,cityDraw,plant,chair,lamp,glassCup,cyl,lathe,ball,G3,T,INK,NC,basic,W1,VI,light} from './kit.js';
const K=await kit('수요일은소개팅.솔로탈출각이죠런날쓰라고있는거잖아요제발마음에든다고해라말할까?하지말까아,말해줘야되는데어헐벌써고백을와씨춧가루가때마다인사하네네갑분싸당신은그날입꾹물고밥만먹었파스타맛집열림'),{S,scene,cam,L,yk,ck,hero,go,at}=K;
const R=boxRoom(scene,{b:[-3.2,3.2,-2.2,3.4],h:2.9,wall:['stripe','#ff6fb5','#ff86c2'],low:'#6a2bd6',floor:['check','#ffe9b8','#ff9a4a'],ceil:'#ffd9ef'});
for(const x of[-1.55,1.55])pic(scene,1.5,1.25,[x,1.75,-2.18],[0,0,0],cityDraw('dusk'),{fr:'#fff',cross:1});
pic(scene,.85,.6,[0,1.85,-2.17],[0,0,0],(g,w,h)=>{g.fillStyle='#2a1fb8';g.fillRect(0,0,w,h);T(g,'파스타 맛집',w/2,h*.36,170,'#ffe600');T(g,'♥',w/2,h*.72,230,'#ff3f8a')},{fr:'#ffe600'});
for(const[x,z]of[[-2.75,-1.75],[2.75,-1.75],[-2.8,2.6]])plant(scene,[x,0,z],1.25);lamp(scene,[0,2.0,0],'#ffe600');lamp(scene,[-2.1,2.05,-1.1],'#00d5ff');lamp(scene,[2.1,2.05,-1.1],'#00d5ff');
const tbl=(x,z,c)=>{const g=G3(scene,[x,0,z]);cyl(.56,.56,.05,std(c,{roughness:.35}),g,[0,.71,0]);cyl(.58,.62,.12,std('#ffffff',{roughness:.8}),g,[0,.665,0]);g.leg=cyl(.05,.05,.66,std(INK),g,[0,.33,0]);cyl(.24,.28,.04,std(INK),g,[0,.02,0]);return g};const T0=tbl(0,0,'#ffffff');tbl(-2.1,-1.1,'#fff');tbl(2.1,-1.1,'#fff');chair(scene,[-.92,0,0],Math.PI/2);chair(scene,[.92,0,0],-Math.PI/2);chair(scene,[-1.5,0,-1.3],-1.2,'#00c8d6');chair(scene,[1.5,0,-1.3],1.2,'#00c8d6');
const pasta=(x,z)=>{const g=G3(scene,[x,.735,z]);lathe([[.001,0],[.09,0],[.17,.035],[.165,.04],[.08,.012],[.001,.012]],std('#fff',{side:2,roughness:.2}),g);const m=std('#ffcf3a',{roughness:.35});for(let i=0;i<16;i++){const a=i*2.4;put(new THREE.TorusGeometry(.05+.012*(i%3),.009,8,30),m,g,[Math.cos(a)*.03,.035+i*.0028,Math.sin(a)*.03],[Math.PI/2+.3*Math.sin(i),.3*Math.cos(i*2),0])}for(let i=0;i<5;i++)ball(.02,std('#ff2f2e'),g,[Math.cos(i*1.3)*.05,.085,Math.sin(i*1.3)*.05]);return g};pasta(-.3,.02);pasta(.3,-.02);
const gc=[glassCup(scene),glassCup(scene)];gc[0].position.set(-.02,.735,.26);gc[1].position.set(.22,.735,-.3);const cand=G3(scene,[0,.735,-.12]);cyl(.028,.032,.13,std('#ff5fc0'),cand,[0,.065,0]);const flame=ball(.022,basic({color:'#ffe23a'}),cand,[0,.165,0],[1,1.8,1],NC);
/* 가게 앞 */
const F=G3(scene,[0,0,30]);put(new THREE.PlaneGeometry(14,7),std('#fff',{map:tex(512,512,g=>{g.fillStyle='#3a1f9a';g.fillRect(0,0,512,512);for(let r=0;r<8;r++)for(let i=-1;i<4;i++){g.fillStyle=['#5a2bd6','#6a35e6','#4f25c4'][(r*3+i*5+15)%3];g.fillRect(i*128+(r%2)*64+4,r*64+4,120,56)}},{rep:[7,3.5]}),roughness:.8}),F,[0,3.5,0],[0,0,0],NC);put(new THREE.PlaneGeometry(16,9),std('#6a4fd8',{roughness:.35}),F,[0,0,4],[-Math.PI/2,0,0],NC);
for(const x of[-2.3,2.3])pic(F,1.9,1.5,[x,1.45,.03],[0,0,0],(g,w,h)=>{const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,'#ffb03a');s.addColorStop(1,'#ff6fb5');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#8a2b9a';g.fillRect(0,h*.78,w,h*.22);for(const q of[.25,.72]){g.beginPath();g.arc(w*q,h*.5,w*.07,0,7);g.fill();g.beginPath();g.ellipse(w*q,h*.76,w*.1,h*.2,0,0,7);g.fill()}g.fillStyle='#fff6c0';g.beginPath();g.arc(w*.5,h*.16,w*.07,0,7);g.fill()},{fr:'#ffe600',cross:1});
const door=G3(F,[-.6,0,.05]);box(1.2,2.15,.07,std('#ff2f7a',{roughness:.35}),door,[.6,1.08,0]);pic(door,.8,1.1,[.6,1.35,.04],[0,0,0],(g,w,h)=>{g.fillStyle='#ffc64a';g.fillRect(0,0,w,h);T(g,'열림',w/2,h*.5,300,'#ff2f7a','Black Han Sans',{sw:40,sc:'#fff'})});ball(.05,std('#ffd34d',{metalness:1,roughness:.2}),door,[1.08,1.0,.08]);pic(F,1.2,2.15,[0,1.08,.02],[0,0,0],(g,w,h)=>{g.fillStyle='#ffd98a';g.fillRect(0,0,w,h)});plant(F,[-1.1,0,.5],1.2,'#ffe600');plant(F,[1.1,0,.5],1.2,'#ffe600');
const neon=(s,w,h,p,c,z)=>{const m=pic(F,w,h,p,[0,0,0],(g,W,H)=>{g.clearRect(0,0,W,H);g.shadowColor=c;g.shadowBlur=60;T(g,s,W/2,H/2,z,c,'Black Han Sans',{sw:34,sc:c});g.shadowBlur=0;T(g,s,W/2,H/2,z,'#fffdf0','Black Han Sans')},{soft:1,px:2048});return m};neon('수요일, 소개팅',4.6,.9,[0,3.45,.12],'#ff3fa0',290);const dg=neon('ㄷㄱㄷㄱ',2.6,.8,[0,2.65,.12],'#00d5ff',440);box(5.2,2.0,.08,std('#1f0f6a',{roughness:.4}),F,[0,3.08,.02],[0,0,0],{rad:.1});
/* 상대 */
const date=person({id:'date',...wear('knit','#fff3a8','#ff9ac4','#ffc93a'),p:[.82,0,0],face:-Math.PI/2,pants:'#ff6fa8',cuff:'#fff3a8',hair:'bob',hc:['#8a2f1a','#f08a4a'],pin:'#12e08a',lash:true,shoe:'#ff2f5e',ph:2});scene.add(date);hero.position.set(-.82,0,0);hero.rotation.y=Math.PI/2;
const hearts=['#ff2f6e','#ff8ac0','#ff2f6e','#ffb0d8','#ff4f8a'].map(c=>jamo(scene,'하트',c)),kk=jamo(scene,'ㅋ','#ffe600'),leaf=put(new THREE.SphereGeometry(.06,12,8),std('#b8702a'),scene,[0,0,0],[0,0,0],{s:[1,.2,.65]});
const tool=(to)=>{const g=G3(to);cyl(.009,.009,.17,std('#e6ebff',{metalness:.9,roughness:.2}),g,[0,0,0]);ball(.026,std('#e6ebff',{metalness:.9,roughness:.2}),g,[0,.105,0],[1,1.4,.4]);return g},sp=tool(hero.body);
/* 앞니와 고춧가루 (커다란 입) */
const M=G3(scene,[100,0,0]),tm={value:col('#fff')},skin=chMat('#ffffff',tm);const hole=mesh(new THREE.BufferGeometry(),skin,{to:M}),lip=mesh(new THREE.TorusGeometry(1,.07,16,80),chMat('#ff7fae',tm),{to:M,ink:true});put(new THREE.PlaneGeometry(8,6),basic({color:'#5a0f3a'}),M,[0,0,-.7],[0,0,0],NC);const tng=mesh(new THREE.SphereGeometry(1,40,28),chMat('#ff6f98',tm),{to:M,ink:true,p:[0,-1.0,-.45],s:[.95,.45,.3]});
[-2,-1,0,1,2].forEach(i=>mesh(new THREE.CapsuleGeometry(.2,.42,8,28),chMat('#ffffff',tm),{to:M,ink:true,p:[i*.43+.0,.34-.03*Math.abs(i),-.28-.03*i*i],s:[1.02,1,.5]}));
const fk=G3(M,[.12,.12,-.08]),fm=chMat('#ff2a1f',tm);mesh(new THREE.DodecahedronGeometry(.15,1),fm,{to:fk,ink:true,s:[1.1,.95,.4]});pic(fk,.26,.2,[0,0,.075],[0,0,0],(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=INK;for(const s of[-1,1]){g.beginPath();g.ellipse(w/2+s*w*.2,h*.36,w*.06,h*.12,0,0,7);g.fill()}g.strokeStyle=INK;g.lineWidth=36;g.lineCap='round';g.beginPath();g.arc(w/2,h*.48,w*.15,.3,2.84);g.stroke();g.fillStyle='#ffb0a0';for(const s of[-1,1]){g.beginPath();g.ellipse(w/2+s*w*.36,h*.56,w*.07,h*.06,0,0,7);g.fill()}},{soft:1});
const arm=G3(fk,[.13,.03,.02]);mesh(sweep([V(0,0,0),V(.07,.05,0),V(.09,.14,0)],.022,.022),fm,{to:arm,ink:true});mesh(new THREE.SphereGeometry(.034,16,12),chMat('#fff',tm),{to:arm,ink:true,p:[.09,.17,0]});const arm2=mesh(sweep([V(-.13,.02,.02),V(-.19,-.03,.02),V(-.2,-.1,.02)],.02,.02),fm,{to:fk,ink:true});
/* ---------- 시간표 ---------- */
const PRESS=6.2,BACK=15.98,A0=v=>[.82-1.55*Math.cos(v),1.36,1.55*Math.sin(v)];
const shots=[
 {a:0,cam:v=>{const k=io((v-1.05)/.6);return{p:mx([-.5+.25*v,1.7,35.2-.25*v],[0,1.35,31.6],k),q:mx([0,2.45,30],[0,1.3,30],k),f:50+4*k,r:-.04+.03*v}}},
 {a:1.55,cam:v=>({p:[-1.9+1.5*io(v/1.3),1.2,2.5-.3*v],q:[-.35+.3*io(v/1.3),1.08,0],f:47,r:.04-.03*v})},
 {a:2.66,cam:v=>{if(v<.95){const k=ex(v/.35);return{p:mx([.3,1.6,1.3],[-.05,1.34,.95],k),q:[-.8,1.24,0],f:46-3*k-2*v,r:.08*(1-k)}}const k=ex((v-.95)/.3);return{p:mx([.7,.3,.6],[.42,.5,.24],k),q:[-.42,.47,0],f:46-3*k-2*(v-.95),r:-.1*(1-k)}}},
 {a:4.9,cam:v=>{const k=ex(v/.3);return{p:mx([.5,1.5,.9],[.12,1.2,.55],k),q:[-.8,1.24,.0],f:46-4*k-3*v,r:-.08+.05*k}}},
 {a:6.05,cam:v=>({p:[.4,.55,.2],q:[-.4,.48,0],f:38-6*v,r:.05})},
 {a:6.5,cam:v=>{const k=io(v/.7);return{p:mx([-.5,1.35,2.1],[.5,1.3,1.6],k),q:mx([-.4,1.05,0],[.72,1.25,0],k),f:48,r:.08*Math.sin(k*3.14)}}},
 {a:7.24,cam:v=>({p:A0(.3+.13*v),q:[.8,1.35,0],f:42-1.5*v,r:.03*Math.sin(v*2)})},
 {a:9.2,cam:v=>{const k=ex(v/.3);return{p:[.82-1.12+.1*(1-k),1.3,.5+.4*(1-k)+.05*v],q:[.78,1.3,.02],f:44-3*k-2*v,r:-.08+.03*v}}},
 {a:10.72,cam:v=>{const k=ex(v/.3);return{p:mx([.6,1.5,.9],[.16,1.32,.42],k),q:[-.8,1.29,0],f:46-3*k-2*v,r:.09*(1-k)-.02*v}}},
 {a:12.35,cam:v=>{const k=ex(v/.25);return{p:mx([-.7,1.4,.7],[-.22,1.33,.35],k),q:[.8,1.3,0],f:46-6*k,r:.08*(1-k)}}},
 {a:13.3,cam:v=>{const k=ex(v/.25),m=ex((v-.75)/.25);return{p:[100+.1*m,.0+.08*m,4.4-1.7*k-1.05*m],q:[100+.1*m,-.02+.12*m,0],f:45,r:.12*(1-k)-.04*m}}},
 {a:14.85,cam:v=>{const k=ex(v/.2);return{p:[-.32+.1*k,1.28,-.3],q:[.8,1.28,0],f:44-7*k,r:.05*Math.sin(v*24)*(v<.5?1:.4)}}},
 {a:BACK,cam:v=>({p:[0,1.5-.05*v,3.1+.18*v],q:[0,1.05,0],f:46,r:.02})},
 {a:17.3,cam:v=>{const k=ex(v/.35);return{p:mx([.6,1.7,1.6],[.3,1.32,1.45],k),q:mx([-.4,1.1,0],[-.38,1.13,0],k),f:48-3*k,r:-.05+.03*v}}},
 {a:18.55,cam:v=>({p:[-.55+.1*v,1.42,1.25],q:[.62,1.22,0],f:45-2*v,r:.05})}];
const HD=[-.82,1.33,0],DD=[.72,1.5,.1];
function world(t,i,v,{fz,tf,on}){const out=i===0,cold=t>=BACK?1:0;F.visible=out;M.visible=i===10;R.visible=!out&&i!==10;
  if(out)light(L,[0,1.5,31],[-2,5,8],5,[2,3,7]);else if(i===10)light(L,[100,0,0],[-2,4,7],4);else light(L,[0,.8,0],[2.6,6,5],3.6);
  L.freeze(i===10?0:fz,[.4,3.4,2.2],[.6,1,0],{sun:out?2.2:cold?.7:3.6,key:cold?.7:1.3,hemi:cold?1.5:.8,env:cold?.22:.62});if(cold)L.hemi.color.set('#6f9cff');
  dg.material.opacity=out?((Math.sin(t*22)>-.2||t<.25)?1:.12):1;door.rotation.y=-1.9*io((t-.95)/.5);flame.scale.y=1.8+.3*Math.sin(tf*20);
  hero.visible=!out&&i!==10;date.visible=!out&&i!==10;date.tint.copy(W1).lerp(VI,fz*(t<7.1?.55:.04));date.aura(on&&t>7.0);
  let h={t,hL:[-.2,.27,.33],hR:[.2,.27,.33],mouth:'smile',brow:-.2,blush:.3},d={t:tf,hL:[-.17,.27,.33],hR:[.17,.27,.33],mouth:'smile',brow:-.2,look:[0,0]};
  if(i===1){h.mouth='grin';h.fleck=1;h.roll=.04*Math.sin(t*6);d.roll=.03*Math.sin(t*4);d.mouth=Math.sin(t*5)>0?'smile':'flat'}
  if(i===2){const k=ex((v-.35)/.35);h={t,hL:[-.13,-.15+.13*k,.4],hR:[.13,-.15+.13*k,.4],gL:'open',gR:'open',dL:[.6,.5,.6],dR:[-.6,.5,.6],pitch:.28*k,look:[v>1.5?.7:0,v>1.5?.5:-.7],mouth:'smirk',brow:.4,open:.8,lean:.12};ck.at(hero.body,[0,-.2+.13*k,.47],[-.05,0,0],.62)}
  if(i===3)h={t,hL:[-.08,.33,.3],hR:[.08,.33,.3],gL:'fist',gR:'fist',dL:[.3,.8,.3],dR:[-.3,.8,.3],mouth:Math.sin(t*16)>0?'o':'wavy',open:0,brow:-1,sweat:1,lean:.06,roll:.03*Math.sin(t*20),blush:.4};
  if(i===4||i===5){h={t,lean:.12,hL:[-.13,-.02,.4],hR:[.09,t>PRESS?.13:.17,.4],gL:'open',gR:'point',dR:[-.5,-1,.35],dL:[.6,.4,.6],pitch:.2,look:[0,-.4],mouth:'flat',brow:.3};ck.at(hero.body,[0,-.07,.47],[-.05,0,0],.62)}
  if(i>=6&&i<=11){const m=t<9.2?0:1;d={t,hL:[-.1,.33,.28],hR:[.1,.33,.28],gL:'fist',gR:'fist',dL:[.4,.8,.3],dR:[-.4,.8,.3],mouth:m?'wavy':'flat',brow:-.7,browH:.2,look:[.35*Math.sin(t*1.9),t<9.2?.1:-.1],pitch:.05,roll:t<8.0?-.08:t<9.2?.08:0,sweat:m}}
  if(i===6)d.yaw=.12*Math.sin(t*3.4);if(i===7)d.blush=.5;
  if(i===8){h={t,mouth:v<.45?'o':'gasp',open:1,brow:-.6,browH:.6,blush:1,hL:[-.17,.62,.16],hR:[.17,.62,.16],gL:'open',gR:'open',dL:[.3,1,.1],dR:[-.3,1,.1],sway:.04*Math.sin(t*12),roll:.05*Math.sin(t*7)};hearts.forEach((m,n)=>{const k=(v*.75+n*.21)%1,q=pop((v-n*.09)/.2);at(m,[-.72+.05*Math.sin(t*4+n),1.35+k*.55,[-.5,-.34,.52,.36,.5][n]+.05*Math.sin(t*3+n)],[0,Math.PI/2+.3*Math.sin(t*3+n),.2*Math.sin(t*4+n)],q*(.1+.03*(n%3))*(1-k*.4))})}else hearts.forEach(m=>m.visible=false);
  if(i===9)d={...d,mouth:'gasp',brow:-.6,browH:.7,look:[0,-.45],open:1,sweat:0,roll:0,yaw:0};
  if(i===11)d={...d,mouth:'seal',brow:-1,browH:.3,open:v>.35?0:.6,look:[0,-.3],blush:1,sweat:1,roll:.05*Math.sin(t*38),sq:.03*Math.sin(t*44),yaw:0,hL:[-.08,.5,.27],hR:[.14,.33,.28],gL:'open'};
  if(i===11&&v>.3){const k=(v-.3)/.75,q=pop((v-.3)/.2);at(kk,[.5-.2*k,1.16+.2*k-.1*k*k,-.04-.34*k],[0,-Math.PI/2-.2,-.4+1.4*k],.095*q)}else kk.visible=false;
  if(cold){const nod=i>12?.13*Math.max(0,Math.sin(t*9)):0;h={t,mouth:'seal',brow:-.4,browH:-.1,open:.85,look:i===12?[.1,-.2]:[0,-.2],pitch:nod,hL:[-.2,.27,.33],hR:i===12?[.2,.27,.33]:[.08,.36+.09*Math.sin(t*6),.32],gR:i===12?'rest':'fist',dR:[-.3,.6,.4],sweat:1,sway:.02};d={t,hL:[-.17,.27,.33],hR:i===14?[.13,.55,.24]:[.17,.27,.33],gR:i===14?'open':'rest',dR:[-.3,1,.2],mouth:i===12?'flat':'o',brow:-.4,browH:.5,roll:i===14?.2*ex((v-.1)/.3):.1,look:[0,0]}}
  sp.visible=i>=13;if(sp.visible)sp.position.set(.06,h.hR[1]+.12,.38),sp.rotation.set(.35,0,.25);
  leaf.visible=i===12;if(leaf.visible)leaf.position.set(-1.4+2.1*v,.8+.16*Math.abs(Math.sin(v*7)),.45),leaf.rotation.set(t*6,t*3,t*8);
  T0.leg.visible=!(i===2||i===4);hero.pose(h);date.pose(d);
  if(t>PRESS+.02&&t<BACK&&i>=4&&i<8)yk.draw(i>5?[[-.8,.9,-.5],[-.1,1.0,-.95],[.45,1.35,-.9],[.75,1.55,-.6],[.82,1.35,-.3]]:[[-.6,.98,.14],[-.3,1.15,.4],[.02,.95,.46],[.14,.86,.3],[.0,.84,.12],[-.1,.95,.28],[.25,1.35,.6],[.7,1.5,.5],[.82,1.33,.3]],ex((t-PRESS-.25)/.75),t,.014,i>5?.006:.0085);
  if(on&&t>7.0&&(i===6||i===7||i===9||i===11))yk.wave([1.0,1.36,-.05],t-7.0,.75);yk.press([-.4,.7,0],t-PRESS);
  if(i===2||i===4||i===5)ck.set(t<PRESS?60:t<6.7?52:47);
  if(i===10){const o=.62+.3*Math.abs(Math.sin(t*7.5)),s=new THREE.Shape();s.moveTo(-6,-4);s.lineTo(6,-4);s.lineTo(6,4);s.lineTo(-6,4);const c=new THREE.Path();c.absellipse(0,.5-o,1.35,o,0,6.2832,true);s.holes.push(c);hole.geometry.dispose();hole.geometry=new THREE.ShapeGeometry(s,60);lip.position.set(0,.5-o,0);lip.scale.set(1.35,o,1);tng.position.y=.5-2*o-.02;const b=.35*Math.max(0,Math.sin(t*9));fk.rotation.set(b,0,-.1+.08*Math.sin(t*6));fk.position.y=.1-.05*b;arm.rotation.z=.6*Math.sin(t*19)-.1}}
go({over:t=>{const k=cl((t-BACK)/.15)*(1-.75*cl((t-17.3)/.2));if(k>0){const o=K.o2;o.save();o.globalCompositeOperation='multiply';o.globalAlpha=.75*k;o.fillStyle='#7f9cff';o.fillRect(0,0,1920,1080);o.restore()}},END:19.85,PRESS,BACK,shots,world,hits:[[1.56,.012],[2.68,.012],[4.92,.014],[9.22,.014],[10.74,.02],[12.36,.025],[13.32,.035],[14.05,.025],[14.87,.02],[BACK+.02,.02],[17.32,.012]],
 lines:[[0,'수요일은 소개팅.'],[1.55,'솔로 탈출 각이죠.'],[2.66,'이런 날 쓰라고 있는 거잖아요.'],[4.9,'제발. 제발 마음에 든다고 해라.'],[7.24,''],[10.72,'어? 헐, 벌써 고백을?'],[12.35,''],[BACK,'네. 갑분싸.'],[17.3,'당신은 그날 입 꾹 다물고'],[18.55,'밥만 먹었어요.']],
 thinks:[{a:7.26,b:8.05,s:'말할까?',x:480,y:210,w:520,p:DD,z:100},{a:8.1,b:9.2,s:'말하지 말까?',x:480,y:210,w:680,p:DD,z:94},{a:9.22,b:10.72,s:'아, 말해 줘야 되는데.',x:600,y:170,w:1040,p:DD,z:90},{a:12.38,b:13.3,s:'와 씨, 고춧가루가',x:560,y:170,w:920,p:DD,z:92},{a:13.4,b:14.85,s:'말할 때마다 인사하네.',x:960,y:930,w:1120,z:92,h:210}]});
