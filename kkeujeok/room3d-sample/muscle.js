// 근육맨이 된 주인공, 엄마 김치 500kg 통, 상상 무대 (3장, 썸네일과 같은 장면)
import {THREE,V,G3,M,ib,ic,is,ink,tex,put,basic,NC,INK,sweep,mesh,dyn,twin,cyl,std,T,mx,cl1,io} from './e2.js';
import {hand,CLOTH,wrinkle,pantsTex} from './cast.js';
const JA=typeof JAD!=='undefined',S1=new THREE.SphereGeometry(1,32,24);
const lerpT=(P,y)=>{let i=0;while(i<P.length-2&&y>P[i+1][0])i++;const k=cl1((y-P[i][0])/(P[i+1][0]-P[i][0])),s=k*k*(3-2*k);return[1,2].map(j=>P[i][j]+(P[i+1][j]-P[i][j])*s)};
// 역삼각형 몸통: 가슴 근육이 앞으로 솟는다
function torso(){const Y=[[-.1,.2,.17],[.02,.255,.2],[.18,.265,.2],[.34,.32,.225],[.5,.43,.26],[.64,.47,.25],[.76,.36,.2],[.85,.17,.14]],n=72,m=44,pos=[],uv=[],idx=[];
  for(let j=0;j<=m;j++){const v=j/m,y=-.1+.95*v,[wx,dz]=lerpT(Y,y),cap=j===0||j===m?.02:1;for(let i=0;i<=n;i++){const u=i/n,a=(u-.5)*Math.PI*2,sx=Math.sin(a),cz=Math.cos(a),x=wx*Math.sign(sx)*Math.abs(sx)**.82*cap;let z=dz*Math.sign(cz)*Math.abs(cz)**.8*cap;
    if(cz>0){const q=Math.exp(-(((Math.abs(x)-.2)/.15)**2)-((y-.54)/.115)**2);z+=.105*q-.035*Math.exp(-((x/.03)**2)-((y-.55)/.13)**2)}else z-=.05*Math.exp(-(((Math.abs(x)-.22)/.14)**2)-((y-.6)/.15)**2);
    pos.push(x,y,z);uv.push(u,Math.min(.86,.02+v*.93))}}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const q=j*(n+1)+i,r=q+n+1;idx.push(q,q+1,r,q+1,r+1,r)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
export function hulk(to,o={}){const G=G3(to),B=G3(G,[0,1.02,0]),skin=M(o.skin||'#ffffff'),den=M('#ffffff',{map:pantsTex(o.pants||'#3a2bd8')}),denL=M(o.pants2||'#5a4cf5'),line=M('#8f86d8',{rim:0}),
  st=o.trap?M(o.trap):M('#ffffff',{map:tex(256,256,g=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle=INK;for(let y=14;y<256;y+=58)g.fillRect(0,y,256,24)})});
  const tr=ink(torso(),M('#ffffff',{map:tex(2048,1024,g=>{(o.cloth||CLOTH.hero)(g);wrinkle(g,{t:240,b:760})})}),B);
  for(const s of[-1,1])ink(S1,st,B,[s*.2,.76,-.02],[0,0,-s*.42],[.2,.1,.125]); // 승모근
  // 머리와 목도리는 주인공 것을 그대로 쓴다
  const q=o.head||twin();G.add(q);G.q=q;q.scarf(false);const sc=q.body.children.filter(c=>!c.visible);q.traverse(o=>{if(o.isMesh&&o.parent===q)o.visible=false});const H=q.head.parent;q.body.children.forEach(c=>c.visible=c===H||sc.includes(c));q.scale.setScalar(.98);q.position.set(0,1.86-1.175*.98,.02);
  // 팔: 어깨, 이두, 삼두, 전완
  const A=[-1,1].map(s=>{const g={s,up:dyn(B,skin),fo:dyn(B,skin),v1:dyn(B,line,{ink:false}),v2:dyn(B,line,{ink:false})};g.de=ink(S1,skin,B);g.bi=ink(S1,skin,B);g.tr=ink(S1,skin,B);g.h=hand(M(o.glove||'#ffffff'),[]);B.add(g.h);
    g.cap=G3(B);ink(new THREE.SphereGeometry(1,32,14,0,6.283,0,1.25),st,g.cap);if(!o.plain)for(let i=0;i<9;i++){const a=i/9*6.283,c=ink(new THREE.ConeGeometry(.2,.55+.25*(i%2),4),i%2?st:M('#24104f'),g.cap,[.93*Math.cos(a),.16,.93*Math.sin(a)],[0,0,0],[1,1,.35]);c.rotation.set(Math.PI*.93*0+Math.PI+.25*Math.sin(a),-a+Math.PI/2,.0)}return g});
  // 다리
  const L=[-1,1].map(s=>{const l=dyn(G,den),c=dyn(G,denL);l.set(sweep([V(s*.13,1.08,0),V(s*.2,.84,.02),V(s*.27,.55,.05),V(s*.3,.34,.0),V(s*.31,.13,.0)],.2,.2,{side:V(0,0,1),n:34,m:22,pow:16,w:t=>.92-.3*t+.16*Math.exp(-(((t-.27)/.16)**2))+.15*Math.exp(-(((t-.74)/.1)**2))-.06*Math.exp(-(((t-.54)/.07)**2))}));c.set(sweep([V(s*.31,.22,0),V(s*.31,.17,0),V(s*.31,.11,0)],.15,.15,{side:V(0,0,1),n:10,m:22,pow:14}));
    if(!o.plain)ib(.13,.14,.02,'#5a4cf5',G,[s*.275,.56,.205],[-.08,s*.2,.06*s]);if(!o.plain)for(const k of[-1,1])ink(new THREE.CylinderGeometry(.006,.006,.1,6),'#fff000',G,[s*.275+k*.045,.56,.222],[0,0,0]);
    ink(S1,'#ffffff',G,[s*.32,.045,.09],[0,s*.16,0],[.135,.05,.235]);ink(S1,o.shoe||'#ff2f5e',G,[s*.32,.1,.07],[0,s*.16,0],[.125,.1,.215]);ink(S1,'#ffffff',G,[s*.34,.075,.225],[0,s*.16,0],[.1,.06,.085]);for(let i=0;i<3;i++)ink(new THREE.CylinderGeometry(.009,.009,.13,8),'#ffffff',G,[s*.325,.165-.012*i,.09+.045*i],[0,0,Math.PI/2]);return l});
  const Yax=V(0,1,0),place=(m,p,d,sz)=>{m.position.copy(p);m.quaternion.setFromUnitVectors(Yax,d);m.scale.set(...sz)};
  // e: 팔꿈치, w: 손목 (엉덩이 기준), k: 부푼 정도
  G.go=(f)=>{const k=f.k??1,r=.55+.45*k;tr.scale.set(.72+.28*k,1,.8+.2*k+.012*Math.sin(f.t*3));B.rotation.set(f.lean||0,f.twist||0,f.tilt||0);B.position.y=1.02+(f.rise||0);
    A.forEach((a,i)=>{const c=i?f.R:f.L,s=a.s,S0=V(s*(.4*(.72+.28*k)+.09),.665,0),E=V(...c.e),W=V(...c.w),u=E.clone().sub(S0).normalize(),d=W.clone().sub(E).normalize(),bend=d.clone().addScaledVector(u,-d.dot(u));if(bend.lengthSq()<.02)bend.set(0,0,1);bend.normalize();const mid=S0.clone().lerp(E,.55),fl=1-Math.abs(u.dot(d))*.5;
      a.up.set(sweep([S0,S0.clone().lerp(E,.5),E],.118*r,.118*r,{side:V(0,0,1),n:20,m:18,pow:16,w:t=>1.05-.18*t}));
      a.fo.set(sweep([E.clone().addScaledVector(d,-.03),E.clone().lerp(W,.35),E.clone().lerp(W,.7),W],.125*r,.118*r,{side:V(0,0,1),n:24,m:18,pow:20,w:t=>.62+.5*Math.exp(-(((t-.28)/.24)**2))}));
      place(a.bi,mid.clone().addScaledVector(bend,.062*r),u,[.105*r,.155,.105*r*(1+.25*fl)]);place(a.tr,S0.clone().lerp(E,.48).addScaledVector(bend,-.06*r),u,[.1*r,.16,.1*r]);place(a.de,S0.clone().addScaledVector(u,.035),u,[.165*r,.185*r,.165*r]);
      a.cap.position.copy(S0).add(V(-s*.012,.012,0));a.cap.quaternion.setFromUnitVectors(Yax,V(-u.x,-u.y,-u.z).lerp(V(-s*.2,1,0),.35).normalize());a.cap.scale.setScalar(.185*r);
      const n=V(0,0,1).addScaledVector(d,-d.z).normalize(),sd=d.clone().cross(n),pt=(t,o,h)=>E.clone().lerp(W,t).addScaledVector(n,h*r).addScaledVector(sd,o);a.v1.set(sweep([pt(.2,-.02,.132),pt(.42,.02,.122),pt(.62,-.005,.096),pt(.85,.012,.078)],.0055,.0055,{n:14,m:6}));a.v2.set(sweep([pt(.42,.02,.122),pt(.55,.045,.1),pt(.72,.04,.076)],.0045,.0045,{n:10,m:6}));
      a.h.show(c.g||'fist');a.h.position.copy(W).addScaledVector(d,.07);const z=c.d?V(...c.d).normalize():d,x=V(...(c.up||[0,1,0])).cross(z);if(x.lengthSq()<.01)x.set(1,0,0);x.normalize();a.h.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,z.clone().cross(x),z));a.h.scale.set((i?-1:1)*2.05,2.05,2.05)});
    q.pose({look:[0,0],mouth:'smile',brow:.15,browH:.1,lid:.35,tail:[[.1,.42,.2],[.17,.31,.33],[.17,.14,.36],[.2,-.02,.34]],...f.face,t:f.t});q.rotation.z=f.tilt||0;q.position.y=1.86-1.175*.98+(f.rise||0)};
  return G}
