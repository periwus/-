// 입체 만화 그림 도구: 만화 명암, 검은 테두리, 달걀 머리 캐릭터
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
export const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const grad=new THREE.DataTexture(new Uint8Array([150,205,255]),3,1,THREE.RedFormat);grad.needsUpdate=true;
// 가장자리 빛: 왼쪽은 하늘색, 오른쪽은 분홍색
export const rim={k:{value:1},a:{value:new THREE.Color('#19e6ff')},b:{value:new THREE.Color('#ff4fd8')}};
export const toon=(c,o={})=>{const m=new THREE.MeshToonMaterial({color:c,gradientMap:grad,...o});m.onBeforeCompile=s=>{s.uniforms.rk=rim.k;s.uniforms.ra=rim.a;s.uniforms.rb=rim.b;
  s.fragmentShader='uniform float rk;uniform vec3 ra,rb;\n'+s.fragmentShader.replace('#include <opaque_fragment>','float rf=1.-max(dot(normal,normalize(vViewPosition)),0.);float rw=smoothstep(.62,.86,rf)*smoothstep(.15,.6,abs(normal.x));outgoingLight=mix(outgoingLight,normal.x<0.?ra:rb,rw*rk*.7);\n#include <opaque_fragment>')};return m};
export const flat=(c,o={})=>new THREE.MeshLambertMaterial({color:c,...o});
export const inkMat=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{t:{value:.0032}},vertexShader:'uniform float t;void main(){vec4 m=modelViewMatrix*vec4(position,1.);m.xyz+=normalize(normalMatrix*normal)*t*-m.z;gl_Position=projectionMatrix*m;}',fragmentShader:'void main(){gl_FragColor=vec4(.075,.03,.2,1.);}'});
export function mesh(g,m,o={}){const a=new THREE.Mesh(g,m);a.castShadow=o.shadow!==false;a.receiveShadow=true;if(o.ink!==false){a.ink=new THREE.Mesh(g,inkMat);a.add(a.ink)}if(o.p)a.position.set(...o.p);if(o.r)a.rotation.set(...o.r);if(o.s)a.scale.set(...o.s);o.to?.add(a);return a}
export const box=(w,h,d,m,o={})=>mesh(new RoundedBoxGeometry(w,h,d,3,Math.min(o.rad??.02,w/2.01,h/2.01,d/2.01)),m,o);
export function tex(w,h,draw,o={}){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;if(o.rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(...o.rep)}t.redraw=()=>{draw(g,w,h);t.needsUpdate=true};return t}
// 곡선을 따라 둥근 띠를 만든다 (a:옆 두께, b:앞뒤 두께, taper:양 끝을 둥글게)
export function sweep(P,a,b=a,o={}){const c=new THREE.CatmullRomCurve3(P),n=o.n||20,m=o.m||12,side=o.side||V(0,1,0),pos=[],nor=[],uv=[],idx=[];
  for(let i=0;i<=n;i++){const t=i/n,p=c.getPoint(t),T=c.getTangent(t),N=side.clone().addScaledVector(T,-side.dot(T)).normalize(),B=T.clone().cross(N);
    let k=1;if(o.taper!==false){const q=Math.abs(2*t-1);k=Math.sqrt(Math.max(0,1-q**(o.pow||10)))}if(o.point)k*=1-.75*t;
    for(let j=0;j<=m;j++){const f=j/m*Math.PI*2,x=Math.cos(f),y=Math.sin(f);const v=p.clone().addScaledVector(N,x*a*k).addScaledVector(B,y*b*k);pos.push(v.x,v.y,v.z);
      const w=N.clone().multiplyScalar(x/a).addScaledVector(B,y/b).normalize();if(k<.05)w.copy(T).multiplyScalar(t<.5?-1:1);nor.push(w.x,w.y,w.z);uv.push(j/m,t)}}
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){const q=i*(m+1)+j,r=q+m+1;idx.push(q,q+1,r,q+1,r+1,r)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g}
const dyn=(to,m,o)=>{const a=mesh(new THREE.BufferGeometry(),m,o);a.frustumCulled=false;if(a.ink)a.ink.frustumCulled=false;to.add(a);a.set=g=>{a.geometry.dispose();a.geometry=g;if(a.ink)a.ink.geometry=g};return a};
const HW=.36,HH=.45,EG=.14;
const egg=(k=1,th=Math.PI)=>{const g=new THREE.SphereGeometry(1,44,32,0,Math.PI*2,0,th),p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i),r=HW*(1-EG*y)*k;p.setXYZ(i,p.getX(i)*r,y*HH*k,p.getZ(i)*r)}g.computeVertexNormals();return g};
const cap=(k,h,s)=>{const rim=[],W=96,H=28,g=new THREE.SphereGeometry(1,W,H,0,Math.PI*2,0,3),p=g.attributes.position,pt=(f,t)=>{const y=Math.cos(t),r=HW*(1-EG*y)*k*Math.sin(t);return[-Math.cos(f)*r,y*HH*k,Math.sin(f)*r]};
  for(let i=0;i<=W;i++){const f=i/W*Math.PI*2;let lo=0,hi=Math.PI;for(let n=0;n<24;n++){const m=(lo+hi)/2,q=pt(f,m);q[1]>h+q[2]*s?lo=m:hi=m}if(i%6===0)rim.push(V(...pt(f,lo)));for(let j=0;j<=H;j++)p.setXYZ(j*(W+1)+i,...pt(f,lo*j/H))}g.computeVertexNormals();g.rim=rim;return g};
