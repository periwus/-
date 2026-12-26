// 관절 인형(컷아웃) 틀: 각진 조각 + 큰 단색 면 + 딱 떨어지는 그늘 한 단계 + 짙은 남색 테두리
export const INK='#2a2040',cv=document.getElementById('c'),PI=Math.PI;export let g=cv.getContext('2d');
export const use=c=>{const o=g;g=c;return o};
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mx=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
export const io=k=>(k=cl(k),k*k*(3-2*k)),eo=k=>1-(1-cl(k))**3,ei=k=>cl(k)**3,back=(k,s=1.9)=>(k=cl(k),1+(s+1)*(k-1)**3+s*(k-1)**2),spr=(v,f=14,d=6)=>v<=0?0:1-Math.exp(-v*d)*Math.cos(v*f);
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},sg=(t,a,b)=>cl((t-a)/(b-a));
export const mul=(h,m)=>{const n=parseInt(h.slice(1),16),f=(s,k)=>Math.round(cl(((n>>s)&255)*k,0,255));return`rgb(${f(16,m[0])},${f(8,m[1])},${f(0,m[2])})`};
export const S={lw:4.2,sh:'rgb(176,166,218)',light:[-.62,-.78]};
// 모서리를 살짝 굴린 다각형
export const poly=(p,r=5)=>{const q=new Path2D(),n=p.length;for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n],R=b[2]??r,la=Math.hypot(a[0]-b[0],a[1]-b[1])||1,lc=Math.hypot(c[0]-b[0],c[1]-b[1])||1,ka=Math.min(.49,R/la),kc=Math.min(.49,R/lc),s=[b[0]+(a[0]-b[0])*ka,b[1]+(a[1]-b[1])*ka],e=[b[0]+(c[0]-b[0])*kc,b[1]+(c[1]-b[1])*kc];i?q.lineTo(...s):q.moveTo(...s);q.quadraticCurveTo(b[0],b[1],...e)}q.closePath();return q};
export const line=(p,w=2.4,c=INK,sm)=>{g.beginPath();g.moveTo(...p[0]);if(sm){for(let i=1;i<p.length-1;i++)g.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);g.lineTo(...p.at(-1))}else for(const q of p.slice(1))g.lineTo(...q);g.lineWidth=w;g.strokeStyle=c;g.lineCap=g.lineJoin='round';g.stroke()};
export const ell=(x,y,a,b=a,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
export const at=(x,y,r,s,f)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==undefined)Array.isArray(s)?g.scale(...s):g.scale(s,s);f();g.restore()};
export const stroke=(p,w=S.lw,c=INK)=>{g.lineWidth=w;g.strokeStyle=c;g.lineJoin='round';g.lineCap='round';g.stroke(p)};
// 채우기: 단색 → 무늬 → 그늘(빛 반대쪽만, 딱 떨어지게)
export const fill=(p,c,d=10,deco)=>{g.fillStyle=c;g.fill(p);if(!d&&!deco)return;g.save();g.clip(p);deco?.();if(d){const m=g.getTransform(),D=m.a*m.d-m.b*m.c||1,k=Math.sqrt(Math.abs(D))*d,X=S.light[0]*k,Y=S.light[1]*k,q=new Path2D();q.rect(-5000,-5000,10000,10000);q.addPath(p,new DOMMatrix().translate((m.d*X-m.c*Y)/D,(m.a*Y-m.b*X)/D));g.globalCompositeOperation='multiply';g.fillStyle=S.sh;g.fill(q,'evenodd')}g.restore()};
export const cel=(p,c,d,deco,w=S.lw)=>{fill(p,c,d,deco);if(w)stroke(p,w)};
// 팔다리 조각: 두 관절 사이. 꼴은 [자리 0~1, 위쪽 너비, 아래쪽 너비]
export const seg=(a,b,pf,c,deco,d)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,A=Math.atan2(b[1]-a[1],b[0]-a[0]);return{a,A,L,c,deco,d:d??Math.max(...pf.map(q=>q[1]+(q[2]??q[1])))*.42,p:poly([...pf.map(([t,u])=>[t*L,-u]),...[...pf].reverse().map(([t,u,v])=>[t*L,v??u])],7)}};
export const chain=(Q,w=S.lw)=>{for(const q of Q)at(...q.a,q.A,1,()=>stroke(q.p,w*2));for(const q of Q)at(...q.a,q.A,1,()=>fill(q.p,q.c,q.d,q.deco&&(()=>q.deco(q.L))))};
export const ik=(a,b,l1,l2,s=1)=>{let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const D=cl(d,Math.abs(l1-l2)+1,l1+l2-.5),A=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),q=Math.atan2(dy,dx)+s*A;return[a[0]+Math.cos(q)*l1,a[1]+Math.sin(q)*l1]};
/* ---------- 손: 손목이 (0,0), 손끝이 +x ---------- */
export const hand=(k,c,s=1)=>{g.save();g.scale(s,s);const W=S.lw/Math.sqrt(s);
  if(k==='open'){const F=[[.42,30],[.14,35],[-.14,34],[-.42,28]].map(([a,l],i)=>seg([15,(i-1.5)*-5.4],[15+Math.cos(a)*l*.8,(i-1.5)*-5.4+Math.sin(a)*-l*.8],[[0,3.6],[.8,3.3],[1,2.2]],c,null,2.4));chain([seg([0,0],[20,0],[[0,7],[.7,11],[1,10]],c),...F,seg([6,7],[17,20],[[0,4.4],[1,3]],c,null,2.4)],W*.8)}
  else if(k==='pinky'){chain([seg([0,0],[23,0],[[0,8],[.35,12],[1,10]],c),seg([18,-8],[43,-15],[[0,3.8],[.8,3.4],[1,2.4]],c,null,2.6)],W*.8);for(const y of[-2,4])line([[13,y],[22,y+.5]],1.6)}
  else{cel(poly([[-2,-8],[9,-13],[23,-11],[28,-2],[25,10],[11,13],[-2,8]],5),c,7,null,W);for(const y of[-5,0,5])line([[17,y],[25.5,y+.4]],1.7);line([[6,8],[13,4],[17,8]],1.7)}
  g.restore()};
