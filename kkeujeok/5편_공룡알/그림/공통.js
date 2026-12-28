// 5편 장면들이 같이 쓰는 것
import * as THREE from 'three';import{SV,sc,x2,S2D,A,PR,prop,actor,PI,cl,io,sg,mx,rnd,pop,G,txt,at3,io as io_}from'./틀.js';import{HERO,MOM,PAL,TEACH,NEIGH,BOSS,KID,VET}from'./사람들.js';import{dino,egg,shellHat,toonK}from'./공룡.js';import{sparrow,pack}from'./소품5.js';import{mat,card,ball,Cy,B as BX,put,inst,S1,tube as tb0,tex}from'./소품.js';
export*from'./틀.js';export*from'./사람들.js';export{KID,HERO,MOM,PAL,TEACH,NEIGH,BOSS,VET}from'./사람들.js';export*from'./공룡.js';export*from'./소품5.js';export*from'./소품6.js';export*from'./학교.js';export{kidroom}from'./아이방.js';export{home}from'./버스집.js';export{town,tree,cloud,pole,mailbox,light3,house}from'./동네.js';export{mat,card,put,inst,ball,Cy,S1,B as BX,tex,dust,steam,dog,cat3,book,spoon,bowl,piggy,heart3,note3,plate,leekTop,tube as tubeM}from'./소품.js';
/* 구석 숫자: 안경까지 n일. k 는 커지는 정도 */
export const cnt=(n,k=0,a=1)=>S2D(g=>{g.globalAlpha=a;g.translate(1655,78);g.scale(1+k*.35,1+k*.35);g.fillStyle='rgba(36,16,79,.88)';g.beginPath();g.roundRect(-215,-46,430,92,46);g.fill();g.lineWidth=5;g.strokeStyle='#fff';g.stroke();g.strokeStyle='#ff6fb5';g.lineWidth=8;for(const s of[-1,1]){g.beginPath();g.arc(-140+s*25,2,20,0,7);g.stroke()}g.beginPath();g.moveTo(-146,-3);g.lineTo(-134,-3);g.stroke();g.font='400 46px Jua';g.textAlign='left';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(n?'안경까지':'안경',-82,4);g.fillStyle='#ffe600';g.font='400 60px "Black Han Sans"';g.fillText(n?n+'일':'찾는 날',n?92:18,3)});
/* 엄마 눈으로 본 뿌연 화면 */
export const blurV=(k=1)=>k>.01&&S2D(g=>{g.filter=`blur(${Math.round(26*k)}px)`;SV?(g.setTransform(1,0,0,1,0,0),g.drawImage(g.canvas,-30,-53,1140,2026)):g.drawImage(g.canvas,-30,-17,1980,1114);g.filter='none'});
export const black=(a,c='#140c30')=>a>0&&S2D(g=>{g.globalAlpha=cl(a);g.fillStyle=c;g.fillRect(0,0,1920,1080)});
/* 배우 */
export const cast=(...L)=>{for(const n of L)({H:()=>actor('H',HERO(sc),.92),M:()=>actor('M',MOM(sc),1.2,{gv:0}),P:()=>actor('P',PAL(sc),.9),T:()=>actor('T',TEACH(sc),1.16),N:()=>actor('N',NEIGH(sc),1.18),B:()=>actor('B',BOSS(sc),1.18),V:()=>actor('V',VET(sc),1.2)})[n]()};
export const dinos=(n=1)=>[...Array(n)].map((_,i)=>prop('d'+(i||''),g=>dino(g)));
export const birds=(n=1)=>[...Array(n)].map((_,i)=>prop('s'+(i||''),g=>sparrow(g)));
/* 책가방을 등에 멘다 */
export const wear=(a,c)=>{const g=pack(a.g.pup.B,c);g.position.set(0,-.13,-.3);g.scale.setScalar(.95);return g};
/* 아이들 앉은 자세(학교 의자) */
export const SEAT={fL:[-.12,.1,.36],fR:[.12,.1,.36],rise:-.28},NAP={...SEAT,lean:.75,pitch:.35,hL:[-.2,.3,.42],hR:[.2,.3,.42],gL:'flat',gR:'flat'};
/* 큰 글씨 판(입체 공간에 선다) */
export const sign=(n,s,c='#ffe600',w=2.4,h=1.2,px=300)=>prop(n,g=>{const q=card(g,w,h,(x,W,H,T=s,cc=c)=>{x.clearRect(0,0,W,H);x.font=`400 ${px}px "Black Han Sans"`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';for(let j=8;j>=0;j--){x.lineWidth=px*.2;x.strokeStyle=j?'#4a1fa8':'#24104f';x.strokeText(T,W/2+j*2.4,H/2+j*3.4)}x.lineWidth=px*.07;x.strokeStyle='#fff';x.strokeText(T,W/2,H/2);x.fillStyle=cc;x.fillText(T,W/2,H/2)},{a:1,w:1024});q.material.fog=false;q.castShadow=false;g.set=q.redraw;return g});
/* 누런 긴 꼬리: P 는 길목 점들, go(점들) 로 매 순간 다시 만든다 */
export const longTail=(n='tl')=>prop(n,g=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),toonK.toon(toonK.DC.body)),o=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:toonK.INK,side:THREE.BackSide}));m.castShadow=true;g.add(m,o);const pl=[...Array(14)].map(()=>{const w=G(g);toonK.bal(w,toonK.DC.plate,[0,0,0],[.04,.1,.1],[0,0,0],.012);return w});
 g.go=(P,r0=.24,r1=.07)=>{const c=new THREE.CatmullRomCurve3(P.map(p=>new THREE.Vector3(...p))),mk=d=>{const q=new THREE.TubeGeometry(c,80,1,18),A=q.attributes.position,N=q.attributes.normal;for(let a=0;a<=80;a++){const u=a/80,O=c.getPointAt(u),r=(r0+(r1-r0)*u)*(u>.96?Math.sqrt(Math.max(0,1-((u-.96)/.04)**2)):1)+d;for(let j=0;j<=18;j++){const i=a*19+j;A.setXYZ(i,O.x+N.getX(i)*r,O.y+N.getY(i)*r,O.z+N.getZ(i)*r)}}return q};m.geometry.dispose();m.geometry=mk(0);o.geometry.dispose();o.geometry=mk(.014);pl.forEach((q,i)=>{const u=(i+.7)/15,O=c.getPointAt(u),T=c.getTangentAt(u),r=r0+(r1-r0)*u;q.position.set(O.x,O.y+r*.95,O.z);q.rotation.y=Math.atan2(T.x,T.z);q.scale.setScalar(.35+r*2.6)})};return g});
