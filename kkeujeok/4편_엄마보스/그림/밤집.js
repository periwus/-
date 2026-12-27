// 배경: 밤의 엄마 방(천장 없음: 위에서 내려다본다), 시장 뒤 공터
import * as THREE from 'three';import{C,PI,mat,G,put,B,Cy,S1,ball,tube,tex,inst,card,radish}from'./소품.js';import{rnd}from'/cut3d/cut.js';
const WD=mat('#b87a48',{r:.75}),W2=mat('#d8a064',{r:.7}),CR=mat('#fff3df',{r:.7}),DK=mat('#35283f',{r:.5});
/* 방: x -3~3, z -2.6~2.6. 서랍장은 왼쪽 뒤, 이불은 오른쪽 */
export const room=(to,o={})=>{const g=G(to);put(B(6.4,.08,5.4),WD,g,[0,-.1,0]);{const L=[];for(let j=0;j<13;j++)for(let i=0;i<5;i++)L.push([-2.75+i*1.5+(j%2)*.5-.25,-.05,-2.4+j*.42,[1.48,.1,.4],0,0,0,['#c89468','#bc885c','#d4a074'][(i*3+j)%3]]);inst(B(1,1,1,.02),mat('#ffffff',{r:.6}),L,g)}
 const wt=tex(256,256,q=>{q.fillStyle='#8f86d0';q.fillRect(0,0,256,256);q.fillStyle='#a79ae0';for(let i=0;i<4;i++)for(let j=0;j<4;j++){q.beginPath();q.arc(i*64+16+(j%2)*32,j*64+32,8,0,7);q.fill()}},[4,2]),wm=mat('#ffffff',{r:.95,rim:.03,id:'밤벽지'});wm.map=wt;put(B(6.4,3.2,.14),wm,g,[0,1.6,-2.65]);put(B(.14,3.2,5.4),wm,g,[-3.15,1.6,0]);put(B(.14,3.2,5.4),wm,g,[3.15,1.6,0]);put(B(6.2,.16,.08),W2,g,[0,.08,-2.55]);
 const w=G(g,[.5,1.95,-2.56]);put(B(1.5,1.2,.1,.04),CR,w);const sky=card(w,1.3,1.0,(q,W,H)=>{const L=q.createLinearGradient(0,0,0,H);L.addColorStop(0,'#1c1d5c');L.addColorStop(1,'#5a4ab0');q.fillStyle=L;q.fillRect(0,0,W,H);q.fillStyle='#fff3b0';q.beginPath();q.arc(W*.66,H*.36,100,0,7);q.fill();q.fillStyle='#fff';for(let i=0;i<24;i++)q.fillRect(rnd(i)*W,rnd(i+30)*H,7,7)},{one:1});sky.position.z=.055;put(B(.06,1.05,.06),CR,w,[0,0,.08]);put(B(1.35,.06,.06),CR,w,[0,0,.08]);
 // 서랍장: 가운데 서랍이 열린다
 const d=G(g,[-2.0,0,-2.1]);put(B(1.4,1.1,.8,.04),WD,d,[0,.55,0]);put(B(1.5,.07,.88,.03),W2,d,[0,1.12,0]);for(const y of[.24,.9]){put(B(1.22,.28,.05,.02),W2,d,[0,y,.41]);ball(mat('#ffd23f'),d,[0,y,.46],.04)}const dw=G(d,[0,.57,.1]);put(B(1.22,.3,.05,.02),W2,dw,[0,0,.31]);ball(mat('#ffd23f'),dw,[0,0,.37],.04);for(const s of[-1,1])put(B(.04,.22,.6),WD,dw,[s*.56,-.02,0]);put(B(1.12,.03,.6),WD,dw,[0,-.13,0]);put(B(1.24,.32,.72),DK,d,[0,.57,.05]);
 {const v=G(d,[-.4,1.15,0]);put(Cy(.09,.12,.32,20),mat('#ff8ab8'),v,[0,.16,0]);for(let i=0;i<4;i++){tube([[0,.3,0],[(i-1.5)*.1,.62,.02*i]],.012,mat('#3fa34d'),v,{n:4,m:6});ball(mat('#ffd23f'),v,[(i-1.5)*.1,.64,.02*i],.07)}}
 // 요와 이불
 const b=G(g,[1.55,0,-.5]);put(B(1.7,.14,3.0,.06),mat('#fff3e6',{r:.9}),b,[0,.07,0]);put(B(.9,.2,.5,.1),mat('#ffffff',{r:.9}),b,[0,.24,-1.15]);{const q=new THREE.SphereGeometry(1,44,24),p=q.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,Math.max(0,p.getY(i))*(1+.06*Math.sin(x*9+z*4)))}q.computeVertexNormals();const bt=tex(512,512,c=>{c.fillStyle='#ff6fa8';c.fillRect(0,0,512,512);c.fillStyle='#ff9cc4';for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)c.fillRect(i*64,j*64,64,64);c.fillStyle='#ffe08a';for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.beginPath();c.arc(i*128+64,j*128+64,14,0,7);c.fill()}},[2,2]),m=mat('#ffffff',{r:.95,rim:.05,id:'이불'});m.map=bt;g.bl=put(q,m,b,[0,.1,.25],[0,0,0],[.95,.5,1.42])}
 // 전화 놓는 상
 {const t=g.tb=G(g,[-.25,0,.55]);put(B(.8,.07,.5,.03),W2,t,[0,.26,0]);for(const x of[-.34,.34])for(const z of[-.18,.18])put(B(.06,.24,.06),WD,t,[x,.12,z])}
 return Object.assign(g,{dw})};
