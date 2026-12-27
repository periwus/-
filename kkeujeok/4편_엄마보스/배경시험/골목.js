// 시장 골목 시험판: 면을 딱 끊은 입체 배경 + 종이 인물
import * as THREE from 'three';import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
const OLD=new URLSearchParams(location.search).get('old')==='1',W=1920,H=1080,cv=document.getElementById('c');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=OLD?THREE.PCFSoftShadowMap:THREE.BasicShadowMap;
const sc=new THREE.Scene();sc.background=new THREE.Color('#39b6ee');const _s=0,cam=new THREE.PerspectiveCamera(50,W/H,.05,120),C=c=>new THREE.Color(c),V=(...a)=>new THREE.Vector3(...a);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),io=k=>k*k*(3-2*k),eo=k=>1-(1-k)**3,back=k=>1+2.7*(k-1)**3+1.7*(k-1)**2,rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// 두 단계로 딱 끊기는 명암
const gm=new THREE.DataTexture(new Uint8Array([0,0,255,255]),4,1,THREE.RedFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
const INK=C('#2a1a4a'),px={value:.0021},inkM=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{px,c:{value:INK}},vertexShader:'uniform float px;void main(){vec4 m=modelMatrix*vec4(position,1.);vec3 n=normalize(mat3(modelMatrix)*normal);float d=length(cameraPosition-m.xyz);m.xyz+=n*px*clamp(d,.8,14.);gl_Position=projectionMatrix*viewMatrix*m;}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'});
const inkI=inkM.clone();inkI.uniforms={px,c:{value:INK}};inkI.vertexShader='uniform float px;void main(){mat4 M=modelMatrix*instanceMatrix;vec4 m=M*vec4(position,1.);vec3 n=normalize(mat3(M)*normal);float d=length(cameraPosition-m.xyz);m.xyz+=n*px*clamp(d,.8,14.);gl_Position=projectionMatrix*viewMatrix*m;}';
const MC={};const mat=(c,o={})=>{const k=c+JSON.stringify(o);if(MC[k])return MC[k];let m;if(OLD)m=new THREE.MeshStandardMaterial({color:c,roughness:.75});else{m=new THREE.MeshToonMaterial({color:c,gradientMap:gm});if(o.sh)m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','#include <opaque_fragment>\n{vec3 q=normalize(normalize(vNormal)+vec3(.28,-.42,-.0));float s=step(.955,q.z);gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.),s*.85);}')}}return MC[k]=m};
const inkG=g=>{const h=g.clone();for(const a of['uv','normal'])h.deleteAttribute(a);const m=mergeVertices(h,1e-4);m.computeVertexNormals();return m},GC=new Map();
const put=(g,m,to,p=[0,0,0],r=[0,0,0],o={})=>{const q=new THREE.Mesh(g,typeof m==='string'?mat(m,o):m);q.position.set(...p);q.rotation.set(...r);if(o.s)Array.isArray(o.s)?q.scale.set(...o.s):q.scale.setScalar(o.s);q.castShadow=o.cast??true;q.receiveShadow=true;to.add(q);if(!OLD&&o.ink!==0){if(!GC.has(g))GC.set(g,inkG(g));q.add(new THREE.Mesh(GC.get(g),inkM))}return q};
const inst=(g,c,L,to,o={})=>{const q=new THREE.InstancedMesh(g,mat(c,o),L.length),d=new THREE.Object3D();L.forEach((l,i)=>{d.position.set(l[0],l[1],l[2]);d.rotation.set(l[4]||0,l[5]||0,l[6]||0);d.scale.setScalar(l[3]||1);d.updateMatrix();q.setMatrixAt(i,d.matrix);if(l[7])q.setColorAt(i,C(l[7]))});q.castShadow=q.receiveShadow=true;q.frustumCulled=false;to.add(q);if(!OLD){const k=new THREE.InstancedMesh(inkG(g),inkI,L.length);k.instanceMatrix=q.instanceMatrix;k.frustumCulled=false;to.add(k)}return q};
const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d),Cy=(a,b,h,n=20)=>new THREE.CylinderGeometry(a,b,h,n),Sp=(r,a=18,b=12)=>new THREE.SphereGeometry(r,a,b),G=(to,p=[0,0,0],r=[0,0,0])=>{const g=new THREE.Group();g.position.set(...p);g.rotation.set(...r);to.add(g);return g};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t};
/* 빛 */
const sun=new THREE.DirectionalLight('#fff0c4',OLD?2.6:2.5);sun.position.set(5.5,13,5);sun.target.position.set(0,0,-7);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:.5,far:40});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;sc.add(sun,sun.target);
sc.add(OLD?new THREE.HemisphereLight('#fff6e6','#c9b8a0',1.5):new THREE.AmbientLight('#b6abf4',2.05));
/* 하늘: 돌돌 말린 구름 */
{const t=tex(2048,1024,g=>{const S=['#39b6ee','#5cc8f4','#8adcf7','#c4effb'];if(OLD){const q=g.createLinearGradient(0,0,0,1024);S.forEach((c,i)=>q.addColorStop(i/3,c));g.fillStyle=q;g.fillRect(0,0,2048,1024)}else S.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.rect(0,i*230+(i?60:0),2048,1024);g.fill()});
 const cloud=(x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);g.fillStyle='#fff';g.beginPath();for(const[a,b,r]of[[-150,10,60],[-70,-40,90],[40,-60,110],[140,-10,80],[210,20,50]]){g.moveTo(a+r,b);g.arc(a,b,r,0,7)}g.rect(-190,0,430,70);g.fill();g.fillStyle='#bfe6f7';g.fillRect(-190,48,430,24);g.strokeStyle='#8fd0ee';g.lineWidth=11;g.lineCap='round';for(const[a,b,r]of[[-70,-36,46],[46,-56,58],[146,-6,36]]){g.beginPath();for(let i=0;i<=44;i++){const u=i/44,q=r*(1-u*.85),z=u*11-2;g.lineTo(a+Math.cos(z)*q,b+Math.sin(z)*q)}g.stroke()}g.restore()};
 cloud(980,560,1.25);cloud(420,420,.9);cloud(1560,400,1);cloud(1220,300,.55)});
