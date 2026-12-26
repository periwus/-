// 입체 배경 + 평면 인물: 지금 장면의 카메라(cam)를 그대로 따라가는 입체 카메라로 그전 편의 거리와 방을 그린다.
// 인물이 서는 평면(층 1)은 화면 크기가 정확히 맞고, 그 앞뒤로 바닥과 건물이 진짜 깊이를 가진다. 200 = 1미터
import*as E from'/cut3d/e3.js';import{g,cv,cam,S as S2,base,mx,PI}from'./cut.js';
for(const k in E){let has=0;try{has=(0,eval)('typeof '+k)!=='undefined'&&!(k in window)}catch(e){}window[has?k+'_':k]=E[k]}
const{THREE,ep3,light}=E,K=await ep3('',{text:''}),{scene,L}=K,S=K.S,F0=46,FPX=540/Math.tan(F0*PI/360);K.S.scene.traverse(()=>0);K.hero&&(K.hero.visible=false);K.yk.off();K.ck.visible=false;
const SETS={},DEF={
 st_n:{mk:q=>E.snowtown(q,'night'),z:1.5,m:{hc:'#b8b8ff',sc:'#ffe6c0',sun:2.4,env:.45,hemi:.65,key:1.0}},
 st_d:{mk:q=>E.snowtown(q,'day'),z:1.5,m:{}},
 off:{mk:q=>{const o=(E.officeB||window.officeB)(q);o.desk([-1.9,0,-1.9],0);o.desk([1.9,0,-1.9],0);o.desk([0,0,-6.2],0);return o},z:.6,m:{sun:3}}};
/* 그림자만 드리우는 몸 (화면에는 안 보인다) */
const SH=new THREE.MeshBasicMaterial({colorWrite:false,depthWrite:false}),body=[...Array(12)].map(()=>{const q=new THREE.Group(),b=new THREE.Mesh(new THREE.CapsuleGeometry(.25,.8,4,10),SH),h=new THREE.Mesh(new THREE.SphereGeometry(.33,14,10),SH);b.position.y=.5;h.position.y=1.42;h.scale.y=1.2;b.castShadow=h.castShadow=true;q.add(b,h);scene.add(q);return q});
S2.dolls=[];S2.last=[];
window.B3=(n,t,o={})=>{cam.b3=1;const D=DEF[n];if(!SETS[n]){const q=new THREE.Group();scene.add(q);SETS[n]={g:q,r:D.mk(q)}}for(const k in SETS)SETS[k].g.visible=k===n;
 const z=Math.max(.3,cam.z),d=FPX/(200*z),x=cam.x/200+(o.dx||0),y=-cam.y/200,z0=D.z+(o.dz||0),sg=[.30,-.26,.34,-.32][(S2.lastShot||0)%4],MV=S2.mv,ym=n==='off'?.26:.75,ya=ym*Math.tanh(1/ym*(o.yaw??(MV?MV.ya*1.25:sg+.13*Math.sin(t*.9+(o.ph||0)))))*Math.min(1,2.1/z),pi=Math.min(n==='off'?Math.asin(Math.max(-.2,Math.min(.9,(2.25-y)/d))):9,Math.max(-Math.asin(Math.min(.9,Math.max(0,y-.25)/d)),(o.pitch??(MV?MV.pi:.10)))*Math.min(1,1.9/z)),q=[x,y,z0],p=[x+d*Math.sin(ya)*Math.cos(pi),y+d*Math.sin(pi),z0+d*Math.cos(ya)*Math.cos(pi)];
 const m={...D.m,...(o.m||{})};L.freeze(0,[0,4,0],[0,0,0],{sun:m.sun??3.6,env:m.env??.62,hemi:m.hemi??.8,key:m.key??1.3});L.sun.color.set(m.sc||'#ffe2a0');L.hemi.color.set(m.hc||'#f3ecff');L.key.color.set(m.kc||'#fff4ff');light(L,[x,.6,z0-.6],m.d||[2.6,7.5,3.4],m.e||5);
 body.forEach((b,i)=>{const s=S2.last[i];b.visible=!!s;if(s){const u=s[0]/200+(o.dx||0)-x;b.position.set(x+u*Math.cos(ya),0,z0-u*Math.sin(ya));b.scale.setScalar(s[2])}});SETS[n].r?.go?.(t,t,{});
 const c=S.cam;c.position.set(...p);c.up.set(0,1,0);c.fov=F0;c.lookAt(...q);c.rotateZ(n==='off'?.07*Math.tanh(cam.r/.07):cam.r);c.setViewOffset(1920,1080,-cam.sx,-cam.sy,1920,1080);c.updateMatrixWorld();S.R.shadowMap.needsUpdate=true;scene.updateMatrixWorld();S.fx.draw(scene,c,d*(o.foc||1),0,false);
 g.save();g.setTransform(base.k,0,0,base.k,0,0);g.imageSmoothingQuality='high';g.drawImage(S.R.domElement,0,0,1920,1080);g.restore();
 // 입체 자리(미터)를 화면 자리로: 뒤에 서는 사람을 놓을 때
 window.P3=(X,Y,Z)=>{const v=new THREE.Vector3(X,Y,Z),w=v.clone().applyMatrix4(c.matrixWorldInverse),k=FPX/(-w.z)/200;v.project(c);return[(v.x*.5+.5)*1920,(-v.y*.5+.5)*1080,k]}};
