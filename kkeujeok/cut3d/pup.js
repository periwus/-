// 관절 인형: 이전 입체 영상의 뼈대(어깨, 팔꿈치, 무릎...)를 화면에 비춘 자리에 종이 조각을 그린다.
// 인형 하나 = 층 다섯(다리 둘, 몸과 머리, 팔 둘). 층마다 제 깊이가 있어서 탁자나 문 앞뒤로 제대로 가려진다.
import * as THREE from 'three';
import {INK,PI,S,g,use,cl,mx,rnd,poly,line,ell,at,stroke,fill,cel,seg,chain,hand} from './cut.js';
const V=(x,y,z)=>new THREE.Vector3(x,y,z),U=200,rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},tick=(x,y,s,c=INK,w=2)=>line([[x-s,y],[x+s,y]],w,c);
const blob=(L,c,d=8,w=S.lw)=>{const P=L.map(q=>ell(...q));P.forEach(p=>stroke(p,w*2));P.forEach(p=>fill(p,c,d))};
/* ---------- 사람마다 다른 옷과 머리 ---------- */
const SK={a:'#f3c9a2',b:'#e8b289',c:'#eec3a0',d:'#f7d8ba',e:'#d99a70'};
const SP={
 hero:{egg:1,kind:'hero',top:'#ffffff',arm:'#ffffff',ad:'stripe',pants:'#3f55c8',cuffp:'#8fa2f2',shoe:'#ee3a3a',sk:'#f8f5fd',scarf:1},
 c1:{kind:'cardi',top:'#ff6fb0',b:'#ffffff',pants:'#3f78e8',shoe:'#ffffff',sk:SK.d,hair:'bob',hc:'#6b46b8',pin:1,lash:1,lan:1},
 c2:{kind:'check',top:'#18b894',b:'#0a8a72',pants:'#454a78',shoe:'#ffffff',sk:SK.a,hair:'short',hc:'#2d2a55',gl:'#e8324a'},
 boss:{kind:'suit',top:'#4a4a9c',b:'#e8324a',pants:'#3b3b78',shoe:'#3a3346',sk:SK.b,hair:'comb',hc:'#2f2740',mus:1,old:1},
 gr:{kind:'knit',top:'#ef8636',b:'#fff1d8',ad:'zig',pants:'#7a4fb0',pd:'dot',shoe:'#f7f7ff',sk:SK.c,hair:'perm',hc:'#f7f6ff',old:1,gl:INK,round:1},
 un:{kind:'shirt',top:'#ff9a4a',b:'#ffd0a0',pants:'#6a5a8a',shoe:'#8a5236',sk:SK.b,hair:'bald',hc:'#6a5a88',mus:1,old:1},
 mom:{kind:'apron',top:'#ff8ac6',b:'#fff6e0',pants:'#7a4fb0',shoe:'#e8324a',sk:SK.a,hair:'perm',hc:'#5a3a80',lash:1,old:1},
 courier:{kind:'vest',top:'#38b4f0',b:'#3440c0',pants:'#454a78',shoe:'#3a3346',sk:SK.b,hair:'cap',hc:'#3a3a5e',hat:'#3440c0',brim:'#e8324a',old:1},
 tr:{kind:'tee',top:'#e8324a',b:'#ffd63a',pants:'#2f2a48',shoe:'#ffffff',sk:SK.e,hair:'short',hc:'#2a2636'},
 mc:{kind:'suit',top:'#ffd02e',b:'#ff4f94',pants:'#ff4f94',shoe:'#ffffff',sk:SK.d,hair:'bob',hc:'#ff6fae',pin:1,lash:1},
 dr:{kind:'suit',top:'#3558d8',b:'#ffd63a',pants:'#27347a',shoe:'#3a3346',sk:SK.b,hair:'cap',hc:'#8f8aa8',hat:'#2b46b8',brim:'#e8324a',old:1},
 kd:{kind:'hood',top:'#ffb52e',b:'#ff8a2a',pants:'#22a8d0',shoe:'#e8324a',sk:SK.d,hair:'short',hc:'#8a4a26',kid:1},
 al:{kind:'tee',top:'#18c0a4',b:'#ffd63a',pants:'#454a78',shoe:'#ffffff',sk:SK.a,hair:'short',hc:'#c06a34'},
 wf:{kind:'knit',top:'#ff7ab4',b:'#ffffff',ad:'zig',pants:'#6a4aa8',shoe:'#ffffff',sk:SK.d,hair:'bob',hc:'#b85a2c',lash:1},
 km:{kind:'hood',top:'#9a7cf0',b:'#7a5cd8',pants:'#454a78',shoe:'#ffffff',sk:SK.a,hair:'bob',hc:'#33305c',lash:1},
 rs:{kind:'hood',top:'#ff7a2a',b:'#ffd63a',band:1,pants:'#454a78',shoe:'#3a3346',sk:SK.b,hair:'cap',hc:'#3a3a5e',hat:'#ff7a2a',brim:'#ffd63a'},
 as:{kind:'astro',top:'#f7f7ff',b:'#ff8a2a',pants:'#f7f7ff',shoe:'#c4cbe6',sk:SK.a,hair:'short',hc:'#8a4a26'},
 bt:{hulk:1,kind:'butcher',top:'#fdfbf4',b:'#d93b3b',pants:'#5a5f82',shoe:'#3a3346',sk:SK.b,hair:'comb',hc:'#2f2740',mus:1,bare:1},
 gy:{hulk:1,kind:'gym',top:'#ffd02e',b:'#f2682a',pants:'#3a3a66',shoe:'#f2682a',sk:SK.e,hair:'short',hc:'#2a2636',bare:1},
 ct:{hulk:1,kind:'capt',top:'#1fbf6a',b:'#ffffff',pants:'#17a75c',shoe:'#ff8a2a',glove:'#ff8a2a',sk:SK.d,hair:'comb',hc:'#f29a2a',star:1},
 hk:{hulk:1,egg:1,kind:'hero',top:'#ffffff',pants:'#3f55c8',shoe:'#ee3a3a',sk:'#f8f5fd',bare:1,scarf:1}};