/* ---------- 머리 ---------- 목이 (0,0). 앞은 +x. look: 얼굴이 도는 만큼 */
/* 눈동자: 색(S.ic)과 반짝임이 있다 */
const lite=(h,k)=>{const n=parseInt(h.slice(1),16),f=q=>Math.round(((n>>q)&255)+(255-((n>>q)&255))*k);return`rgb(${f(16)},${f(8)},${f(0)})`};
export const iris=(x,y,a,b)=>{const c=S.ic||'#a8622e',E=(q,w,r,h,k)=>{g.fillStyle=k;g.fill(ell(x+q*a,y+w*b,r*a,h*b))};E(0,0,1,1,S.ic2||'#33223c');g.save();g.clip(ell(x,y,a*.9,b*.92));E(0,.68,.98,.6,c);E(0,1.02,.7,.36,lite(c,.3));g.restore();E(-.32,-.38,.37,.31,'#fff');E(.42,.3,.2,.14,'#fff')};
export const eye=(x,y,f,w=1)=>{if(f.shut){line([[x-4.4*w,y],[x,y+(f.shut>0?2.6:-2.6)],[x+4.4*w,y]],2.2,INK,1);return}const ex=f.ex||0,ey=f.ey||0,B=S.eb||1;if(f.wide){const a=6.2*w*f.wide,b=6.6*w*f.wide,m=q=>Math.sign(q)*Math.min(Math.abs(q),a*.36);cel(ell(x,y,a,b),'#fff',0,null,2);iris(x+m(ex),y+m(ey),3.7*w*Math.min(1.25,f.wide),4.5*w*Math.min(1.25,f.wide))}else{const a=3.8*w*B,b=5.5*w*B,q=f.sq||0;if(q>.05){g.save();g.beginPath();g.rect(x+ex-a*1.5,y+ey-b+b*q*1.25,a*3,b*3);g.clip();iris(x+ex,y+ey,a,b);g.restore();line([[x+ex-a*1.15,y+ey-b+b*q*1.25],[x+ex+a*1.15,y+ey-b+b*q*1.25]],2.8,INK)}else iris(x+ex,y+ey,a,b)}};
export const mouth=(x,y,f,w=1)=>{const o=f.open||0;if(o>.06){g.fillStyle='#6a2438';const p=poly([[x-7*w,y-1.5],[x+7*w,y-1.5],[x+5*w,y+3+13*o*w],[x-5*w,y+3+13*o*w]],4);g.fill(p);stroke(p,2.2)}else if(f.m==='wave')line([[x-8*w,y],[x-4*w,y-3],[x,y+2.5],[x+4*w,y-3],[x+8*w,y+1]],2.3);else if(f.m==='grit'){const p=poly([[x-9*w,y-4],[x+9*w,y-5],[x+8*w,y+5],[x-8*w,y+5]],2);cel(p,'#fff',0,null,2.2);line([[x-8*w,y],[x+8*w,y]],1.5);for(const q of[-4,0,4])line([[x+q*w,y-4],[x+q*w,y+5]],1.3)}else line([[x-6*w,y+(f.sm||0)*-2],[x,y+(f.sm||0)*3],[x+6*w,y+(f.sm||0)*-2]],2.3,INK,1)};
/* ---------- 인형: 옆 얼굴 반쯤 (오른쪽을 본다, dir=-1이면 뒤집음) ---------- */
export function doll(sp,o){S.dolls?.push([o.x,o.y+(o.hy||0)*0,(o.s||1)*(sp.T/100)**.5]);const{T,sw,ua,fa,th,sn}=sp,t=o.t||0,br=Math.sin(t*(o.bf||3.2)+(sp.ph||0))*(o.br??1);
  g.save();g.translate(o.x,o.y);if(o.rot){g.translate(0,-(o.pv??150));g.rotate(o.rot);g.translate(0,o.pv??150)}g.scale((o.dir||1)*(o.s||1)*(o.sx||1),(o.s||1)*(o.sy||1));
  const H=[o.hx||0,-(th+sn)*.97-sp.ft+(o.hy||0)],a=o.lean||0,ca=Math.cos(a),sa=Math.sin(a),B=(x,y)=>[H[0]+x*ca-y*sa,H[1]+x*sa+y*ca],bT=T+br*1.6;
  const sN=B(-sw*.46,-bT+sp.sd),sF=B(sw*.52,-bT+sp.sd+2),kn=o.kn||1;
  const leg=(f,hx,far)=>{const h=B(hx,-4),an=[f[0],f[1]-sp.ft],k=ik(h,an,th,sn,-kn);sp.leg(h,k,an,far);at(f[0],f[1]-sp.ft,f[2]||0,1,()=>sp.shoe(far))};
  const arm=(h,s,e,k,far)=>{const E=e||ik(s,h,ua,fa,o['b'+(far?'F':'N')]??1),A=Math.atan2(h[1]-E[1],h[0]-E[0]);if(k!=='none')at(...h,A+(o['w'+(far?'F':'N')]||0),1,()=>hand(k||'fist',sp.sk,sp.hs||1));sp.arm(s,E,h,far)};
  sp.back?.(B,o,bT);
  if(o.armFirst&&o.hN)arm(o.hN,sN,o.eN,o.kN,false);
  if(o.hF)arm(o.hF,sF,o.eF,o.kF,true);
  leg(o.fF||[16,0],7,true);leg(o.fN||[-14,0],-7,false);
  if(o.farFront&&o.hF)arm(o.hF,sF,o.eF,o.kF,true);
  g.save();g.translate(...H);g.rotate(a);sp.torso(o,bT);g.restore();
  const nk=B(o.nx||4,-bT+2);g.save();g.translate(...nk);g.rotate(a*.35+(o.hr||0));sp.head(o.f||{},o,t);g.restore();
  g.save();g.translate(...nk);sp.neck?.(o,t);g.restore();
  if(o.hN&&!o.late&&!o.armFirst)arm(o.hN,sN,o.eN,o.kN,false);
  const M=g.getTransform();o.late=o.late&&!o.armFirst&&(()=>{g.save();g.setTransform(M);arm(o.hN,sN,o.eN,o.kN,false);g.restore()});g.restore();return o}
