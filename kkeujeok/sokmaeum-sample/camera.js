// 카메라: 장면마다 샷 목록을 두고, 빠른 이동에는 잔상을 넣는다.
// 샷 {a:시작, f:[x,y,배율,기울기], t:끝 위치, mv:이동 시간, whip:앞 샷에서 휙 이동, k:원근(+올려다보기 -내려다보기)}
const snap=k=>k>=1?1:1-Math.pow(2,-9*cl(k)),io=k=>{k=cl(k);return k<.5?8*k**4:1-Math.pow(-2*k+2,4)/2};
const mix=(a,b,k)=>a.map((v,i)=>i===2?Math.exp(lerp(Math.log(a[2]),Math.log(b[2]),k)):lerp(v,b[i],k));
function shotAt(s,u){let i=0;while(i<s.shots.length-1&&u>=s.shots[i+1].a-1e-6)i++;return i}
function shotCam(s,i,u){const h=s.shots[i],v=u-h.a,c=h.t?mix(h.f,h.t,h.lin?ease(p01(v,0,h.mv)):snap(v/(h.mv||.35))):[...h.f];c[2]*=1+(h.drift??.045)*v;return c}
function camAt(s,u){const i=shotAt(s,u),h=s.shots[i];let c=shotCam(s,i,u),k=h.k||0;
  if(h.whip&&i){const w=.24,q=(u-h.a)/w;if(q<1){const p=shotCam(s,i-1,h.a);c=mix(p,c,io(q));k=lerp(s.shots[i-1].k||0,k,io(q))}}
  if(s.in){const q=p01(u,0,.2);c[0]-=s.in[0]*Math.pow(1-q,3)/c[2];c[1]-=s.in[1]*Math.pow(1-q,3)/c[2]}
  if(s.out){const q=p01(u,s.d-.14,s.d);c[0]+=s.out[0]*q**3/c[2];c[1]+=s.out[1]*q**3/c[2]}
  c[0]+=(Math.sin(u*2.3+i)*7+Math.sin(u*5.1)*3)/c[2];c[1]+=(Math.cos(u*2.9+i)*5)/c[2];c[3]+=Math.sin(u*1.9+i)*.005;
  for(const[t,amp]of s.hits||[]){const v=u-t;if(v>=0&&v<.45){const e=amp*Math.exp(-v*9);c[0]+=Math.sin(v*95)*e/c[2];c[1]+=Math.cos(v*83)*e/c[2];c[3]+=Math.sin(v*70)*e*.0006}}
  c.push(k);return c}
const out=document.getElementById('o'),octx=out.getContext('2d'),wctx=ctx;
function present(k,alpha){octx.globalAlpha=alpha;if(Math.abs(k)<.01)octx.drawImage(cv,0,0);
  else for(let y=0;y<H;y+=3){const f=k>0?y/H:1-y/H,z=1+Math.abs(k)*f,w=W/z;octx.drawImage(cv,(W-w)/2,y,w,3,0,y,W,3.6)}octx.globalAlpha=1}
window.render=t=>{boil=Math.floor(t*7)%4;let i=S.findIndex(s=>t<s.t+s.d-1e-6);if(i<0)i=S.length-1;const s=S[i],u=t-s.t;
  const c1=camAt(s,u),lo=Math.max(s.shots[shotAt(s,u)].a,u-.022),c0=camAt(s,lo);
  const speed=Math.hypot(c1[0]-c0[0],c1[1]-c0[1])*c1[2]+Math.abs(Math.log(c1[2]/c0[2]))*700+Math.abs(c1[3]-c0[3])*700,n=speed<34?1:Math.round(cl(speed/8,4,20));
  for(let j=0;j<n;j++){const q=n>1?j/(n-1):1,c=mix(c0,c1,q);ctx=wctx;sid=0;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;
    ctx.save();ctx.translate(W/2,H/2);ctx.rotate(c[3]);ctx.scale(c[2],c[2]);ctx.translate(-c[0],-c[1]);s.draw(u);ctx.restore();present(c[4],1/(j+1))}
  ctx=octx;ctx.setTransform(1,0,0,1,0,0);sid=9000;s.hud?.(u);caption(s.cap?.(u));ctx=wctx};
