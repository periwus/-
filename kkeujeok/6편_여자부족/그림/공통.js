// 5편 장면들이 같이 쓰는 것
import * as THREE from 'three';import{SV,sc,x2,S2D,A,PR,prop,actor,PI,cl,io,sg,mx,rnd,pop,G,txt,at3,set}from'./틀.js';import{HERO,BOSS,KIM,SEO,UJI,WAR,JJ,SIS}from'./사람들.js';import{toonK}from'./공룡.js';import{mat,card,ball,Cy,B as BX,put,inst,S1,tube as tb0,tex}from'./소품.js';import{pdino}from'./자주공룡.js';import{sparrow}from'./소품5.js';import{plunger,phone6}from'./물건.js';
export*from'./틀.js';export*from'./사람들.js';export{toonK};export*from'./자주공룡.js';export*from'./물건.js';export*from'./마을.js';export{town,cloud}from'./동네.js';export{mat,card,put,inst,ball,Cy,S1,B as BX,tex,dust,steam,bowl,tube as tubeM}from'./소품.js';export{sparrow}from'./소품5.js';
export const black=(a,c='#140c30')=>a>0&&S2D(g=>{g.globalAlpha=cl(a);g.fillStyle=c;g.fillRect(0,0,1920,1080)});
/* 배우: H 당신, B 부장님, K 김 대리, S 서연 씨, U 우지끈, W 와르르, J 쨍그랑, Q 말없는 여전사 일곱(q0~q6) */
export const cast=(...L)=>{for(const n of L)({H:()=>actor('H',HERO(sc),.92),B:()=>actor('B',BOSS(sc),1.18),K:()=>actor('K',KIM(sc),1.12),S:()=>actor('S',SEO(sc),1.08),U:()=>actor('U',UJI(sc),1.5),W:()=>actor('W',WAR(sc),1.42),J:()=>actor('J',JJ(sc),1.0),Q:()=>{for(let i=0;i<7;i++)actor('q'+i,SIS(sc,i),1.36)}})[n]()};
/* 말없는 일곱: f(i) => [자리, 방향, 몸짓, 고침] (없으면 안 나온다) */
export const Q7=f=>{for(let i=0;i<7;i++){const r=f(i);if(r)A['q'+i](...r)}};
/* 우는 얼굴 */
export const WEEP={trail:1,snot:1},FALL={fall:1};
/* 자주 쓰는 물건: 뚫어뻥 pl, 휴대폰 ph, 공룡 d */
export const kit=(...L)=>{for(const n of L)({pl:()=>prop('pl',g=>plunger(g)),ph:()=>prop('ph',g=>phone6(g)),d:()=>prop('d',g=>pdino(g)),bd:()=>{for(let i=0;i<8;i++)prop('b'+i,g=>sparrow(g))}})[n]()};
/* 손에 쥔 물건: 손 자리에 놓고 방향 r, 크기 s, 밀기 o */
export const hold=(n,a,k,r=0,s=1,o=[0,0,0])=>{const p=at3(a.g||a,k);return PR[n]([p.x+o[0],p.y+o[1],p.z+o[2]],r,s)};
/* 큰 글씨 판(입체 공간에 선다) */
export const sign=(n,s,c='#ffe600',w=2.4,h=1.2,px=300)=>prop(n,g=>{const q=card(g,w,h,(x,W,H,T=s,cc=c)=>{x.clearRect(0,0,W,H);x.font=`400 ${px}px "Black Han Sans"`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';for(let j=8;j>=0;j--){x.lineWidth=px*.2;x.strokeStyle=j?'#4a1fa8':'#24104f';x.strokeText(T,W/2+j*2.4,H/2+j*3.4)}x.lineWidth=px*.07;x.strokeStyle='#fff';x.strokeText(T,W/2,H/2);x.fillStyle=cc;x.fillText(T,W/2,H/2)},{a:1,w:1024});q.material.fog=false;q.castShadow=false;g.set=q.redraw;return g});
/* 물결처럼 퍼지는 고리(2차원) */
export const ring=(x,y,r,a,c='#fff',w=14)=>S2D(g=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,Math.max(1,r),0,7);g.stroke()});
/* 연기 퐁 */
export const puff=(x,y,v,R=260,c='#fff')=>v>0&&v<.7&&S2D(g=>{const k=1-(1-v/.7)**3;g.fillStyle=c;g.globalAlpha=1-(v/.7)**2;for(let i=0;i<11;i++){const a=i*.571+.3,r=R*k*(.75+.35*rnd(i));g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,R*.3*(1-k*.75)*(1+.4*rnd(i+4)),0,7);g.fill()}});
export const add3=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k);
/* 되감기 화면 */
export const rew=(t,a=1)=>a>0&&S2D(g=>{g.globalAlpha=a;g.fillStyle='rgba(40,20,90,.16)';for(let y=0;y<1080;y+=9)g.fillRect(0,y,1920,3);for(let i=0;i<4;i++){const y=((t*1300+i*320)%1300)-100;g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,y,1920,14+rnd(i)*30);g.drawImage(g.canvas,0,Math.max(0,y),1920,34,26*Math.sin(t*50+i),y,1920,34)}g.fillStyle='#fff';for(const x of[0,86]){g.beginPath();g.moveTo(1740+x,90);g.lineTo(1660+x,140);g.lineTo(1740+x,190);g.fill()}});
/* 생각 풍선: (x,y) 가운데, 꼬리는 (tx,ty) 쪽. f(g) 로 속을 그린다 */
export const think2=(x,y,k,tx,ty,f)=>k>0&&S2D(g=>{g.fillStyle='#fff';g.strokeStyle='#24104f';g.lineWidth=9;for(let i=0;i<3;i++){const u=.25+i*.25,r=(16+i*13)*Math.min(1,k*3-i*.5);if(r<=0)continue;g.beginPath();g.arc(tx+(x-tx)*u,ty+(y-ty)*u,r,0,7);g.fill();g.stroke()}const q=pop(cl(k*1.6-.6));if(q<=0)return;g.translate(x,y);g.scale(q,q);const P=()=>{g.beginPath();for(let i=0;i<9;i++){const a=i*PI*2/9;g.moveTo(Math.cos(a)*230+110,Math.sin(a)*120);g.arc(Math.cos(a)*230,Math.sin(a)*120,110,0,7)}};P();g.stroke();P();g.fill();g.beginPath();g.ellipse(0,0,240,130,0,0,7);g.fill();f(g)});
/* 큰 숫자/말이 하늘에서 쿵: v 초 */
export const boom=(s,v,x=960,y=360,px=300,c='#ffe600',o={})=>{if(v<0)return;const k=v<.16?mx(3.2,1,cl(v/.16)):1+.05*Math.exp(-(v-.16)*7)*Math.sin((v-.16)*40);txt(s,x,y,px,{font:'Black Han Sans',c,k,a:cl(v/.08)*(o.d?1-sg(v,o.d-.2,o.d):1),r:o.r||0})};
/* 모래바람 */
export const sand=(t,k=1)=>k>0&&S2D(g=>{for(let i=0;i<70;i++){const x=((rnd(i)*2600+t*(1500+900*rnd(i+3)))%2600)-300,y=1080*rnd(i+7);g.globalAlpha=.55*k*rnd(i+2)+.15*k;g.fillStyle=['#e8c488','#fbe4b4','#d8ac6c'][i%3];g.beginPath();g.ellipse(x,y,(30+70*rnd(i+5)),(5+9*rnd(i+9)),-.05,0,7);g.fill()}});