/* ---------- 카메라와 층 ---------- 가까울수록 p가 크다 */
export const cam={x:0,y:-260,z:1,r:0,sx:0,sy:0};
export const layer=(p,f)=>{const z=1+(cam.z-1)*p;g.save();g.translate(960+cam.sx*p,540+cam.sy*p);g.rotate(cam.r);g.scale(z,z);if(cam.ya){const k=cl(1-p,-.9,.92)*900/z;g.translate(k*Math.sin(cam.ya),-k*.45*Math.sin((cam.pi||0)-.1))}g.translate(-cam.x*p,-cam.y*p-(1-p)*-260);f(z);g.restore()};
// 흐린 층: 다른 종이에 그린 뒤 옆으로 끌거나 뿌옇게 (흐릴 것이라 반 크기로 그려도 표가 안 난다)
export const base={k:1};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},F1=[mk(1920,1080),mk(1920,1080)],F2=[mk(960,540),mk(960,540)],FG=new Map([...F1,...F2].map(c=>[c,c.getContext('2d')]));
// 벽을 비스듬히 본 모양: 가까운 쪽은 크게, 먼 쪽은 작게. 땅 높이는 그대로 둔다
const warp=(R,b)=>{const q=R.width/1920,gy=cl(540+cam.sy+(0-cam.y)*cam.z,500,1080),k=.42*Math.tan(cam.ya),a=Math.abs(k),w=12;let src=R;if(b){const G=FG.get(F1[1]);G.setTransform(1,0,0,1,0,0);G.globalCompositeOperation='copy';G.filter=`blur(${b}px)`;G.drawImage(R,0,0);G.filter='none';G.globalCompositeOperation='source-over';src=F1[1];g.filter='none'}
 g.imageSmoothingEnabled=true;for(let x=0;x<1920;x+=w){const s=1+a+k*((x+w/2)/960-1);g.setTransform(1,0,0,s,0,gy*(1-s));g.drawImage(src,x*q,0,w*q,1080*q,x,0,w,1080)}g.setTransform(1,0,0,1,0,0)};