const spec=o=>o.sp||SP[o.id]||{...SP.al,top:'#6f86d6'};
/* ---------- 뼈대 ---------- */
export const PUPS=[],FOLKS=[];
function ik(a,t,l,pole){const d=t.clone().sub(a),L=Math.min(d.length(),2*l-.002),u=d.clone().normalize(),h=Math.sqrt(Math.max(0,l*l-L*L/4)),p=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();return[a,a.clone().addScaledVector(u,L/2).addScaledVector(p,h),a.clone().addScaledVector(u,L)]}
const SHM=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}),prox=(geo,to,p,s)=>{const m=new THREE.Mesh(geo,SHM);m.position.set(...p);m.scale.set(...s);m.castShadow=true;to.add(m);return m},CY=new THREE.CylinderGeometry(1,.85,1,10),SPH=new THREE.SphereGeometry(1,12,8);
const HS=.8;
export function person(o){const G=new THREE.Group(),B=new THREE.Group(),H=new THREE.Group(),F=new THREE.Group(),hipY=o.stand?.7:.5;G.add(B);B.add(H);H.add(F);B.position.y=hipY;H.position.y=.475;H.scale.setScalar(HS);H.rotation.order='YXZ';F.position.y=.415;G.position.set(...o.p);G.rotation.y=o.face||0;G.tint=new THREE.Color(1,1,1);G.aura=()=>{};G.head=F;G.body=B;
  prox(CY,B,[0,-.12,0],[.2,1.12,.17]);prox(SPH,F,[0,0,0],[.36,.43,.36]);const p={G,B,H,F,o,sp:spec(o),scarf:!!o.scarf,f:{}};G.pup=p;PUPS.push(p);G.scarf=v=>{p.scarf=v&&!!o.scarf};
  G.pose=q=>{const f=p.f={brow:0,browH:0,look:[0,0],mouth:'flat',open:1,lid:0,blink:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,rise:0,sq:0,t:0,gL:'rest',gR:'rest',...q};if(q.gv===undefined&&o.gv)f.gv=o.gv;if(f.blink)f.open=0;B.rotation.set(f.lean,f.twist,0);const br=Math.sin(f.t*2.6+(o.ph||0))*.006;B.position.y=hipY+f.rise;B.scale.set(1+f.sq*.5,1-f.sq+br,1+f.sq*.5);H.rotation.set(f.pitch,f.yaw,f.roll);const hk=HS*(f.hs||1);H.scale.set(hk*(1+f.sq*.4),hk*(1-f.sq*.5),hk*(1+f.sq*.4));
    p.arms=[-1,1].map((s,i)=>{const a=ik(V(s*.185,.395,0),V(...((i?f.hR:f.hL)||[s*.3,.02,.12])),(i?f.aR:f.aL)||.275,f.pole?V(s*f.pole[0],f.pole[1],f.pole[2]):V(s*.9,-.5,-.35)),d=a[2].clone().sub(a[1]).normalize(),ov=i?f.dR:f.dL,z=ov?V(...ov).normalize():d;return{s:a[0],e:a[1],w:a[2],d:a[2].clone().addScaledVector(z,.14),g:i?f.gR:f.gL}});
    p.legs=[-1,1].map((s,i)=>{let k,ft,rx=0;if(f.fL){ft=i?f.fR:f.fL;k=f.kn?[V(s*.1,.7+f.rise,0),V(...f.kn[i]),V(ft[0],ft[1]+.03,ft[2])]:ik(V(s*.1,.7+f.rise,0),V(ft[0],ft[1]+.03,ft[2]),.345,V(s*.3,.25,1));rx=(i?f.sR:f.sL)||0}else if(o.stand){ft=[s*.13,.055,.0];k=[V(s*.1,.7,0),V(s*.12,.39,.02),V(s*.13,.085,0)];rx=-(i?(f.tap||0):0)*.5}else{ft=[s*.12,.055,.37];k=[V(s*.1,.5,0),V(s*.12,.5,.34),V(s*.12,.1,.36)]}return{h:k[0],k:k[1],a:k[2],t:k[2].clone().add(V(0,-Math.sin(rx)*.15,Math.cos(rx)*.15))}})};
  G.pose({});return G}
export function hulk(to,o={}){const G=new THREE.Group();to.add(G);const B=new THREE.Group(),H=new THREE.Group(),F=new THREE.Group();G.add(B,H);H.add(F);B.position.y=1.02;H.position.set(0,1.86,.02);H.rotation.order='YXZ';H.scale.setScalar(HS*.98);F.position.y=.415;let id='hk';if(o.head){id=o.head.pup.o.id;o.head.pup.off=1}G.tint=new THREE.Color(1,1,1);G.head=F;G.body=B;G.q=G;G.scarf=()=>{};G.aura=()=>{};
  prox(CY,B,[0,.3,0],[.42,.95,.25]);prox(CY,G,[0,.5,0],[.33,1.0,.2]);prox(SPH,F,[0,0,0],[.34,.42,.34]);const p={G,B,H,F,o:{id},sp:SP[id],hulk:1,scarf:id==='hk',f:{}};G.pup=p;PUPS.push(p);
  G.go=f=>{const q=f.face||{};p.f={brow:.15,browH:.1,look:[0,0],mouth:'smile',open:1,lid:0,gL:'fist',gR:'fist',...q,t:f.t};B.rotation.set(f.lean||0,f.twist||0,f.tilt||0);B.position.y=1.02+(f.rise||0);H.position.set(-.8*Math.sin(f.tilt||0),1.86+(f.rise||0),.02+.8*Math.sin(f.lean||0)*.6);H.rotation.set(q.pitch||0,q.yaw||0,(q.roll||0)+(f.tilt||0));
    p.arms=[-1,1].map((s,i)=>{const c=i?f.R:f.L,w=V(...c.w),e=V(...c.e),d=c.d?V(...c.d).normalize():w.clone().sub(e).normalize();return{s:V(s*.4,.66,0),e,w,d:w.clone().addScaledVector(d,.2),g:c.g||'fist'}});
    p.legs=[-1,1].map(s=>({h:V(s*.15,1.04+(f.rise||0),0),k:V(s*.24,.56,.03),a:V(s*.29,.12,0),t:V(s*.32,.12,.17)}))};
  G.go({t:0,L:{e:[-.7,.3,.1],w:[-.5,0,.3]},R:{e:[.7,.3,.1],w:[.5,0,.3]}});return G}
/* ---------- 얼굴 ---------- th: 얼굴이 화면 오른쪽으로 돈 각도, el: 위에서 내려다본 만큼 */
const eye=(x,y,w,f,z,wk)=>{const op=f.open*(wk??1);if(S.eye5&&op>=.12)return S.eye5(x,y,w,f,z,op);if(op<.12){const s=['smile','grin','gasp','smirk'].includes(f.mouth)&&!f.yn?-1:1;line([[x-6*w*z,y],[x,y+s*4*z],[x+6*w*z,y]],3,INK,1);return}
  if(f.sc){const a=10.5*z*(f.eb||1),ps=f.ps||.6;cel(ell(x,y,a*w,a),'#fff',0,()=>{if(f.blood)for(let i=0;i<6;i++){const q=i*1.05;line([[x+Math.cos(q)*a*w,y+Math.sin(q)*a],[x+Math.cos(q)*a*.62*w,y+Math.sin(q+.2)*a*.62]],1.3,'#e8324a')}},2.8);g.fillStyle=INK;g.fill(ell(x+(f.look[0]*4.5)*z,y-f.look[1]*4.5*z,5.4*ps*z*w,5.8*ps*z));if(op<.9)line([[x-a*w,y-a*(2*op-1)],[x+a*w,y-a*(2*op-1)]],3);return}
  const X=x+f.look[0]*3.2*z,Y=y-f.look[1]*3*z,h=5.6*z*Math.min(1,.35+op*.75);g.fillStyle=INK;g.fill(ell(X,Y,4.1*z*w,h));if(op<.72)line([[x-7*w*z,Y-h*.75],[x+7*w*z,Y-h*.75]],2.8)};
const mth=(x,y,w,f,z)=>{const m=f.mouth,L=(P,q=2.8)=>line(P.map(([a,b])=>[x+a*w*z,y+b*z]),q,INK,P.length>2),O=(a,b,tk,dy=0)=>{const p=poly([[x-a*w,y-b*.45+dy],[x+a*w,y-b*.45+dy],[x+a*.8*w,y+b*.8+dy],[x-a*.8*w,y+b*.8+dy]],5);cel(p,'#6a2438',0,()=>{g.fillStyle='#ee6a7e';g.fill(ell(x,y+b*.85+dy,a*.7*w,b*.5));if(tk)rect(x-a,y-b*.5+dy,a*2,b*.4,'#fff')},2.6)};
  ({flat:()=>L([[-7,0],[7,0]]),seal:()=>L([[-6,1],[-2,-1],[2,1],[6,-1]]),smile:()=>L([[-9,-3],[0,5],[9,-3]]),smirk:()=>L([[-8,2],[2,4],[11,-5]]),frown:()=>L([[-8,4],[0,-4],[8,4]]),wavy:()=>L([[-10,1],[-5,-4],[0,3],[5,-4],[10,1]]),sleep:()=>O(4*z,5*z),o:()=>O(5.5*z,7*z),gasp:()=>O(9.5*z,12*z,1),scream:()=>O(15*z,20*z,1,4),grin:()=>O(15*z,10*z,1),smug:()=>{cel(poly([[x-13*w*z,y-3],[x+16*w*z,y-8*z],[x+11*w*z,y+8*z],[x-7*w*z,y+8*z]],5),'#fff',0,()=>{for(const q of[-5,1,7,13])line([[x+q*w*z,y-10*z],[x+q*w*z,y+10*z]],1.4,'#a9a0c8')},2.8)},drool:()=>{L([[-8,0],[0,-2],[8,0]]);cel(ell(x+7*w*z,y+7*z,3*z,5*z),'#8fdcff',0,null,2)}}[m]||(()=>L([[-7,0],[7,0]])))()};
