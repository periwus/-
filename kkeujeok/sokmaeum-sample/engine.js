// 끄적끄적 막대인간 그림 엔진: 시간 t를 주면 항상 같은 그림이 나온다.
const cv=document.getElementById("c");let ctx=cv.getContext("2d");
const W=1920,H=1080;
const C={ink:'#17171c',white:'#ffffff',navy:'#1b2a52',navy2:'#2a3d70',yellow:'#ffc93c',red:'#e5383b',blue:'#4a6fc4',pale:'#eef1f7',gray:'#b9bdc9'};
let boil=0,sid=0;
const rnd=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const p01=(u,a,b)=>cl((u-a)/(b-a));
const ease=k=>k*k*(3-2*k);
const pop=k=>{k=cl(k);const c=1.9;return k<=0?0:1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const J=(i,amp)=>(rnd(sid*13.7+i*3.13+boil*57.3)-.5)*2*amp;
let HALO=0; // 어두운 배경에서 캐릭터 둘레에 흰 테두리를 두르는 단계
function pen(o){ctx.lineCap='round';ctx.lineJoin='round';
  if(HALO){ctx.fillStyle=ctx.strokeStyle=C.white;if(o.fill)ctx.fill();ctx.lineWidth=(o.w||9)+HALO*2;ctx.stroke();return}
  if(o.fill){ctx.fillStyle=o.fill;ctx.fill()}
  if(o.w!==0){ctx.lineWidth=o.w||9;ctx.strokeStyle=o.ink||C.ink;ctx.stroke()}}
function smooth(pts,closed,o={}){sid++;const a=o.j??1.6;
  const q=pts.map((p,i)=>[p[0]+J(i,a),p[1]+J(i+99,a)]),n=q.length;ctx.beginPath();
  if(closed){const m=(i)=>[(q[i%n][0]+q[(i+1)%n][0])/2,(q[i%n][1]+q[(i+1)%n][1])/2];
    ctx.moveTo(...m(0));for(let i=1;i<=n;i++)ctx.quadraticCurveTo(...q[i%n],...m(i));ctx.closePath()}
  else{ctx.moveTo(...q[0]);for(let i=1;i<n-1;i++)ctx.quadraticCurveTo(...q[i],(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2);ctx.lineTo(...q[n-1])}
  pen(o)}
function poly(pts,closed,o={}){sid++;const a=o.j??1.6;ctx.beginPath();const P=closed?[...pts,pts[0]]:pts;let k=0;
  for(let i=0;i<P.length-1;i++){const[A,B]=[P[i],P[i+1]],n=Math.max(1,Math.round(Math.hypot(B[0]-A[0],B[1]-A[1])/70));
    for(let s=i?1:0;s<=n;s++){const last=closed&&i===P.length-2&&s===n;const id=last?0:k++;
      const x=lerp(A[0],B[0],s/n)+J(id,a),y=lerp(A[1],B[1],s/n)+J(id+99,a);k===1&&s===0&&i===0?ctx.moveTo(x,y):ctx.lineTo(x,y)}}
  if(closed)ctx.closePath();pen(o)}
const rect=(x,y,w,h,o)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],true,o);
function oval(x,y,rx,ry,o={}){const n=16,p=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;p.push([x+Math.cos(a)*rx*1.02,y+Math.sin(a)*ry*1.02])}smooth(p,true,o)}
const dot=(x,y,r,c)=>{if(HALO)return;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=c;ctx.fill()};
function group(x,y,s,r,f){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.scale(s,s);f();ctx.restore()}
function txt(s,x,y,size,o={}){ctx.font=`${o.weight||400} ${size}px "${o.font||'Jua'}"`;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';ctx.lineJoin='round';
  if(o.sw){ctx.lineWidth=o.sw;ctx.strokeStyle=o.stroke||C.ink;ctx.strokeText(s,x,y)}ctx.fillStyle=o.fill||C.ink;ctx.fillText(s,x,y)}