const hairCap=(F,m,...a)=>{const g=cap(...a);mesh(g,m,{to:F});mesh(sweep(g.rim,.012,.012,{taper:false,n:96}),m,{to:F,ink:false,shadow:false})};
const on=(x,y,off=0)=>{const v=y/HH,r=HW*(1-EG*v)*Math.sqrt(Math.max(0,1-v*v))+off;return V(x,y,Math.sqrt(Math.max(.0001,r*r-x*x)))};
const BLACK=new THREE.MeshToonMaterial({color:'#17131f',gradientMap:grad});
const knit=tex(64,64,(g)=>{g.fillStyle='#fff200';g.fillRect(0,0,64,64);g.strokeStyle='#ff9d00';g.lineWidth=6;g.lineCap='round';for(const x of[0,32])for(const y of[0,32]){g.beginPath();g.moveTo(x+5,y+6);g.lineTo(x+16,y+22);g.lineTo(x+27,y+6);g.stroke()}},{rep:[1,1]});
const knitM=(u,v)=>{const t=knit.clone();t.repeat.set(u,v);t.needsUpdate=true;return toon('#ffffff',{map:t})};
function ik(a,t,l,pole){const d=t.clone().sub(a),L=Math.min(d.length(),2*l-.002),u=d.clone().normalize(),h=Math.sqrt(Math.max(0,l*l-L*L/4)),p=pole.clone().addScaledVector(u,-pole.dot(u)).normalize();return[a,a.clone().addScaledVector(u,L/2).addScaledVector(p,h),a.clone().addScaledVector(u,L)]}
export function person(o){
  const G=new THREE.Group(),stand=o.stand,hipY=o.stand?.66:.5,neck=hipY+.5;G.position.set(...o.p);G.rotation.y=o.face||0;
  const top=toon(o.top),pants=toon(o.pants||'#3b3f4a'),skin=toon('#ffffff'),B=new THREE.Group();G.add(B);B.position.y=hipY;
  const prof=[[.001,.5],[.1,.495],[.17,.46],[.205,.38],[.215,.2],[.235,.03],[.225,-.04],[.12,-.07],[.001,-.075]].reverse().map(p=>new THREE.Vector2(...p));
  mesh(new THREE.LatheGeometry(prof,36),top,{to:B,s:[1.08,1,.86]});
  if(o.suit){const s=[[.1,.497],[.172,.462],[.208,.38],[.218,.24]].reverse().map(p=>new THREE.Vector2(p[0]+.006,p[1]));mesh(new THREE.LatheGeometry(s,14,-.42,.84),toon('#ffffff',{side:THREE.DoubleSide}),{to:B,s:[1.08,1,.86],ink:false});
    dyn(B,toon(o.tie||'#c9353b')).set(sweep([V(0,.44,.185),V(0,.33,.2),V(0,.2,.205)],.036,.014,{side:V(1,0,0),pow:4}));
    for(const s of[-1,1])dyn(B,top).set(sweep([V(s*.075,.47,.12),V(s*.1,.36,.185),V(s*.035,.2,.205)],.036,.014,{side:V(1,0,0),pow:5}));
    for(const y of[.14,.05])mesh(new THREE.SphereGeometry(.014,10,8),BLACK,{to:B,p:[0,y,.198],ink:false})}
  if(o.stripe)for(const y of[.1,.2,.3])mesh(new THREE.TorusGeometry(.219,.012,8,40),BLACK,{to:B,p:[0,y,0],r:[Math.PI/2,0,0],s:[1.08,.86,1],ink:false});
  const H=new THREE.Group();H.position.y=.47;B.add(H);const F=new THREE.Group();F.position.y=.43;H.add(F);H.rotation.order='YXZ';mesh(egg(),skin,{to:F});
  if(o.hair==='three'){for(const[x,dx,h]of[[-.03,-.13,.13],[0,.015,.2],[.03,.13,.12]])F.add(dyn(F,BLACK,{ink:false})),F.children.at(-1).set(sweep([V(x,.42,0),V(x+dx*.35,.42+h*.7,.01),V(x+dx,.42+h,.02)],.013,.013,{side:V(0,0,1)}))}
  if(o.hair==='comb'){for(let i=0;i<5;i++){const z=-.12+i*.055,a=dyn(F,BLACK,{ink:false});a.set(sweep([V(-.24,.29,z),V(-.1,.42+i*.004,z+.015),V(.08,.43,z+.03),V(.25,.28,z+.02)],.013,.02,{side:V(0,1,0)}))}
    for(const s of[-1,1])mesh(new THREE.SphereGeometry(1,20,14),toon('#4a4d57'),{to:F,p:[s*.345,-.02,-.09],s:[.04,.16,.14]})}
  if(o.hair==='bob'){hairCap(F,toon(o.hc),1.07,.03,.75);for(const s of[-1,1])mesh(new THREE.SphereGeometry(1,20,14),toon(o.hc),{to:F,p:[s*.32,-.1,-.1],s:[.1,.27,.2]})}
  if(o.hair==='short')hairCap(F,toon(o.hc),1.05,.12,.6);
  const eyes=[-1,1].map(()=>mesh(new THREE.SphereGeometry(1,28,20),BLACK,{to:F,ink:false,shadow:false})),lids=[-1,1].map(()=>dyn(F,BLACK,{ink:false,shadow:false})),brows=[-1,1].map(()=>dyn(F,BLACK,{ink:false,shadow:false})),mouth=dyn(F,BLACK,{ink:false,shadow:false}),hole=mesh(new THREE.SphereGeometry(1,20,14),BLACK,{to:F,ink:false,shadow:false});
  let mus;if(o.mus){mus=dyn(F,BLACK,{ink:false});mus.set(sweep([on(-.13,-.115,.012),on(-.06,-.065,.022),on(0,-.085,.024),on(.06,-.065,.022),on(.13,-.115,.012)],.026,.016,{pow:4}))}
  const arms=[-1,1].map(()=>dyn(B,top)),hands=[-1,1].map(()=>{const h=new THREE.Group();mesh(new THREE.SphereGeometry(.068,20,16),skin,{to:h,s:[1,.85,1.1]});mesh(new THREE.SphereGeometry(.028,12,10),skin,{to:h,p:[.05,.02,.045]});B.add(h);return h}),legs=[-1,1].map(()=>dyn(G,pants)),shoes=[-1,1].map(()=>mesh(new THREE.SphereGeometry(1,20,14),BLACK,{to:G,s:[.075,.055,.12]}));
  let S;if(o.scarf){S={b1:mesh(new THREE.TorusGeometry(.17,.072,16,48),knitM(22,3),{to:B,p:[0,.47,0],r:[Math.PI/2+.08,.05,0],s:[1.08,.95,1]}),b2:mesh(new THREE.TorusGeometry(.19,.066,16,48),knitM(24,3),{to:B,p:[0,.415,.012],r:[Math.PI/2+.16,-.08,0],s:[1.08,.95,1]}),tail:dyn(B,knitM(4,9)),fr:[...Array(7)].map(()=>dyn(B,toon('#fff200')))}}
  G.H=H;G.B=B;G.F=F;
  G.pose=p=>{const f={brow:0,browH:0,look:[0,0],mouth:'flat',blink:0,yaw:0,pitch:0,roll:0,lean:0,twist:0,t:0,...p};
    B.rotation.set(f.lean,f.twist,0);H.rotation.set(f.pitch,f.yaw,f.roll);
    [-1,1].forEach((s,i)=>{const x=s*.115+f.look[0]*.03,y=.03+f.look[1]*.03;eyes[i].visible=!f.blink;lids[i].visible=!!f.blink;eyes[i].position.copy(on(x,y,.002));eyes[i].scale.set(.027,.034,.014);if(f.blink)lids[i].set(sweep([on(x-.045,y+.006,.006),on(x,y-.012,.008),on(x+.045,y+.006,.006)],.01,.01));
      const bx=s*.125+f.look[0]*.014,by=.145+f.browH*.05,k=f.brow*.045*s;brows[i].set(sweep([on(bx-.075,by-k,.012),on(bx,by+(f.brow>.5?0:.018),.02),on(bx+.075,by+k,.012)],.029,.018,{pow:6,n:30,m:20}))});
    const mx=f.look[0]*.018,my=-.17+(o.mus?-.035:0),line=P=>{mouth.visible=true;hole.visible=false;mouth.set(sweep(P.map(([x,y])=>on(mx+x,my+y,.006)),.0115,.01,{n:28}))},open=(w,h)=>{mouth.visible=false;hole.visible=true;hole.position.copy(on(mx,my,-.004));hole.scale.set(w,h,.02);hole.rotation.x=.25};
    ({flat:()=>line([[-.06,0],[0,0],[.06,0]]),smile:()=>line([[-.08,.02],[0,-.02],[.08,.02]]),smirk:()=>line([[-.05,-.01],[.02,-.012],[.09,.035]]),frown:()=>line([[-.07,-.025],[0,.012],[.07,-.025]]),wavy:()=>line([[-.09,0],[-.055,.02],[-.015,-.018],[.025,.02],[.06,-.016],[.09,.005]]),o:()=>open(.045,.06),talk:()=>open(.055,.018+.032*Math.abs(Math.sin(f.t*19)))})[f.mouth]();
    [-1,1].forEach((s,i)=>{const tgt=(i?f.hR:f.hL)||[s*.3,.02,.12],a=ik(V(s*.185,.385,0),V(...tgt),.27,V(s*.9,-.5,-.35));arms[i].set(sweep([V(s*.12,.4,0),a[0],a[1],a[2]],.066,.066,{side:V(0,0,1),n:22}));hands[i].position.copy(a[2]);hands[i].scale.x=-s;
      if(stand){const a=[V(s*.1,.66,0),V(s*.115,.36,.01),V(s*.12,.07,0)];legs[i].set(sweep(a,.088,.088,{side:V(0,0,1),n:14}));shoes[i].position.set(s*.125,.05,.05)}
      else{legs[i].set(sweep([V(s*.1,.5,0),V(s*.12,.5,.24),V(s*.12,.42,.36),V(s*.12,.09,.36)],.088,.088,{side:V(1,0,0),n:20}));shoes[i].position.set(s*.12,.05,.42)}});
    if(S){const w=Math.sin(f.t*3.2)*.015,T=(f.tail||[[.1,.42,.17],[.15,.3,.235],[.13,.12,.245],[.16,-.05,.25]]).map((q,i)=>V(q[0]+w*i*.5,q[1],q[2])),side=f.tailSide?V(...f.tailSide):V(1,0,0);S.tail.set(sweep(T,.075,.028,{side,n:26,pow:30}));
      const e=T.at(-1),d=e.clone().sub(T.at(-2)).normalize();S.fr.forEach((r,i)=>{const k=(i/6*2-1),b=e.clone().addScaledVector(side,k*.062).addScaledVector(d,-.012),L=[.1,.07,.12,.08,.13,.07,.1][i];r.set(sweep([b,b.clone().addScaledVector(d,L*.5).addScaledVector(side,Math.sin(i*2.3)*.014),b.clone().addScaledVector(d,L).addScaledVector(side,k*.03+Math.sin(i*4.1)*.016)],.0105,.0105,{side,n:6,m:8}))})}};
  G.pose({});return G}