// R: 얼굴 반지름, ey/my: 눈과 입 높이, z: 이목구비 크기
const facePart=(f,sp,th,el,R,ey,my,ea,z,t)=>{const X=a=>R*Math.sin(th+a),C=a=>Math.cos(th+a),dy=el*24,bl=f.blush||(S.eye5&&(sp.egg||sp.lash)?.5:0);S.who=sp;if(C(0)<-.45)return;
  if(bl>.45)for(const s of[-1,1])if(C(s*.72)>.15){g.globalAlpha=.55*Math.min(1,bl);g.fillStyle='#ff8fa8';g.fill(ell(X(s*.72),ey+dy+14*z,7.5*z*C(s*.72),4.2*z));g.globalAlpha=1}
  if(sp.old)for(const s of[-1,1])if(C(s*.4)>.2)line([[X(s*.34),my+dy-9*z],[X(s*.42),my+dy+1*z]],1.7);
  for(const s of[-1,1]){const c=C(s*ea);if(c<.12)continue;const w=Math.max(.45,c),x=X(s*ea),y=ey+dy,i=s<0?0:1;eye(x,y,w,f,z*(sp.egg?1.35:1),s<0?f.wink:f.ol?.[1]);if(sp.lash&&f.open>.12)line([[x+s*5*w*z,y-5*z],[x+s*10*w*z,y-9*z]],2.2);
    const[b,h]=f.bq?.[i]||[f.brow,f.browH],by=y-(f.sc?17:13)*z-(sp.egg?5:0)-h*6*z,l=(sp.egg?10:8.5)*z*w;line([[x-s*l,by+b*5.5*z],[x+s*l,by-b*4*z]],sp.old&&!sp.lash?5:sp.hulk?5.4:4,sp.hc==='#f7f6ff'?'#a59ac0':INK)}
  if(!sp.egg&&C(0)>-.2){const x=X(0),y=(ey+my)/2+dy;const q=Math.sin(th);if(Math.abs(q)>.25)line([[x-q*2,y-9*z],[x+Math.sign(q)*5*z,y+1*z],[x-q*2,y+2*z]],2.3);else line([[x-2*z,y],[x+2.5*z,y+.5]],2.3)}
  const lx=sp.egg?0:0;if(C(0)>.02)mth(X(0)+lx,my+dy,Math.max(.4,C(0)),f,z*(sp.egg?1.12:1));
  if(sp.mus&&C(0)>.02){const x=X(0),y=my+dy-8*z,w=Math.max(.45,C(0));cel(poly([[x-16*w*z,y+4*z],[x-8*w*z,y-5*z],[x,y-3*z],[x+8*w*z,y-5*z],[x+16*w*z,y+4*z],[x+6*w*z,y+3*z],[x,y+1*z],[x-6*w*z,y+3*z]],3),sp.hc,0,null,2.4)}
  if(sp.gl&&C(0)>-.1){const P=[-1,1].map(s=>[X(s*ea),C(s*ea)]);for(const[x,c]of P)if(c>.1){const p=sp.round?ell(x,ey+dy,13*z*c,12.5*z):poly([[x-13*z*c,ey+dy-10*z],[x+13*z*c,ey+dy-10*z],[x+11*z*c,ey+dy+10*z],[x-11*z*c,ey+dy+10*z]],4);g.fillStyle=sp.sg?'#1d1930':f.glint?'#fffdf0':'rgba(215,240,255,.25)';g.fill(p);stroke(p,3,sp.gl)}if(P[0][1]>.1&&P[1][1]>.1)line([[P[0][0]+13*z*P[0][1],ey+dy-1],[P[1][0]-13*z*P[1][1],ey+dy-1]],3,sp.gl);for(const s of[-1,1])if(C(s*1.1)>.0&&C(s*ea)>.1)line([[X(s*ea)+s*13*z*C(s*ea),ey+dy-1],[X(s*1.25),ey+dy+2]],2.6,sp.gl)}
  if(f.tear)for(const s of f.tear>1?[-1,1]:[1])if(C(s*ea)>.15){const u=(t*.7+(s>0?.4:0))%1;const x=X(s*(ea+.08)),y=ey+dy+8*z+u*22*z;at(x,y,0,.62*z*(1-u*.3),()=>cel(new Path2D('M0,-14 C9,-2 9,9 0,9 C-9,9 -9,-2 0,-14Z'),'#8fdcff',4,null,2.8))}
  if(f.sweat)for(const[a,y,k]of[[-.95,-26,0],[.9,-20,.45]])if(C(a)>-.2){const u=(t*1.1+k)%1;at(X(a)*1.04,ey+dy+(y+u*30)*z,0,.75*z*(1-u*.4),()=>cel(new Path2D('M0,-14 C9,-2 9,9 0,9 C-9,9 -9,-2 0,-14Z'),'#8fdcff',4,null,2.8))}
  if(f.vein&&C(.7)>.1)at(X(.7),ey+dy-28*z,0,z*(1+.15*Math.sin(t*20)),()=>{for(let i=0;i<4;i++){const a=i*PI/2+.4,c=Math.cos(a),s=Math.sin(a),q=(u,v)=>[u*c-v*s,u*s+v*c];line([q(2,8),q(2.6,2.6),q(8,2)],2.6,'#e0303c')}})};