const bg=c=>{ctx.fillStyle=c;ctx.fillRect(-W*3,-H*3,W*7,H*7)};
function cam(z,cx,cy,f){ctx.save();ctx.translate(W/2,H/2);ctx.scale(z,z);ctx.translate(-cx,-cy);f();ctx.restore()}
function heart(x,y,s,o={}){smooth([[0,38],[-22,20],[-42,-4],[-36,-32],[-12,-36],[0,-16],[12,-36],[36,-32],[42,-4],[22,20]].map(p=>[x+p[0]*s,y+p[1]*s]),true,{fill:C.red,w:7,...o})}
function drop(x,y,s,o={}){smooth([[0,-26],[0,-26],[14,2],[10,18],[-10,18],[-14,2]].map(p=>[x+p[0]*s,y+p[1]*s]),true,{fill:'#8fc3ff',w:5,j:.8,...o})}
function burst(x,y,r1,r2,n,o={}){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+.2;poly([[x+Math.cos(a)*r1,y+Math.sin(a)*r1],[x+Math.cos(a)*r2,y+Math.sin(a)*r2]],false,{w:9,...o})}}
// 생각 구름
function cloud(x,y,w,h,o={}){sid++;const n=o.n||11,P=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2-.4;P.push([x+Math.cos(a)*w/2*.86+J(i,2),y+Math.sin(a)*h/2*.84+J(i+50,2)])}
  if(o.to){const[tx,ty]=o.to,a=Math.atan2(ty-y,tx-x),ex=x+Math.cos(a)*w/2,ey=y+Math.sin(a)*h/2*1.08;
    [[.22,17],[.55,12],[.85,7]].forEach(([k,r])=>oval(lerp(ex,tx,k),lerp(ey,ty,k),r*(o.ts||1),r*(o.ts||1),{fill:o.fill||C.white,ink:o.ink,w:6,j:.8}))}
  ctx.beginPath();ctx.moveTo(...P[0]);for(let i=1;i<=n;i++){const A=P[i-1],B=P[i%n],m=[(A[0]+B[0])/2-x,(A[1]+B[1])/2-y],L=Math.hypot(...m),L2=Math.hypot(B[0]-A[0],B[1]-A[1])*.62;
    const c=[x+m[0]+m[0]/L*L2,y+m[1]+m[1]/L*L2];ctx.quadraticCurveTo(...c,...B)}ctx.closePath();pen({fill:o.fill||C.white,ink:o.ink,w:o.w||8})}
// 말풍선
function speech(x,y,w,h,to,o={}){const a=[];const n=22;const ta=Math.atan2((to[1]-y)/h,(to[0]-x)/w);
  for(let i=0;i<=n;i++){const t=ta+.16+(Math.PI*2-.32)*i/n,c=Math.cos(t),s=Math.sin(t);a.push([x+Math.sign(c)*Math.pow(Math.abs(c),.7)*w/2,y+Math.sign(s)*Math.pow(Math.abs(s),.7)*h/2])}
  poly([...a,to],true,{fill:C.white,w:8,j:1,...o})}
function ik(a,t,l1,l2,b){let dx=t[0]-a[0],dy=t[1]-a[1],d=Math.hypot(dx,dy)||1;const D=Math.min(d,l1+l2-.5);dx*=D/d;dy*=D/d;
  const A=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),g=Math.atan2(dy,dx)+b*A;return[a,[a[0]+Math.cos(g)*l1,a[1]+Math.sin(g)*l1],[a[0]+dx,a[1]+dy]]}
const walk=(ph)=>{const s=Math.sin(ph),c=Math.cos(ph);return{fL:[s*44,-Math.max(0,c)*22],fR:[-s*44,-Math.max(0,-c)*22],hL:[-s*38,-140],hR:[s*38,-140],kL:-1,kR:-1,toe:1,eL:1,eR:1}};
const phone=(x,y,r=0,on)=>group(x,y,1,r,()=>{rect(-13,-24,26,48,{fill:on?C.yellow:C.navy2,w:6,j:.6,ink:C.ink})});
function watch(x,y,r,o={}){const ink=o.ink||C.ink,k=r/100;group(x,y,k,o.rot||0,()=>{
  rect(-15,-142+(o.press||0),30,34,{fill:C.yellow,ink,w:9,j:.8});poly([[70,-88],[88,-106]],false,{w:16,ink,j:.6});
  oval(0,0,108,108,{fill:o.rim||C.yellow,ink,w:9,j:1});oval(0,0,84,84,{fill:C.white,ink,w:7,j:1});
  const f=o.frac??1;if(f>0){ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,72,-Math.PI/2,-Math.PI/2+Math.PI*2*f);ctx.closePath();ctx.fillStyle=C.red;ctx.fill()}
  if(!o.label)for(let i=0;i<12;i++){const a=i*Math.PI/6;ctx.beginPath();ctx.moveTo(Math.cos(a)*66,Math.sin(a)*66);ctx.lineTo(Math.cos(a)*76,Math.sin(a)*76);ctx.lineWidth=5;ctx.strokeStyle=C.ink;ctx.stroke()}
  if(o.label)txt(o.label,0,4,o.ls||62,{font:'Black Han Sans',fill:o.lc||C.ink,sw:o.lsw||0,stroke:C.white});
  else{const a=-Math.PI/2+Math.PI*2*f;poly([[0,0],[Math.cos(a)*62,Math.sin(a)*62]],false,{w:9,j:.5});dot(0,0,9,C.ink)}})}
function caption(s){if(!s)return;txt(s,W/2,985,68,{font:'Jua',fill:C.white,sw:18,stroke:C.ink})}
