// 썸네일: 68번 줄 「이거… 할 만한데?」 고기 산 왕좌 장면을 크게 다시 잡는다. 편.html?s=7&f=썸네일 (&mask=1 이면 인물과 고기 산만, &d=1 이면 공룡까지)
import{X,play,A,PR,set,prop,PI,cast,kit,village,meat,meatHill,pw,at3,headAt,THREE,G,mat,put,toonK}from'../공통.js';
const{bal,tube:tb,flat,add}=toonK,Q=new URLSearchParams(location.search),MK=Q.get('mask');let R,S;
set('밤',g=>{S=g;R=village(g,{n:1});R.boil=1},'night');cast('H','U','W');kit('pl','d');prop('hill',g=>meatHill(g));prop('mt',g=>meat(g));
// 큰 잎 부채
prop('leaf',g=>{const q=G(g);bal(q,'#57c95a',[0,.75,0],[.42,.72,.035],[0,0,0],.016);bal(q,'#8be36a',[-.13,.8,.02],[.2,.5,.03],[0,0,.06],0);tb(q,[[0,-.55,0],[0,.2,.03],[0,1.4,.045]],.032,'#2f8a48',.008);for(let i=0;i<5;i++)for(const s of[-1,1])tb(q,[[0,.3+i*.2,.045],[s*.27,.48+i*.19,.035]],.014,'#2f8a48',0);return g});
prop('rag',g=>{for(const[x,y,q,c]of[[0,0,.13,'#ffffff'],[.1,.05,.1,'#ffffff'],[-.08,.08,.1,'#dff4ff'],[.06,-.1,.1,'#dff4ff'],[-.04,-.17,.08,'#ffffff']])bal(g,c,[x,y,0],[q,q*.85,.06],[0,0,x*4],.012);return g});
// 냅킨
prop('nap',g=>{const s=new THREE.Shape();s.moveTo(-.5,0);s.quadraticCurveTo(0,-.16,.5,0);s.quadraticCurveTo(.42,-.5,0,-.95);s.quadraticCurveTo(-.42,-.5,-.5,0);const e=(k,c,z)=>{const m=new THREE.Mesh(new THREE.ShapeGeometry(s,20),flat(c));m.scale.set(k,k,1);m.position.set(0,(k-1)*.4,z);g.add(m)};e(1.09,'#24104f',0);e(1,'#ffffff',.01);const q=new THREE.Mesh(new THREE.ShapeGeometry(s,20),flat('#ff5f86'));q.scale.set(.82,.82,1);q.position.set(0,-.07,.015);g.add(q);const r=new THREE.Mesh(new THREE.ShapeGeometry(s,20),flat('#ffffff'));r.scale.set(.74,.74,1);r.position.set(0,-.1,.02);g.add(r);return g});
// 풍성한 뒷머리
const mane=(n,c,c2,P)=>prop(n,g=>{P.forEach(([x,y,z,r,k],i)=>bal(g,i%3===2?c2:c,[x,y,z],[r,r*(k||1),r*.8],[0,0,x*.5],.014));return g});
mane('hU','#c7bdf0','#dcd4ff',[[-.4,-.02,-.1,.2,1.3],[.4,-.02,-.1,.2,1.3],[-.47,-.36,-.1,.19,1.5],[.47,-.36,-.1,.19,1.5],[-.44,-.72,-.1,.16,1.6],[.44,-.72,-.1,.16,1.6]]);
mane('hW','#ff8a2e','#ffa552',[...Array(15)].map((_,i)=>{const a=-.5+i/14*(PI+1);return[Math.cos(a)*.46,Math.sin(a)*.36+.02,-.14-.02*(i%2),.17]}).concat([[-.46,-.34,-.14,.18],[.46,-.34,-.14,.18],[-.42,-.58,-.14,.16],[.42,-.58,-.14,.16]]));
const S0=new Map(),big=(a,k)=>{const g=a.g;S0.has(g)||S0.set(g,g.scale.clone());g.scale.copy(S0.get(g)).multiplyScalar(k);g.updateWorldMatrix(true,true)};
const cam=(p,q,f,r)=>()=>({p,q,f,r}),L={s:['#fff3d8',2.7,[-4,6,9]],h:['#e4dcff','#9a86d8',1.7],e:.34,...(MK?{bg:'#ff00ff'}:{})};
const hairAt=(n,a,k,o=[0,0,0])=>{const h=headAt(a.g);PR[n]([h.x+o[0],h.y+o[1],h.z+o[2]],[0,a.g.rotation.y,0],k)};
const sh=(t0,c,f)=>X(68,'밤',c,(v,u,t)=>{R.go(t);R.meat.visible=R.pot.visible=R.pf.visible=R.fire.visible=false;if(MK)S.children.forEach(c=>c.visible=false);f(t)},{amt:.3,l:L});
sh(0,cam([.1,2.3,5.2],[.15,2.88,0],47,.03),t=>{
 PR.hill([.68,-.74,.0],.3,1.42);
 A.H([.62,1.32,.55],-.06,'smug',{rise:-.38,fL:[.2,.3,.5],fR:[.14,-.1,.42],pitch:-.2,lean:-.16,roll:.06,bq:[[.35,-.15],[-.15,1.35]],open:.62,hL:[-.5,.5,.2],gL:'fist',hR:[.36,.05,.0],gR:'flat'});big(A.H,2.1);
 {const p=at3(A.H.g,'L');PR.mt([p.x-.02,p.y+.2,p.z+.12],[0,0,1.25],.85)}
 A.U([-1.98,.42,.7],.6,'firm knee',{rise:-.22,lean:.16,pitch:.16,brow:.45,look:[.35,-.7],open:.75,hL:[-.02,.12,.52],hR:[.34,.3,.42],gL:'fist',gR:'fist'});big(A.U,1.3);hairAt('hU',A.U,1.05,[-.14,.0,-.3]);
 {const a=at3(A.U.g,'L');PR.pl([a.x+.12,a.y+.02,a.z+.12],[.1,0,2.2],1.6)}
 {const a=at3(A.U.g,'R');PR.rag([a.x-.2,a.y+.13,a.z+.28],[0,0,.3],1.25)}
 A.W([2.88,.3,-.1],-.45,'joy',{hL:[-.4,.66,.4],hR:[-.12,.3,.46],gL:'fist',gR:'fist',lean:.05,look:[-.6,.2]});big(A.W,1.28);hairAt('hW',A.W,1.15,[.1,.0,-.3]);
 {const a=at3(A.W.g,'L');PR.leaf([a.x+.12,a.y+.05,a.z-.35],[0,-.2,-.3],1.15)}
 if(!MK||Q.get('d')){PR.d([.95,+(Q.get('dy')||-5.2),+(Q.get('dz')||-6.8)],-.02,+(Q.get('ds')||5.7)).go({t,open:+(Q.get('do')||1),eye:1.2,lean:.1,pitch:+(Q.get('dp')||.7),look:[0,-.9],tail:.6});const n=pw(PR.d,'N',[0,.02,.4]);PR.nap([n[0]+(+Q.get('nx')||.15),n[1]+(+Q.get('ny')||.45),n[2]+1.2],[-.1,-.05,0],5)}else PR.d.g.visible=PR.nap.g.visible=false});
play({noTitle:1,noCap:1});