/* ---------- 머리 ---------- 가운데가 (0,0), 위가 음수 */
const EGG=q=>{const h=77*q,p=new Path2D();p.moveTo(0,-h);p.bezierCurveTo(47,-h,65,-h*.3,63,h*.2);p.bezierCurveTo(60,h*.76,34,h,0,h);p.bezierCurveTo(-34,h,-60,h*.76,-63,h*.2);p.bezierCurveTo(-65,-h*.3,-47,-h,0,-h);return p};
const eggHead=(f,sp,th,el,t)=>{const q=Math.sqrt(1-el*el*.33),sw=(f.sway||0)*60;for(const[x,l,k,i]of[[-12,28,-14,0],[2,40,1,1],[15,27,15,2]]){const w=sw+3*Math.sin(t*5+i*1.3),y=-72*q+20*el*0;line([[x,y+(Math.abs(x)>10?4:0)],[x+k*.45+w*.4,y-l*.6],[x+k+w,y-l]],5.2,INK,1)}cel(EGG(q),sp.sk,26);if(Math.cos(th)>-.45&&el<.93)facePart(f,sp,th,el,54,3*q,33*q,.36,1.18,t)};
const YS=(f,n=20)=>a=>a<.95?f(a):a<1.22?-8:a<1.85?-5:n;const YH={short:YS(a=>-27-5*Math.abs(Math.sin(a*8+.5))),comb:YS(a=>-34+4*a),cap:a=>a<1.0?-24:a<1.85?-6:22,bob:a=>a<.62?-26-4*Math.sin(a*7):a<.8?-8:52,perm:a=>a<.8?-30:a<1.35?-6:26};
const human=(f,sp,th,el,t)=>{const s=Math.sin(th),c=Math.cos(th),hr=sp.hair,A=x=>{const a=Math.abs(Math.atan2(Math.sin(x),Math.cos(x)));return a},zz=1.15;
  const ear=a=>{const x=44*Math.sin(th+a),q=Math.cos(th+a);if(q<-.35)return;cel(poly([[x-6,-4],[x-3,-10],[x+5,-10],[x+7,-3],[x+4,9],[x-3,9]],4),sp.sk,3,null,3)};
  // 뒷머리
  if(hr==='bob')cel(poly([[-46,-20],[-52,46,9],[-30,56],[30,56],[52,46,9],[46,-20],[0,-60]],10),sp.hc,12);
  if(sp.tail){const q=-Math.sin(th)*30;cel(sp.tail===2?ell(q*.7,-70,15,14):poly([[q-8,-44],[q+8,-46],[q*1.75+13,-18],[q*1.7+4,34],[q*1.6-10,30],[q*1.5-13,-10]],8),sp.hc,7)}
  const PB=hr==='perm'?[...Array(40)].map((_,i)=>{const y=1-(i+.5)/40*1.5,a=i*2.399,r=Math.sqrt(Math.max(0,1-y*y));return{a,y:-y*58+3,x:46*r*Math.sin(th+a),z:r*Math.cos(th+a),q:A(a)}}).filter(b=>b.y<YH.perm(b.q)-3||b.q>1.35&&b.y<34):null;
  if(PB)blob(PB.filter(b=>b.z<.12).map(b=>[b.x*1.04,b.y,15.5]),sp.hc,8);
  for(const a of[-1.5,1.5])if(Math.cos(th+a)<.35)ear(a);
  // 얼굴
  const back=-s*7,ch=s*6,N=Math.abs(s)>.75&&c>-.3?s*7*Math.abs(s):0;cel(poly([[-39+back,-14],[-32+back,-43],[-13+back,-57],[13+back,-57],[33+back,-43],[40+back*.3+(s>0?N*.2:0),-12],[40+(s>0?0:back),16],[24+ch,48],[-22+ch,48],[-40+(s<0?0:back),16]],11),sp.sk,19);
  if(sp.hc&&(hr==='short'||hr==='comb')&&sp.stub)0;
  if(c>-.45&&el<.93)facePart(f,sp,th,el,36,4,31,.4,zz,t);
  const nearEar=()=>{if(hr==='bob')return;for(const a of[-1.5,1.5])if(Math.cos(th+a)>=.35)ear(a)};if(hr==='bald'||hr==='perm')nearEar();
  // 앞머리와 정수리: 얼굴에서 잰 각도마다 머리 끝 높이가 다르다
  const dy=el*20;if(hr==='bald'){const P=[];for(const sg of[-1,1]){const x=u=>45*u;const q=[];for(let i=0;i<=16;i++){const u=-1+i/8,a=A(Math.asin(u)-th);q.push(a>1.15)}for(let i=0,k=-1;i<=17;i++){if(q[i]&&k<0)k=i;if(!q[i]&&k>=0){const a=-1+k/8,b=-1+(i-1)/8;if(sg>0&&b-a>=0)blob([...Array(Math.max(1,Math.round((b-a)*5)+1))].flatMap((_,j,L)=>{const u=L.length>1?a+(b-a)*j/(L.length-1):(a+b)/2;return[[x(u),-14,11],[x(u)*1.02,2,11],[x(u)*.98,16,10]]}),sp.hc,6);k=-1}}}for(const x of[-8,2,11])line([[x+back,-56],[x+4+back,-66],[x+14+back,-67]],2.6,INK,1)}
  else{const y=YH[hr]||YH.short,pad=hr==='bob'?8:4,lo=[],n=30;for(let i=0;i<=n;i++){const u=1-2*i/n,X=(41+pad)*u;let a=A(Math.asin(u)-th),Y=y(a)+(a<.9?dy*.6:0);if(el>.75)Y=Math.max(Y,20);lo.push([X+back*.6,Math.min(hr==='bob'?52:30,Y),3])}
    const top=[[-(41+pad)+back*.6,-22],[-34-pad*.6+back,-47-pad*.5],[-14+back,-61-pad],[14+back,-61-pad],[35+pad*.6+back,-47-pad*.5],[41+pad+back*.6,-22]];
    if(hr==='perm'){fill(poly([...top,...lo],6),sp.hc,0);blob(PB.filter(b=>b.z>=.12).map(b=>[b.x*1.03,b.y,14.5]),sp.hc,8);PB.filter((b,i)=>b.z>=.2&&i%2).forEach(b=>line([[b.x-6,b.y+3],[b.x,b.y-5],[b.x+6,b.y]],1.9,sp.hc==='#f7f6ff'?'#a59ac0':INK,1))}
    else{cel(poly([...top,...lo],7),sp.hc,12,()=>{g.globalAlpha=.55;for(const x of hr==='comb'?[-26,-14,-2,10,22]:[-20,-4,14])line([[x+back,-62],[x*1.15+back-4,-40]],2,hr==='comb'?'#fff':INK);g.globalAlpha=1});if(hr==='short')line([[4+back,-62],[8+back,-72],[17+back,-75]],5,sp.hc)}
    if(hr!=='perm')nearEar();
    if(sp.pin&&Math.cos(th+.75)>.1){const x=42*Math.sin(th+.75);cel(ell(x-5,-34,7,5,.6),'#3fd0ff',0,null,2.4);cel(ell(x+6,-36,7,5,-.5),'#ffd63a',0,null,2.4)}
    if(hr==='cap'){const X=44*s,vis=c>-.55;if(!vis){}cel(poly([[-47+back*.4,-24+dy*.4],[-45+back*.4,-50],[-22+back*.4,-72],[22+back*.4,-72],[45+back*.4,-50],[47+back*.4,-24+dy*.4]],10),sp.hat,13,()=>{line([[back,-74],[X*.3,-26]],2);if(c>.1){g.fillStyle='#ffd63a';const p=ell(X*.85,-46,9*c,8);g.fill(p);stroke(p,2.4)}});if(sp.nb){cel(poly([[-49+back*.4,-34],[49+back*.4,-34],[49+back*.4,-18],[-49+back*.4,-18]],5),sp.brim,4)}else if(vis)cel(poly([[X-40*Math.max(.35,c),-27+dy],[X+40*Math.max(.35,c),-27+dy],[X*1.35+34*Math.max(.4,c),-15+dy*1.3],[X*1.35-34*Math.max(.4,c),-15+dy*1.3]],6),sp.brim,4)}}};
