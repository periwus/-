// 배경: 시장 국밥집 (일본판은 정식집), 옛날에도 쓴다
import * as THREE from 'three';import{PI,mat,G,put,B,Cy,S1,ball,tube,inst,card,bowl,steam}from'./소품.js';import{rnd}from'/cut3d/cut.js';
const CR=mat('#fff3df',{r:.7}),WD=mat('#b5713a',{r:.7}),W2=mat('#dca266',{r:.65}),DK=mat('#35283f',{r:.5});
export const table=(g,x,z,w=3.6,d=.95)=>{const t=G(g,[x,0,z]);put(B(w,.09,d,.035),W2,t,[0,.74,0]);put(B(w-.1,.12,d-.12,.02),WD,t,[0,.65,0]);for(const a of[-1,1])for(const b of[-1,1])put(B(.1,.66,.1,.02),WD,t,[a*(w/2-.14),.33,b*(d/2-.12)]);return t};
export const soup=(to,o={})=>{const g=G(to),M=o.menu||['국밥','콩나물국','보리밥'];
 {const L=[];for(let j=0;j<14;j++)for(let i=0;i<13;i++)L.push([-6+i*1.0,-.05,6-j*.8,[.98,.1,.78],0,0,0,['#e8b890','#dca880','#f0c49c'][(i*2+j)%3]]);inst(B(1,1,1,.02),mat('#ffffff',{r:.85}),L,g)}
 put(B(12.6,5,.2),mat('#ffd9a0',{r:.9}),g,[0,2.5,-4.6]);put(B(12.6,1.2,.08),mat('#ff9a6a',{r:.8}),g,[0,.6,-4.46]);put(B(12.6,.1,.14),WD,g,[0,1.22,-4.44]);
 for(const s of[-1,1]){put(B(.2,5,12),mat('#ffcf94',{r:.9}),g,[s*6.2,2.5,1.2]);put(B(.08,1.2,12),mat('#ff9a6a',{r:.8}),g,[s*6.06,.6,1.2])}put(B(12.6,5,.2),mat('#ffd9a0',{r:.9}),g,[0,2.5,7.2]);put(B(12.6,1.2,.08),mat('#ff9a6a',{r:.8}),g,[0,.6,7.05]);
 // 부엌 칸과 솥
 put(B(6.2,1.0,.8,.04),mat('#e8745a',{r:.7}),g,[1.2,.5,-3.7]);put(B(6.4,.1,.95,.03),W2,g,[1.2,1.05,-3.7]);g.st=[];for(const[x,c]of[[-.9,'#5a6ab8'],[.9,'#4ab8a8'],[2.7,'#5a6ab8']]){const p=G(g,[x,1.1,-3.75]);put(Cy(.42,.36,.46,34),mat(c,{r:.35,k:.5}),p,[0,.23,0]);put(new THREE.TorusGeometry(.42,.035,10,34),mat('#e8e4fa',{r:.3,k:.6}),p,[0,.46,0],[PI/2,0,0]);const s=steam(p);s.position.y=.5;g.st.push(s)}
 // 차림표
 M.forEach((s,i)=>{const c=card(g,1.15,.62,(q,W,H)=>{q.fillStyle='#fff8e6';q.fillRect(0,0,W,H);q.strokeStyle='#e8324a';q.lineWidth=26;q.strokeRect(13,13,W-26,H-26);q.fillStyle='#3a2a5c';q.font=`400 ${Math.min(H*.52,W*.8/s.length)}px "Black Han Sans","Mochiy Pop One"`;q.textAlign='center';q.textBaseline='middle';q.fillText(s,W/2,H*.54)},{w:512});c.position.set(-3.6+i*1.45,2.85,-4.42);c.rotation.z=(i-1)*.03});
 // 천 가리개, 등, 창, 달력
 for(let i=0;i<5;i++)put(B(.92,.72,.03,.01),mat(i%2?'#3f6ae0':'#4f7af0',{r:.9}),g,[1.0+i*.96,3.55,-3.3]);tube([[.4,3.95,-3.3],[5.4,3.95,-3.3]],.03,WD,g,{n:2,m:8});
 for(const x of[-2.8,0,2.8]){tube([[x,5,.4],[x,3.75,.4]],.018,DK,g,{n:2,m:6});put(new THREE.SphereGeometry(.34,28,20),mat('#fff0c0',{e:1.05}),g,[x,3.45,.4],[0,0,0],[1,.85,1]);for(const y of[3.18,3.72])put(Cy(.15,.15,.06,24),DK,g,[x,y,.4])}
 {const w=G(g,[-6.05,2.35,.6]);w.rotation.y=PI/2;put(B(3.0,1.8,.12,.04),WD,w);const c=card(w,2.76,1.56,(q,W,H)=>{const L=q.createLinearGradient(0,0,0,H);L.addColorStop(0,o.night?'#2a2f7a':'#ffb070');L.addColorStop(1,o.night?'#5a4aa8':'#ffe0a8');q.fillStyle=L;q.fillRect(0,0,W,H);if(!o.night){q.fillStyle='#fff4d0';q.beginPath();q.arc(W*.7,H*.5,60,0,7);q.fill()}},{one:1});c.position.z=.07;put(B(.08,1.6,.14),WD,w,[0,0,.04]);put(B(2.8,.07,.14),WD,w,[0,0,.04])}
 {const d=G(g,[6.05,1.3,1.6]);d.rotation.y=-PI/2;put(B(2.1,2.6,.1,.03),WD,d);for(const s of[-1,1]){put(B(.88,2.3,.06),mat('#fff4d8',{e:.35}),d,[s*.5,0,.05]);for(let i=1;i<4;i++)put(B(.88,.05,.08),WD,d,[s*.5,-1.15+i*.58,.07])}}
 g.tb=o.noTable?[]:[table(g,-2.3,.3),table(g,2.3,.3),table(g,-2.3,3.0),table(g,2.3,3.0)];g.go=t=>g.st.forEach(s=>s.go?.(t));return g};
