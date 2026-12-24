// 2장. 엄마 택배 (35초): 상자 -> 목도리와 시계 -> 멈춘 세상 -> 기사님 속마음 -> 계단 -> 규칙
import * as THREE from 'three';
import {V,tex,chMat,mesh,sweep,dyn,person,soft,knitMap} from './cast.js';
import {box,put,std} from './room.js';
import {stage,endAt,io,ex,mx,bl,col,jamo,clock} from './stage.js';
import {room,parcel,kimchi,water,note,yard,stairs,SX,SH,SD} from './s02_sets.js';
const S=await stage('시작은지난주,엄마가보낸택배였어요.김치한통또그리고직접뜬목도리맨밑에는고등학교때당신이세번집어던진자명종이번엔던지지마라두르고딱눌렀더니헐세상이멈춰요실이한가닥풀리더니창밖기사님귀에톡무슨두통이야허리나가겠네물이라도잔달랄걸…들리죠?저분속마음이에요미안해진들고뛰어내려가요규칙은개하루에딱사람1분그러니까진짜중요한데만써야돼요ㅎㅠ송장받는꿀사과10kg빠름주의시간표월화수목금수능D-동층:23456789 -!'),{scene,cam,R,o2}=S;
const rm=room(scene),yd=yard(scene),st=stairs(scene),bx=parcel(scene),k1=kimchi(scene),k2=kimchi(scene),k3=kimchi(scene),k4=kimchi(scene),glass=water(scene),nt=note(scene),ck=clock(),Y=yd.Y;
const hero=person({id:'hero',p:[0,0,0],stand:true,pants:'#3a2bd8',cuff:'#3a2bd8',hair:'three',scarf:true,shoe:'#ff2f5e'}),cou=person({id:'courier',p:[.2,Y,-7.5],stand:true,pants:'#33327a',cuff:'#7fdcff',hair:'cap',towel:true,old:true,bw:.05,rx:.045,ry:.066,shoe:'#24104f',ph:1});scene.add(hero,cou);
const letters=['ㅈ','ㅅ','ㅈ','ㅅ'].map((c,i)=>jamo(scene,c,['#ff4fa3','#ffe600','#00d5ff','#12e08a'][i])),bolt=jamo(scene,'번개','#ffe600'),bolt2=jamo(scene,'번개','#ff2f5e');
const pawn=['#a99bff','#a99bff','#a99bff','#ffe600','#a99bff'].map(c=>{const G=new THREE.Group(),m=chMat(c,{value:col('#fff')});scene.add(G);mesh(new THREE.LatheGeometry([[.001,0],[.055,0],[.055,.018],[.03,.05],[.024,.09],[.001,.1]].map(p=>new THREE.Vector2(...p)),30),m,{ink:true,to:G});mesh(new THREE.SphereGeometry(.043,24,18),m,{ink:true,to:G,p:[0,.13,0]});return G});
/* 빛 */
const sun=new THREE.DirectionalLight('#ffe2a0',4.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.015;sun.shadow.radius=2.4;const key=new THREE.DirectionalLight('#fff4ff',1.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=7;const hemi=new THREE.HemisphereLight('#f3ecff','#ffb066',.8),spot=new THREE.SpotLight('#fff0b8',0,9,.55,.55,1);scene.add(sun,sun.target,key,key.target,hemi,spot,spot.target);
const aim=(l,q,d,e)=>{l.target.position.set(...q);l.position.set(q[0]+d[0],q[1]+d[1],q[2]+d[2]);Object.assign(l.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.05,far:24});l.shadow.camera.updateProjectionMatrix()};
/* 노란 실, 날아다니는 목도리 */
const yarn=dyn(scene,new THREE.MeshBasicMaterial({color:'#fff200'}),{ink:true,shadow:false}),glow=dyn(scene,new THREE.MeshBasicMaterial({color:'#ffd000',opacity:.3,...soft(1)}),{ink:false,shadow:false}),rib=dyn(scene,chMat('#ffffff',{value:col('#fff')},{map:knitMap(6,16),rim:.4}),{ink:true});
const pulse=[0,1,2].map(()=>put(new THREE.TorusGeometry(1,.022,10,72),new THREE.MeshBasicMaterial({color:'#fff200',...soft(1)}),scene,[0,0,0],[0,0,0],{cast:false})),ring=put(new THREE.TorusGeometry(1,.02,10,80),new THREE.MeshBasicMaterial({color:'#fff200',...soft(1)}),scene,[0,0,0],[Math.PI/2,0,0],{cast:false});
const CH=[.2,Y+1.507,-7.5],EAR=[.52,Y+1.49,-7.5];
const route=a=>new THREE.CatmullRomCurve3([V(...a),V(.55,1.25,-.5),V(.8,1.5,-1.7),V(.82,1.45,-2.6),V(1.1,-.2,-4.4),V(1.35,-3.6,-6.2),V(1.05,Y+1.62,-7.2),V(...EAR)],false,'centripetal'),RA=route([.27,.66,.16]),RB=new THREE.CatmullRomCurve3([V(.64,.98,-2.0),V(.6,.8,-2.6),V(.9,-.6,-4.4),V(1.35,-3.6,-6.2),V(1.05,Y+1.62,-7.2),V(...EAR)],false,'centripetal');
const drawYarn=(c,k,t,w=.02,r=.0085)=>{yarn.visible=glow.visible=k>.004;if(!yarn.visible)return;const P=[],n=26;for(let i=0;i<=n;i++){const u=i/n*k,p=c.getPoint(u),e=Math.sin(i/n*Math.PI);p.y+=Math.sin(u*46-t*13)*w*e;p.x+=Math.cos(u*39-t*11)*w*e;P.push(p)}yarn.set(sweep(P,r,r,{n:110,m:8}));glow.set(sweep(P,r*3.2,r*3.2,{n:80,m:8}))};
/* ---------- 시간표 ---------- */
const PRESS=13.1,FZ=13.25,BACK=25.95,END=35.3,TAP=18.86;
const rot=(c,r,a,y)=>[c[0]+Math.cos(a)*r,y,c[2]+Math.sin(a)*r];
const shots=[
 {a:0,cam:v=>{const k=ex(v/.75);return{p:[1.2,2.35-1.27*k-.05*v,2.17],q:[1.2,.4,2.12],f:46,r:.55*(1-k)-.05+.02*v}}},
 {a:2.0,cam:v=>{const k=ex(v/.5);return{p:mx([.95,.2,1.75],[.42,.5,1.85],k),q:[0,.78,.15],f:52-6*k-2*v,r:.1-.06*k}}},
 {a:2.98,cam:v=>{const k=ex(v/.4),m=ex((v-.9)/.35);return{p:mx(mx([.6,.55,1.6],[.35,.75,2.3],k),[-.15,.9,2.15],m),q:mx([-.1,.95,.3],[-.42,.62,.4],m),f:50-4*m,r:-.05+.08*m}}},
 {a:4.9,cam:v=>{const k=ex(v/.45);return{p:mx([-.3,.4,1.9],[.12,1.0,1.95],k),q:mx([0,1.25,.3],[0,.95,.1],k),f:52-7*k-3*v,r:.09*(1-k)}}},
 {a:6.38,cam:v=>{const k=ex(v/.35);return{p:[.05*Math.sin(v*2),.07,.62],q:[.02,1.1,.45],f:86-14*k-5*v,r:.16*(1-k)-.05*v,foc:1.0}}},
 {a:7.65,cam:v=>({p:[-1.2-.12*v,1.42,.35+.12*v],q:[-1.2,1.5,2.58],f:50,r:-.04+.03*v})},
 {a:9.1,cam:v=>{const k=ex(v/.4);return{p:mx([.5,.95,1.75],[.1,.78,1.38],k),q:[.02,.76,.4],f:48-5*k-4*v,r:.08-.1*k}}},
 {a:10.17,cam:v=>{const k=ex(v/.3);return{p:[.0,1.2,1.62-.22*k-.025*v],q:[0,1.2,1.12],f:42,r:.1*(1-k)-.02*v}}},
 {a:11.76,cam:v=>{const k=ex(v/.4);return{p:[2.42-.14*k-.03*v,1.3,.3],q:[0,1.3,.3],f:45,r:.03*(1-k),foc:2.2}}},
 {a:FZ,cam:v=>{const k=io(v/1.75),a=k*Math.PI*2-.1*(1-k);return{p:rot([0,0,.3],1.95-.05*Math.sin(k*Math.PI)-.1*k,a,1.3+.35*Math.sin(k*Math.PI)),q:[0,1.17,.3],f:54-7*k,r:.09*Math.sin(k*Math.PI*2)}}},
 {a:15.16,cam:v=>{const k=ex(v/.45),m=io((v-.35)/.8);return{p:mx([1.1,.9,.95],[1.45,1.35,1.0],m),q:mx([.2,.85,.2],[.12,1.3,.2],m),f:46-6*k+8*m,r:-.08+.1*m}}},
 {a:16.7,cam:v=>{const k=.02+.965*io(v/1.7),u=Math.max(0,k-.1),p=RA.getPoint(u),q=RA.getPoint(Math.min(1,k+.02)),b=Math.sin(Math.min(1,v/1.7)*Math.PI);return{p:[p.x+.1+.55*b-.95*io((v-.8)/.8),p.y+.3+.25*b,p.z+.3+.5*b+1.0*io((v-.85)/.8)],q:[q.x,q.y,q.z],f:62+10*b,r:-.32*Math.sin(v/1.7*Math.PI*2)}}},
 {a:18.45,cam:v=>{const k=ex(v/.35);return{p:mx([1.9,Y+1.9,-6.0],[1.22,Y+1.62,-6.55],k),q:[.4,Y+1.47,-7.45],f:48-8*k-3*v,r:.12*(1-k)}}},
 {a:19.43,cam:v=>{const a=1.95-.32*v;return{p:rot([.2,0,-7.5],2.35-.1*v,a,Y+1.3),q:[.2,Y+1.5,-7.5],f:47,r:.04*Math.sin(v*2)}}},
 {a:21.1,cam:v=>{const k=ex(v/.3);return{p:mx([2.6,Y+.5,-6.2],[2.15,Y+.72,-6.3],k),q:[.12,Y+1.12,-7.5],f:52-6*k,r:.12-.05*k}}},
 {a:22.25,cam:v=>{const k=ex(v/.35);return{p:mx([-.1,Y+1.35,-5.0],[.05,Y+1.4,-5.5],k),q:[.2,Y+1.47,-7.5],f:47-3*k-2.5*v,r:-.05+.03*v}}},
 {a:24.1,cam:v=>{const k=ex(v/.45),m=ex((v-1.15)/.35);return{p:mx(mx([2.4,.9,-5.2],[1.55,1.55,-4.0],k),[1.05,1.58,-3.35],m),q:mx([.8,1.42,-1.9],[.82,1.5,-1.9],m),f:46-3*m,r:.09-.08*k}}},
 {a:26.27,cam:(v,t)=>{const z=runZ(t),y=-z/SD*SH;return{p:[SX+.34+.1*Math.sin(v*3),y+.35+.25*v,z+2.45],q:[SX,y+1.17,z+.1],f:56,r:.09*Math.sin(v*8.2)}}},
 {a:28.35,cam:v=>{const k=ex(v/.4);return{p:mx([-1.9,Y+1.0,-4.6],[-.35,Y+1.35,-4.95],k),q:[-.22,Y+1.22,-7.4],f:50-5*k-2*v,r:-.1*(1-k)}}},
 {a:29.5,cam:v=>{const k=ex(v/.35);return{p:mx([.5,1.4,2.7],[.12,1.02,1.95],k),q:[0,.92,.1],f:46-2*v,r:.1*(1-k)}}},
 {a:30.4,cam:v=>{const k=ex(v/.35),m=ex((v-.28)/.2);return{p:mx([.95,.5,1.7],[.62,.62,1.6],k),q:[.1,.66,.45],f:50-5*m-2*v,r:-.08+.05*k}}},
 {a:31.6,cam:v=>({p:[-.18+.1*v,.86,2.1-.12*v],q:[0,.78,.4],f:46-2*v,r:.05-.05*v})},
 {a:32.42,cam:v=>{const k=io(v/1.5);return{p:mx([-.5,.45,.95],[.15,.7,.5],k),q:mx([.8,1.45,-1.9],[.8,1.42,-1.9],k),f:55-6*k,r:.07-.05*k}}},
 {a:33.95,cam:v=>{const k=ex(v/.3);return{p:[.8+.14*(1-k),1.47,-3.05+.42*k+.05*v],q:[.8,1.545,-1.5],f:44-10*k-3*v,r:-.07+.03*k}}}];
const runZ=t=>.25+Math.max(0,t-26.27)*2.0;
const THR=[7.95,8.4,8.85],LT=[26.42,26.72,27.02,27.32];
const hits=[[.2,.03],[2.86,.012],[3.62,.02],[4.42,.028],[5.52,.014],...THR.map(t=>[t,.03]),[12.36,.012],[PRESS,.035],[TAP,.012],[21.35,.022],[29.62,.012],[30.72,.02],[31.78,.045],...LT.map(t=>[t,.012])];
const W1=col('#fff'),VI=col('#5a45d8'),SKY=col('#3a2bb0'),CE=col('#e9f6ff'),CD=col('#2a1a80'),SS=col('#ffab7a'),tc=new THREE.Color();
const arc=(a,b,h,k)=>{const p=mx(a,b,k);p[1]+=4*h*k*(1-k);return p},at=(g,p,r=[0,0,0],s=1)=>{g.visible=true;g.position.set(...p);g.rotation.set(...r);g.scale.setScalar(Math.max(.001,s))},SQ={rise:-.42,fL:[-.2,.05,.1],fR:[.2,.05,.1]};
const LOC=i=>i<=10||i===11?'room':i<=15?'yard':i===16?'win':i===17?'stairs':i===18?'yard':'room';
function world(t,i){const v=t-shots[i].a,L=LOC(i),tipOut=i===11&&v>.72,inY=L==='yard'||tipOut;
  const fz=S.frz=io((t-FZ)/.3)*(1-io((t-BACK)/.2)),tf=t<FZ?t:FZ+Math.max(0,t-BACK),dusk=i>=22?1:0;
  rm.G.visible=L==='room'||L==='win';yd.G.visible=L!=='stairs';st.G.visible=L==='stairs';
  if(L==='stairs')aim(sun,[SX,-1.5,2.5],[-3,7,4],5),aim(key,[SX,-1.5,2.5],[2,5,7],5);else if(L==='win')aim(sun,[.5,.5,-2],[3,6,-8],5),aim(key,[.8,1,-2],[-1,2,-6],4);else if(inY)aim(sun,[.2,Y+.8,-8],[6,9,4.5],6),aim(key,[.2,Y+1,-8],[-3,4,6],5);else aim(sun,[.2,.2,.1],[-2.2,5.2,-7.4],4.2),aim(key,[0,.4,.3],[-.8,2.1,2.2],3.6);
  sun.intensity=(L==='stairs'?1.6:4.4)*(1-fz)*(dusk?.7:1);sun.color.set(dusk?'#ff8a4a':'#ffe2a0');key.intensity=1.3-1.1*fz;hemi.intensity=(L==='stairs'?1.1:.8)-.45*fz;hemi.color.copy(W1).lerp(VI,fz);if(dusk){hemi.color.set('#ff8f6a');hemi.intensity=.9;key.color.set('#ffb04a')}else key.color.set('#fff4ff');scene.environmentIntensity=(dusk?.3:.62)-.48*fz;yd.sky.color.copy(dusk?SS:W1).lerp(SKY,fz);rm.ceil.color.copy(CE).lerp(CD,fz);rm.ceil.emissiveIntensity=.35*(1-fz);
  spot.intensity=30*fz;if(inY){spot.position.set(-.8,Y+4.2,-4.6);spot.target.position.set(.2,Y+.9,-7.5)}else if(L==='win'){spot.position.set(1.6,3.6,-4.6);spot.target.position.set(.8,1.2,-1.9)}else{spot.position.set(1.2,2.45,1.2);spot.target.position.set(0,.8,.3)}
  hero.tint.copy(W1).lerp(VI,fz*(inY?0:.18));cou.tint.copy(W1).lerp(VI,fz*(i===12&&t<TAP?.6:.05));ck.tint.copy(W1);cou.aura(t>=TAP&&t<BACK);hero.aura(false);
  for(const g of[k1,k2,k3,k4,glass,nt,ck,rib,ring,bolt,bolt2,yarn,glow,rm.mir,...letters,...pawn,...pulse])g.visible=false;if(i===8)at(rm.mir,[1.3,1.3,.3],[0,Math.PI/2,0]);cou.visible=inY;hero.visible=i>0&&(!inY||i===18);rm.dust.visible=fz>.1;rm.bowl.visible=i<19||i>21;rm.table.position.set(...(i>=19&&i<=21?[0,0,.62]:[1.5,0,-.75]));
  rm.fly.forEach((g,n)=>{if(t<PRESS-.25||t>BACK){g.visible=false;return}const k=Math.min(1,(Math.min(t,FZ+.05)-(PRESS-.25))/.45),a=[-.5,.35,1.2,2.2,3.1,4.0,5.0][n],r=[.95,.8,1.0,.85,.95,.8,1.0][n]*.92;g.show=!(i===10&&n<3);g.position.set(Math.cos(a)*r*(.5+.5*k),.5+k*[1.0,.55,1.25,.7,1.1,.6,1.15][n],.3+Math.sin(a)*r*(.5+.5*k));g.rotation.set(n*1.3,n*2.1,n*.7);g.visible=g.show&&g.position.distanceTo(cam.position)>1.15});
  rm.peel.forEach((g,n)=>{g.visible=fz>.05||(t>PRESS-.1&&t<BACK);const a=n*1.05+.1;g.position.set(Math.cos(a)*.72,.75+((n*37)%50)/50*.95,.3+Math.sin(a)*.72);g.rotation.set(n*2.1,n*1.3,n*.6);if(g.position.distanceTo(cam.position)<1.15)g.visible=false});
  rm.crack.forEach((m,n)=>m.visible=i===5&&t>=THR[n]);rm.cur.forEach((m,n)=>{m.rotation.y=.05*Math.sin(tf*1.6+n);m.rotation.x=.02*Math.sin(tf*2.1+n)-(dusk?.1:0)});
  /* 상자와 김치 */
  const op=i<2?ex((t-2.84)/.2):1;bx.visible=L==='room'&&i<=11;bx.open(op);
  if(i===0){const y=t<.2?1.5*(1-(t/.2)**2):.05*Math.exp(-(t-.2)*9)*Math.abs(Math.sin((t-.2)*22));at(bx,[1.2,y,2.0],[0,.06,0])}else{const w=i===1?.02*Math.sin(t*46)*cl((v-.35)/.3):0;at(bx,i>=8?[-.95,0,1.35]:[0,Math.abs(w)*.6,.55],[0,i>=8?.5:0,w])}
  const kp=[-.82,0,.62],a1=cl((t-3.0)/.6),a2=cl((t-3.8)/.6),sq=(t0)=>1;
  if(L==='room'&&t>=3.0&&i!==4&&i!==5){const far=i>=8,b=far?[-1.3,0,-.0]:kp;if(far&&i<19||a1>=0)at(k1,far?b:a1<1?arc([0,.15,.55],kp,1.25,a1):kp,[a1<1?a1*6.283:0,far?.6:.35+(a1<1?a1*3:0),0],1);if(t>=3.8)at(k2,far?[b[0],.253,b[2]]:a2<1?arc([0,.15,.55],[kp[0],.253,kp[2]],1.2,a2):[kp[0]+.02,.253,kp[2]],[a2<1?-a2*6.283:0,far?.45:.2-(a2<1?a2*3:0),0],1)}
  /* 목도리: 날아서 얼굴을 덮는다 */
  if(i===3){const k=cl(v/.32),d=io((v-.3)/.28),s=Math.sin,P=[];const up=[...Array(8)].map((_,n)=>{const u=n/7;return V(.05*s(u*9-t*16),.35+1.75*k*(u)+.05*s(u*7+t*9),.5-.25*u)}),dr=[[0,.62,.34],[.01,.85,.385],[0,1.08,.385],[0,1.28,.33],[0,1.45,.16],[0,1.45,-.1],[0,1.26,-.3],[0,.95,-.36]].map(p=>V(p[0]+.012*s(t*9+p[1]*8),p[1],p[2]));for(let n=0;n<8;n++)P.push(up[n].clone().lerp(dr[n],d));rib.visible=true;rib.set(sweep(P,.13,.026,{side:V(1,0,0),n:50,pow:40}))}
  if(i===8&&t<12.34){const k=io((t-11.76)/.55),r=.5-.3*k,P=[];for(let n=0;n<=26;n++){const u=n/26,a=u*9.4+t*15;P.push(V(Math.cos(a)*r,1.2-.1*u+.06*Math.sin(a+1)*(1-k)+.05,.3+Math.sin(a)*r))}rib.visible=true;rib.set(sweep(P,.028,.085,{side:V(0,1,0).cross(V(0,0,1)),n:90,pow:40}))}
  /* 시계 */
  const left=t<FZ?60:t<BACK?Math.max(0,Math.ceil(60-(t-FZ)*4.75)):t<29?0:60;ck.set(left);ck.btn.position.y=t>=PRESS&&t<BACK?.172:.2;
  if(i===5){for(let n=2;n>=0;n--)if(t>=THR[n]-.22){const u=t-THR[n],C=[[-1.13,1.52],[-1.55,1.28],[-1.27,1.72]][n];if(u<0){const k=1+u/.22;at(ck,[lerp(-1.0,C[0],k),lerp(.75,C[1],k)+.25*Math.sin(k*Math.PI),lerp(.7,2.42,k)],[k*9,Math.PI,k*7],.85)}else at(ck,[C[0]+u*.5*(n%2?-1:1),C[1]+1.1*u-5*u*u,2.42-u*1.3],[u*9,Math.PI,u*8],.85);if(ck.parent!==scene)scene.add(ck);break}}
  if(i===6){const k=ex(v/.45);ck.at(scene,[0,.45+.31*k+.012*Math.sin(t*3),.5],[-.05,.1*Math.sin(t*2),.05*Math.sin(t*4)*(1-k)],.95);at(nt,[.0,.45+.31*k-.245,.56],[0,.1,.04],.85);nt.wave(t,.02)}
  if(i===7){at(nt,[0,1.2,1.12],[0,.05*Math.sin(t*2),.0],1.12);nt.wave(t,.0045)}
  const hold=t>=12.42&&(i===8||i===9||i===10);if(hold){const k=pop((t-12.42)/.18),u=t-PRESS,q=u>=0&&u<.5?.12*Math.exp(-u*9)*Math.cos(u*30):0;ck.at(hero.body,[-.1,.23,.42],[-.1,.05,.05],.74*k*(1+q))}
  if(i===16&&v>.0)ck.at(hero.body,[-.3,.235,.37],[-.15,-.1,.08],.72);
  if(i===21){const k=cl(v/.18),b=v>.18?.05*Math.exp(-(v-.18)*10)*Math.abs(Math.sin((v-.18)*20)):0;ck.at(scene,[0,.36+.29+1.3*(1-k*k)+b,.72],[-.06,.02,.05*Math.exp(-v*6)*Math.sin(v*40)],1.5)}
  if(i>=22)ck.at(hero.body,[-.3,-.02,.02],[0,Math.PI/2,0],.6),ck.visible=false;
  /* 주인공 */
  hero.scarf(t>=12.32);hero.rotation.y=i>=8&&i<=11?Math.PI/2:i===16||i>=22?Math.PI:i===18?1.15:0;hero.position.set(...(i<8?[0,0,-.02]:i<=11?[0,0,.3]:i===16?[.8,0,-1.72]:i===17?[SX,0,0]:i===18?[-.72,Y,-7.15]:i<22?[0,0,i===20?.12:-.24]:[.8,0,-1.55]));hero.rotation.z=0;
  let p={t:tf};const near=(a,b,k)=>mx(a,b,k);
  if(i===1){const k=cl((v-.3)/.2);p={...p,...SQ,lean:.22,hL:[-.25,.18,.46],hR:[.25,.18,.46],gL:'open',gR:'open',dL:[.3,-.2,.9],dR:[-.3,-.2,.9],mouth:k?'grin':'smile',brow:-.1,browH:.6,open:1,blush:.6,look:[0,-.7],pitch:.15,sq:.02*Math.sin(t*46)*k,sway:.03*Math.sin(t*40)}}
  if(i===2){const two=t>=3.95,f=t<3.6?a1:two?a2:1,ey=two?a2:a1;p={...p,...SQ,lean:.05,hL:[-.3,.3,.36],hR:[.3,.3,.36],gL:'open',gR:'open',mouth:t<3.75?(t<3.3?'gasp':'grin'):two?'flat':'smile',brow:t<3.8?-.2:-.05,browH:t<3.8?.7:.15,open:t<4.0?1:.6,blush:t<3.9?.5:0,yaw:lerp(0,-.55,ey),roll:two?-.08:0,look:[-.8*ey,.8*Math.sin(ey*3.14)-.5*ey],blink:bl(t,4.55),pitch:.1*ey-.25*Math.sin(ey*3.14)}}
  if(i===3){const w=v>.6,pk=io((v-.95)/.18);p={...p,...SQ,lean:v>.58?-.06*Math.exp(-(v-.58)*5):.05,sq:w?.07*Math.exp(-(v-.6)*9)*Math.cos((v-.6)*30):0,hL:mx([-.34,.42,.3],[-.17,.62,.42],pk),hR:mx([.34,.42,.3],[.17,.62,.42],pk),gL:pk>.5?'rest':'open',gR:pk>.5?'rest':'open',dL:pk>.5?[.4,.6,.2]:undefined,dR:pk>.5?[-.4,.6,.2]:undefined,mouth:'gasp',brow:-.3,browH:.7,pitch:v<.4?-.25:0,roll:.07*Math.sin(v*16)*Math.exp(-v)}}
  if(i===4)p={...p,...SQ,lean:.62+.03*Math.sin(t*3),rise:-.36,pitch:.62,roll:.1*Math.sin(v*4),hL:[-.33,.12,.52],hR:[.33,.12,.52],mouth:v<.55?'o':'gasp',brow:-.3,browH:.55,look:[.25*Math.sin(v*5),.05],blink:bl(t,6.8),t};
  if(i===6)p={...p,...SQ,lean:.02,hL:[-.235,.4,.4],hR:[.235,.4,.4],dL:[.3,.5,.4],dR:[-.3,.5,.4],gL:'rest',gR:'rest',mouth:'wavy',brow:-.7,browH:.45,look:[.05,-.85],pitch:.12,sweat:1,open:.9};
  if(i===7)hero.visible=false;
  if(i===8){const w=t<12.36,k=pop((t-12.42)/.2),pr=io((t-12.8)/.2),dn=t>=PRESS,wa=t*15,u=t-12.36;p={...p,hL:w?[-.2+.1*Math.cos(wa),.5+.06*Math.sin(wa),.22+.14*Math.sin(wa)]:mx([-.27,.1,.2],[-.13,.04,.38],k),hR:w?[.2+.1*Math.cos(wa+3),.5+.06*Math.sin(wa+3),.22+.14*Math.sin(wa+3)]:mx([.24,.55,.22],[-.08,dn?.44:.53,.36],pr),gR:w?'fist':'open',gL:w?'fist':'open',dL:w?undefined:[.35,.15,.8],dR:!w&&pr>.4?[-.15,-.55,.6]:undefined,mouth:w?'smile':dn?'grin':'smirk',brow:w?0:.5,browH:w?.4:.1,lid:w?0:.4,open:w?1:.8,wink:!w&&t<12.85?.05:1,blush:.5,yaw:w?.15*Math.sin(wa*.5):0,roll:w?.05*Math.sin(wa):-.05,sq:u>=0&&u<.5?.06*Math.exp(-u*9)*Math.cos(u*30):0,sway:u>0?.1*Math.exp(-u*3)*Math.sin(u*14):0,look:[0,pr>.3?-.5:0]}}
  if(i===9){const q=v/1.9;p={...p,t,hL:[-.13,.04,.38],dL:[.35,.15,.8],gL:'open',hR:[.36,.42,.26],gR:'open',dR:[.4,.8,.3],mouth:'gasp',brow:-.35,browH:.8,open:1,look:[Math.sin(v*4.2)*.8,.35*Math.cos(v*3)],yaw:.5*Math.sin(v*3.3),pitch:-.06,sway:0}}
  if(i===10){const g=io((v-.35)/.7);p={...p,t,hL:[-.13,.04,.38],dL:[.35,.15,.8],gL:'open',hR:[.32,.3,.26],gR:'open',mouth:v<.4?'gasp':'o',brow:-.35,browH:.65,look:[lerp(-.3,.5,g),lerp(-.9,.5,g)],yaw:lerp(-.1,.3,g)+.5*io((v-1.25)/.25),pitch:lerp(.22,-.06,g),blink:bl(t,15.5)}}
  if(i===11)p={...p,t,hL:[-.13,.04,.38],hR:[.32,.3,.26],gR:'open',mouth:'gasp',browH:.8,yaw:1.1,look:[.8,0]};
  if(i===16){const c=io((v-1.05)/.22);p={...p,t,lean:.13,hL:[-.3,.12,.36],dL:[0,-.1,1],hR:[.33,.3,.42],gR:'point',dR:[.15,-.55,.75],mouth:c<.5?'gasp':v%.36<.2?'gasp':'o',brow:-.35,browH:.8,yaw:lerp(-.12,-.12,c),pitch:lerp(.35,0,c),look:mx([-.2,-.9],[-.12,.1],c),blink:bl(t,25.1),tail:[[-.1,.42,.17],[-.14,.34,.25],[-.15,.26,.36],[-.16,.21,.44]]}}
  if(i===17){const z=runZ(t),ph=(t-LT[0])/.3*Math.PI,s=Math.sin(ph),c=Math.cos(ph);hero.position.set(SX,-z/SD*SH+.02+.07*Math.abs(s),z);const f=q=>[0,.08+.3*Math.max(0,q),.0];p={...p,t,lean:.2,rise:-.05,fL:[-.13,.1+.32*Math.max(0,s),.12+.2*c],fR:[.13,.1+.32*Math.max(0,-s),.12-.2*c],sL:-.3*Math.max(0,s),sR:-.3*Math.max(0,-s),hL:[-.3,.42+.1*c,.05-.22*c],gL:'fist',hR:[.4,.3+.02*s,.3],gR:'open',dR:[.3,.3,.8],mouth:'gasp',brow:-.9,browH:.4,sweat:1,blush:.4,roll:.06*s,look:[0,-.3],tail:[[.12,.45,.17],[.26,.5,.05],[.3,.55+.05*s,-.18],[.34,.58+.09*c,-.42]],sway:.05*c}}
  if(i===18){const b=io((v-.12)/.25);p={...p,t,lean:.28*b,hL:[-.1,.42,.4],hR:[.12,.42,.4],gL:'open',gR:'open',dL:[.4,.3,.7],dR:[-.4,.3,.7],mouth:'wavy',brow:-1,browH:.4,sweat:1,blush:.6,open:.9,look:[.3,.2],pitch:.02-.16*b,sq:.012*Math.sin(t*16)}}
  if(i===19){const k=pop((t-29.56)/.16);p={...p,...SQ,hL:[-.26,.1,.3],hR:mx([.3,.15,.25],[.33,.55,.24],k),gR:'two',dR:[.05,1,.12],mouth:'smile',brow:.35,browH:.3,look:[0,.1],roll:-.05*k,sq:.03*Math.exp(-Math.max(0,v-.1)*8)}}
  if(i===20){const k=io((v-.14)/.18),d=t>30.72;p={...p,...SQ,lean:.12,hL:[-.3,.12,.3],hR:mx([.3,.55,.3],[.165,d?.37:.4,.5],k),gR:'point',dR:mx([.1,.6,.6],[0,-1,.28],k),mouth:d?'smirk':'flat',brow:.6,browH:0,lid:.3,open:.85,look:[.3,-.8],pitch:.12,yaw:.12}}
  if(i===21){const j=v>.18?Math.exp(-(v-.18)*6):0;p={...p,...SQ,hL:[-.4,.35+.1*j,.2],hR:[.4,.35+.1*j,.2],gL:'open',gR:'open',mouth:v>.18?'gasp':'o',brow:-.3,browH:.7,look:[0,-.7],pitch:.05,rise:-.42+.12*j*Math.sin(Math.min(1,(v-.18)/.2)*3.1)}}
  if(i>=22){const w=t*7;p={...p,t,hL:[-.3,.03,.06],hR:[.3,.03,.06],gL:'fist',gR:'fist',dL:[.8,-.1,.3],dR:[-.8,-.1,.3],mouth:'flat',brow:1,browH:-.35,lid:.85,open:.72,look:[0,.05],pitch:-.03,sway:.03*Math.sin(w),tail:[[.13,.46,.14],[.28,.5,-.02],[.42,.52+.04*Math.sin(w),-.26],[.56,.54+.08*Math.sin(w-1),-.52]],blink:bl(t,34.3),yaw:0}}
  if(hero.visible)hero.pose(p);
  /* 기사님 */
  if(inY){const th=t>=19.43&&t<BACK,A=i===13,B=i===14,C=i===15,hand=i===18,b=io((v-.12)/.25),q={t,ph:1};cou.rotation.y=hand?-1.0:0;cou.position.set(hand?.42:.2,Y,hand?-7.4:-7.5);
    if(!th&&!hand)Object.assign(q,{t:FZ,hL:[-.26,.02,.12],hR:[.27,.84,.25],gR:'fist',mouth:'wavy',brow:-.7,browH:.2,open:t>TAP?1:.75,lid:-.4,sweat:0,look:[.1,-.2],lean:.05,roll:.05});
    if(A){const k2=t>=20.15;Object.assign(q,{hL:[-.33,.4,.3],hR:[.33,.4,.3],gL:'open',gR:'open',dL:[-.4,.8,.4],dR:[.4,.8,.4],mouth:k2?'gasp':'wavy',brow:k2?.7:-.4,browH:k2?.2:.5,look:[k2?.9:-.9,.3],yaw:k2?.3:-.3,sweat:1,sq:.03*Math.exp(-Math.max(0,t-(k2?20.15:19.55))*7)})}
    if(B){const e=Math.exp(-Math.max(0,t-21.35)*3);Object.assign(q,{lean:.5+.04*Math.sin(t*30)*e,pitch:-.25,rise:-.08,hL:[-.24,.12,-.14],hR:[.24,.12,-.14],dL:[.5,-.4,-.3],dR:[-.5,-.4,-.3],mouth:'gasp',brow:-1,browH:.5,open:.15,sweat:1})}
    if(C){const w=t>=22.65;Object.assign(q,{hL:[-.2,.32,.4],hR:[.2,.32,.4],gL:w?'open':'rest',gR:w?'open':'rest',dL:[.2,.8,.4],dR:[-.2,.8,.4],mouth:w?'drool':'wavy',brow:-.9,browH:.6,look:[.1,w?.55:0],blush:w?.6:.2,sweat:1,roll:.07*Math.sin(t*2.4),pitch:w?-.08:.05})}
    if(hand)Object.assign(q,{hL:mx([-.28,.05,.12],[-.14,.38,.4],b),hR:mx([.28,.05,.12],[.18,.42,.38],b),gL:'open',gR:'open',mouth:v>.4?'grin':'o',brow:-.3,browH:.7,blush:.7,look:[-.1,-.2],lean:.06*b});cou.pose(q)}
  if(i===13){const a=pop((t-19.5)/.25),b=pop((t-20.1)/.25);if(a>0)at(k3,[-.62,Y+1.38+.03*Math.sin(t*3),-7.15],[.1,.35+.2*Math.sin(t*2),.12],1.45*a);if(b>0)at(k4,[1.02,Y+1.38+.03*Math.sin(t*3+2),-7.15],[.1,-.35+.2*Math.sin(t*2+1),-.12],1.45*b)}
  if(i===14){const y=(1-io(v/.24))*.9,sh=.012*Math.sin(t*40);at(k3,[.2+sh,Y+1.22+y,-7.62],[.42,0,0],1.5);at(k4,[.2-sh,Y+1.57+y*1.6,-7.52],[.42,.1,0],1.5);const f=pop((t-21.35)/.15);if(f>0){at(bolt,[.62,Y+.86,-7.72],[0,1.05,.25+.12*Math.sin(t*37)],.36*f*(1+.1*Math.sin(t*50)));at(bolt2,[.72,Y+1.02,-7.4],[0,1.05,-.45+.12*Math.sin(t*31)],.25*f)}}
  if(i===15){const k=pop((t-22.6)/.28);if(k>0)at(glass,[.2+.0,Y+1.02+.03*Math.sin(t*4),-6.88],[.12,t*1.4,.1*Math.sin(t*3)],1.75*k)}
  if(i===17){const f=hero.position;at(glass,[f.x+.44,f.y+.65+.29,f.z+.42],[.3*Math.sin(t*20),0,.25*Math.sin(t*17)],1.15);letters.forEach((m,n)=>{const u=t-LT[n];if(u<0)return;const k=pop(u/.24),h=io(u/.34),X=[-1.05,-.62,.62,1.05][n],b=Math.exp(-u*5)*Math.sin(u*22)*.12;at(m,[SX+lerp(n%2?.13:-.13,X,h),f.y-.07*Math.abs(Math.sin((t-LT[0])/.3*Math.PI))+lerp(.1,1.42+[0,.13,.13,0][n],h)+b,f.z+lerp(.2,.05,h)],[-.08,-X*.2,[.14,.05,-.05,-.14][n]+.5*b],.4*k)})}
  if(i===18)at(glass,[-.2,Y+.98,-6.98],[0,0,0],1.25);
  pawn.forEach((g,n)=>{if(i!==20)return;const u=t-30.72,h=n===3&&u>0?.02*Math.exp(-u*4)*Math.abs(Math.sin(u*18)):0;at(g,[-.33+n*.165,.358+h,.7+.02*Math.cos(n*2)],[0,0,n!==3&&u>0?.05*Math.exp(-u*7)*Math.sin(u*40+n):0],n===3&&u>0?1.12:.95)});
  /* 실 */
  if(i===10){const k=io((v-.12)/.85),go=io((v-1.25)/.28),P=[];for(let n=0;n<=16;n++){const u=n/16,q=V(.27+.2*Math.sin(u*3.1)*k+.03*Math.sin(u*9-t*9)*k,.66+.9*u*k,.16+.05*Math.cos(u*8-t*8)*k+.05*u);q.lerp(RA.getPoint(u*.2),go);P.push(q)}drawYarn(new THREE.CatmullRomCurve3(P),k,t,.0,.0095)}
  if(i===11)drawYarn(RA,.02+.965*io(v/1.7),t,.03,.012);
  if(i===12)drawYarn(RA,t<TAP?.965+.035*io((t-18.55)/.3):1,t,.02);if(i>=13&&i<=15)drawYarn(RA,1,t,.03);if(i===16&&t<BACK)drawYarn(RB,1,t,.03);
  if(i>=12&&i<=15&&t>TAP)pulse.forEach((m,n)=>{const k=((t-TAP)*1.1+n/3)%1;m.visible=true;m.position.set(...CH);m.lookAt(cam.position);m.scale.setScalar(.42+.75*k);m.material.opacity=.5*(1-k)});
  const w=(t-PRESS)/.55;if(w>0&&w<1){ring.visible=true;ring.position.set(0,1.0,.3);ring.scale.setScalar(.1+3*ex(w));ring.material.opacity=1-w}
  yd.birds.forEach((g,n)=>{g.visible=L!=='room'||tipOut||i===11;const f=fz>.5,wg=f?.5-.3*n:Math.sin(t*24+n)*.9;at(g,[[1.85,Y+2.35,-8.0],[-1.3,Y+2.1,-7.9],[2.1,-1.6,-6.0]][n],[-.15,[.8,-.7,2][n],.1]);g.visible=i!==18;g.w.forEach((h,s)=>h.rotation.z=(s?1:-1)*wg)});
}
const lines=[[0,'시작은 지난주, 엄마가 보낸 택배였어요.'],[2.98,'김치 한 통.'],[3.8,'김치 한 통. 또 김치 한 통.'],[4.9,'그리고 직접 뜬 목도리.'],[6.38,'맨 밑에는, 고등학교 때 당신이'],[7.95,'세 번 집어 던진 자명종.'],[10.17,''],[11.76,'목도리 두르고 딱 눌렀더니,'],[FZ,'헐. 세상이 멈춰요.'],[15.16,'목도리에서 실이 한 가닥 풀리더니,'],[17.2,'창밖 택배 기사님 귀에 톡.'],[19.43,''],[24.1,'들리죠? 저분 속마음이에요.'],[26.27,'미안해진 당신은 물 들고 뛰어 내려가요.'],[29.5,'규칙은 두 개.'],[30.4,'하루에 딱 한 사람.'],[31.6,'딱 1분.'],[32.42,'그러니까, 진짜 중요한 데만 써야 돼요.']];
const think=(t,a,b,s,x,y,w,to)=>{if(t<a||t>=b)return;const k=pop((t-a)/.2);group(x,y,k,Math.sin(t*4)*.015,()=>{cloud(0,0,w,220,{n:13,to,ts:.9});txt(s,0,4,86,{font:'Gaegu',weight:700})})};
function overlay(t){const fl=t-PRESS;if(fl>=0&&fl<.12){o2.fillStyle=`rgba(255,240,180,${.75*(1-fl/.12)})`;o2.fillRect(0,0,1920,1080)}const fb=t-BACK;if(fb>=0&&fb<.12){o2.fillStyle=`rgba(255,255,255,${.6*(1-fb/.12)})`;o2.fillRect(0,0,1920,1080)}
  const H=S.proj([CH[0],CH[1]+.45,CH[2]]);think(t,19.5,21.1,'무슨 김치가 두 통이야.',960,165,960,[H[0]-960,H[1]-165]);think(t,21.2,22.25,'허리 나가겠네.',610,190,640,[330,150]);think(t,22.35,24.1,'물이라도 한 잔 달랄걸…',960,160,1080,[H[0]-960,H[1]-160]);
  let s='';for(const[a,x]of lines)if(t>=a)s=x;caption(s)}
S.run({shots,hits,world,overlay});window.ready=(async()=>{ck.set(59);ck.set(60);render(0);return endAt(END)})();