/* ---------- 몸통 ---------- 엉덩이가 (0,0), 목이 (0,-T) */
const torso=(sp,th,T,t)=>{const hk=sp.hulk,T0=T,sx=Math.sqrt(Math.cos(th)**2+.62*Math.sin(th)**2),W=(hk?84:36)*sx,h=(hk?50:33)*sx,X=(a,w=W)=>w*Math.sin(th+a),vis=a=>Math.cos(th+a)>.05,
  // 각도 a0~a1 만큼 두른 띠
  band=(a0,a1,y0,y1,c,w=W)=>{const n=8,P=[];for(let i=0;i<=n;i++){const a=a0+(a1-a0)*i/n;if(Math.cos(th+a)>0)P.push(X(a,w))}if(P.length<2)return;const lo=Math.min(...P),hi=Math.max(...P);rect(lo,y0,hi-lo,y1-y0,c);return[lo,hi]},V1=(a,y0,y1,c,w,b=a)=>{if(vis(a)&&vis(b))line([[X(a),y0],[X(b),y1]],w,c)},
  shape=hk?poly([[-h*.96,12],[h*.96,12],[h*1.2,-58],[W*1.06,-T*.66],[W,-T+16],[W*.5,-T-10],[-W*.5,-T-10],[-W,-T+16],[-W*1.06,-T*.66],[-h*1.2,-58]],12):poly([[-h,9],[h,9],[h+3,-34],[W,-T+7],[W*.66,-T-3],[-W*.66,-T-3],[-W,-T+7],[-h-3,-34]],7);
  const K={hero:()=>{for(let y=-T+3;y<-16;y+=16)rect(-120,y,240,8,'#2f2560');const D='#3f55c8',m=hk?1.9:1;rect(-120,-34*m,240,60*m,D);line([[-120,-34*m],[120,-34*m]],3);const b=band(-.8,.8,-72*m,-32*m,D);if(b){line([[b[0],-34*m],[b[0]+2,-72*m],[b[1]-2,-72*m],[b[1],-34*m]],3);const q=band(-.33,.33,-58*m,-42*m,'#5a70dc');if(q)line([[q[0],-58*m],[q[1],-58*m],[q[1],-42*m],[q[0],-42*m],[q[0],-58*m]],2)}for(const s of[-1,1]){V1(s*.6,-70*m,-T-4,INK,10,s*.75);V1(s*.6,-70*m,-T-4,D,6,s*.75);V1(PI+s*.5,-32*m,-T-4,INK,10,PI+s*.8);V1(PI+s*.5,-32*m,-T-4,D,6,PI+s*.8);if(vis(s*.6)){const p=ell(X(s*.6),-66*m,4.2);g.fillStyle='#ffd63a';g.fill(p);stroke(p,1.6)}}},
   cardi:()=>{const b=band(-.34,.34,-T-6,20,sp.b);if(b){line([[b[0],-T],[b[0],14]],2.6);line([[b[1],-T],[b[1],14]],2.6)}if(vis(0)){line([[X(-.3),-T],[X(0),-52],[X(.3),-T]],3,'#3fb8f0');cel(poly([[X(0)-9,-52],[X(0)+9,-52],[X(0)+9,-28],[X(0)-9,-28]],2),'#fff',0,null,2);tick(X(0),-36,5,'#3fb8f0',2.4)}for(const s of[-1,1])if(vis(s*.8))line([[X(s*.55),-22],[X(s*1.05),-22]],2.2)},
   check:()=>{for(let a=-3;a<3.2;a+=.52)V1(a,-T-4,14,sp.b,7);g.globalAlpha=.55;for(let y=-T+10;y<10;y+=22)rect(-60,y,120,8,sp.b);g.globalAlpha=1;V1(0,-T,14,INK,2);for(const y of[-74,-54,-34,-14])if(vis(0)){g.fillStyle='#fff';g.fill(ell(X(0)+3,y,2.2))}},
   suit:()=>{if(vis(0)){const c=Math.max(.25,Math.cos(th)),x=X(0);cel(poly([[x-17*c,-T-6],[x+17*c,-T-6],[x,-38]],2),'#fff',0,null,2.4);cel(poly([[x-4*c,-T-2],[x+4*c,-T-2],[x+6*c,-54],[x,-46],[x-6*c,-54]],2),sp.b,0,null,2.2);line([[x-22*c,-T-3],[x-24*c,-68],[x,-36],[x,14]],2.4);line([[x+22*c,-T-3],[x+24*c,-68],[x,-36]],2.4);for(const y of[-26,-10]){g.fillStyle='#ffd63a';g.fill(ell(x+5*c,y,2.6))}}for(const s of[-1,1])if(vis(s*.9))line([[X(s*.6),-16],[X(s*1.1),-17]],2.2)},
   knit:()=>{for(const y of[-76,-50,-24])line([...Array(17)].map((_,i)=>[-56+i*7,y+(i%2?6:0)]),3,sp.b);rect(-60,2,120,20,'rgba(90,20,40,.25)')},
   shirt:()=>{for(let a=-3;a<3.2;a+=.45)V1(a,-T-4,14,sp.b,4);V1(0,-T,14,INK,2.2);for(const y of[-72,-50,-28])if(vis(0)){g.fillStyle='#fff';g.fill(ell(X(0)+3,y,2.4))}},
   tee:()=>{if(vis(0)){const c=Math.max(.2,Math.cos(th)),p=ell(X(0),-58,15*c,15);cel(p,sp.b,0,null,2.4)}},
   hood:()=>{const b=band(-.7,.7,-34,-10,sp.b);if(b)line([[b[0],-10],[b[0]+4,-34],[b[1]-4,-34],[b[1],-10],[b[0],-10]],2.2);if(sp.band){rect(-60,-58,120,8,'#fff6b0');line([[-60,-58],[60,-58]],1.6);line([[-60,-50],[60,-50]],1.6)}else for(const s of[-1,1])if(vis(s*.2))line([[X(s*.16),-T+4],[X(s*.18),-T+26]],2.6,'#fff')},
   puffer:()=>{for(const y of[-76,-52,-28,-4])line([[-60,y],[60,y]],2.4);V1(0,-T,14,INK,2.6)},
   stripe:()=>{for(let y=-T+4;y<14;y+=18)rect(-60,y,120,9,sp.b)},
   dots:()=>{for(let i=0;i<24;i++){g.fillStyle=sp.b;g.fill(ell(-46+(i%6)*19+(i/6|0)%2*9,-84+(i/6|0)*24,3.6))}},
   track:()=>{rect(-60,-200,120,130,sp.b);line([[-60,-70],[60,-70]],2.2);V1(0,-T,14,'#fff',4);V1(0,-T,14,INK,1.6)},
   vest:()=>{const b=band(-3,3,-200,30,sp.b);rect(-60,-46,120,9,'#e6ff6a');line([[-60,-46],[60,-46]],1.8);line([[-60,-37],[60,-37]],1.8);V1(0,-T,14,INK,2.2);if(vis(.5))cel(poly([[X(.3),-74],[X(.75),-74],[X(.75),-60],[X(.3),-60]],2),'#fff',0,null,2)},
   apron:()=>{const b=band(-.7,.7,-76,-40,sp.b);const d=band(-1.25,1.25,-42,24,sp.b);if(b){line([[b[0],-42],[b[0],-76],[b[1],-76],[b[1],-42]],2.6);line([[d[0],20],[d[0],-42],[b[0],-42]],2.6);line([[b[1],-42],[d[1],-42],[d[1],20]],2.6);line([[b[0]+4,-76],[b[0]+2,-T]],4,sp.b);line([[b[1]-4,-76],[b[1]-2,-T]],4,sp.b);line([[X(-.4),-26],[X(-.4),-8],[X(.4),-8],[X(.4),-26],[X(-.4),-26]],2)}else line([[-60,-42],[60,-42]],5,sp.b)},
   astro:()=>{rect(-60,-26,120,7,sp.b);line([[-60,-26],[60,-26]],1.8);line([[-60,-19],[60,-19]],1.8);const b=band(-.55,.55,-66,-38,'#c4cbe6');if(b){line([[b[0],-66],[b[1],-66],[b[1],-38],[b[0],-38],[b[0],-66]],2.2);['#e8324a','#ffd63a','#18c0a4'].forEach((c,i)=>{const p=ell(b[0]+(b[1]-b[0])*(.22+.28*i),-52,4);g.fillStyle=c;g.fill(p);stroke(p,1.6)})}},
   butcher:()=>{const b=band(-.62,.62,-132,30,sp.b,W*1.0);if(b){for(let y=-122;y<24;y+=26)rect(b[0],y,b[1]-b[0],9,'#f7dede');line([[b[0],20],[b[0],-132],[b[1],-132],[b[1],20]],3.2);line([[b[0]+6,-132],[b[0]+2,-T-8]],6,sp.b);line([[b[1]-6,-132],[b[1]-2,-T-8]],6,sp.b);line([[b[0],-54],[b[1],-52]],3);const c=(b[0]+b[1])/2;cel(poly([[c-20,-42],[c+20,-42],[c+18,-10],[c-18,-10]],3),'#e65a5a',6,null,2.8)}else{line([[-100,-56],[100,-56]],7,sp.b)}},
   gym:()=>{for(const s of[-1,1]){V1(s*.95,-T-8,20,sp.b,12)}if(vis(0)){for(const s of[-1,1])line([[X(s*.1),-104],[X(s*.38),-98],[X(s*.55),-112]],2.6,INK,1);cel(poly([[X(-.32),-84],[X(.32),-84],[X(.26),-60],[X(-.26),-60]],4),sp.b,0,null,2.4)}},
   capt:()=>{for(const s of[-1,1]){V1(s*1.0,-T-8,20,'#fff',9)}V1(0,-T-8,20,INK,7);V1(0,-T-8,20,'#fff',3.4);if(vis(0)){const c=Math.max(.2,Math.cos(th)),x=X(0),p=ell(x,-108,27*c,27);cel(p,'#4aa8f0',8,()=>{g.fillStyle='#7fe06a';g.fill(ell(x-9*c,-116,14*c,9,.4));g.fill(ell(x+11*c,-98,11*c,13,-.3));g.fill(ell(x-8*c,-90,9*c,5))},3)}line([[-100,-6],[100,-6]],2.6)}};
  cel(shape,sp.top,hk?36:17,()=>{K[sp.kind]?.();line([[-W*.8,-T*.32],[-W*.45,-T*.4]],2);line([[W*.45,-T*.62],[W*.8,-T*.54]],2)});
  if(sp.kind==='hood')cel(poly([[-W*.74,-T-7],[W*.74,-T-7],[W*.62,-T+9],[-W*.62,-T+9]],7),sp.b,5,null,3);else if(sp.kind==='knit')cel(poly([[-20,-T-6],[20,-T-6],[18,-T+6],[-18,-T+6]],5),'rgba(0,0,0,0)',0,null,2.6);else if((sp.kind==='check'||sp.kind==='shirt'||sp.kind==='cardi')&&vis(0)){const x=X(0);for(const s of[-1,1])cel(poly([[x+s*17,-T-5],[x,-T+9],[x+s*9,-T+19],[x+s*21,-T+3]],2),'#fff',0,null,2.4)}
  if(sp.kind==='astro')cel(poly([[-24,-T-8],[24,-T-8],[24,-T+4],[-24,-T+4]],4),'#c4cbe6',4,null,3)};
