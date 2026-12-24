// 11장. 다음 날 저녁, 엄마 전화 (19.0초)
import {THREE,V,tex,chMat,mesh,sweep,soft,box,put,std,io,ex,mx,col,kit,boxRoom,pic,cityDraw,plant,cyl,lathe,ball,G3,T,INK,NC,basic,W1,light,at} from './kit.js';import {hand} from './cast.js';
const K=await kit('다음날저녁,전화가와요.밥은먹었어?응끊을게맨똑같죠냐다는십오초그러고보니까엄마한테번도안썼니~^^ㅇ받기거절통종료부재중월화수목금토일시분0123456789:나오후',{bg:'#0a0a2e'}),{S,scene,cam,L,yk,ck,hero,go}=K;ck.visible=false;
/* 밤의 내 방 */
const R=G3(scene);boxRoom(R,{b:[-2.6,2.6,-1.35,3.2],h:2.6,wall:['dot','#6a78e0','#8492f0'],low:'#4a3ab8',floor:['wood','#7a5a9a','#604080'],ceil:'#5a5ac0'});pic(R,1.5,1.05,[-1.15,1.62,-1.32],[0,0,0],cityDraw('night'),{fr:'#b8b0ff',cross:1});plant(R,[-2.1,0,-.9],1.2);
box(2.3,.3,1.35,std('#ff8a4a',{roughness:.5}),R,[-.25,.15,-.5],[0,0,0],{rad:.04});box(2.24,.2,1.3,std('#cfd8ff',{roughness:.9}),R,[-.25,.37,-.5],[0,0,0],{rad:.08});box(1.1,.1,1.33,std('#ff5fae',{roughness:.9}),R,[-.85,.45,-.5],[0,0,0],{rad:.05});box(.5,.16,.34,std('#ffffff',{roughness:.9}),R,[.55,.52,-.95],[-.35,0,0],{rad:.07});
const TB=[1.28,0,-.1];cyl(.27,.27,.04,std('#ffb35a',{roughness:.4}),R,[TB[0],.56,TB[2]]);cyl(.035,.045,.54,std('#ffb35a'),R,[TB[0],.28,TB[2]]);cyl(.17,.19,.03,std('#ffb35a'),R,[TB[0],.015,TB[2]]);
const lampG=G3(R,[TB[0]+.12,.58,TB[2]-.13]);cyl(.06,.07,.02,std('#ffe600'),lampG,[0,.01,0]);cyl(.01,.01,.24,std('#ffe600'),lampG,[0,.13,0]);lathe([[.05,.36],[.13,.22],[.125,.22],[.045,.36]],std('#ffe600',{side:2}),lampG);
/* 휴대폰 */
const st={m:'ring',t:0};const scr=(g,w,h)=>{const t=st.t,s=g.createLinearGradient(0,0,0,h);if(st.m==='chat'){g.fillStyle='#a9c8f0';g.fillRect(0,0,w,h);g.fillStyle='#8fb2e4';g.fillRect(0,0,w,h*.1);T(g,'엄마',w/2,h*.055,w*.11,INK,'Black Han Sans');const b=(y,s,me)=>{g.font=`${w*.092}px Jua`;const bw=g.measureText(s).width+w*.1,x=me?w*.95-bw:w*.05;g.fillStyle=me?'#ffe600':'#fff';g.beginPath();g.roundRect(x,y*h,bw,h*.078,h*.022);g.fill();T(g,s,x+bw/2,(y+.041)*h,w*.092,INK)},d=(y,s)=>{T(g,s,w/2,y*h,w*.06,'#4a5a8a')};['월요일','화요일','수요일','목요일','금요일','토요일'].forEach((q,i)=>{const y=.13+i*.29-t;if(y>1||y<-.3)return;d(y+.015,q);b(y+.045,'밥 먹었니~^^',0);b(y+.14,'ㅇㅇ',1)});g.fillStyle='#8fb2e4';g.fillRect(0,0,w,h*.1);T(g,'엄마',w/2,h*.055,w*.11,INK,'Black Han Sans');return}
  s.addColorStop(0,'#2a6cff');s.addColorStop(1,'#12d0c0');g.fillStyle=s;g.fillRect(0,0,w,h);g.fillStyle='#fff';g.beginPath();g.arc(w/2,h*.3,w*.2,0,7);g.fill();g.fillStyle=INK;for(const q of[-1,1]){g.beginPath();g.arc(w/2+q*w*.07,h*.295,w*.02,0,7);g.fill();g.beginPath();g.arc(w/2+q*w*.13,h*.22,w*.075,0,7);g.fill()}g.beginPath();g.arc(w/2,h*.2,w*.12,0,7);g.fill();g.lineWidth=w*.014;g.strokeStyle=INK;g.lineCap='round';g.beginPath();g.arc(w/2,h*.31,w*.06,.4,2.74);g.stroke();
  T(g,'엄마',w/2,h*.5,w*.25,'#fff','Black Han Sans');T(g,st.m==='ring'?'전화가 와요':st.m==='end'?'통화 종료':'0:'+String(Math.min(15,Math.floor(t))).padStart(2,'0'),w/2,h*.6,w*.105,'#fff');if(st.m==='end')T(g,'0:15',w/2,h*.67,w*.12,'#ffe600','Black Han Sans');
  const bt=(x,c,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,h*.83,w*.12,0,7);g.fill();g.save();g.translate(x,h*.83);g.rotate(r);g.strokeStyle='#fff';g.lineWidth=w*.05;g.beginPath();g.arc(0,w*.045,w*.075,Math.PI*1.12,Math.PI*1.88);g.stroke();g.restore()};if(st.m==='ring'){bt(w*.26,'#ff1f4b',0);bt(w*.74,'#10d060',-2.3)}else bt(w*.5,st.m==='end'?'#8a94b8':'#ff1f4b',0)};