/* 비탈 위 대치 자리(1, 14, 15장): 당신 (0,0,0), 공룡은 -z 쪽, 우는 여전사들은 +z 쪽 줄 */
export const DS=4.6,DZ=-9,big=(o={},z=DZ,x=0,ry=0,s=DS)=>PR.d([x,0,z],ry,s).go(o);
export const ROW=[[-7.4,6.4],[-5.6,5.8],[-3.9,6.2],[3.6,6.1],[5.3,5.7],[7.0,6.3],[8.6,6.8]],UP=[1.7,0,5.6],WP=[-2.1,0,5.7],JP=[-.3,0,5.0];
/* 우는 줄: back=1 이면 등을 돌린다 */
export const weeps=(t,o={})=>{const r=o.ry??PI;if(o.U!==0)A.U(UP,r,o.Us||'sad trem',{...WEEP,...o.Ux});if(o.W!==0)A.W(WP,r,o.Ws||'wail shake',{...WEEP,...o.Wx});if(o.J!==0)A.J(JP,r,o.Js||'cry2 trem',{...WEEP,...o.Jx});Q7(i=>[[ROW[i][0],0,ROW[i][1]],r+(o.q?.(i)||0),['wail shake','cry cheeks','wail cheeks','cry2 trem','wail shake','sad trem','cry2 cheeks'][i],WEEP])};
/* 고깃집 자리: 부장님 뒤왼쪽, 서연 씨 뒤오른쪽, 당신 왼쪽, 김 대리 오른쪽 */
const SEAT={B:[-.78,-1.32,.3],S:[.72,-1.38,-.3],H:[-1.5,.12,1.15],K:[1.52,.1,-1.15]};
export const stools=()=>{for(const k of'BSHK')prop('st'+k,g=>stool(g))};
export const seat=(n,s='flat',x={},ry)=>{const[a,b,r]=SEAT[n];PR['st'+n]?.([a,0,b],0,1);A[n]([a,0,b],ry??r,s,{rise:-.17,fL:[-.13,.055,.26],fR:[.13,.055,.26],...x})};
/* 부장님 발: 왼발 까만 구두, 오른발 슬리퍼 (both=1 이면 둘 다 구두) */
export const bossFeet=g=>{const pant=mat('#4a4a9c',{r:.85}),L=[-1,1].map(s=>{const q=G(g,[s*.17,0,0]);put(Cy(.1,.092,.62,26),pant,q,[0,.46,-.05]);put(Cy(.055,.055,.12,20),mat(s<0?'#2a2440':'#fff6e0'),q,[0,.16,-.05]);return q}),a=bshoe(G(L[0])),b=slip6(G(L[1])),c=bshoe(G(L[1]));ball(mat('#fff6e0'),L[1],[0,.055,.0],[.085,.06,.17]);g.L=L;g.go=(two=0)=>{b.visible=!two;c.visible=!!two;return g};g.go();return g};
/* 잔소리 글씨 조각들: go(i=>[x,y,z,크기,ry,rz]) */
export const NAG=['불 조절!','뒤집어!','등 펴!','물 잠가!','아껴 써!','줄 맞춰!','천천히!','끝까지!','허리!','순서!','간격!','미리미리!'];
export const nags=(g,n=36)=>{const L=[...Array(n)].map((_,i)=>{const q=card(g,.62,.24,(x,W,H)=>{x.font=`400 ${H*.72}px "Black Han Sans"`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';x.lineWidth=H*.24;x.strokeStyle='#24104f';x.strokeText(NAG[i%12],W/2,H*.53);x.fillStyle=['#ffe14a','#ff8ab8','#8ae4ff','#ffffff','#a8f08a'][i%5];x.fillText(NAG[i%12],W/2,H*.53)},{a:1,w:512});q.material.side=2;q.material.alphaTest=.3;q.castShadow=false;return q});g.go=f=>{L.forEach((m,i)=>{const p=f(i,n);m.visible=!!p;if(p){m.position.set(p[0],p[1],p[2]);m.scale.setScalar(p[3]||1);m.rotation.set(0,p[4]||0,p[5]||0)}});return g};return g};
import{stool}from'./마을.js';import{bshoe,slip6}from'./물건.js';
/* 살찐 새 떼: go(i=>[x,y,z,방향,날갯짓(0 앉음)]) */
export const flock=(g,n=12)=>{const L=[...Array(n)].map((_,i)=>{const b=G(g),c=['#c8703a','#e09a4a','#a85a34'][i%3];bal6(b,c,[0,.2,0],[.24,.21,.27]);bal6(b,'#fff0dc',[0,.15,.07],[.19,.16,.21],0);bal6(b,c,[0,.4,.17],[.13,.125,.13]);for(const s of[-1,1]){bal6(b,'#ffffff',[s*.06,.44,.265],[.038,.044,.025],.005);bal6(b,'#24104f',[s*.058,.44,.288],[.018,.024,.012],0)}bal6(b,'#ffb02e',[0,.385,.32],[.045,.03,.075],.006);const W=[-1,1].map(s=>{const w=G(b,[s*.2,.26,0]);bal6(w,'#8a4a2c',[s*.13,0,-.02],[.17,.035,.13]);return w});b.W=W;return b});g.go=(f,t=0)=>{L.forEach((b,i)=>{const p=f(i,n);b.visible=!!p;if(!p)return;b.position.set(p[0],p[1],p[2]);b.rotation.set(p[4]?-.25:0,p[3]||0,0);b.scale.setScalar(p[5]||1);const a=p[4]?1.0*Math.sin(t*26+i*2)*p[4]:-1.25;b.W.forEach((w,k)=>w.rotation.z=(k?1:-1)*(p[4]?a:-1.25))});return g};return g};
function bal6(g,c,p,s,o=.01){return toonK.bal(g,c,p,s,[0,0,0],o)}
/* 별 반짝 */
export const twinkle=(x,y,r,a=1,rot=0,c='#fff')=>S2D(g=>{g.globalAlpha=a;g.translate(x,y);g.rotate(rot);g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const q=i%2?r*.14:r,b=i*PI/4;g.lineTo(Math.cos(b)*q,Math.sin(b)*q)}g.fill()});
/* 세 물체 자리를 화면 좌표로 */
export const scr=(p,cam)=>{const q=new THREE.Vector3(...(p.isVector3?p.toArray():p)).project(cam);return[960+960*q.x,540-540*q.y,q.z]};
/* 여전사 열 명 원 둘레 자리: c 가운데, R 반지름, a0 시작 각 */
export const TEN=(f)=>{const N=['U','W','J','q0','q1','q2','q3','q4','q5','q6'];N.forEach((n,i)=>{const r=f(i,n);if(r)A[n](...r)})};
/* 거리 두고 카메라 쪽으로 밀기: 종이 인형 앞에 물건을 보이게 놓을 때 */
export const front=(p,cam,d=.4)=>{const q=(p.isVector3?p.clone():new THREE.Vector3(...p)),e=cam.position.clone().sub(q).normalize().multiplyScalar(d);return[q.x+e.x,q.y+e.y,q.z+e.z]};
/* 구름 얼굴 부장님(큰 구름 덩이에 콧수염). k 말하기 */
export const cloudBoss=g=>{const w='#ffffff';for(const[x,y,r]of[[0,0,1.25],[-1.0,-.15,.95],[1.0,-.15,.95],[-.6,.75,.95],[.6,.75,.95],[0,1.05,1.0],[-1.55,-.5,.6],[1.55,-.5,.6],[-.5,-.75,.9],[.55,-.75,.9]])ball(mat(w,{r:1}),g,[x,y,0],[r,r*.92,r*.7]);const d='#4a4470';for(const s of[-1,1]){const e=toonK.bal(g,d,[s*.5,.45,1.0],[.13,.17,.08],[0,0,0],0);toonK.tube(g,[[s*.24,.78,1.02],[s*.8,.95,.92]],.07,d,0)}toonK.bal(g,'#ffffff',[.46,.52,1.08],.04,[0,0,0],0);const M=G(g,[0,-.12,1.1]);for(const s of[-1,1]){toonK.bal(M,d,[s*.3,0,0],[.36,.15,.12],[0,0,s*-.3],0);toonK.bal(M,d,[s*.62,-.13,-.05],[.16,.08,.09],[0,0,s*-.6],0)}const mo=toonK.bal(g,'#c8506a',[0,-.42,1.05],[.26,.16,.08],[0,0,0],0);g.go=(k=0,t=0)=>{mo.scale.y=.02+.2*k;M.rotation.z=.06*Math.sin(t*20)*k;return g};return g};
/* 엎드려 절하기 */
export const BOW=(k=1)=>({lean:1.35*k,rise:-.40*k,pitch:-.15*k,hL:[-.3,.4-.55*k,.2+.62*k],hR:[.3,.4-.55*k,.2+.62*k],gL:'flat',gR:'flat',fL:[-.15,.06,-.32*k],fR:[.15,.06,-.32*k]});
/* 산 위의 노란 눈: go(뜬 정도, 웃음, 보는 곳) */
export const farEye=g=>{const w=toonK.bal(g,'#ffd92e',[0,0,0],[1,1,.4],[0,0,0],.12);w.m.material=toonK.flat('#ffd92e');const p=new THREE.Mesh(new THREE.SphereGeometry(1,28,20),toonK.flat('#24104f'));p.scale.set(.24,.7,.1);p.position.z=.36;g.add(p);const h=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),toonK.flat('#ffffff'));h.scale.set(.13,.17,.06);h.position.set(-.28,.36,.42);g.add(h);const a=new THREE.Mesh(new THREE.TorusGeometry(.8,.2,12,40,PI),toonK.flat('#ffd92e'));a.position.y=-.3;g.add(a);g.traverse(m=>{if(m.material&&m!==w){m.material=m.material.clone();m.material.fog=false}});g.go=(o=1,smile=0,l=[0,0])=>{const s=smile>.5;a.visible=s;w.visible=p.visible=h.visible=!s;w.scale.set(1,Math.max(.06,o),.4);p.scale.set(.24,.7*Math.min(o,1),.1);p.position.set(l[0]*.3,l[1]*.25,.36);p.visible=h.visible=!s&&o>.15;return g};g.go();return g};
/* 지렛대: 받침 F, 긴 쪽(-x) 길이 La, 짧은 쪽 Lb. k 0 → 1 누르기. 놓은 뒤 { L:긴 끝, S:짧은 끝, a } */
export const lever=(n,k,F=[0,.8,0],La=6,Lb=2,a0=.2,a1=-.14)=>{const a=mx(a0,a1,k),c=(La-Lb)/2;PR[n]([F[0]-c*Math.cos(a),F[1]+c*Math.sin(a),F[2]],[0,0,-a],1);return{a,L:[F[0]-La*Math.cos(a),F[1]+La*Math.sin(a),F[2]],S:[F[0]+Lb*Math.cos(a),F[1]-Lb*Math.sin(a),F[2]]}};
/* 새참 풀 더미 */
export const hay=(g,s=1)=>{for(let i=0;i<9;i++){const a=i*.7;toonK.bal(g,['#f0c860','#e0b048','#f8d878'][i%3],[Math.cos(a)*.75*(i?1:0),.45+.35*(i%2)+(i?0:.45),Math.sin(a)*.6*(i?1:0)],[.75,.62,.7],[0,0,0],.014)}for(let i=0;i<70;i++){const a=rnd(i)*6.28,h=.15+1.15*rnd(i+4),r=1.45*(1-h*.45);const q=put(new THREE.CylinderGeometry(.014,.014,.5,5),toonK.flat(['#fff0a8','#c8902e'][i%2]),g,[Math.cos(a)*r,h,Math.sin(a)*r*.85],[rnd(i+2)*1.4,a,rnd(i+7)*1.4-.7])}return g};
/* 바닥에 누운/펼친 그림판 */
export const drawCard=(g,w,h,f,o={})=>card(g,w,h,f,{w:1024,a:1,...o});
/* ---- 비탈 장면(12~16)에서 같이 쓰는 것 ---- */
import{gy as GYY,sl as SLL}from'./마을.js';
/* 비탈 위 공룡: 기본은 마을(-x)을 본다. rz(-)는 뒤로 넘어짐 */
export const DX=(o,x,z=0,ry=-PI/2,s=4.6)=>{const d=PR.d([x,GYY(x)+(o.y||0),z],[o.rx||0,ry,o.rz||0],s);d.rotation.order='ZYX';d.go(o);return d};
/* 비탈 위 땅 자리 */
export const SG=(x,z=0,o=0)=>[x,GYY(x)+o,z];
/* 화면 위 불빛 번짐 */
export const glow2=(x,y,r,a,c='255,248,200')=>a>0&&S2D(g=>{g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,4,x,y,r);q.addColorStop(0,`rgba(255,255,235,${a})`);q.addColorStop(.4,`rgba(${c},${a*.45})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,1920,1080)});
/* 손에 든 휴대폰(그림 앞으로 살짝) */
export const PHN=(cam,a,k,o={},r=[0,0,0],s=.85,off=.22,f=.05)=>{const p=at3(a.g,k);return PR.ph(front([p.x,p.y+off,p.z],cam,f),r,s).go(o)};
/* 조각 여러 개: go(i=>[x,y,z,크기,rx,ry]|0) */
export const bits=(g,n,mk)=>{const L=[...Array(n)].map((_,i)=>{const q=G(g);mk(q,i);return q});g.go=f=>{L.forEach((m,i)=>{const p=f(i,n);m.visible=!!p&&p[3]>.005;if(m.visible){m.position.set(p[0],p[1],p[2]);m.scale.setScalar(p[3]);m.rotation.set(p[4]||0,p[5]||0,p[6]||0)}});return g};return g};
/* 앉은 자세 다리 */
export const SITX={rise:-.42,fL:[-.16,.02,.36],fR:[.16,.02,.36]};