/* ---------- 팔다리 ---------- 자리마다 [x,y,크기] */
const DEC={stripe:L=>{for(let x=8;x<L+20;x+=17)rect(x,-46,8,92,'#2f2560')},zig:L=>{for(const x of[.22,.5,.78])line([[x*L-4,-20],[x*L+4,-12],[x*L-4,-4],[x*L+4,4],[x*L-4,12],[x*L+4,20]],2.6,'#fff1d8')},dot:L=>{for(let i=0;i<5;i++){g.fillStyle='#f4a8d8';g.fill(ell(6+i*13,(i%2?7:-6),3.4))}}};
const pr=(P,a,b)=>P.map(([t,u,v])=>{const k=a+(b-a)*cl(t);return[t,u*k,(v??u)*k]});
const armD=(p,A,i)=>{const sp=p.sp,s=A.s,e=A.e,w=A.w,ks=s[2],ke=e[2],kw=w[2],an=Math.atan2(A.d[1]-w[1],A.d[0]-w[0]),kind=S.hand5?A.g:A.g==='open'||A.g==='two'?'open':'fist',N5=S.hand5?(sp.egg?1.3:sp.glv?1.25:1.1):1,fl=Math.hypot(A.d[0]-w[0],A.d[1]-w[1])<6;
  if(sp.hulk){const c=sp.bare?sp.sk:sp.top;at(w[0],w[1],an,[1,i?-1:1],()=>hand(kind,sp.glove||sp.sk,1.7*kw));const n=mx(w,e,.04);chain([seg(s,e,pr([[-.06,30,28],[.18,44,37],[.5,44,34],[.8,31,27],[1,25,24]],ks,ke),c),seg(e,n,pr([[0,27,27],[.3,37,31],[.62,29,25],[1,18,17]],ke,kw),c)]);const a=Math.atan2(e[1]-s[1],e[0]-s[0]);at(...mx(s,e,.52).slice(0,2),a,ks,()=>{line([[-26,14],[-2,23],[22,15]],2.6,INK,1)});at(...mx(e,w,.35).slice(0,2),Math.atan2(w[1]-e[1],w[0]-e[0]),kw,()=>line([[-10,11],[24,8]],2.2));if(sp.bare){const q=seg(mx(s,e,-.16),mx(s,e,.34),pr([[0,24,20],[.22,43,37],[.6,50,45],[1,47,40]],ks,ks),sp.kind==='hero'?'#ffffff':sp.top,sp.kind==='hero'?DEC.stripe:null);chain([q])}else if(sp.kind==='capt'){const q=mx(s,w,0);chain([seg(mx(e,w,.72),mx(e,w,.97),pr([[0,27],[1,25]],kw,kw),'#ffffff')])}return}
  const gv=p.f.gv,wg=gv===1||gv===(i?'R':'L');/* 하얀 장갑 */at(w[0],w[1],an,[1,(i?-1:1)*(S.hand5&&p.bk?-1:1)],()=>{if(wg)cel(poly([[-13*kw,-10*kw],[2*kw,-12*kw],[2*kw,12*kw],[-13*kw,10*kw]],3*kw),'#ffffff',3*kw);hand(kind,wg?'#ffffff':sp.glv||sp.sk,(wg?1.22:1.12)*N5*kw*(sp.kid?.95:1),p.f['it'+(i?'R':'L')]&&(()=>p.f['it'+(i?'R':'L')](i?1:-1)))});const n=mx(w,e,.08),c=sp.arm||sp.top,bare=sp.kind==='tee';if(bare){chain([seg(s,e,pr([[0,12],[.4,12],[1,9.5]],ks,ke),sp.sk),seg(e,n,pr([[0,9.5],[.35,11],[1,8.5]],ke,kw),sp.sk)]);chain([seg(s,mx(s,e,.62),pr([[0,15],[1,16]],ks,ks),c)])}
  else{const d=DEC[sp.ad],b=sp.kind==='suit'?'#ffffff':sp.kind==='astro'||sp.kind==='vest'?sp.b:null;if(b)chain([seg(mx(e,w,.6),mx(e,w,.98),pr([[0,11],[1,11]],kw,kw),b)]);const m=b?mx(e,w,.8):n;chain([seg(s,e,pr([[0,14.5],[.4,14.5],[1,11]],ks,ke),c,d),seg(e,m,pr([[0,11],[.35,13],[1,10.5]],ke,kw),c,d)]);if(S.hand5&&(sp.egg||sp.glv))chain([seg(mx(e,w,.8),mx(e,w,1.0),pr([[0,13.5],[1,13.5]],kw,kw),sp.glv||'#2f2560')])}};
const shoeD=(p,A)=>{const a=A.a,t=A.t,k=a[2],dx=(t[0]-a[0])/k,dy=(t[1]-a[1])/k,l=Math.hypot(dx,dy),m=(p.sp.hulk?1.45:1)*k,fs=cl(l/30),up=[A.a[0]-A.k[0],A.a[1]-A.k[1]];let r=0,s=dx<0?-1:1;const ux=p.dn;/* 화면에서 아래쪽 */const lx=dx*ux[1]-dy*ux[0];s=lx<0?-1:1;const base=Math.atan2(ux[1],ux[0])-PI/2;const tl=cl((dx*ux[0]+dy*ux[1])/34,-.9,.9);
  at(a[0],a[1],base,[s*m,m],()=>{g.rotate(tl*.55*fs);const L=11+20*fs;cel(poly([[-13,-9],[7,-10],[L*.5,-2],[L,4],[L+1,14],[-15,14]],5),p.sp.shoe,6);line([[-14,10],[L,10]],2,p.sp.shoe==='#ffffff'||p.sp.shoe==='#f7f7ff'?'#e8324a':'#f4efe6')})};