const mkPh=to=>{const g=G3(to);box(.98,1.86,.09,std('#24104f',{roughness:.25}),g,[0,0,0],[0,0,0],{rad:.05});g.sc=pic(g,.88,1.72,[0,0,.05],[0,0,0],scr,{px:900});return g},ph=mkPh(scene);
const PL=new THREE.PointLight('#5aa8ff',0,4,1.3);scene.add(PL);const wv=[0,1].map(()=>[-1,1].map(s=>put(new THREE.TorusGeometry(.13,.006,8,30,1.2),basic({color:'#8fe0ff',...soft(1)}),scene,[0,0,0],[0,0,0],NC)));
/* 지난 통화들 */
const Q=G3(scene,[60,0,0]),cds=[...Array(12)].map((_,i)=>{const g=G3(Q);box(1.5,.52,.05,std(['#2a6cff','#5a4ae8','#12a8c8'][i%3],{roughness:.4}),g,[0,0,0],[0,0,0],{rad:.03});pic(g,1.44,.47,[0,0,.028],[0,0,0],(c,w,h)=>{c.fillStyle='#f4f8ff';c.fillRect(0,0,w,h);T(c,'엄마',w*.06,h*.4,h*.4,INK,'Black Han Sans',{align:'left'});T(c,'월화수목금토일'[i%7]+'요일',w*.06,h*.78,h*.2,'#7a84a8','Jua',{align:'left'});T(c,'0:15',w*.94,h*.52,h*.56,'#ff1f4b','Black Han Sans',{align:'right'})},{px:900});return g});
const TH=(()=>{const G=G3(scene),h=hand(chMat('#ffffff',{value:col('#e8ecff')}),[]);h.show('point');h.rotation.set(-Math.PI/2,0,0);G.add(h);return G})();
const shots=[
 {a:0,cam:v=>{const k=io(v/2.6);return{p:mx([1.95,1.35,1.75],[1.22,.86,.85],k),q:mx([.6,.8,-.2],[1.13,.8,-.1],k),f:46,r:.03*(1-k)}}},
 {a:3.1,cam:v=>({p:[.34-.04*v,1.42,.95],q:[.0,1.27,-.0],f:42-1.5*v,r:-.02})},
 {a:6.25,cam:v=>({p:[80.05,.8,2.0-.1*v],q:[80.03,.72,0],f:40,r:.03})},
 {a:7.7,cam:v=>{const k=io(v/3.1);return{p:mx([60,.1,1.35],[60.75,1.0,3.5],k),q:mx([60,0,0],[60.05,.55,-2],k),f:44,r:-.05*k}}},
 {a:10.9,cam:v=>({p:[80.25-.08*v,1.05,2.6-.1*v],q:[80,1,0],f:41,r:-.03})},
 {a:13.15,cam:v=>({p:[.34-.03*v,.98,.95],q:[.03,.76-.02*v,.25],f:40-1.5*v,r:.03})},
 {a:15.7,cam:v=>{const k=io(v/3.2);return{p:mx([.3,1.42,1.0],[.95,1.55,2.35],k),q:mx([0,1.24,0],[.15,.95,-.1],k),f:43,r:0}}}];
