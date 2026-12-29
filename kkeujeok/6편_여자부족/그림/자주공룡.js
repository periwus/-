// 짙은 자주색 공룡: 아주 큰 턱, 짧은 두 팔, 노란 눈, 홀쭉한 배, 머리 위 볏 하나. 앞은 +z, 크기 1 = 키 약 2.3
import * as THREE from 'three';import{G}from'/4편_엄마보스/배경시험/입체부품.js';import{toonK as K}from'./공룡.js';
const{bal,tube,add,flat,INK}=K,PI=Math.PI,cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mx=(a,b,k)=>a+(b-a)*k;
export const PC2={body:'#6d3bb8',dark:'#4c2591',belly:'#d9bdf2',crest:'#ff5f86',claw:'#fff1d2',mouth:'#c93a6a',tongue:'#ff86a0',throat:'#2a0a2c',eye:'#ffd92e'};
export const pdino=to=>{const g=G(to),c=PC2,W=.016,B=G(g,[0,.98,0]),b=G(B);
 // 몸통: 가슴은 크고 배는 홀쭉하다
 bal(b,c.body,[0,.02,-.02],[.27,.34,.3],[0,0,0],W);bal(b,c.body,[0,.34,.12],[.31,.29,.29],[0,0,0],W);bal(b,c.belly,[0,.26,.215],[.235,.27,.215],[0,0,0],0);bal(b,c.belly,[0,-.02,.1],[.19,.26,.195],[0,0,0],0);
 for(const[y,w,z]of[[.14,.15,.405],[.05,.13,.34],[-.04,.11,.29]])tube(b,[[-w,y+.03,z-.05],[0,y-.015,z],[w,y+.03,z-.05]],.0075,'#a583c9',0);
 for(const[y,z,s]of[[.5,-.12,.1],[.3,-.18,.12],[.08,-.29,.12]])bal(b,c.dark,[0,y,z],[s*1.9,.045,.09],[-.7,0,0],0);
 // 꼬리: 마디마다 휜다
 const TS=[];{let q=G(b,[0,-.04,-.2]);for(let i=0;i<10;i++){const r=.225*(1-i/10.6)**.95+.018;bal(q,i%3===2?c.dark:c.body,[0,0,-.1],[r,r,.17],[0,0,0],W);TS.push(q);q=G(q,[0,0,-.2])}}
 // 다리
 const HP=G(g,[0,.98,0]),LG=[-1,1].map(s=>{const l=G(HP,[s*.24,.0,-.02]);bal(l,c.body,[0,-.12,.02],[.17,.3,.23],[-.25,0,0],W);const k=G(l,[0,-.36,.1]);tube(k,[[0,.06,.0],[0,-.18,-.12],[0,-.5,-.02]],u=>.115-.035*Math.sin(u*PI),c.body,W);bal(k,c.dark,[0,-.55,.08],[.15,.07,.22],[0,0,0],W);for(const q of[-1,0,1])add(k,new THREE.ConeGeometry(.035,.12,12),c.claw,[q*.09,-.575,.3],1,[PI/2,0,0],.01);l.k=k;return l});
 // 아주 짧은 팔
 const AR=[-1,1].map(s=>{const a=G(b,[s*.25,.3,.3]);tube(a,[[0,0,0],[s*.05,-.07,.07],[s*.02,-.06,.17]],u=>.055-.014*u,c.body,W*.8);for(const q of[-1,1])add(a,new THREE.ConeGeometry(.018,.07,10),c.claw,[s*.02+q*.025,-.065,.215],1,[PI/2,0,0],.008);return a});
 // 목과 머리
 const N=G(b,[0,.42,.12]);tube(N,[[0,-.12,-.06],[0,.12,.05],[0,.34,.17],[0,.46,.26]],u=>.235-.05*Math.sin(u*PI),c.body,W);tube(N,[[0,-.04,.09],[0,.13,.19],[0,.32,.3]],u=>.165-.03*Math.sin(u*PI),c.belly,0);const LU=bal(N,c.belly,[0,.17,.25],[.14,.12,.13],[0,0,0],W*.8);
 const H=G(N,[0,.5,.26]),h=G(H);bal(h,c.body,[0,.1,0],[.29,.25,.29],[0,0,0],W);const U=G(h);bal(U,c.body,[0,.05,.34],[.245,.155,.37],[0,0,0],W);bal(U,c.body,[0,.13,.18],[.24,.17,.25],[0,0,0],0);
 for(const s of[-1,1]){bal(U,c.dark,[s*.075,.12,.66],[.03,.022,.02],[0,0,0],0);bal(U,c.dark,[s*.12,.2,.38],[.035,.012,.05],[0,s*.2,0],0)}
 // 입천장, 목구멍
 bal(U,c.mouth,[0,.0,.31],[.205,.105,.33],[0,0,0],0);bal(h,c.mouth,[0,-.05,.06],[.2,.18,.13],[0,0,0],0);bal(h,c.throat,[0,-.06,.12],[.13,.115,.11],[0,0,0],0);const UV=G(h,[0,.03,.22]);bal(UV,c.tongue,[0,-.03,0],[.022,.05,.022],[0,0,0],.006);
 const J=G(h,[0,-.05,-.02]);bal(J,c.body,[0,-.1,.33],[.215,.1,.36],[0,0,0],W);bal(J,c.belly,[0,-.135,.33],[.17,.085,.32],[0,0,0],0);bal(J,c.mouth,[0,-.045,.33],[.18,.06,.31],[0,0,0],0);const TG=G(J,[0,-.0,.14]);bal(TG,c.tongue,[0,.0,.16],[.11,.04,.22],[0,0,0],.008);tube(TG,[[0,.04,-.02],[0,.042,.16],[0,.03,.33]],.006,'#d8587c',0);
 const tooth=(p,x,y,z,r,l,u)=>add(p,new THREE.ConeGeometry(r,l,12),c.claw,[x,y,z],1,[u?PI:0,0,0],.008);
 for(let i=0;i<15;i++){const a=(i/14-.5)*2.5,x=Math.sin(a)*.2,z=.34+Math.cos(a)*.31,l=.1+.05*(i%3===1);tooth(U,x,-.045-l*.3,z,.031,l,1)}for(let i=0;i<12;i++){const a=(i/11-.5)*2.3,x=Math.sin(a)*.17,z=.33+Math.cos(a)*.285,l=.085+.035*(i%2);tooth(J,x,.0,z,.027,l,0)}
 // 볏 하나
 tube(h,[[0,.24,.1],[0,.42,.04],[0,.54,-.1],[0,.57,-.27]],u=>.085*(1-u)**.7+.012,c.crest,W);
 // 눈
 const slit=flat('#24104f'),EY=[-1,1].map(s=>{const e=G(h,[s*.195,.245,.2]);e.rotation.set(-.16,s*.42,0);e.scale.setScalar(1.18);const w=bal(e,c.eye,[0,0,0],[.088,.088,.045],[0,0,0],.012);w.m.material=flat(c.eye);const i=G(e,[0,0,.034]),p=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),slit);i.add(p);const hl=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),flat('#ffffff'));i.add(hl);hl.position.set(-.024,.032,.016);const l=G(e);bal(l,c.body,[0,0,.004],[.1,.1,.058],[0,0,0],0);const arc=(f)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.066,.012,8,24,PI),slit);m.rotation.z=f?0:PI;m.position.set(0,f?-.03:.03,.06);e.add(m);return m};const br=bal(h,c.dark,[s*.185,.34,.2],[.125,.045,.09],[.1,s*.45,0],W*.7);const T=bal(e,'#8fe0ff',[0,-.1,.04],[.03,.045,.022],[0,0,0],.008);T.m.material=flat('#9fe4ff');return{e,w,i,p,hl,l,cl:arc(0),hp:arc(1),br,T}});
 g.go=(p={})=>{if(p.low)p={lean:1.2*p.low,rise:-.38*p.low,...p,pitch:(p.pitch||0)-.12*p.low};const t=p.t||0,w=p.walk,s1=w===undefined?0:Math.sin(w),k=p.wk??1,op=cl(p.open||0,0,1.25),so=p.soft||0,ey=p.eye??1,l=p.look||[0,0],br=.012*Math.sin(t*2.6);
  B.position.set(0,.98+(p.rise||0)+(w===undefined?0:.045*Math.abs(Math.cos(w))*k),0);HP.position.copy(B.position);HP.rotation.set(0,p.twist||0,0);B.rotation.set(p.lean||0,p.twist||0,(p.roll||0)+(w===undefined?0:.05*s1*k));const q=p.sq||0;b.scale.set(1+q*.4+br,1-q*.6,1+q*.4+br);
  LG.forEach((L,i)=>{const s=i?1:-1,a=s*s1*k;L.scale.y=(.98+Math.min(0,p.rise||0))/.98;L.rotation.set((p.leg?.[i]??-a*.6),0,0);L.k.rotation.x=(p.shin?.[i]??Math.max(0,s*Math.cos(w||PI/2))*.6*(w===undefined?0:k));L.position.y=w===undefined?0:Math.max(0,s*Math.cos(w))*.06*k});
  AR.forEach((A,i)=>{const s=i?1:-1,r=(i?p.armR:p.armL)||0;A.rotation.set(-r*2.0+.12*Math.sin(t*5+i)*(1-r),0,s*r*.5);A.scale.setScalar((1+.25*r)*(1+((p.armS||1)-1)*Math.min(1,r)))});
  TS.forEach((j,i)=>{j.rotation.y=(p.tail||0)*.16*(.5+i*.11)+(p.wag??.05)*Math.sin(t*2.2-i*.55);j.rotation.x=(p.tailUp||0)*.13+(i?0:.12)});
  N.rotation.set((p.neck||0)-(p.lean||0)*.22,(p.yaw||0)*.45,0);H.rotation.set((p.pitch||0)-(p.lean||0)*.62-op*.28,(p.yaw||0)*.55,p.tilt||0);H.scale.setScalar(p.head||1);J.rotation.x=op*.78;U.rotation.x=-op*.16;TG.rotation.x=-(p.tongue||0)*.4-op*.12;UV.rotation.x=.2*Math.sin(t*9);UV.visible=op>.2;
  LU.visible=p.lump!==0;LU.scale.setScalar(1);LU.position.y=p.lumpY??.17;const ls=p.lumpS??1;LU.scale.set(.14*ls,.12*ls,.13*ls);
  EY.forEach((e,i)=>{const s=i?1:-1,sh=ey<.15;e.w.visible=e.i.visible=!sh;e.l.visible=sh;e.cl.visible=sh&&ey>=0;e.hp.visible=ey<0;const y=cl(ey,.15,1.2);e.w.scale.set(.088*(1+.12*so),.088*y*(1+.12*so),.045);e.i.position.set(l[0]*.032-s*.004,l[1]*.03,.034);e.p.scale.set(mx(.02,.05,so),mx(.062,.058,so)*Math.min(1,y),.012);e.hl.scale.set(mx(.012,.022,so),mx(.014,.024,so),.008);e.br.rotation.z=s*mx(.42,-.28,so)*1;e.br.position.y=.34+.03*so+(p.brow||0);e.T.visible=!!p.tear;if(p.tear){const z=((t*.6+i*.5)%1);e.T.position.y=-.09-.2*z;e.T.scale.setScalar(1);e.T.scale.set(.03*p.tear,.045*p.tear,.022)}})};
 g.go();return Object.assign(g,{h,H,N,b,B,J,U,TS,EY,AR})};
/* 공룡 몸의 한 점(세상 좌표). part: h 머리, J 아래턱, U 위턱, b 몸통 */
export const pw=(d,part='h',o=[0,0,0])=>{const g=d.r||d;g.updateWorldMatrix(true,true);return(typeof part==='number'?g.TS[part]:g[part]).localToWorld(new THREE.Vector3(...o)).toArray()};