const legD=(p,A)=>{const sp=p.sp,h=A.h,k=A.k,a=A.a,H=sp.hulk;shoeD(p,A);if(H)chain([seg(h,k,pr([[0,38],[.4,36],[1,25]],h[2],k[2]),sp.pants),seg(k,a,pr([[0,24],[.4,26],[1,21]],k[2],a[2]),sp.pants)]);else{const d=DEC[sp.pd];chain([seg(h,k,pr([[0,18.5],[.5,17],[1,14]],h[2],k[2]),sp.pants,d),seg(k,a,pr([[0,14],[1,sp.pd?11:14]],k[2],a[2]),sp.pants,d)]);if(sp.cuffp)chain([seg(mx(k,a,.74),mx(k,a,1.0),pr([[0,16],[1,16.5]],a[2],a[2]),sp.cuffp)])}};
const zz=(L,w)=>{for(let y=8;y<L;y+=13)line([[-w,y+5],[-w/2,y],[0,y+5],[w/2,y],[w,y+5]],2.4,'#d99a12')};
const tailD=(P,k)=>{// 목도리 자락: 비춘 점들을 따라 두 조각
  const n=P.length-1,e=P[n],d=Math.atan2(e[1]-P[n-1][1],e[0]-P[n-1][0]),w=15*k;at(e[0],e[1],d,k,()=>{for(let i=-2;i<3;i++)line([[-2,i*6],[11,i*6.6]],4.4,INK);for(let i=-2;i<3;i++)line([[-2,i*6],[10,i*6.6]],2,'#ffcf2e')});const Q=[];for(let i=0;i<n;i++)Q.push(seg(P[i],P[i+1],[[0,w],[1,w]],'#ffcf2e',L=>{for(let x=5;x<L;x+=13)line([[x,-16],[x+6,-8],[x,0],[x+6,8],[x,16]],2.4,'#d99a12')},6*k));chain(Q)};
const scarfD=(k,r)=>{const z=(a,b,w,h)=>cel(poly([[a-w,b-h*.6],[a-w*.6,b-h],[a+w*.6,b-h],[a+w,b-h*.6],[a+w,b+h*.6],[a+w*.6,b+h],[a-w*.6,b+h],[a-w,b+h*.6]],9),'#ffcf2e',9,()=>{for(let x=-w;x<w;x+=13)line([[a+x,b-h*.5],[a+x+6.5,b+h*.45],[a+x+13,b-h*.5]],2.4,'#d99a12')});z(0,5,44,12);z(2,-9,41,12)};
/* ---------- 화면에 비추고 층으로 나눠 그리기 ---------- */
const VSH='varying vec3 u;void main(){gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);u=vec3(uv,1.)*gl_Position.w;}',FSH='uniform sampler2D m;uniform vec3 t;varying vec3 u;void main(){vec4 c=texture2D(m,u.xy/u.z);if(c.a<.02)discard;gl_FragColor=vec4(c.rgb*t,c.a);}';
const v0=V(0,0,0),q0=new THREE.Quaternion(),mI=new THREE.Matrix4();let VW,FF,MG=8;
const shown=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};
const look=o=>{// 물건에서 본 카메라 쪽: th 옆, el 위
  const m=o.matrixWorld.elements,c=VW.pos,p=[m[12],m[13],m[14]],d=[c.x-p[0],c.y-p[1],c.z-p[2]],ax=i=>{const l=Math.hypot(m[i],m[i+1],m[i+2])||1;return(d[0]*m[i]+d[1]*m[i+1]+d[2]*m[i+2])/l},x=ax(0),y=ax(4),z=ax(8),l=Math.hypot(x,y,z)||1;return[-Math.atan2(x,z),y/l]};
