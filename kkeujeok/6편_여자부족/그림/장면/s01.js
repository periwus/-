// 1. 삼 퍼센트밖에 없어
import{by,cam,X,play,CM,O,F,KF,A,PR,set,mx,io,eo,ei,sg,cl,rnd,back,PI,cast,kit,hold,slope,big,weeps,DS,DZ,UP,at3,pw,add3,S2D,txt,boom,flash,zoomL,spd,black,rew,puff,THREE,bowP,wc,vortex,pop}from'../공통.js';
set('비탈',g=>slope(g),'night',{lamp:26,lp:[-10,1.8,-4],rg:18});set('화',g=>wc(g),'room');
cast('H','U','W','J','Q','B');kit('pl','ph','d');
// 1. 발끝에서 공룡 머리까지 한 번에
const hero=(s,x={},p=[0,0,0],ry=PI)=>{A.H(p,ry,s,x)};
const gear=(o={},r=[2.9,0,.2],r2=[0,PI,0])=>{hold('pl',A.H,'R',r,1);hold('ph',A.H,'L',r2,.8,[0,.2,r2[1]>2?-.07:.1]).go({m:'pct',n:3,...o})};
const RD={hR:[.34,.5,.22],gR:'fist',dR:[.1,.8,.3],hL:[-.36,.52,.24],gL:'fist',dL:[-.1,.8,.3]};
X(1,'비탈',KF([0,[.9,.28,2.0],[.0,.25,0],44,.05],[.28,[1.1,.35,2.6],[0,.7,-.4],48,.02,'io'],[1,[1.7,.45,5.0],[0,5.9,-5.5],66,-.05,'io']),(v,u,t)=>{hero('stiff trem',{...RD});gear();big({t,eye:.8,tail:.4,open:.1+.1*Math.sin(t*3)})},{hit:[.15,.05],l:{rg:14}});
X([1,.62],'비탈',CM([0,9.6,-1.6],[0,8.7,-7],[0,9.1,-2.6],[0,9.0,-7],50,{e:'x',r:.06,r1:-.02}),(v,u,t)=>{big({t,look:[0,-1],pitch:.45,eye:.75,open:.12});hero('stiff trem',RD)},{o:(v,u,t)=>zoomL(t,.8,'rgba(255,120,160,.35)')});
// 2. 뚫어뻥 하나 / 휴대폰 삼 퍼센트
X(2,'비탈',(v,u,t)=>{const p=at3(A.H.g,'R');return{p:[p.x+.7-.25*io(u),p.y+.1,p.z+1.35],q:[p.x+.02,p.y+.12,p.z],f:42,r:.08-.1*u}},(v,u,t)=>{hero('stiff trem',{...RD,hR:[.36,.72,.3]},[0,0,0],.4);gear();big({t,eye:.8},DZ-1)},{hit:[.12,.03],l:{rg:5}});
X([2,.52],'비탈',(v,u,t)=>{const p=at3(A.H.g,'L');return{p:[p.x-.35,p.y+.24,p.z+mx(1.3,.95,eo(u))],q:[p.x+.05,p.y+.2,p.z],f:42,r:-.08+.1*u}},(v,u,t)=>{hero('stiff trem',{...RD,hL:[-.34,.72,.34]},[0,0,0],-.35);gear({},[2.9,0,.2],[0,-.25,.1]);big({t},DZ-2)},{hit:[.1,.03],l:{rg:5}});
// 크아아앙: 입 쩍 / 머리카락 눕기 / 켁
X(['a',2,0],'비탈',KF([0,[2.4,2.0,4.8],[0,2.8,-3],56,.06],[1,[1.5,1.6,3.0],[0,2.6,-3],64,-.05,'x']),(v,u,t)=>{const k=eo(cl(v/.35));hero('stiff trem',{...RD,hairB:k});gear();big({t,low:.75*k,open:1.1*k,eye:.6,tail:.8,roll:.03*Math.sin(t*40)*k},DZ-.8)},{hit:[[.12,.12],[.45,.06]],o:(v,u,t)=>zoomL(t,1.0,'rgba(255,240,200,.5)')});
X(['a',2,1],'비탈',CM([-.75,1.25,1.5],[0,1.15,0],[-.45,1.2,1.15],[0,1.15,0],46,{r:-.08,r1:.03}),(v,u,t)=>{hero('pop trem',{...RD,hairB:1.5,sway:.6+.2*Math.sin(t*30),mouth:'wavy'},[0,0,0],-.15);gear()},{l:{rg:4},o:(v,u,t)=>spd(t,1,-.05,'rgba(255,240,220,.6)')});
X(['a',2,2],'비탈',(v,u,t)=>{const p=pw(PR.d,'h',[0,0,.2]);return{p:[p[0]+3.0-u*.5,p[1]+.6,p[2]+4.2-u*.6],q:p,f:50,r:.04}},(v,u,t)=>{const k=v>.35?Math.exp(-(v-.35)*4)*Math.abs(Math.sin((v-.35)*16)):0;big({t,low:.75,open:.45+.45*k,neck:-.12*k,eye:.8,soft:.35,sq:.05*k},DZ-.8)},{hit:[.4,.02],o:(v,u,t)=>{if(v>.35)txt('켁',1340,600,92,{c:'#fff',a:sg(v,.35,.45),r:.12})}});
// 3. 열 명이 한 줄
X(3,'비탈',KF([0,[.5,1.45,-1.6],[.1,1.25,.2],44,0],[.38,[.55,1.6,-1.5],[.2,1.35,3],46,.04,'io'],[1,[1.2,1.0,-.2],[.4,2.0,6],62,-.03,'x']),(v,u,t)=>{hero('worry trem',{...RD},[0,0,0],PI);gear();const s='firm wide cross';A.U(UP,PI,'firm hips wide');A.W([-2.1,0,5.7],PI,s);A.J([-.3,0,5],PI,'firm hips');for(let i=0;i<7;i++)A['q'+i]([[-7.4,6.4],[-5.6,5.8],[-3.9,6.2],[3.6,6.1],[5.3,5.7],[7.0,6.3],[8.6,6.8]][i].toSpliced(1,0,0),PI,['firm hips wide','firm cross'][i%2])},{lt:'void',l:{s:['#5a64c8',.5,[0,6,20]],h:['#2a2f88','#1c1650',.55],e:.04,bg:'#3f49b0',fg:['#3f49b0',14,60]},hit:[by[3].v*.5,.05]});
// 4. 전부 울고 있다: 옆에서 주르륵
X(4,'비탈',CM([-7.2,1.9,1.6],[-5.6,1.9,6],[4.6,1.9,1.5],[5.6,1.9,6],50,{e:'io',r:.05,r1:-.05}),(v,u,t)=>{weeps(t)},{l:{fl:[0,-1]},o:(v,u,t)=>spd(t,.5,0,'rgba(255,255,255,.2)')});
X([4,.55],'비탈',CM([-2.9,2.1,3.4],[-2.1,2.05,5.7],[-2.5,2.15,3.9],[-2.1,2.15,5.7],46,{r:-.06,r1:.04}),(v,u,t)=>{weeps(t)},{l:{rg:5,fl:[0,-1]},hit:[.08,.03]});
// 5. 회사원, 네가 막아라 (14장 158번 줄과 똑같은 화면)
export const L5=KF([0,[4.5,2.5,3.5],[1.7,2.2,5.5],42,.04],[.5,[4.3,2.4,3.6],[1.5,2.1,5.0],42,.02,'io'],[1,[3.7,3.1,7.6],[-.1,1.7,0],50,-.03,'io']);
X(5,'비탈',L5,(v,u,t)=>{weeps(t,{Us:v<by[5].v*.45?'sad say':'firm say',Ux:v<by[5].v*.42?{hR:[.2+.05*Math.sin(t*10),.86,.26],gR:'fist',look:[0,-.4]}:{hR:[.14,.44,.6],gR:'flat',dR:[-.12,-.1,1]}});hero('worry trem',{...RD},[0,0,0],PI);gear();big({t,low:.3,open:.3,eye:.8})},{l:{rg:9,fl:[0,-1]},hit:[by[5].v*.5,.04]});
// 6. 내가 막으라고?
const scr=p=>{const q=new THREE.Vector3(...p).project(cam);return[960+960*q.x,540-540*q.y]};
X(6,'비탈',KF([0,[.0,1.28,1.55],[0,1.2,0],44,-.04],[1,[.03,1.25,.78],[.0,1.2,0],38,.03,'io']),(v,u,t)=>{hero('pop trem say',{...RD,ps:.75},[0,0,0],0);big({t,open:.5},DZ-2)},{l:{rg:4,fl:[0,1]},hit:[by[6].v*.6,.04],o:(v,u,t)=>{const k=sg(u,.55,.75);if(k>0)for(const s of[-1,1]){const p=A.H.g.pup.F.localToWorld(new THREE.Vector3(s*.137,-.01,.36)),[x,y]=scr(p.toArray());S2D(g=>{g.globalAlpha=k;g.translate(x,y+6);const r=mx(40,64,u);g.scale(r/50,r/50);g.beginPath();g.ellipse(0,0,34,42,0,0,7);g.clip();g.fillStyle='#2a1a5c';g.fillRect(-60,-60,120,120);g.fillStyle='#b32a55';g.beginPath();g.ellipse(0,4,26,24,0,0,7);g.fill();g.fillStyle='#fff6e0';for(let i=0;i<5;i++)for(const d of[-1,1]){const q=(i-2)*10;g.beginPath();g.moveTo(q-5,4-d*24);g.lineTo(q+5,4-d*24);g.lineTo(q,4-d*(6+3*Math.sin(t*8)));g.fill()}})}}});
// 7. 나 지금 삼 퍼센트밖에 없어!
X(7,'비탈',CM([.7,1.0,1.9],[-.05,1.3,0],[.45,1.1,1.6],[-.1,1.35,0],50,{r:.08,r1:-.02,e:'o'}),(v,u,t)=>{hero('scream shake',{hL:[-.3,.95,.3],gL:'fist',dL:[0,1,.2],hR:[.4,.1,.1]},[0,0,0],.1);hold('ph',A.H,'L',[0,.1,.05],.95,[0,.27,.1]).go({m:'pct',n:3});big({t,open:.4},DZ-1)},{l:{rg:5,fl:[0,1]},hit:[.1,.05]});
X([7,.45],'비탈',(v,u,t)=>{const p=at3(A.H.g,'L'),k=eo(cl(v/.5));return{p:[p.x+.05,p.y+.32,p.z+mx(1.4,.72,k)],q:[p.x,p.y+.27,p.z],f:44,r:mx(.1,0,k)}},(v,u,t)=>{hero('scream shake',{hL:[-.3,.95,.3],gL:'fist',dL:[0,1,.2]},[0,0,0],.1);hold('ph',A.H,'L',[0,.05,0],.95,[0,.27,.1]).go({m:'pct',n:3})},{l:{rg:4,fl:[0,1]},hit:[[.12,.06]]});
// 8. 화장실에 갔거든요: 공룡 입속으로 들어가 화장실 문으로
X(8,'비탈',(v,u,t)=>{const k=cl(v/(by[8].v*.42))**2,m=pw(PR.d,'h',[0,-.06,.2]);return{p:[mx(1.0,m[0],k),mx(2.2,m[1],k),mx(1.6,m[2]+.4,k)],q:[m[0],m[1],m[2]-.5],f:58+20*k,r:.4*k}},(v,u,t)=>{big({t,low:.8,open:1.1,eye:.7});hero('shock',RD)},{o:(v,u,t)=>{rew(t,.8);black(sg(v,by[8].v*.34,by[8].v*.43),'#2a0a2c')}});
X([8,.45],'화',KF([0,[4.6,1.5,.7],[1.7,1.3,.6],52,-.05],[1,[3.4,1.35,.62],[1.7,1.3,.6],46,.0,'x']),(v,u,t)=>{},{l:{fl:[1,0]},o:(v,u,t)=>{black(1-sg(v,0,.25),'#2a0a2c');rew(t,1-sg(v,.4,.7))}});
play({pops:{1:[1430,330,190,{f:.7}],2:[1380,300,250,{f:.62}],4:[430,280,230,{f:.6}],6:[1420,250,200,{f:.6}],7:[960,240,190,{f:.5,e:1.9}],8:[480,250,190,{f:.6}]}});
