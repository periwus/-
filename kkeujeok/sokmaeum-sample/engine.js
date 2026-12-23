// 끄적끄적 막대인간 그림 엔진: 시간 t를 주면 항상 같은 그림이 나온다.
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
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
function pen(o){ctx.lineCap='round';ctx.lineJoin='round';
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
const dot=(x,y,r,c)=>{ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=c;ctx.fill()};
function group(x,y,s,r,f){ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.scale(s,s);f();ctx.restore()}
function txt(s,x,y,size,o={}){ctx.font=`${o.weight||400} ${size}px "${o.font||'Jua'}"`;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';ctx.lineJoin='round';
  if(o.sw){ctx.lineWidth=o.sw;ctx.strokeStyle=o.stroke||C.ink;ctx.strokeText(s,x,y)}ctx.fillStyle=o.fill||C.ink;ctx.fillText(s,x,y)}
const bg=c=>{ctx.fillStyle=c;ctx.fillRect(-W,-H,W*3,H*3)};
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
function face(o,ink){const f={brow:0,browH:0,look:[0,0],mouth:'flat',blink:false,...o},[lx,ly]=f.look;
  for(const s of[-1,1]){const ex=s*23+lx,ey=-2+ly;
    if(f.blink)smooth([[ex-9,ey],[ex,ey+4],[ex+9,ey]],false,{w:6,ink,j:.4});else dot(ex,ey,f.eye||7.5,ink);
    const by=-27-f.browH+ly*.6,k=f.brow*9;poly([[ex-s*13,by+k],[ex+s*13,by-k]],false,{w:7,ink,j:.6})}
  const mx=lx*1.1,my=27+ly*.7;
  ({flat:()=>poly([[mx-13,my],[mx+13,my]],false,{w:6,ink,j:.6}),
    smile:()=>smooth([[mx-18,my-5],[mx-8,my+6],[mx+8,my+6],[mx+18,my-5]],false,{w:6,ink,j:.5}),
    frown:()=>smooth([[mx-16,my+7],[mx-7,my-3],[mx+7,my-3],[mx+16,my+7]],false,{w:6,ink,j:.5}),
    wavy:()=>smooth([[mx-20,my],[mx-12,my-6],[mx-3,my+6],[mx+6,my-6],[mx+14,my+5],[mx+20,my]],false,{w:6,ink,j:.4}),
    o:()=>oval(mx,my+2,8,10,{fill:ink,w:4,ink,j:.4}),
    talk:()=>oval(mx,my+1,11,4+7*Math.abs(Math.sin(boil*2.1)),{fill:C.red,w:5,ink,j:.4})})[f.mouth]()}
const R=66;
function fig(o){const ink=o.ink||C.ink,hip=o.hip||[0,-130],lean=o.lean||0,sh=o.sh||[hip[0]+lean,hip[1]-108],al=o.al||66,ll=68;
  const hd=[sh[0]+(o.head?.[0]||0)+lean*.25,sh[1]-80+(o.head?.[1]||0)];
  group(o.x,o.y,o.s||1,o.rot||0,()=>{if(o.flip)ctx.scale(-1,1);
    const L=ik(hip,o.fL||[-30,0],ll,ll,o.kL??-1),Rg=ik(hip,o.fR||[30,0],ll,ll,o.kR??-1);
    const A=ik(sh,o.hL||[-44,-140],al,al,o.eL??1),B=ik(sh,o.hR||[44,-140],o.alR||al,o.alR||al,o.eR??-1);
    const arm=a=>{if(o.halo)smooth([a[1],a[1],a[2],a[2]],false,{w:21,ink:o.halo,j:0});smooth([a[0],a[0],a[1],a[2],a[2]],false,{w:11,ink,j:1})};
    const leg=(a,d)=>{smooth([a[0],a[0],a[1],a[2],a[2]],false,{w:11,ink,j:1});if(!o.noFeet)poly([a[2],[a[2][0]+15*d,a[2][1]]],false,{w:11,ink,j:.5})};
    if(o.armsBehind){arm(A);arm(B)}else if(!o.armsFront&&!o.back)arm(A);
    if(!o.noLegs){leg(L,o.toe||-1);leg(Rg,o.toe||1)}
    if(o.pants){for(const pass of[[44,ink],[30,o.pants]])for(const a of[L,Rg]){ctx.beginPath();ctx.moveTo(a[0][0],a[0][1]);ctx.quadraticCurveTo(a[1][0],a[1][1],a[2][0],a[2][1]-16);ctx.lineCap='butt';ctx.lineJoin='round';ctx.lineWidth=pass[0];ctx.strokeStyle=pass[1];ctx.stroke()}
      smooth([[-40,-148],[-20,-152],[20,-152],[40,-148],[46,-112],[34,-86],[0,-84],[-34,-86],[-46,-112]],true,{fill:o.pants,ink,w:7,j:1});o.onPants?.()}
    poly([[hip[0],hip[1]-(o.pants?22:0)],sh,[sh[0],sh[1]-12]],false,{w:12,ink,j:1});
    if(o.tie){poly([[sh[0]-8,sh[1]+2],[sh[0]+8,sh[1]+2],[sh[0]+13,sh[1]+56],[sh[0],sh[1]+72],[sh[0]-13,sh[1]+56]],true,{fill:C.red,ink,w:6,j:.7})}
    if(o.apron)poly([[sh[0]-20,sh[1]+22],[sh[0]+20,sh[1]+22],[hip[0]+40,hip[1]+38],[hip[0]-40,hip[1]+38]],true,{fill:C.white,ink,w:7,j:1});
    if(o.scarf){const sw=Math.sin((o.t||0)*3)*6+(o.wind||0);poly([[sh[0]+12,sh[1]-6],[sh[0]+36,sh[1]-8],[sh[0]+50+sw,sh[1]+56],[sh[0]+22+sw,sh[1]+62]],true,{fill:C.yellow,ink,w:7,j:1})}
    group(hd[0],hd[1],1,o.tilt||0,()=>{
      if(o.hair==='perm')for(let i=0;i<9;i++){const a=Math.PI*(.93+i*1.14/8);oval(Math.cos(a)*62,Math.sin(a)*60-2,25,25,{fill:C.ink,ink:C.ink,w:4,j:1})}
      oval(0,0,R,R,{fill:o.skin||C.white,ink,w:10,j:1.2});
      if(!o.back)face(o.face,C.ink);
      if(o.hair==='perm')for(let i=0;i<5;i++){const a=Math.PI*(1.22+i*.56/4);oval(Math.cos(a)*62,Math.sin(a)*62,18,15,{fill:C.ink,ink:C.ink,w:4,j:1})}
      if(o.hair==='boss'){for(const s of[-1,1])smooth([[s*66,-16],[s*72,2],[s*62,20],[s*56,2]],true,{fill:C.ink,ink:o.hairInk||ink,w:5,j:.7});for(let i=0;i<3;i++)smooth([[-30+i*8,-62+i*2],[-6+i*10,-88+i*3],[34+i*4,-66+i*8]],false,{w:5,ink,j:.8})}});
    if(o.scarf)smooth([[-38,-14],[-20,-20],[20,-20],[38,-14],[40,2],[22,12],[-22,12],[-40,2]].map(p=>[sh[0]+p[0],sh[1]-6+p[1]]),true,{fill:C.yellow,ink,w:7,j:1});
    if(!o.armsBehind){if(o.armsFront||o.back)arm(A);arm(B)}
    o.onTop?.({L:A[2],R:B[2],sh,hd});
  })}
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