// 엄마 김치 500kg
export function giant(to){const g=G3(to);ib(2.05,1.0,1.25,'#ffffff',g,[0,.52,0]);ib(1.9,.08,1.12,'#e4ecff',g,[0,.03,0]);for(const s of[-1,1])ib(.1,.34,.7,'#ff2f5e',g,[s*1.06,.72,0]);const f=JA?'#c8742a':'#e8381a',f2=JA?'#8a4a1a':'#ffe9c8';
  for(let i=0;i<13;i++)is(.2,i%3===1?f2:f,g,[-.87+.145*i,1.03+.05*((i*7)%3),.38-.28*((i*5)%3)],[1.05,.62,1]);g.lid=ib(2.18,.15,1.36,'#ff2f5e',g,[0,1.26,0]);
  put(new THREE.PlaneGeometry(1.8,.82),basic({map:tex(1536,700,(c,w,h)=>{c.fillStyle='#fff8d8';c.fillRect(0,0,w,h);c.lineWidth=16;c.strokeStyle=INK;c.strokeRect(8,8,w-16,h-16);const F=JA?'Mochiy Pop One':'Black Han Sans';T(c,JA?'母のきんぴら':'엄마 김치',w/2,h*.27,JA?185:235,INK,F);T(c,'500kg',w/2,h*.71,310,'#ff1f3f',F,{sw:22,stroke:INK})})}),g,[0,.52,.64],[0,0,0],NC);return g}
