// 장면마다 같이 쓰는 무대: 그리기, 카메라, 움직임 번짐, 빛 번짐, 입체 글자, 노란 시계
import{TIMING}from'./timing.js';
import * as THREE from 'three';
import {V,tex,chMat,mesh,sweep,dyn,inkT,soft} from './cast.js';
import {finish} from './fx.js';import {flush} from './pup.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export const io=k=>{k=cl(k);return k*k*k*(k*(6*k-15)+10)},ex=k=>k>=1?1:k<=0?0:1-Math.pow(2,-9*k),mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k),bl=(t,...a)=>a.some(x=>t>x&&t<x+.12)?1:0,col=c=>new THREE.Color(c);
// 실제 시각 -> 이야기 시각 (맞춤점을 부드럽게 잇는다). 맞춤점이 없는 장면은 그대로 둔다
const PG=location.pathname.split('/').pop().replace('.html',''),mono=K=>{const n=K.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((K[i+1][1]-K[i][1])/(K[i+1][0]-K[i][0]));for(let i=0;i<n;i++)m.push(i===0?d[0]:i===n-1?d[n-2]:2*d[i-1]*d[i]/(d[i-1]+d[i]));return r=>{if(r<=K[0][0])return K[0][1];if(r>=K[n-1][0])return K[n-1][1];let i=0;while(r>K[i+1][0])i++;const h=K[i+1][0]-K[i][0],u=(r-K[i][0])/h,a=u*u,b=a*u;return K[i][1]*(2*b-3*a+1)+h*m[i]*(b-2*a+u)+K[i+1][1]*(3*a-2*b)+h*m[i+1]*(b-a)}},KEY=TIMING[PG];
export const remap=KEY?mono(KEY):t=>t,endAt=e=>KEY?KEY[KEY.length-1][0]:e;
export async function stage(text){const out=document.getElementById('c'),o2=out.getContext('2d'),R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(window.QW||1920,(window.QW||1920)*9/16,false);R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=THREE.PCFShadowMap;
  await Promise.all(['400 60px Jua','700 60px Gaegu','400 60px "Black Han Sans"'].map(f=>document.fonts.load(f,text)));
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,16/9,.05,90),fx=finish(R,window.QW||1920,(window.QW||1920)*9/16);fx.U.nf.value.set(.05,90);scene.environment=new THREE.PMREMGenerator(R).fromScene(new RoomEnvironment(),.04).texture;
  const S=window.__S={scene,cam,R,o2,fx,frz:0};let foc=2;
  const setCam=c=>{foc=c.foc||Math.hypot(c.p[0]-c.q[0],c.p[1]-c.q[1],c.p[2]-c.q[2]);cam.position.set(...c.p);cam.up.set(...(c.up||[0,1,0]));cam.fov=c.f;cam.lookAt(...c.q);cam.rotateZ(c.r||0);cam.updateProjectionMatrix();cam.updateMatrixWorld();inkT.value=.0044*Math.tan(c.f*Math.PI/360)/Math.tan(.4)};
  S.proj=p=>{const v=V(...p).project(cam);return[(v.x*.5+.5)*1920,(-v.y*.5+.5)*1080]};
  S.run=({shots,hits,world,overlay})=>{window.__SHOTS=shots;
    const camAt=t=>{let i=shots.length-1;while(i&&t<shots[i].a-1e-6)i--;const c=shots[i].cam(t-shots[i].a,t);c.p=[...c.p];c.r=c.r||0;c.p[0]+=Math.sin(t*2.3)*.005;c.p[1]+=Math.cos(t*2.9)*.005;for(const[h,a]of hits){const v=t-h;if(v>=0&&v<.5){const e=a*Math.exp(-v*9);c.p[1]+=Math.cos(v*80)*e;c.p[0]+=Math.sin(v*93)*e*.7;c.r+=Math.sin(v*70)*e*.5}}c.i=i;return c};
    const gl=document.createElement('canvas');gl.width=240;gl.height=135;const gx=gl.getContext('2d');
    window.render=r=>{const t=remap(r),a=camAt(t);setCam(a);world(t,a.i);R.shadowMap.needsUpdate=true;const t0=Math.max(shots[a.i].a,remap(Math.max(0,r-.012))),b=camAt(t0);setCam(b);const m=V(...a.q).project(cam),mv=(Math.hypot(m.x*960,m.y*540)+Math.abs(a.f-b.f)*14+Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2])*420/Math.max(1,foc*.6)),n=mv<26?1:Math.round(cl(mv/7,4,16));
      setCam(a);flush(scene,cam,1,n>1?160:8);for(let j=0;j<n;j++){setCam(n>1?camAt(lerp(t0,t,j/(n-1))):a);fx.draw(scene,cam,foc,S.frz,n>1);o2.globalAlpha=1/(j+1);o2.drawImage(R.domElement,0,0)}o2.globalAlpha=1;
      gx.filter='brightness(.62) contrast(2.6) blur(5px)';gx.drawImage(out,0,0,240,135);gx.filter='none';o2.globalCompositeOperation='screen';o2.globalAlpha=.2;o2.imageSmoothingQuality='high';o2.drawImage(gl,0,0,1920,1080);o2.globalCompositeOperation='source-over';o2.globalAlpha=1;setCam(a);ctx=o2;boil=Math.floor(t*7)%4;sid=0;overlay(t)}};
  return S}