/* 공터: 뒤에 담과 달, 가운데 흙밭, 무더기는 옆 */
export const field2=(to,o={})=>{const g=G(to);put(new THREE.PlaneGeometry(80,60),mat('#5a4a8a',{r:1,rim:0}),g,[0,-.06,-12],[-PI/2,0,0]);
 {const L=[];for(let j=0;j<9;j++)for(let i=0;i<16;i++)L.push([-6+i*.8+.1*rnd(i+j*7),-.06,-1.2-j*.95,[.95,.2+.12*rnd(i*3+j),.42],0,(rnd(i+j)-.5)*.3,0,['#9a6a5a','#8a5c54','#a87862'][(i+j)%3]]);inst(S1,mat('#ffffff',{r:1,rim:.05}),L,g)}
 // 담
 {const L=[];for(let j=0;j<6;j++)for(let i=0;i<22;i++)L.push([-9+i*.86+(j%2)*.43,.17+j*.32,-11.5,1,0,0,0,['#8a76c0','#7c68b4','#9a86cc'][(i*2+j)%3]]);inst(B(.82,.29,.4,.04),mat('#ffffff',{r:.9}),L,g)}
 // 달과 별
 const mo=G(g,[o.mx??0,10.5,-40]);const m=new THREE.MeshBasicMaterial({color:'#fff6c0',fog:false});mo.add(new THREE.Mesh(new THREE.CircleGeometry(4.6,60),m));for(const[x,y,r]of[[-1.4,1.2,.8],[1.6,-.6,1.1],[-.6,-2,.6]]){const q=new THREE.Mesh(new THREE.CircleGeometry(r,30),new THREE.MeshBasicMaterial({color:'#f3e29a',fog:false}));q.position.set(x,y,.02);mo.add(q)}const hl=new THREE.Mesh(new THREE.CircleGeometry(8.5,60),new THREE.MeshBasicMaterial({color:'#8a86ff',transparent:true,opacity:.16,fog:false,depthWrite:false}));hl.position.z=-.1;mo.add(hl);g.moon=mo;{const L=[];for(let i=0;i<70;i++)L.push([(rnd(i)-.5)*70,4+rnd(i+9)*24,-44,.05+.09*rnd(i+3)]);const q=inst(S1,new THREE.MeshBasicMaterial({color:'#fff',fog:false}),L,g);q.castShadow=false}
 // 무 더미
 const pl=G(g,[o.px??4.2,0,-3.2]);let k=0;for(let y=0,n=6;n>0;n--,y++)for(let i=0;i<n;i++)for(let j=0;j<Math.max(1,3-(y>>1));j++,k++){const r=radish(pl);r.position.set((i-(n-1)/2)*.36,.17+y*.25,(j-1)*.55);r.rotation.set(-PI/2+.1*Math.sin(k*3),0,.12*Math.sin(k*5));r.scale.setScalar(1.35)}g.pile=pl;
 // 풀
 {const L=[];for(let i=0;i<150;i++){const x=(rnd(i)-.5)*15,z=.6+rnd(i+50)*1.6;L.push([x,.16,z,[.05,.5+.5*rnd(i+5),.05],(rnd(i+8)-.5)*.5,0,(rnd(i+2)-.5)*.7,['#4a8a7a','#3f7a78','#5a9a80'][i%3]])}g.gr=inst(new THREE.ConeGeometry(1,1,6),mat('#ffffff',{r:.9}),L,g)}
 return g};
export const spade=to=>{const g=G(to);put(Cy(.028,.028,1.15,12),W2,g,[0,.35,0]);put(B(.26,.05,.05,.02),W2,g,[0,.93,0]);const s=new THREE.Shape();s.moveTo(-.15,.02);s.lineTo(.15,.02);s.lineTo(.14,-.26);s.quadraticCurveTo(0,-.46,-.14,-.26);const q=new THREE.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2});put(q,mat('#aeb6e0',{r:.35,k:.5}),g,[0,-.22,-.015]);return g};