export const soft=(f,{blur=0,smear=0,ang=0}={})=>{const wp=!base.in&&!cam.b3&&!S.nw&&Math.abs(cam.ya||0)>.03;if((!blur&&!smear&&!wp)||base.in)return f();const half=blur>=2.6||smear>30,[off,off2]=half?F2:F1,q=half?.5:1,og=FG.get(off),o=use(og),k0=base.k;base.k=q;base.in=1;og.setTransform(1,0,0,1,0,0);og.globalAlpha=1;og.globalCompositeOperation='source-over';og.filter='none';og.clearRect(0,0,1920,1080);const M=o.getTransform();og.setTransform(M.a*q,M.b*q,M.c*q,M.d*q,M.e*q,M.f*q);f();use(o);base.k=k0;base.in=0;g.save();g.setTransform(1,0,0,1,0,0);let R=off;if(smear){let A=off,B=off2;for(let i=0,w=smear*q/2;i<8;i++,w/=2){const G=FG.get(B);G.setTransform(1,0,0,1,0,0);G.globalCompositeOperation='copy';G.globalAlpha=1;G.drawImage(A,Math.cos(ang)*w/2,Math.sin(ang)*w/2);G.globalCompositeOperation='source-over';G.globalAlpha=.5;G.drawImage(A,-Math.cos(ang)*w/2,-Math.sin(ang)*w/2);G.globalAlpha=1;[A,B]=[B,A]}R=A}else if(half){const G=FG.get(off2);G.setTransform(1,0,0,1,0,0);G.globalCompositeOperation='copy';G.filter=`blur(${blur*q}px)`;G.drawImage(off,0,0);G.filter='none';G.globalCompositeOperation='source-over';R=off2}else if(blur)g.filter=`blur(${blur}px)`;if(wp)warp(R,blur&&!half&&!smear?blur:0);else g.drawImage(R,0,0,1920,1080);g.filter='none';g.restore()};
/* ---------- 작은 효과 ---------- */
export const bits=(v,x,y,n,o={})=>{if(v<0||v>(o.life||1.4))return;for(let i=0;i<n;i++){const a=(o.a0??-PI)+(o.aw??PI)*rnd(i+(o.seed||0)),sp=(o.sp||700)*(.35+.9*rnd(i+50)),X=x+Math.cos(a)*sp*v,Y=Math.min(o.floor??1e9,y+Math.sin(a)*sp*v+(o.gr??1500)*v*v/2),s=(o.s||16)*(.4+rnd(i+90))*(1-cl((v-(o.life||1.4)*.7)/((o.life||1.4)*.3)));if(s<=0)continue;at(X,Y,rnd(i+7)*6+v*(rnd(i+9)-.5)*22,s,()=>{const p=poly([[-1,-.4],[.1,-.9],[1,-.1],[.4,.8],[-.7,.6]],.1);g.fillStyle=(o.c||['#fff'])[i%(o.c||[1]).length];g.fill(p);if(o.ink)stroke(p,3/s)})}};
export const puff=(v,x,y,n,o={})=>{const L=o.life||.9;if(v<0||v>L)return;const P=[];for(let i=0;i<n;i++){const u=v/(L*(.55+.45*rnd(i+61))),a=(i+rnd(i+13))/n*(o.aw??PI)+(o.a0??-PI),d=(o.d||190)*eo(v/L)*(.35+.75*rnd(i+3)),r=(o.r||44)*(.55+.7*rnd(i))*(u<.15?.4+u*4:1-((u-.15)/.85)**2);if(u>=1||r<(o.r||44)*.2)continue;P.push([x+Math.cos(a)*d,y+Math.sin(a)*d*(o.fl||.45)-r*.3,r])}const E=P.map(q=>ell(q[0],q[1],q[2],q[2]*.84));E.forEach(p=>stroke(p,6.5));E.forEach((p,i)=>fill(p,o.c||'#f6efe4',P[i][2]*.35))};
export const rays=(x,y,r0,r1,n,o={})=>{g.save();g.translate(x,y);for(let i=0;i<n;i++){const a=(i+rnd(i+(o.seed||0))*.7)/n*(o.aw||6.283)+(o.a0||0),R=r1*(.7+.5*rnd(i+20+(o.seed||0))),w=(o.w||.018)*(.5+rnd(i+5));g.beginPath();g.moveTo(Math.cos(a-w)*R,Math.sin(a-w)*R);g.lineTo(Math.cos(a)*r0*(.8+.5*rnd(i+33)),Math.sin(a)*r0*(.8+.5*rnd(i+33)));g.lineTo(Math.cos(a+w)*R,Math.sin(a+w)*R);g.fillStyle=o.c||'#fff';g.fill()}g.restore()};
export const arcs=(x,y,r,t,n=3,c='#fff')=>{for(let i=0;i<n;i++)for(const s of[-1,1]){const R=r+i*13+3*Math.sin(t*50+i);g.beginPath();g.arc(x,y,R,s>0?-.45:PI-.45,s>0?.45:PI+.45);g.lineWidth=4-i;g.strokeStyle=c;g.lineCap='round';g.stroke()}};
export const text=(s,x,y,z,{font='Jua',c='#fff',sk=INK,w=16,r=0,al='center'}={})=>{g.save();g.translate(x,y);g.rotate(r);g.font=`400 ${z}px "${font}"`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='round';g.lineWidth=w;g.strokeStyle=sk;if(w)g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore()};