// 입체 한글 낱자
const JM={'ㄹ':[[0,0],[1,0],[1,.2],[.22,.2],[.22,.4],[1,.4],[1,1],[0,1],[0,.8],[.78,.8],[.78,.6],[0,.6]],'ㅊ':[[0,.1],[.18,0],[.5,.4],[.82,0],[1,.1],[.66,.5],[.62,.58],[1,.58],[1,.76],[.6,.76],[.6,.84],[.74,.84],[.74,1],[.26,1],[.26,.84],[.4,.84],[.4,.76],[0,.76],[0,.58],[.38,.58],[.34,.5]],'ㅅ':[[0,.13],[.19,0],[.5,.53],[.81,0],[1,.13],[.67,.7],[.62,1],[.38,1],[.33,.7]],'ㅈ':[[0,.12],[.18,0],[.5,.48],[.82,0],[1,.12],[.66,.63],[.62,.77],[1,.77],[1,1],[0,1],[0,.77],[.38,.77],[.34,.63]],
  'ㄷ':[[0,0],[1,0],[1,.27],[.29,.27],[.29,.73],[1,.73],[1,1],[0,1]],'ㅋ':[[.77,0],[1,0],[1,1],[0,1],[0,.79],[.77,.79],[.77,.56],[.04,.56],[.04,.35],[.77,.35]],'ㄱ':[[.72,0],[1,0],[1,1],[0,1],[0,.73],[.72,.73]],'ㅠ':[[.2,0],[.4,0],[.4,.72],[.6,.72],[.6,0],[.8,0],[.8,.72],[1,.72],[1,1],[0,1],[0,.72],[.2,.72]],'하트':[...Array(26)].map((_,i)=>{const a=i/26*6.2832;return[.5+Math.sin(a)**3*.5,.54+(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/32]}).reverse(),
  '번개':[[.35,1],[.85,1],[.6,.62],[.9,.62],[.2,0],[.42,.45],[.12,.45]]};
// 윤곽선 묶음 -> 구멍까지 살린 모양 (일본어판 글자)
export const outline=C=>{const p=new THREE.ShapePath();for(const c of C){p.moveTo(...c[0]);for(const q of c.slice(1))p.lineTo(...q);p.currentPath.closePath()}return p.toShapes(true)};
export const jamo=(to,c,color)=>{const ja=window.JAG?.(c),s=ja?outline(ja):new THREE.Shape(JM[c].map(([x,y])=>new THREE.Vector2(x-.5,y-.5))),g0=new THREE.ExtrudeGeometry(s,{depth:.2,bevelThickness:.03,bevelSize:.03,bevelSegments:3,steps:1});g0.translate(0,0,-.1);g0.deleteAttribute('uv');g0.deleteAttribute('normal');const g=mergeVertices(g0,1e-4);g.computeVertexNormals();return mesh(g,chMat(color,{value:col('#fff')}),{ink:true,to})};
// 노란 시계 (회의실 장면과 같은 물건)
export function clock(){let lab='1:00',fr=1;const G=new THREE.Group(),K={ink:true,to:G},T={value:col('#fff')},ym=chMat('#ffe600',T),rm=chMat('#ff1f4b',T);
  const wt=tex(512,512,g=>{g.fillStyle='#fff';g.fillRect(0,0,512,512);g.fillStyle='#ff1f4b';g.beginPath();g.moveTo(256,256);g.arc(256,256,214,-Math.PI/2,-Math.PI/2+Math.PI*2*fr);g.fill();g.strokeStyle='#24104f';g.lineCap='round';for(let i=0;i<12;i++){const a=i*Math.PI/6;g.lineWidth=i%3?7:13;g.beginPath();g.moveTo(256+Math.cos(a)*222,256+Math.sin(a)*222);g.lineTo(256+Math.cos(a)*240,256+Math.sin(a)*240);g.stroke()}g.font='180px "Black Han Sans"';g.textAlign='center';g.textBaseline='middle';g.lineWidth=34;g.strokeStyle='#fff';g.lineJoin='round';g.strokeText(lab,256,268);g.fillStyle='#24104f';g.fillText(lab,256,268)});
  mesh(new THREE.CylinderGeometry(.17,.17,.07,56),ym,{...K,r:[Math.PI/2,0,0]});mesh(new THREE.TorusGeometry(.158,.016,14,60),ym,{to:G,p:[0,0,.036]});const f=new THREE.MeshBasicMaterial({map:wt,...soft()});f.color=T.value;mesh(new THREE.CircleGeometry(.146,56),f,{to:G,p:[0,0,.0385],shadow:false});
  G.btn=mesh(new THREE.CylinderGeometry(.036,.036,.07,24),rm,{...K,p:[0,.2,0]});for(const s of[-1,1]){mesh(new THREE.SphereGeometry(.034,18,14),rm,{...K,p:[s*.125,.14,0]});mesh(new THREE.SphereGeometry(.024,16,12),ym,{...K,p:[s*.09,-.165,.01]})}
  G.set=n=>{const l=n>=60?'1:00':'0:'+String(n).padStart(2,'0');if(l!==lab){lab=l;fr=n/60;wt.redraw()}};G.tint=T.value;
  G.at=(to,p,r=[0,0,0],s=.78)=>{if(G.parent!==to)to.add(G);G.position.set(...p);G.rotation.set(...r);G.scale.setScalar(s);G.visible=true};return G}

// 해, 보조 빛, 멈춘 세상의 조명
export function lights(scene){const sun=new THREE.DirectionalLight('#ffe2a0',4.4);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0004;sun.shadow.normalBias=.015;sun.shadow.radius=2.4;const key=new THREE.DirectionalLight('#fff4ff',1.3);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0006;key.shadow.normalBias=.02;key.shadow.radius=7;const hemi=new THREE.HemisphereLight('#f3ecff','#f3dcd2',.8),spot=new THREE.SpotLight('#fff0b8',0,9,.55,.55,1);scene.add(sun,sun.target,key,key.target,hemi,spot,spot.target);
  const aim=(l,q,d,e)=>{l.target.position.set(...q);l.position.set(q[0]+d[0],q[1]+d[1],q[2]+d[2]);Object.assign(l.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:.05,far:26});l.shadow.camera.updateProjectionMatrix()},W=col('#fff'),VI=col('#5a45d8');
  return{sun,key,hemi,spot,aim,freeze(fz,sp,sq,o={}){sun.intensity=(o.sun??4.4)*.6;key.intensity=(o.key??1.3)*.5;hemi.intensity=(o.hemi??.8)*1.5+(o.env??.62)*2.3;hemi.color.copy(W).lerp(VI,fz);scene.environmentIntensity=(o.env??.62)*(1-.77*fz);spot.intensity=30*fz;spot.position.set(...sp);spot.target.position.set(...sq)}}}
