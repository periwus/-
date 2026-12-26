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
export {hulk} from './pup.js';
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