// 상상 무대: 빛살 하늘, 갈라진 바닥, 튀는 조각
export function dream(to){const g=G3(to),sky=tex(2048,1024,(c,w,h)=>{const s=c.createRadialGradient(w*.45,h*.6,40,w*.45,h*.6,1250);s.addColorStop(0,'#fff9c8');s.addColorStop(.3,'#8fe6ff');s.addColorStop(1,'#2a9aff');c.fillStyle=s;c.fillRect(0,0,w,h);for(let i=0;i<30;i++){const a=i/30*6.283;c.fillStyle='rgba(255,255,255,.34)';c.beginPath();c.moveTo(w*.45,h*.6);c.arc(w*.45,h*.6,2200,a,a+.1);c.fill()}});g.sky=put(new THREE.PlaneGeometry(30,15),basic({map:sky}),g,[1,4.2,-7],[0,0,0],NC);
  put(new THREE.CircleGeometry(16,60),std('#ffd76a',{map:tex(2048,2048,(c,w)=>{c.fillStyle='#fff';c.fillRect(0,0,w,w);c.strokeStyle='#b8761e';c.lineCap='round';for(let i=0;i<17;i++){let a=i/17*6.283+.2,x=w/2,y=w/2,r=0;for(let j=0;j<6;j++){const nr=r+16+((i*37+j*53)%26),b=a+(((i*13+j*29)%10)-5)*.07;const X=w/2+Math.cos(b)*nr,Y=w/2+Math.sin(b)*nr;c.lineWidth=Math.max(1.5,10-j*1.7);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke();x=X;y=Y;r=nr}}})}),g,[-.55,0,.1],[-Math.PI/2,0,0],{cast:false});
  const D=[...Array(14)].map((_,i)=>ib(.1+.05*(i%3),.08,.1,i%2?'#ffb93a':'#ffe08a',g,[0,-1,0]));g.rock=v=>D.forEach((d,i)=>{const a=i*2.399,u=v-.02*(i%4),r=.45+1.5*u*(1+.3*(i%3));d.visible=u>0&&u<1.1;d.position.set(-.55+Math.cos(a)*r,.05+(2.4+.5*(i%4))*u-4.2*u*u,.1+Math.sin(a)*r*.8);d.rotation.set(u*9+i,u*7,i);if(d.position.y<.04)d.position.y=.04});return g}
// 상상이라는 표시: 화면 둘레의 구름
export const puff=(ctx,t,k)=>{if(k<=0)return;ctx.save();for(const[fill,ex]of[[INK,9],['#ffffff',0]]){ctx.fillStyle=fill;const o=150*(1-k);const b=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r+ex,0,7);ctx.fill()};for(let i=0;i<=12;i++){const r=70+26*((i*5)%3)+5*Math.sin(t*3+i);b(i*160,-32-o,r)}for(let i=0;i<=6;i++)for(const s of[0,1]){const r=62+24*((i*7+s)%3)+5*Math.sin(t*3+i*2+s);b(s?1952+o:-32-o,i*180,r)}for(let i=0;i<=12;i++){const r=52+22*((i*7)%3)+5*Math.sin(t*3+i*1.3);b(i*160,1112+o,r)}}ctx.restore()};