/* 물결처럼 퍼지는 고리(2차원) */
export const ring=(x,y,r,a,c='#fff',w=14)=>S2D(g=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,Math.max(1,r),0,7);g.stroke()});
/* 연기 퐁 */
export const puff=(x,y,v,R=260,c='#fff')=>v>0&&v<.7&&S2D(g=>{const k=1-(1-v/.7)**3;g.fillStyle=c;g.globalAlpha=1-(v/.7)**2;for(let i=0;i<11;i++){const a=i*.571+.3,r=R*k*(.75+.35*rnd(i));g.beginPath();g.arc(x+Math.cos(a)*r,y+Math.sin(a)*r*.8,R*.3*(1-k*.75)*(1+.4*rnd(i+4)),0,7);g.fill()}});
/* 공룡 얼굴 위의 한 점(세상 좌표). o: 머리 기준 자리 */
export const hw=(d,o=[0,.05,.3])=>{const g=d.r||d;g.updateWorldMatrix(true,true);return g.h.localToWorld(new THREE.Vector3(...o)).toArray()};
export const add3=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k);
/* 되감기 화면 */
export const rew=(t,a=1)=>a>0&&S2D(g=>{g.globalAlpha=a;g.fillStyle='rgba(40,20,90,.16)';for(let y=0;y<1080;y+=9)g.fillRect(0,y,1920,3);for(let i=0;i<4;i++){const y=((t*1300+i*320)%1300)-100;g.fillStyle='rgba(255,255,255,.2)';g.fillRect(0,y,1920,14+rnd(i)*30);g.drawImage(g.canvas,0,Math.max(0,y),1920,34,26*Math.sin(t*50+i),y,1920,34)}g.fillStyle='#fff';for(const x of[0,86]){g.beginPath();g.moveTo(1740+x,90);g.lineTo(1660+x,140);g.lineTo(1740+x,190);g.fill()}});
/* 생각 풍선: (x,y) 가운데, 꼬리는 (tx,ty) 쪽. f(g) 로 속을 그린다 */
export const think2=(x,y,k,tx,ty,f)=>k>0&&S2D(g=>{g.fillStyle='#fff';g.strokeStyle='#24104f';g.lineWidth=9;for(let i=0;i<3;i++){const u=.25+i*.25,r=(16+i*13)*Math.min(1,k*3-i*.5);if(r<=0)continue;g.beginPath();g.arc(tx+(x-tx)*u,ty+(y-ty)*u,r,0,7);g.fill();g.stroke()}const q=pop(cl(k*1.6-.6));if(q<=0)return;g.translate(x,y);g.scale(q,q);const P=()=>{g.beginPath();for(let i=0;i<9;i++){const a=i*PI*2/9;g.moveTo(Math.cos(a)*230+110,Math.sin(a)*120);g.arc(Math.cos(a)*230,Math.sin(a)*120,110,0,7)}};P();g.stroke();P();g.fill();g.beginPath();g.ellipse(0,0,240,130,0,0,7);g.fill();f(g)});
/* 우리 반: 당신은 셋째 줄 둘째 칸(ME), 짝꿍은 그 오른쪽(PA). 나머지 아이들은 fn(번호,x,z) 가 자세를 돌려준다(null 이면 안 보임) */
export const ME=[-1.1,.01],PA=[1.1,.01];
export const klass=()=>{for(let i=0;i<24;i++)if(i!==9&&i!==10)actor('k'+i,KID(sc,i),.86);return(t,fn=()=>({}))=>{for(let i=0;i<24;i++){if(i===9||i===10)continue;const x=-3.3+(i%4)*2.2,z=-2.35+(i>>2)*1.18,r=fn(i,x,z);if(!r)continue;A['k'+i]([x+(r.dx||0),r.y||0,z+.5+(r.dz||0)],PI+(r.ry||0),r.s||'flat',{...SEAT,hL:[-.18,.27,.4],hR:[.18,.27,.4],gL:'flat',gR:'flat',...r.x})}}};
/* 책상 엎드려 자기 k 0~1 */
export const doze=k=>({...SEAT,lean:.62*k,pitch:.5*k,hL:[-.18,mx(.27,.3,k),.42],hR:[.18,mx(.27,.3,k),.42],gL:'flat',gR:'flat',open:1-k});
/* 펼친 책: draw(q,W,H) 왼쪽 오른쪽 그림. flip(v) 로 종이가 넘어간다 */
export const openBook=(n,draw)=>prop(n,g=>{const c=card(g,.9,.62,(q,W,H,k=0)=>{q.fillStyle='#fffdf0';q.fillRect(0,0,W,H);q.fillStyle='rgba(120,90,60,.22)';q.fillRect(W/2-6,0,12,H);draw(q,W,H,k)},{w:1024,one:1});g.c=c;put(BX(.96,.68,.05,.02),mat('#4ab86a'),g,[0,0,-.035]);g.pg=[...Array(4)].map(()=>{const p=G(g,[0,0,.02]);put(new THREE.PlaneGeometry(.44,.6),mat('#fffbe6',{r:.9,ds:1}),p,[.22,0,0]);return p});g.flip=v=>g.pg.forEach((p,i)=>{const k=sg(v,.1+i*.12,.42+i*.12);p.visible=k>0&&k<1;p.rotation.y=-PI*k});g.flip(0);return g});
/* 책 그림: 동그란 새 */
export const birdPic=(q,x,y,s,c1,c2,comb)=>{const e=(a,b,rx,ry,c)=>{q.fillStyle=c;q.strokeStyle='#24104f';q.lineWidth=9;q.beginPath();q.ellipse(x+a*s,y+b*s,rx*s,ry*s,0,0,7);q.fill();q.stroke()};e(0,40,95,80,c1);e(5,60,62,50,c2);e(55,-45,56,52,c1);if(comb){q.fillStyle='#e8433f';q.beginPath();q.arc(x+45*s,y-104*s,20*s,0,7);q.arc(x+72*s,y-100*s,17*s,0,7);q.fill()}q.fillStyle='#ffb02e';q.beginPath();q.moveTo(x+104*s,y-56*s);q.lineTo(x+146*s,y-40*s);q.lineTo(x+104*s,y-24*s);q.fill();q.fillStyle='#24104f';q.beginPath();q.arc(x+74*s,y-54*s,9*s,0,7);q.fill()};
/* 큰 숫자/말이 하늘에서 쿵: v 초 */
export const boom=(s,v,x=960,y=360,px=300,c='#ffe600',o={})=>{if(v<0)return;const k=v<.16?mx(3.2,1,cl(v/.16)):1+.05*Math.exp(-(v-.16)*7)*Math.sin((v-.16)*40);txt(s,x,y,px,{font:'Black Han Sans',c,k,a:cl(v/.08)*(o.d?1-sg(v,o.d-.2,o.d):1),r:o.r||0})};
/* 엄마 공룡(QM 크기 13): 학교 앞에 서서 +z 를 본다 */
export const MS=13,MZ=-13,NG='#ff3a8a',NGL={sp:{gl:NG,round:1}};
/* 모래바람 */
export const sand=(t,k=1)=>k>0&&S2D(g=>{for(let i=0;i<70;i++){const x=((rnd(i)*2600+t*(1500+900*rnd(i+3)))%2600)-300,y=1080*rnd(i+7);g.globalAlpha=.55*k*rnd(i+2)+.15*k;g.fillStyle=['#e8c488','#fbe4b4','#d8ac6c'][i%3];g.beginPath();g.ellipse(x,y,(30+70*rnd(i+5)),(5+9*rnd(i+9)),-.05,0,7);g.fill()}});