// 목도리에서 풀려 나온 노란 실과 귀에 닿는 물결
export function yarnKit(scene,cam){const M=()=>new THREE.MeshBasicMaterial({color:'#fff200',...soft(1)}),yarn=dyn(scene,new THREE.MeshBasicMaterial({color:'#fff200'}),{ink:true,shadow:false}),glow=dyn(scene,new THREE.MeshBasicMaterial({color:'#ffd000',opacity:.3,...soft(1)}),{ink:false,shadow:false}),pulse=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(1,.022,10,72),M());scene.add(m);return m}),ring=new THREE.Mesh(new THREE.TorusGeometry(1,.02,10,80),M());ring.rotation.x=Math.PI/2;scene.add(ring);
  return{off(){yarn.visible=glow.visible=ring.visible=false;pulse.forEach(m=>m.visible=false)},
    draw(P0,k,t,w=.02,r=.0085){if(k<.005)return;const c=new THREE.CatmullRomCurve3(P0.map(p=>V(...p)),false,'centripetal'),P=[],n=26;yarn.visible=glow.visible=true;for(let i=0;i<=n;i++){const p=c.getPoint(i/n*k),e=Math.sin(i/n*Math.PI),u=i/n*k;p.y+=Math.sin(u*34-t*13)*w*e;p.x+=Math.cos(u*29-t*11)*w*e;P.push(p)}yarn.set(sweep(P,r,r,{n:100,m:8}));glow.set(sweep(P,r*3.2,r*3.2,{n:70,m:8}))},
    wave(p,v,s=1){if(v>0)pulse.forEach((m,n)=>{const k=(v*1.1+n/3)%1;m.visible=true;m.position.set(...p);m.lookAt(cam.position);m.scale.setScalar(s*(.42+.75*k));m.material.opacity=.5*(1-k)})},
    press(p,v){const w=v/.55;if(w>0&&w<1){ring.visible=true;ring.position.set(...p);ring.scale.setScalar(.1+3*ex(w));ring.material.opacity=1-w}}}}