const m=new THREE.Mesh(new THREE.PlaneGeometry(90,45),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,13,-52);sc.add(m)}
/* 바닥: 큰 돌판 몇 장만 */
{const t=tex(1024,2048,g=>{g.fillStyle='#e9cf9e';g.fillRect(0,0,1024,2048);for(let j=0;j<16;j++)for(let i=0;i<4;i++){const k=rnd(i*7+j*13);if(k>.55){g.fillStyle=k>.8?'#f3deb2':'#dfc08a';g.fillRect(i*256+(j%2)*128,j*128,256,128)}}g.strokeStyle='#b98f62';g.lineWidth=7;for(let j=0;j<17;j++){g.beginPath();g.moveTo(0,j*128);g.lineTo(1024,j*128);g.stroke();for(let i=0;i<5;i++){g.beginPath();g.moveTo(i*256+(j%2)*128,j*128);g.lineTo(i*256+(j%2)*128,j*128+128);g.stroke()}}});const m=mat('#ffffff',{gr:1});m.map=t;put(new THREE.PlaneGeometry(14,40),m,sc,[0,0,-14],[-Math.PI/2,0,0],{ink:0,cast:false})}
/* 가게 */
const awn=(a,b)=>{const t=tex(640,320,g=>{for(let i=0;i<8;i++){g.fillStyle=i%2?a:b;g.fillRect(i*80,0,80,320)}});const m=mat('#ffffff',{aw:a+b});m.map=t;return m};
const PAL=[['#ffb35c','#e8423a','#fff6e2'],['#7fd1b9','#1f9c86','#fff6e2'],['#ffd86b','#f08a24','#fff6e2'],['#f59bb0','#d23f78','#fff6e2'],['#9fc3f2','#3566d0','#fff6e2']];
const icon=[g=>{g.fillStyle='#3fa34d';for(const a of[-.35,0,.35]){g.save();g.translate(128,120);g.rotate(a);g.beginPath();g.ellipse(0,-50,16,62,0,0,7);g.fill();g.restore()}g.fillStyle='#fff';g.strokeStyle='#2a1a4a';g.lineWidth=8;g.beginPath();g.roundRect(108,112,40,100,18);g.fill();g.stroke()},g=>{g.fillStyle='#4f9fe6';g.strokeStyle='#2a1a4a';g.lineWidth=8;g.beginPath();g.ellipse(114,128,76,44,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(178,128);g.lineTo(232,84);g.lineTo(232,172);g.closePath();g.fill();g.stroke();g.fillStyle='#2a1a4a';g.beginPath();g.arc(74,116,9,0,7);g.fill()},g=>{g.fillStyle='#fff';g.strokeStyle='#2a1a4a';g.lineWidth=8;g.beginPath();g.ellipse(128,132,72,84,0,0,7);g.fill();g.stroke();g.fillStyle='#ffc42e';g.beginPath();g.arc(128,146,36,0,7);g.fill()},g=>{g.fillStyle='#ff9427';g.strokeStyle='#2a1a4a';g.lineWidth=8;g.beginPath();g.arc(128,142,74,0,7);g.fill();g.stroke();g.fillStyle='#3fa34d';g.beginPath();g.ellipse(152,62,36,16,-.5,0,7);g.fill();g.stroke()}];
const leekG=Cy(.028,.034,.5,8),leafG=new THREE.ConeGeometry(.04,.6,6),radG=new THREE.LatheGeometry([[0,-.24],[.03,-.2],[.09,-.05],[.1,.1],[.07,.17],[0,.18]].map(p=>new THREE.Vector2(...p)),14),orG=Sp(.085),bulbG=Sp(.09,14,10);
const shop=(sx,z,k)=>{const g=G(sc,[sx*3.35,0,z],[0,sx>0?-Math.PI/2:Math.PI/2,0]),[w,a,b]=PAL[k%5];
 put(B(3.5,5+rnd(k)*1.6,1.6),w,g,[0,2.5+rnd(k)*.8,-1.5]);put(B(3.1,1.9,.1),'#5b3f7a',g,[0,1.45,-.68]);
 for(const x of[-.9,.9]){put(B(.86,1,.12),'#fff6e2',g,[x,4,-.68]);put(B(.7,.84,.14),k%2?'#5fc7ee':'#ffe27a',g,[x,4,-.66],[0,0,0],{ink:0})}
 put(new THREE.PlaneGeometry(3.4,1.5),awn(a,b),g,[0,2.75,.02],[-1.05,0,0],{ink:0}).material.side=THREE.DoubleSide;put(B(3.44,.16,.08),a,g,[0,2.38,.66]);for(let i=0;i<8;i++)put(Cy(.21,.21,.05,18),i%2?a:b,g,[-1.49+i*.425,2.3,.66],[Math.PI/2,0,0]);
 for(const x of[-1.6,1.6])put(Cy(.045,.045,2.4,10),'#8a5a3a',g,[x,1.2,.6]);
 {const t=tex(256,256,q=>{q.fillStyle='#fff6e2';q.fillRect(0,0,256,256);icon[k%4](q)}),m=mat('#ffffff',{ic:k});m.map=t;put(B(.86,.86,.1),'#8a5a3a',g,[0,3.35,.12]);put(new THREE.PlaneGeometry(.74,.74),m,g,[0,3.35,.18],[0,0,0],{ink:0})}
 put(B(3.1,.1,1),'#c98a52',g,[0,.86,.3],[.16,0,0]);put(B(3.0,.8,.8),'#a8663a',g,[0,.4,.2]);for(let i=0;i<4;i++)put(B(.05,.74,.03),'#7f4526',g,[-1.1+i*.73,.4,.62],[0,0,0],{ink:0});
 for(let j=0;j<3;j++){const x=-1+j,c=(k+j)%3;put(B(.9,.14,.78),'#eac27e',g,[x,.98,.34],[.16,0,0]);const L=[],L2=[];
  if(c===0){for(let i=0;i<7;i++){L.push([x-.33+i*.11,1.1+(i%2)*.05,.42,1,1.45,0,0]);L2.push([x-.33+i*.11,1.16+(i%2)*.05,-.06,1,-1.7+Math.PI*0,0,(rnd(i)-.5)*.3])}inst(leekG,'#fbfbe8',L,g);inst(leafG,'#3fa34d',L2,g)}
  else if(c===1){for(let i=0;i<10;i++)L.push([x-.32+(i%5)*.16,1.13+(i>4)*.13,.5-(i>4)*.22,1.15,1.4,0,0]);inst(radG,'#fdfdf4',L,g,{sh:1});inst(new THREE.ConeGeometry(.07,.26,6),'#58b84f',L.map(l=>[l[0],l[1]+.05,l[2]-.3,1,-1.5,0,0]),g)}
  else{for(let y=0,n=4;n>0;n--,y++)for(let i=0;i<n;i++)for(let q=0;q<Math.max(1,n-1);q++)L.push([x-(n-1)*.09+i*.18,1.12+y*.14,.52-q*.18-y*.07,1]);inst(orG,k%2?'#ff9427':'#e83c44',L,g,{sh:1})}}
 if(k%2){put(Cy(.3,.24,.42,16),'#d79a5a',g,[-1.2+rnd(k+4)*2,.21,1.15]);inst(orG,'#8ad05a',[0,1,2,3,4,5,6].map(i=>[-1.2+rnd(k+4)*2+Math.cos(i)*.15*(i>0),.44+.05*(i===0),1.15+Math.sin(i)*.15*(i>0),1.2]),g,{sh:1})}};
for(let i=0;i<6;i++){shop(-1,1.6-i*3.75,i);shop(1,1.6-i*3.75,i+3)}
/* 골목 끝 */
put(B(5,3.6,2),'#f3c98a',sc,[-3.6,1.8,-23]);put(B(5,5,2),'#e79a8e',sc,[3.9,2.5,-24]);put(B(9,2.4,2),'#8fd0a8',sc,[0,1.2,-28]);
/* 전구 줄 */
const bulbs=[];for(let j=0;j<6;j++){const z=2.2-j*3.75,P=[];for(let i=0;i<=20;i++){const x=-2.9+i*.29;P.push(V(x,3.55-.5*(1-(x/2.9)**2),z))}const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P),30,.012,5),new THREE.MeshBasicMaterial({color:INK}));sc.add(m);for(let i=2;i<20;i+=4)bulbs.push([P[i].x,P[i].y-.12,z,1])}
{const q=new THREE.InstancedMesh(bulbG,new THREE.MeshBasicMaterial({color:'#ffe46b'}),bulbs.length),d=new THREE.Object3D();bulbs.forEach((l,i)=>{d.position.set(l[0],l[1],l[2]);d.updateMatrix();q.setMatrixAt(i,d.matrix)});q.frustumCulled=false;sc.add(q);if(!OLD){const k=new THREE.InstancedMesh(inkG(bulbG),inkI,bulbs.length);k.instanceMatrix=q.instanceMatrix;k.frustumCulled=false;sc.add(k)}}
/* 인물: 그림 한 장이 1200칸, 발끝이 (600,1120) */
const TL=new THREE.TextureLoader(),K=.0019,TX={};await Promise.all(['mom_head','mom_body','mom_legL','mom_legR','mom_arm','suit_legs','suit_top','hero_head','hero_body'].map(async n=>{const t=await TL.loadAsync('조각/'+n+'.png');t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;TX[n]=t}));
const part=(n,to,px0,py0,z)=>{const g=G(to,[(px0-600)*K,(1120-py0)*K,z]),m=new THREE.Mesh(new THREE.PlaneGeometry(1200*K,1200*K),new THREE.MeshBasicMaterial({map:TX[n],alphaTest:.5,alphaToCoverage:true,side:THREE.DoubleSide}));m.position.set((600-px0)*K,(py0-600)*K,0);m.castShadow=true;g.add(m);return g};
const mom=G(sc),mP={l:part('mom_legL',mom,548,980,0),r:part('mom_legR',mom,652,980,.002),b:part('mom_body',mom,600,960,.02),h:part('mom_head',mom,600,640,.04),a:part('mom_arm',mom,740,740,.06)};
const hero=G(sc),hP={b:part('hero_body',hero,600,1120,0),h:part('hero_head',hero,600,700,.03)};
const suits=[];for(let i=0;i<9;i++)for(const s of[-1,1]){const g=G(sc,[s*(1.62+.05*(i%2)),0,-1.6-i*1.45]);g.scale.set(s*1.12,1.12,1);suits.push({g,s,z:g.position.z,l:part('suit_legs',g,605,780,0),u:part('suit_top',g,625,800,.02)})}
/* 화면 위 효과: 숙일 때 바람 줄 */
const ln=[];for(let i=0;i<16;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,.02),new THREE.MeshBasicMaterial({color:'#fff',transparent:true,depthWrite:false}));sc.add(m);ln.push(m)}
const DUR=11,mx=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
const setC=(p,q,f,r=0)=>{cam.position.set(...p);cam.up.set(0,1,0);cam.fov=f;cam.lookAt(...q);cam.rotateZ(r);cam.updateProjectionMatrix();cam.updateMatrixWorld();px.value=.0023*Math.tan(f*Math.PI/360)/Math.tan(.436)};
window.render=t=>{
 // 엄마: 골목 끝에서 걸어 나온다
 const w=cl(t/6.1),mz=-13+eo(w)*10.4*1.0,st=t<6.1?t*7.2:6.1*7.2,go=t<6.1?1:0;mom.position.set(0,Math.abs(Math.sin(st))*.05*go,mz);mom.rotation.z=Math.sin(st)*.035*go;mP.l.position.y=(1120-980)*K+Math.max(0,Math.sin(st))*.11*go;mP.r.position.y=(1120-980)*K+Math.max(0,-Math.sin(st))*.11*go;mP.h.rotation.z=Math.sin(st+.6)*.04*go+Math.sin(t*2)*.012;
 const sw=sg(t,6.5,6.72),up=sg(t,6.15,6.5);mP.a.rotation.z=Math.sin(st)*.05*go+io(up)*.34-back(sw)*.62*(sw>0)+(sw>=1?.0:0);
 // 덩치들: 엄마가 지나가면 차례로 착착
 suits.forEach((q,i)=>{const a=sg(t,1.5+((-1.6-q.z)>-1?(13-(-q.z))*.0:0)+Math.max(0,(q.z+13)/12)*2.6,0),t0=1.7+Math.max(0,(q.z+13.4)/12)*2.5,k=sg(t,t0,t0+.32),b=k<=0?0:back(k);q.u.rotation.z=b*1.38;q.u.position.y=(1120-800)*K-.02*b;q.g.position.y=k>0&&k<1?-.02:0});
 mom.renderOrder=2;
 // 주인공: 앞으로 쑥
 const hv=t-8.05,hk=hv<0?0:back(cl(hv/.35));hero.visible=t>8;hero.position.set(1.2,-1.45+hk*1.42,.55);hero.rotation.y=0;const sh=hv>0?Math.sin(t*46)*.012*Math.exp(-hv*1.1):0;hero.position.x+=sh;hP.h.rotation.z=-.1+Math.sin(t*3)*.03;hP.h.scale.set(1,1+(hv>0?.14*Math.exp(-hv*3)*Math.cos(hv*20):0),1);
 // 카메라
 let c;if(t<3.1){const k=io(cl(t/3.1));c=[mx([2.1,4.7,6.4],[-.95,.62,1.9],k),mx([-.6,2.6,-6],[.1,1.25,-8],k),60-k*8,-.16+k*.24]}
 else if(t<6.1){const k=io(cl((t-3.1)/3));c=[mx([-.95,.62,1.9],[.55,.5,-.2],k),mx([.1,1.25,-8],[.02,1.22,-2.9],k),52-k*2,.08-k*.17]}
 else if(t<8){const k=eo(cl((t-6.1)/1.9));c=[mx([.55,.5,-.2],[-.62,.42,-.62],k),mx([.02,1.22,-2.9],[.12,1.28,-2.6],k),50+k*8,-.09+k*.2]}
 else{const k=eo(cl((t-8)/1.0)),d=(t-8);c=[[.35-d*.12,1.12+d*.05,3.3-d*.12],[.32,1.2,-1.5],46,.06-d*.012]}
 const e=t>6.7&&t<7.2?Math.exp(-(t-6.7)*10)*.05:0;setC([c[0][0]+Math.sin(t*90)*e,c[0][1]+Math.cos(t*80)*e,c[0][2]],c[1],c[2],c[3]);
 for(const g of[mom,hero])g.rotation.y=0;
 ln.forEach((m,i)=>{const v=t-6.62-i*.006,k=cl(v/.4);m.visible=v>0&&k<1;if(!m.visible)return;const a=i/16*6.283+rnd(i),r=.5+k*2.2;m.position.set(.5+Math.cos(a)*r,1.35+Math.sin(a)*r,-2.2);m.rotation.z=a;m.scale.set(.5*(1-k)+.05,2.4*(1-k),1)});
 R.render(sc,cam)};
window.DUR=DUR;render(0);window.ready=1;