function world(t,i,v){const rm=i<2||i>4;R.visible=hero.visible=rm;Q.visible=i===3;const big=i===2||i===4;scene.background.set(i===3?'#1a1a5a':i===2?'#141440':i===4?'#24246a':'#0a0a2e');S.frz=0;const lit=t<7.7;
  light(L,i===3?[60,0,0]:big?[80,1,0]:[0,1,0],[-2,4,3],5);L.freeze(0,[0,3,2],[0,1,0],rm?{sun:i===6?.5:.32,key:i===6?.6:.42,hemi:.7,env:.2}:{sun:2,key:1.2,env:.4});L.sun.color.set(rm?'#7a8aff':'#ffffff');L.key.color.set(rm?'#8f9aff':'#fff4ff');L.hemi.color.set(rm?'#7a8cff':'#ffffff');
  // 휴대폰
  const m=i===0?'ring':i===4?'chat':t<7.15?'call':'end',ts=m==='chat'?.02+.56*io(v/1.9):m==='call'?12.2+(t-3.1)*.75:0;if(m!==st.m||ts!==st.t){st.m=m;st.t=ts;ph.sc.tx.redraw()}
  ph.visible=i!==3&&i!==6||false;const bz=i===0?(Math.sin(t*4.2)>-.2?1:0):0;PL.intensity=0;
  if(i===0){at(ph,[1.13+.004*bz*Math.sin(t*90),.8,-.08],[-.16,.12,.015*bz*Math.sin(t*84)],.23);PL.position.set(1.1,.9,.25);PL.intensity=1.1+.6*bz}
  if(i===1){at(ph,[.0,.86,.5],[-.55,Math.PI,0],.2);PL.position.set(0,1.02,.5);PL.intensity=1.5}
  if(big)at(ph,[80,1,0],[0,i===2?-.08:.1,i===2?.03:-.03],.9);if(i===5||i===6)ph.visible=false;
  wv.forEach((p,n)=>p.forEach((w,j)=>{const s=j?1:-1;w.visible=i===0&&bz>0;w.position.set(1.13+s*(.02+.03*n),.8,-.06);w.scale.setScalar(1+n*.35);w.rotation.z=(j?-.6:Math.PI-.6);w.material.opacity=.8*(.5+.5*Math.sin(t*22-n*2))}));
  TH.visible=i===2;if(i===2){const k=io(v/.75),pr=Math.exp(-Math.pow((v-.9)*9,2));at(TH,mx([80.62,.12,.6],[80.13,.4,.17],k),[-1.15,0,.35],1.7);TH.position.z-=.07*pr}
  // 지난 통화 카드
  if(i===3)cds.forEach((g,n)=>{const k=ex((v-.0-n*.17)/.3);g.visible=k>.02;g.position.set(((n*37)%5-2)*.22*(n?1:0),n?.18*n-.25*(n%2):0,-n*.55+(1-k)*2.2);g.rotation.set(0,((n*13)%5-2)*.05,((n*29)%5-2)*.035);g.scale.setScalar(.6+.4*k)});
  // 주인공: 침대에 걸터앉음
  hero.position.set(0,0,0);hero.rotation.y=0;hero.tint.copy(col('#aab4ff')).lerp(W1,i===1?.45:.25);const talk=(a,b)=>t>a&&t<b&&Math.sin(t*17)>-.1;
  let h={t,hL:[-.16,.2,.36],hR:[.16,.2,.36],mouth:'flat',look:[0,-.3]};
  if(i===0)h={...h,yaw:.75*io((t-.35)/.35),look:[.7*io((t-.3)/.3),-.4],brow:-.15,browH:t>.4?.35:0,hR:mx([.16,.2,.36],[.42,.24,.3],io((t-2.2)/.6)),gR:'open',dR:[.5,0,.8]};
  if(i===1)h={...h,yaw:.12,pitch:.12,look:[.0,-.65],brow:t<4.95?-.15:-.05,open:.8,mouth:t<4.95?'flat':talk(5.0,5.4)||talk(5.55,6.2)?'o':'flat',hL:[-.13,.3,.42],hR:[.13,.3,.42],gL:'open',gR:'open',dL:[.6,.4,.4],dR:[-.6,.4,.4]};
  if(i>=5){const f=Math.sin(t*2.6);h={...h,look:[-.15,-.85],pitch:.2,brow:-.6,browH:.1,open:.72,mouth:'flat',tail:[[-.1,.42,.17],[-.1,.36,.27],[-.06,.31,.35],[-.01+.02*f,.27+.01*f,.42]],hL:[-.09,.25,.4],hR:[.09+.012*f,.27+.012*Math.cos(t*2.6),.42],gL:'open',gR:'fist',dL:[.7,.2,.4],dR:[-.7,.1,.5]};if(i===6){const k=io((v-1.1)/.6);h={...h,look:[-.15+.3*k,-.85+.85*k],pitch:.2-.2*k,yaw:.25*k,open:.72+.2*k,roll:.04*k}}}
  hero.pose(h)}
go({END:19,shots,world,hits:[[7.15,.008]],lines:[[0,'다음 날 저녁, 전화가 와요.'],[3.1,'밥은 먹었어?'],[4.95,'응, 먹었어. 끊을게.'],[7.7,'맨날 똑같죠.'],[9.0,'밥 먹었냐, 먹었다, 끊는다.'],[11.7,'십오 초.'],[13.15,'그러고 보니까요.'],[15.0,'엄마한테는, 한 번도 안 썼어요.']]});
