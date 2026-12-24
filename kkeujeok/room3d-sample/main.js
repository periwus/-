import * as THREE from 'three';
import {V,rim,toon,flat,mesh,box,tex,sweep,person,inkMat} from './kit.js';
const out=document.getElementById('c'),o2=out.getContext('2d');
const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(1920,1080,false);R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,16/9,.05,60);scene.background=new THREE.Color('#bfe3f5');
const hemi=new THREE.HemisphereLight('#ffffff','#a58bff',2.0),key=new THREE.DirectionalLight('#fff6e8',2.3);key.position.set(-1.2,4.6,3.4);key.target.position.set(.6,.6,-.3);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4,bottom:-4,near:.5,far:12});key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=5;
const spot=new THREE.SpotLight('#ffe9b0',0,8,.55,.6,1);spot.position.set(1.2,3.6,1.2);spot.target.position.set(2.7,1.4,0);scene.add(hemi,key,key.target,spot,spot.target);
/* ---------- 회의실 ---------- */
const wood=tex(512,512,(g)=>{g.fillStyle='#ff9a4d';g.fillRect(0,0,512,512);for(let i=0;i<8;i++){g.fillStyle=['#ff9f52','#f98a3c','#ffab60','#fb9347'][i%4];g.fillRect(0,i*64,512,62);g.fillStyle='#d9621c';g.fillRect((i*173)%512,i*64,3,62);g.strokeStyle='rgba(120,80,40,.16)';g.lineWidth=2;for(let k=0;k<3;k++){g.beginPath();g.moveTo(0,i*64+14+k*17);g.bezierCurveTo(170,i*64+6+k*18,340,i*64+24+k*15,512,i*64+14+k*17);g.stroke()}}},{rep:[4,4]});
const room=new THREE.Group();scene.add(room);const N={ink:false,shadow:false,to:room},wall='#c9c2ff';
mesh(new THREE.PlaneGeometry(9,8),flat('#ffffff',{map:wood}),{...N,r:[-Math.PI/2,0,0]});const ceil=new THREE.MeshBasicMaterial({color:'#ebe6ff'});mesh(new THREE.PlaneGeometry(9,8),ceil,{...N,r:[Math.PI/2,0,0],p:[0,3.1,0]});
const wallM=flat(wall),low=flat('#18cfc4'),trim=flat('#ffffff');
for(const[w,p,r]of[[9,[0,0,-3],0],[9,[0,0,3],Math.PI],[8,[-4.2,0,0],Math.PI/2],[8,[3.9,0,0],-Math.PI/2]]){const g=new THREE.Group();g.position.set(...p);g.rotation.y=r;room.add(g);mesh(new THREE.PlaneGeometry(w,3.1),wallM,{ink:false,shadow:false,to:g,p:[0,1.55,0]});mesh(new THREE.PlaneGeometry(w,.95),low,{ink:false,shadow:false,to:g,p:[0,.475,.006]});box(w,.07,.05,trim,{to:g,p:[0,.96,.02],ink:false});box(w,.14,.05,trim,{to:g,p:[0,.07,.02],ink:false})}
// 창문과 바깥 풍경
const city=tex(1024,512,(g)=>{const s=g.createLinearGradient(0,0,0,512);s.addColorStop(0,'#0a8bff');s.addColorStop(1,'#7fe9ff');g.fillStyle=s;g.fillRect(0,0,1024,512);g.fillStyle='#fff';for(const[x,y,r]of[[180,110,44],[230,100,56],[290,118,40],[720,80,40],[770,72,50],[820,88,36]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}for(let i=0;i<13;i++){const h=140+((i*97)%190);g.fillStyle=['#5a7bff','#4a5cf0','#7b9bff'][i%3];g.fillRect(i*82-10,512-h,72,h);g.fillStyle='#fff45c';for(let y=0;y<h-30;y+=30)for(let k=0;k<3;k++)if((i*7+y+k*5)%4)g.fillRect(i*82+k*22,512-h+14+y,12,16)}});
for(const x of[-2.3,.1]){mesh(new THREE.PlaneGeometry(1.9,1.25),new THREE.MeshBasicMaterial({map:city}),{...N,p:[x,1.85,-2.985]});for(const[w,h,a,b]of[[2.02,.08,0,.64],[2.02,.08,0,-.64],[.08,1.3,-.97,0],[.08,1.3,.97,0],[.05,1.25,0,0]])box(w,h,.08,trim,{to:room,p:[x+a,1.85+b,-2.95]});box(2.1,.05,.2,trim,{to:room,p:[x,1.17,-2.9]});for(let i=0;i<4;i++)box(1.9,.035,.05,toon('#f6f2e8'),{to:room,p:[x,2.44-i*.06,-2.9],r:[.5,0,0]})}
// 책장, 화분, 문, 시계
const shelf=new THREE.Group();shelf.position.set(2.45,0,-2.75);room.add(shelf);const wm=toon('#ff8a2b');for(const x of[-.7,.7])box(.06,2.2,.38,wm,{to:shelf,p:[x,1.1,0]});for(let i=0;i<5;i++)box(1.42,.05,.38,wm,{to:shelf,p:[0,.08+i*.53,0]});
const bc=['#ff2f5e','#0a84ff','#ffd500','#12e08a','#a044ff','#ffffff','#2a2fd0'];for(let r=0;r<4;r++){let x=-.62,i=0;while(x<(r%2?.2:.55)){const w=.05+((r*5+i*3)%4)*.014,h=.28+((r*3+i*7)%5)*.03;box(w,h,.24,toon(bc[(r*2+i)%7]),{to:shelf,p:[x+w/2,.11+r*.53+h/2,.02],rad:.008});x+=w+.006;i++}}
mesh(new THREE.SphereGeometry(.12,20,14),toon('#12e06a'),{to:shelf,p:[.45,.8,.02]});box(.16,.12,.16,toon('#e9e2d4'),{to:shelf,p:[.45,.69,.02]});
const plant=(x,z,s)=>{const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);room.add(g);mesh(new THREE.CylinderGeometry(.24,.18,.4,24),toon('#ff5a1f'),{to:g,p:[0,.2,0]});for(let i=0;i<11;i++){const a=i*2.4,l=.55+(i%4)*.13,q=.22+(i%3)*.12;mesh(sweep([V(0,.38,0),V(Math.cos(a)*q*.5,.38+l*.6,Math.sin(a)*q*.5),V(Math.cos(a)*q*1.7,.38+l,Math.sin(a)*q*1.7)],.075,.014,{side:V(-Math.sin(a),0,Math.cos(a)),pow:3}),toon(i%2?'#1fe06a':'#00b862'),{to:g})}};plant(3.35,-2.35,1.15);plant(-3.7,-2.4,1.3);plant(3.4,2.3,1.1);
box(1.0,2.2,.07,toon('#ff8a2b'),{to:room,p:[-2.6,1.1,2.96]});mesh(new THREE.SphereGeometry(.05,16,12),toon('#e8c65a'),{to:room,p:[-2.24,1.05,2.89]});
box(.5,.18,.03,toon('#ffffff',{map:tex(256,92,g=>{g.fillStyle='#3a22d6';g.fillRect(0,0,256,92);g.fillStyle='#fff';g.font='54px Jua';g.textAlign='center';g.textBaseline='middle';g.fillText('회의실',128,48)})}),{to:room,p:[-1.6,1.75,2.96],r:[0,Math.PI,0]});
mesh(new THREE.CylinderGeometry(.24,.24,.06,36),toon('#ffffff'),{to:room,p:[.9,2.35,2.95],r:[Math.PI/2,0,0]});
for(const x of[-1.6,1.4]){box(1.3,.07,.34,toon('#ffffff',{emissive:'#fff2cc',emissiveIntensity:.45}),{to:room,p:[x,2.78,0]});for(const s of[-.45,.45])mesh(new THREE.CylinderGeometry(.008,.008,.3),toon('#555'),{to:room,p:[x+s,2.95,0],ink:false})}
// 천장 네온 줄과 번지는 빛
const halo=tex(16,128,g=>{const s=g.createLinearGradient(0,0,0,128);for(const[p,a]of[[0,0],[.3,.12],[.46,.55],[.5,.8],[.54,.55],[.7,.12],[1,0]])s.addColorStop(p,`rgba(255,255,255,${a})`);g.fillStyle=s;g.fillRect(0,0,16,128)});
const neon=(L,p,r,c)=>{const g=new THREE.Group();g.position.set(...p);g.rotation.y=r;room.add(g);box(L,.045,.04,new THREE.MeshBasicMaterial({color:'#eaffff'}),{to:g,ink:false,shadow:false});mesh(new THREE.PlaneGeometry(L,.75),new THREE.MeshBasicMaterial({color:c,map:halo,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}),{to:g,ink:false,shadow:false,p:[0,0,.03]})};
neon(8.1,[-.15,2.86,-2.95],0,'#00d5ff');neon(8.1,[-.15,2.86,2.95],Math.PI,'#00d5ff');neon(5.9,[-4.15,2.86,0],Math.PI/2,'#ff3fd0');neon(5.9,[3.85,2.86,0],-Math.PI/2,'#ff3fd0');
// 칠판 (오른쪽 벽)
const graph=tex(1024,640,(g)=>{g.fillStyle='#fdfdfb';g.fillRect(0,0,1024,640);g.strokeStyle='#d5dbe2';g.lineWidth=3;for(let i=1;i<7;i++){g.beginPath();g.moveTo(110,i*82);g.lineTo(960,i*82);g.stroke()}g.strokeStyle='#2a2c33';g.lineWidth=9;g.beginPath();g.moveTo(110,60);g.lineTo(110,560);g.lineTo(965,560);g.stroke();g.fillStyle='#2a2c33';g.font='62px Jua';g.fillText('이번 달 매출',340,78);
  g.strokeStyle='#ff1f4b';g.lineWidth=20;g.lineJoin=g.lineCap='round';g.beginPath();[[150,160],[290,235],[400,190],[560,350],[660,320],[880,500]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.beginPath();g.moveTo(800,512);g.lineTo(885,503);g.lineTo(872,420);g.stroke()});
box(.06,1.5,2.3,toon('#8c9099'),{to:room,p:[3.86,1.75,0]});mesh(new THREE.PlaneGeometry(2.18,1.38),flat('#fff',{map:graph,emissive:'#ffffff',emissiveMap:graph,emissiveIntensity:.28}),{...N,p:[3.825,1.75,0],r:[0,-Math.PI/2,0]});box(.12,.05,1.6,toon('#8c9099'),{to:room,p:[3.8,.98,0]});
// 탁자와 의자, 소품
const tw=tex(512,256,g=>{g.fillStyle='#ffb45e';g.fillRect(0,0,512,256);g.strokeStyle='rgba(230,90,10,.35)';g.lineWidth=3;for(let i=0;i<13;i++){g.beginPath();g.moveTo(0,i*21);g.bezierCurveTo(150,i*21+10,350,i*21-9,512,i*21+3);g.stroke()}});
box(3.7,.09,1.3,toon('#ffffff',{map:tw}),{to:room,p:[0,.7,0],rad:.04});for(const x of[-1.4,1.4])box(.12,.66,.8,toon('#b0400f'),{to:room,p:[x,.33,0]});
const chair=(x,z,r)=>{const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=r;room.add(g);const m=toon('#1f6bff');box(.52,.09,.5,m,{to:g,p:[0,.4,0],rad:.04});box(.5,.55,.08,m,{to:g,p:[0,.78,-.3],rad:.04});mesh(new THREE.CylinderGeometry(.03,.03,.32),toon('#777'),{to:g,p:[0,.2,0]});for(let i=0;i<5;i++){const a=i*1.257;box(.05,.04,.27,toon('#555'),{to:g,p:[Math.sin(a)*.13,.05,Math.cos(a)*.13],r:[0,a,0]})}};
chair(.9,-1.02,0);chair(-.35,-1.02,0);chair(-1.0,1.02,Math.PI);chair(.35,1.02,Math.PI);
const mug=(x,z,c)=>{mesh(new THREE.CylinderGeometry(.05,.045,.11,24),toon(c),{to:room,p:[x,.8,z]});mesh(new THREE.TorusGeometry(.032,.01,8,20),toon(c),{to:room,p:[x+.058,.8,z]});mesh(new THREE.CircleGeometry(.042,20),toon('#5a3823'),{to:room,ink:false,shadow:false,p:[x,.8565,z],r:[-Math.PI/2,0,0]})};mug(1.7,-.42,'#e8e3d8');mug(-.72,-.42,'#ff2f8a');mug(-1.35,.4,'#12e08a');
const lap=(x,z,r)=>{const g=new THREE.Group();g.position.set(x,.745,z);g.rotation.y=r;room.add(g);box(.4,.018,.27,toon('#b9bec8'),{to:g,p:[0,.012,0],rad:.008});box(.4,.26,.016,toon('#b9bec8'),{to:g,p:[0,.14,.16],r:[.25,0,0],rad:.008})};lap(-.35,-.38,0);lap(-1.0,.4,Math.PI);
for(const[x,z,r]of[[.42,-.3,.2],[.47,-.27,-.1],[.1,.35,.5],[1.55,.3,-.3]])box(.21,.006,.29,toon('#fff'),{to:room,p:[x,.75+r*.004+.002,z],r:[0,r,0],rad:.003});
/* ---------- 사람들 ---------- */
const hero=person({p:[.9,0,-.98],top:'#ffffff',stripe:true,pants:'#3b3f4a',hair:'three',scarf:true}),boss=person({p:[2.72,0,0],face:-Math.PI/2,stand:true,top:'#4a3dff',pants:'#3a2ee0',tie:'#ff1f4b',suit:true,hair:'comb',mus:true}),
 c1=person({p:[-.35,0,-.98],top:'#ff5cc8',hair:'bob',hc:'#a8361a'}),c2=person({p:[-1.0,0,1.0],face:Math.PI,top:'#10d99a',hair:'short',hc:'#2c2480'});scene.add(hero,boss,c1,c2);
// 초시계
let lab='1:00',fr=1;const wt=tex(256,256,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,256,256);g.fillStyle='#ff1f4b';g.beginPath();g.moveTo(128,128);g.arc(128,128,112,-Math.PI/2,-Math.PI/2+Math.PI*2*fr);g.fill();g.font='92px "Black Han Sans"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=16;g.strokeStyle='#fff';g.lineJoin='round';g.strokeText(lab,128,134);g.fillStyle=fr>0?'#17171c':'#ff1f4b';g.fillText(lab,128,134)});
const W3=new THREE.Group();W3.position.set(1.33,.972,-.6);W3.rotation.set(-.12,-.1,0);W3.scale.setScalar(.78);scene.add(W3);mesh(new THREE.CylinderGeometry(.17,.17,.07,48),toon('#ffe600'),{to:W3,r:[Math.PI/2,0,0]});mesh(new THREE.CircleGeometry(.14,48),new THREE.MeshBasicMaterial({map:wt}),{to:W3,p:[0,0,.037],ink:false,shadow:false});const btn=mesh(new THREE.CylinderGeometry(.034,.034,.07,20),toon('#ff1f4b'),{to:W3,p:[0,.2,0]});
const ring=mesh(new THREE.TorusGeometry(1,.02,10,80),new THREE.MeshBasicMaterial({color:'#fff200',transparent:true}),{to:scene,ink:false,shadow:false,r:[Math.PI/2,0,0],p:[1.33,1.13,-.6]});box(.36,.045,.26,toon('#0a84ff'),{to:room,p:[1.33,.77,-.6],r:[0,.12,0],rad:.01});box(.33,.045,.24,toon('#ff2f8a'),{to:room,p:[1.33,.815,-.6],r:[0,-.08,0],rad:.01});
// 짜장면과 짬뽕
const bowl=(kind)=>{const g=new THREE.Group();scene.add(g);const pr=[[.001,0],[.12,0],[.13,.03],[.22,.1],[.28,.2],[.265,.2],[.2,.11]].map(p=>new THREE.Vector2(...p));mesh(new THREE.LatheGeometry(pr,40),toon(kind?'#ffffff':'#f7f4ec',{side:THREE.DoubleSide}),{to:g});mesh(new THREE.TorusGeometry(.273,.014,10,48),toon(kind?'#ff1f4b':'#0a84ff'),{to:g,p:[0,.2,0],r:[Math.PI/2,0,0]});
 mesh(new THREE.CylinderGeometry(.25,.25,.02,40),toon(kind?'#ff3a12':'#e9c27a'),{to:g,p:[0,.175,0],ink:false});
 for(let i=0;i<9;i++)mesh(new THREE.TorusGeometry(.07+.018*(i%5),.017,8,30),toon(kind?'#f6cf86':'#f0cd88'),{to:g,p:[Math.cos(i*2.1)*.07,.195+.008*(i%4),Math.sin(i*2.1)*.07],r:[Math.PI/2+.14*Math.sin(i),.14*Math.cos(i*2),0]});
 if(kind){for(let i=0;i<3;i++){mesh(new THREE.TorusGeometry(.055,.026,10,20,4.2),toon('#ff6a2a'),{to:g,p:[Math.cos(i*2.1+.4)*.12,.25,Math.sin(i*2.1+.4)*.12],r:[Math.PI/2-.4,0,i*2]})}for(let i=0;i<4;i++)mesh(new THREE.SphereGeometry(1,16,10),toon('#33363f'),{to:g,p:[Math.cos(i*1.57+1.4)*.17,.22,Math.sin(i*1.57+1.4)*.17],s:[.05,.022,.034],r:[0,i,.4]});for(let i=0;i<8;i++)mesh(new THREE.TorusGeometry(.016,.008,6,12),toon('#5dff3a'),{to:g,ink:false,p:[Math.cos(i*2.4)*(.05+.018*i),.245,Math.sin(i*2.4)*(.05+.018*i)],r:[1.3,0,0]})}
 else{mesh(new THREE.SphereGeometry(1,30,18),toon('#2e1a12'),{to:g,p:[0,.225,0],s:[.17,.055,.16]});for(let i=0;i<8;i++)box(.05,.035,.045,toon(i%2?'#4b2a1b':'#6b3b22'),{to:g,p:[Math.cos(i*2.4)*(.03+.014*i),.272-.004*i,Math.sin(i*2.4)*(.03+.014*i)],r:[i,i*2,0],rad:.012});for(let i=0;i<9;i++)box(.085,.012,.012,toon('#7dff3a'),{to:g,ink:false,p:[(i%3-1)*.022,.292+.006*(i%3),(i-4)*.012],r:[0,i*.5,.1],rad:.004})}
 g.traverse(o=>{const m=o.material;if(m&&m.emissive)m.emissive.copy(m.color).multiplyScalar(.38)});return g};const jj=bowl(0),jb=bowl(1);
/* ---------- 시간표 ---------- */
export const T={slam:5.15,world:5.3,back:9.35,end:12};const io=k=>{k=cl(k);return k*k*k*(k*(6*k-15)+10)},ex=k=>k>=1?1:1-Math.pow(2,-9*cl(k)),mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const orb=(c,r,a,y)=>[c[0]-Math.cos(a)*r,y,c[2]+Math.sin(a)*r];const BH=[2.72,1.6,0];
const shots=[
 {a:0,cam:v=>{const k=io(v/1.7);return{p:mx([-3.0,1.62,.05],[1.5,1.5,1.0],k),q:mx([2.4,1.4,0],[.95,1.33,-.95],Math.min(1,k*1.15)),f:52-3*k,r:-.05*Math.sin(k*3.1)}}},
 {a:1.8,cam:v=>{const k=ex(v/1.1);return{p:orb(BH,1.8,-1.0+1.4*k+v*.1,.92),q:[2.72,1.5,0],f:50,r:.07-.1*k}}},
 {a:3.15,cam:v=>{const k=ex(v/.45);return{p:[.95,1.58,.12],q:mx([2.72,1.4,0],[2.72,1.72,0],k),f:46-(24+v*2)*k,r:-.03+.12*k}}},
 {a:3.95,cam:v=>{const k=ex(v/.5),m=ex((v-1.2)/.3);return{p:mx(mx([2.1,1.55,.8],[1.3,1.42,1.0],k),[1.36,1.3,.6],m),q:mx([1.04,1.28,-.95],[1.14,1.1,-.7],m),f:50,r:.08-.1*k}}},
 {a:5.45,cam:v=>{const k=io(v/.85);return{p:mx([-.05,2.05,-.2],[1.05,1.5,.75],k),q:mx([1.33,1.05,-.6],[2.72,1.6,0],k),f:62-14*k,r:.16*(1-k)}}},
 {a:6.35,cam:v=>{return{p:orb(BH,2.25,.34-.22*v,1.45+.06*v),q:[2.72,1.72,0],f:48,r:.03*Math.sin(v*1.4)}}},
 {a:8.35,cam:v=>{const k=ex(v/.3);return{p:orb(BH,2.0,-.1+v*.18,1.4),q:[2.72,1.74,0],f:52-10*k,r:-.08}}},
 {a:9.35,cam:v=>{const k=ex(v/.35);return{p:[1.12,1.44,1.0],q:[1.06,1.29,-.95],f:58-10*k,r:.05*(1-k)}}},
 {a:10.35,cam:v=>{const k=io(v/1.5);return{p:mx([1.12,1.46,1.05],[.35,2.72,2.65],k),q:mx([1.06,1.29,-.95],[1.1,1.0,-.45],k),f:48,r:-.05*k}}}];
const hits=[[3.18,.012],[T.slam,.045],[6.45,.012],[7.35,.012],[9.36,.012]];
const camAt=t=>{let i=shots.length-1;while(t<shots[i].a-1e-6)i--;const c=shots[i].cam(t-shots[i].a);c.p=[...c.p];c.p[0]+=Math.sin(t*2.3)*.006;c.p[1]+=Math.cos(t*2.9)*.006;for(const[h,a]of hits){const v=t-h;if(v>=0&&v<.5){const e=a*Math.exp(-v*9);c.p[1]+=Math.cos(v*80)*e;c.p[0]+=Math.sin(v*93)*e*.7;c.r+=Math.sin(v*70)*e*.5}}c.i=i;return c};
const setCam=c=>{cam.position.set(...c.p);cam.up.set(0,1,0);cam.fov=c.f;cam.lookAt(...c.q);cam.rotateZ(c.r);cam.updateProjectionMatrix();cam.updateMatrixWorld();inkMat.uniforms.t.value=.0034*Math.tan(c.f*Math.PI/360)/Math.tan(.4)};
const bl=(t,...a)=>a.some(x=>t>x&&t<x+.12)?1:0,NAVY=new THREE.Color('#2a1080'),C1=new THREE.Color('#ffffff'),K1=new THREE.Color('#fff6e8'),K2=new THREE.Color('#5a3dff');
function world(t){const fz=io((t-T.world)/.35)*(1-io((t-T.back)/.2)),tf=t<T.world?t:T.world+Math.max(0,t-T.back); // 멈춘 세상의 시간
  rim.k.value=1+.4*fz;ceil.color.set('#ebe6ff').lerp(NAVY,.85*fz);hemi.intensity=2.0-1.2*fz;hemi.color.copy(C1).lerp(K2,fz);key.intensity=2.3-1.6*fz;key.color.copy(K1).lerp(K2,fz);spot.intensity=11*fz;
  const down=t>=T.slam&&t<T.back,raise=io((t-4.55)/.35),s=t>=T.slam?1:0;btn.position.y=down?.172:.2;
  const hx=-.0,by=.63;let hR=[.27,.27,.34];if(t>4.5&&t<T.back)hR=s?[.42,.655,.38]:mx([.27,.27,.34],[.45,.77,.3],raise);
  const sad=t>=T.back,k=io((tf-3.95)/.3),toBoss=t<3.9||(t>=T.world&&!sad);
  hero.pose({t:tf,hL:[-.27,.27,.36],hR,tail:[[-.1,.42,.17],[-.14,.33,.25],[-.13,.27,.36],[-.17,.268,.53]],
    yaw:sad?-.0:lerp(toBoss?(t<T.world?.72:1.0):.95,.12,t<T.world?io((t-4.25)/.25):1),pitch:sad?.1:t>4.3&&t<T.world?.12:0,roll:sad?.1*io((t-T.back-.5)/.4):0,look:sad?[0,-.3]:toBoss?[.6,.1]:[lerp(.9,.1,io((t-4.25)/.2)),t>4.3?-.5:0],
    brow:sad?-.95:t>4.4?.95:-.6,browH:sad?.1:t>4.4?-.5:.5,mouth:sad?'wavy':t>=T.slam?'smirk':t>4.4?'flat':'wavy',blink:bl(t,.9,4.15,9.95,10.1,11.3)});
  const L=t<T.world?60:t<T.back?Math.max(0,Math.ceil(60-(t-T.world)*15.2)):0,nl=L>=60?'1:00':'0:'+String(L).padStart(2,'0');if(nl!==lab){lab=nl;fr=L/60;wt.redraw()}
  const a=pop((t-6.45)/.3),b=pop((t-7.35)/.3),fin=t>=8.35,show=t>=6.4&&t<T.back,q=t-8.35;
  const lk=!show?0:fin?(Math.floor(q*4.5)%2?1:-1):t<6.45?0:t<7.35?-1:1;
  boss.pose({t,hL:show?[-.16,.33,.3]:[-.1,.05,-.24],hR:show?[.09,.44,.3]:[.1,.05,-.24],yaw:show?lk*.3:t<3.1?.12*Math.sin(tf*2):0,pitch:t>3.15&&t<3.95?.05:0,look:[lk||.15*Math.sin(tf*3),lk?.3:0],brow:show?(fin?-.9:.7):1.05,browH:show?(fin?.5:-.1):-.5+(t>3.5&&t<3.95&&Math.sin(t*50)>.4?.25:0),mouth:show?(fin?'wavy':'flat'):'frown',blink:bl(t,2.5,8.2)});
  c1.pose({t:tf,yaw:.9,look:[.5,0],brow:-.8,browH:.3,mouth:'wavy',hL:[-.2,.27,.42],hR:[.2,.27,.42],blink:bl(tf,.5)});c2.pose({t:tf,yaw:-.95,look:[-.5,0],brow:-.5,browH:.4,mouth:'flat',hL:[-.2,.27,.42],hR:[.2,.27,.42],blink:bl(tf,.8,3)});
  for(const[g,z,k,ph]of[[jj,-.78,a,0],[jb,.78,b,2]]){g.visible=show&&k>0;g.scale.setScalar(Math.max(.001,1.2*k*(fin?1+.08*Math.sin(q*20+ph):1)));g.position.set(2.45,1.5+Math.sin(t*3+ph)*.03,z*(fin?.9:1.02));g.rotation.order='ZYX';g.rotation.set(0,t*1.6+ph,.62)}
  // 보스가 -x를 보므로 보스의 왼쪽(-1)은 z 음수 쪽
  const w=(t-T.slam)/.55;ring.visible=w>0&&w<1;ring.scale.setScalar(.1+5*ex(w));ring.material.opacity=1-cl(w)}
const proj=p=>{const v=V(...p).project(cam);return[(v.x*.5+.5)*1920,(-v.y*.5+.5)*1080]};
const cap=t=>t<1.8?'월요일 아침, 회의 시간.':t<3.95?'부장님 표정이 영 안 좋네요.':t<5.45?'에이, 여기다 1분 써 볼게요.':t>=T.back+.15?'아이고, 아까운 내 1분.':'';
function overlay(t){ctx=o2;boil=Math.floor(t*7)%4;sid=0;const fz=io((t-T.world)/.35)*(1-io((t-T.back)/.2));
  if(fz>0){const g=o2.createRadialGradient(960,520,420,960,540,1150);g.addColorStop(0,'rgba(35,0,95,0)');g.addColorStop(1,`rgba(35,0,95,${.62*fz})`);o2.fillStyle=g;o2.fillRect(0,0,1920,1080)}
  const fl=t-T.slam;if(fl>=0&&fl<.12){o2.fillStyle=`rgba(255,240,180,${.75*(1-fl/.12)})`;o2.fillRect(0,0,1920,1080)}
  if(t>=6.35&&t<T.back){const H=proj([2.72,2.12,0]);for(const[s,a,p,dx]of[['짜장이냐…',6.5,[2.42,2.02,-.8],-1],['짬뽕이냐…',7.4,[2.42,2.02,.8],1]]){const k=pop((t-a)/.28);if(k<=0)continue;let[x,y]=proj(p);if(t>=8.35){x=960+dx*620;y=190}else y=Math.max(165,y-90);x=cl(x,300,1620);group(x,y,k,Math.sin(t*4+dx)*.02,()=>{cloud(0,0,520,230,{n:11,to:[(H[0]-x)*.85,(H[1]-y)*.85+20],ts:.9});txt(s,0,4,92,{font:'Gaegu',weight:700})})}}
  caption(cap(t))}
const acc=document.createElement('canvas');acc.width=1920;acc.height=1080;
window.render=t=>{world(t);R.shadowMap.needsUpdate=true;const a=camAt(t),t0=Math.max(shots[a.i].a,t-.02),b=camAt(t0);setCam(b);const m=V(...a.q).project(cam),mv=(Math.hypot(m.x*960,m.y*540)+Math.abs(a.f-b.f)*14+Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2])*420),n=mv<26?1:Math.round(cl(mv/9,4,14));
  for(let j=0;j<n;j++){const c=n>1?camAt(lerp(t0,t,j/(n-1))):a;setCam(c);R.render(scene,cam);o2.globalAlpha=1/(j+1);o2.drawImage(R.domElement,0,0)}o2.globalAlpha=1;setCam(a);overlay(t)};
window.ready=(async()=>{await Promise.all(['400 60px Jua','700 60px Gaegu','400 60px "Black Han Sans"'].map(f=>document.fonts.load(f,'월요일아침,회의시간.부장님표정이영안좋네요에이여기다1분써볼게아고까운내짜장냐…짬뽕번달매출실0:123456789')));wt.redraw();graph.redraw();render(0);return T.end})();