const turn=a=>{const q=Math.abs(a);return Math.sign(a)*(q<1.85?q*.72:1.332+(q-1.85)*(PI-1.332)/(PI-1.85))};
function draw(p,rr,scene){const G=p.G;if(p.off||!shown(G)){if(p.mesh)p.mesh.visible=false;return}
  const vp=(o,v)=>v0.copy(v).applyMatrix4(o.matrixWorld).applyMatrix4(VW.inv).clone(),mw=G.matrixWorld.elements,gs=Math.hypot(mw[4],mw[5],mw[6]);
  const hip=vp(p.B,V(0,0,0)),nk=vp(p.B,V(0,p.hulk?.8:.475,0)),ch=hip.clone().lerp(nk,.6);if(-ch.z<.16){if(p.mesh)p.mesh.visible=false;return}
  const K=FF*gs/(-ch.z)/U,X=v=>{const z=Math.max(.1,-v.z);return[(960+v.x*FF/z)/K,(540-v.y*FF/z)/K,FF*gs/z/U/K]},T=v=>X(vp(p.B,v)),tG=v=>X(vp(G,v));
  S.lw=Math.min(9,Math.max(4,1.8/K));
  const arms=p.arms.map((a,i)=>{const s=vp(p.B,a.s),e=vp(p.B,a.e),w=vp(p.B,a.w);return{i,s:X(s),e:X(e),w:X(w),d:T(a.d),g:a.g,V:[s,w,e,vp(p.B,a.d)],dz:(-e.z-w.z)/2+ch.z}});
  const legs=p.legs.map((a,i)=>{const h=vp(G,a.h),k=vp(G,a.k),q=vp(G,a.a);return{i,h:X(h),k:X(k),a:X(q),t:tG(a.t),V:[h,q,k,vp(G,a.t)],dz:-k.z+ch.z,z:-k.z}});
  const hp=X(hip),np=X(nk),H0=vp(p.F,V(0,0,0)),hc=X(H0),hu=X(vp(p.F,V(0,.3,0))),[th,el]=look(p.B),[hth0,hel]=look(p.F),_b=p.bk=Math.cos(th)<0,hth=turn(hth0),f=p.f,t=f.t||0,sp=p.sp;
  const dg=vp(G,V(0,-1,0)).sub(vp(G,V(0,0,0)));p.dn=(l=>[dg.x/l,-dg.y/l])(Math.max(.2,Math.hypot(dg.x,dg.y)));if(Math.hypot(dg.x,dg.y)<.2*gs)p.dn=[0,1];
  const L=[],lay=(P,m,V2,bias,fn)=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y,r]of P){x0=Math.min(x0,x-r);x1=Math.max(x1,x+r);y0=Math.min(y0,y-r);y1=Math.max(y1,y+r)}x0=Math.max(-MG,x0*K);y0=Math.max(-MG,y0*K);x1=Math.min(1920+MG,x1*K);y1=Math.min(1080+MG,y1*K);if(x1-x0<2||y1-y0<2)return;L.push({x0,y0,x1,y1,V2,bias,fn})};
  const hb=p.hulk?1.35:1,aL=(a,b)=>lay([[a.s[0],a.s[1],60*hb*a.s[2]],[a.e[0],a.e[1],50*hb*a.e[2]],[a.w[0],a.w[1],(p.hulk?95:p.f['it'+(a.i?'R':'L')]?260:S.hand5?105:62)*a.w[2]]],0,a.V,b,()=>armD(p,a,a.i)),lL=(a,b)=>lay([[a.h[0],a.h[1],46*hb*a.h[2]],[a.k[0],a.k[1],42*hb*a.k[2]],[a.a[0],a.a[1],(p.hulk?70:50)*a.a[2]]],0,a.V,b,()=>legD(p,a));
  const farA=arms.filter(a=>a.dz>.07),nearA=arms.filter(a=>a.dz<=.07).sort((a,b)=>b.dz-a.dz),LL=(f.nl?[]:[...legs]).sort((a,b)=>b.z-a.z),lf=LL.filter(a=>a.dz<-.14*gs),lb=LL.filter(a=>a.dz>=-.14*gs);
  farA.forEach(a=>aL(a,-.1));lb.forEach(a=>lL(a,.13));
  const HK=hc[2]*HS*(p.hulk?.98:1)*(f.hs||1)*(1+(f.sq||0)*.4)/.8*(sp.egg?.9:1.12),tl=p.scarf?(f.tail||[[.1,.42,.17],[.15,.3,.235],[.13,.12,.245],[.16,-.05,.25]]).map((q,i)=>T(V(q[0]+(Math.sin(t*3.2)*.015+(f.sway||0)*.5)*i*.5,q[1],q[2]))):null;
  const bd=[[hp[0],hp[1],(p.hulk?110:58)*hp[2]],[np[0],np[1],(p.hulk?130:62)*np[2]],[hc[0],hc[1],128*HK]];if(tl)for(const q of tl)bd.push([q[0],q[1],34*q[2]]);
  lay(bd,0,[hip,nk,H0],.0,()=>{const dx=np[0]-hp[0],dy=np[1]-hp[1],l=Math.hypot(dx,dy),T0=p.hulk?160:95,ks=(hp[2]+np[2])/2,an=l>8?Math.atan2(dy,dx)+PI/2:Math.atan2(p.dn[1],p.dn[0])-PI/2,q=cl(l/ks/T0,.42,1.25),bk=Math.cos(th)<0,hh=[hu[0]-hc[0],hu[1]-hc[1]],hl=Math.hypot(...hh)/(hc[2]*48),ha=hl>.25?Math.atan2(hh[1],hh[0])+PI/2:an;
    if(tl&&bk)tailD(tl,np[2]);const head=()=>at(hc[0],hc[1],ha,[HK,HK*(1-(f.sq||0)*.3)],()=>(sp.egg?eggHead:human)(f,sp,hth,hel,t));
    const neck=()=>{if(sp.egg)return;const m=mx(np,hc,.55),w=p.hulk?30:12;chain([seg(mx(np,hp,.06),m,[[0,w*np[2]*1.15],[1,w*np[2]]],sp.sk)])};
    const bod=()=>at(hp[0],hp[1],an,[ks,ks*q],()=>torso(sp,th,T0,t));
    if(el>.8){bod();neck();if(p.scarf)at(np[0],np[1],an,np[2],()=>scarfD());head();}else if(el<-.6){head();neck();bod();if(p.scarf)at(np[0],np[1],an,np[2],()=>scarfD())}
    else{bod();neck();head();if(p.scarf)at(np[0],np[1],an*.6+ha*.4,np[2],()=>{g.scale(p.hulk?1.15:1,1);scarfD()})}if(tl&&!bk)tailD(tl,np[2])});
  lf.forEach(a=>lL(a,.13));nearA.forEach(a=>aL(a,.07));
  if(!L.length){if(p.mesh)p.mesh.visible=false;return}
  // 종이 한 장에 차곡차곡
  let cx=2,cy=2,rh=0,MW=0;const W0=Math.min(2048,Math.max(256,Math.max(...L.map(q=>(q.x1-q.x0)*rr))+6,Math.sqrt(L.reduce((s,q)=>s+(q.x1-q.x0)*(q.y1-q.y0),0))*rr*1.25));for(const q of L){q.w=Math.ceil((q.x1-q.x0)*rr);q.h=Math.ceil((q.y1-q.y0)*rr);if(cx+q.w+2>W0){cx=2;cy+=rh+3;rh=0}q.ax=cx;q.ay=cy;cx+=q.w+3;rh=Math.max(rh,q.h);MW=Math.max(MW,cx)}
  const need=[Math.ceil((MW+2)/64)*64,Math.ceil((cy+rh+2)/64)*64];if(!p.cv){p.cv=document.createElement('canvas');p.cx=p.cv.getContext('2d',{willReadFrequently:true});const N=5*16,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array(5*75),3));geo.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(5*50),2));const ix=[];for(let i=0;i<5;i++)for(let y=0;y<4;y++)for(let x=0;x<4;x++){const o=i*25+y*5+x;ix.push(o,o+1,o+6,o,o+6,o+5)}geo.setIndex(ix);
    p.mat=new THREE.ShaderMaterial({uniforms:{m:{value:null},t:{value:G.tint}},vertexShader:VSH,fragmentShader:FSH,transparent:true,depthWrite:true,depthTest:true,side:2,blending:THREE.CustomBlending,blendSrc:THREE.SrcAlphaFactor,blendDst:THREE.OneMinusSrcAlphaFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneMinusSrcAlphaFactor});p.mesh=new THREE.Mesh(geo,p.mat);p.mesh.frustumCulled=false;scene.add(p.mesh)}
  const c=p.cv;if(!p.tex||c.width<need[0]||c.height<need[1]||c.width*c.height>need[0]*need[1]*2.2){c.width=need[0];c.height=need[1];p.tex?.dispose();p.tex=new THREE.CanvasTexture(c);p.tex.colorSpace=THREE.SRGBColorSpace;p.tex.generateMipmaps=false;p.tex.minFilter=p.tex.magFilter=THREE.LinearFilter;p.mat.uniforms.m.value=p.tex}
  const old=use(p.cx);g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);const po=p.mesh.geometry.attributes.position,uv=p.mesh.geometry.attributes.uv;
  L.forEach((q,n)=>{g.save();g.beginPath();g.rect(q.ax-1,q.ay-1,q.w+2,q.h+2);g.clip();g.setTransform(K*rr,0,0,K*rr,q.ax-q.x0*rr,q.ay-q.y0*rr);q.fn();g.restore();
    // 깊이: 두 관절을 지나고 화면 가로와 나란한 면
    const[a,b]=q.V2,ax=b.clone().sub(a),vd=a.clone().add(b).multiplyScalar(.5),vz=-vd.z;vd.normalize();const n1=vd.clone().addScaledVector(ax,-ax.dot(vd)/Math.max(1e-6,ax.lengthSq()));if(n1.lengthSq()<.12)n1.copy(vd);n1.normalize();const bs=q.bias*gs,dn=q.V2.map(v=>-v.z),D1=Math.max(.06,Math.min(...dn)-bs-.02*gs),D2=Math.max(...dn)+.06*gs;let cc=n1.dot(a)-bs*Math.abs(n1.dot(vd));
    // 가운데 관절(팔꿈치, 무릎)이 면보다 앞에 있으면 면을 당긴다
    if(q.V2.length>3){const m=q.V2[2],pd=cc/(n1.dot(m)/-m.z),ex=pd-(-m.z)+bs*.6;if(ex>0&&ex<.6*gs)cc=cc*(1-ex/pd)}
    for(let j=0;j<25;j++){const fx=(j%5)/4,fy=(j/5|0)/4,x=q.x0+(q.x1-q.x0)*fx,y=q.y0+(q.y1-q.y0)*fy,iz=(n1.x*(x-960)/FF-n1.y*(y-540)/FF-n1.z)/cc,D=iz<=0?D2:cl(1/iz,D1,D2);v0.set((x-960)/FF*D,(540-y)/FF*D,-D).applyMatrix4(VW.w);po.setXYZ(n*25+j,v0.x,v0.y,v0.z);uv.setXY(n*25+j,(q.ax+(q.x1-q.x0)*rr*fx)/c.width,1-(q.ay+(q.y1-q.y0)*rr*fy)/c.height)}});
  use(old);po.needsUpdate=uv.needsUpdate=true;p.mesh.geometry.setDrawRange(0,L.length*96);p.tex.needsUpdate=true;p.mesh.visible=true;p.mesh.renderOrder=100-Math.min(90,-ch.z)}
export function flush(scene,cam,rr=1,mg=8){scene.updateMatrixWorld();MG=mg;VW={inv:cam.matrixWorldInverse,pos:cam.position,w:cam.matrixWorld};FF=540/Math.tan(cam.fov*PI/360);for(const p of PUPS)draw(p,rr,scene);for(const f of FOLKS)f(cam)}
