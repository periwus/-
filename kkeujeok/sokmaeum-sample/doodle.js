// 끄적이: 달걀 머리 + 머리카락 세 가닥 + 굵은 눈썹 + 올 풀린 노란 목도리
const INK='#141414',YEL='#ffd21a',WHT='#ffffff';
let sd=1;const rr=n=>{const x=Math.sin(n*91.7+sd*37.3)*43758.5453;return x-Math.floor(x)};
const ns=(t)=>{const i=Math.floor(t),f=t-i,k=f*f*(3-2*f);return(rr(i)*(1-k)+rr(i+1)*k)*2-1};
function spline(P,closed){const o=[],n=P.length,g=i=>closed?P[(i+n)%n]:P[Math.max(0,Math.min(n-1,i))];
  for(let i=0;i<(closed?n:n-1);i++){const[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],m=Math.max(2,Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/3));
    for(let j=0;j<m;j++){const t=j/m,f=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3);o.push([f(0),f(1)])}}
  if(!closed)o.push(P[n-1]);return o}
// 펜 선: 살짝 떨리고 굵기가 조금씩 변한다
function ink(P,w=6,o={}){sd++;const a=o.amp??1.7;let q=spline(P,o.closed),L=q.length;
  q=q.map((p,i)=>{const e=o.closed?Math.min(1,i/10,(L-i)/10):1,t=i*3/34;return[p[0]+ns(t)*a*e,p[1]+ns(t+50)*a*e]});
  if(typeof HALO!=='undefined'&&HALO){ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=ctx.fillStyle=WHT;if(o.fill)ctx.fill();ctx.lineWidth=w+HALO*2;ctx.stroke();return}
  if(o.fill){ctx.beginPath();q.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=o.fill;ctx.fill()}
  if(!w)return;if(o.closed)q.push(q[0],q[1]);ctx.strokeStyle=o.color||INK;ctx.lineCap='round';
  for(let i=1;i<q.length;i++){ctx.beginPath();ctx.moveTo(...q[i-1]);ctx.lineTo(...q[i]);ctx.lineWidth=w*(1+.2*ns(i*3/46+90));ctx.stroke()}}
const at=(x,y,s,r,f)=>{ctx.save();ctx.translate(x,y);ctx.rotate(r||0);ctx.scale(s,s);f();ctx.restore()};
const dotI=(x,y,r)=>{ctx.beginPath();ctx.ellipse(x,y,r*1.02,r*1.12,.2,0,7);ctx.fillStyle=INK;ctx.fill()};
const egg=(a=76,b=93,k=.1)=>[...Array(14)].map((_,i)=>{const t=i/14*Math.PI*2-1.9;return[Math.cos(t)*a*(1+k*Math.sin(t)),Math.sin(t)*b]});
const HAIR={up:[[-7,-24,-31],[1,3,-46],[9,28,-28]],spike:[[-9,-26,-52],[0,0,-66],[9,26,-52]],droop:[[-7,-34,-8],[1,20,-26],[9,40,-2]],bounce:[[-7,-34,-26],[1,-8,-48],[9,22,-38]]};
function hair(kind,m=1){for(const[x,dx,dy]of HAIR[kind]){const c=kind==='spike'?0:1;ink([[x*m,-90],[(x+dx*.35)*m,-90+dy*(.62+.2*c)],[(x+dx)*m,-90+dy*(kind==='droop'?.55:1)]],5.5,{amp:.8})}}
const brow=(x,y,len,ang,arc=0)=>at(x,y,1,ang,()=>ink([[-len/2,0],[0,-arc],[len/2,0]],13,{amp:.9}));
const EX={
 calm(){brow(-29,-32,36,-.05,4);brow(29,-32,36,.05,4);dotI(-27,-4,5.5);dotI(27,-4,5.5);ink([[-15,31],[0,36],[15,31]],5.5)},
 smug(){brow(-30,-22,40,.2,0);brow(27,-45,38,-.16,9);for(const x of[-22,34]){ink([[x-15,-7],[x,-9],[x+15,-7]],5.5,{amp:.6});dotI(x+4,-1,5)}ink([[-14,35],[8,37],[28,30],[37,19]],6);ink([[33,14],[41,20]],5,{amp:.4})},
 shocked(){brow(-27,-52,34,-.14,8);brow(27,-52,34,.14,8);dotI(-29,-14,4.8);dotI(29,-14,4.8);ink([[0,14],[17,26],[18,48],[0,62],[-18,48],[-17,26]],6,{closed:1,fill:INK});
  for(const[a,r1,r2]of[[-2.55,118,146],[-2.2,122,152],[-.94,122,152],[-.59,118,146]])ink([[Math.cos(a)*r1,Math.sin(a)*r1],[Math.cos(a)*r2,Math.sin(a)*r2]],6)},
 crying(){brow(-31,-34,38,-.42,2);brow(31,-34,38,.42,2);for(const m of[-1,1]){ink([[m*17,-8],[m*30,-1],[m*44,-9]],6,{amp:.6});
   ink([[m*24,4],[m*22,30],[m*27,62],[m*38,76],[m*51,64],[m*47,30],[m*40,3]],4.5,{fill:WHT});ink([[m*33,22],[m*35,48]],3.5,{amp:.6})}
  ink([[-21,56],[-16,36],[0,28],[16,36],[21,56],[9,50],[0,55],[-9,50]],5.5,{closed:1,fill:INK,amp:.8});for(const m of[-1,1])ink([[m*98,20],[m*108,33],[m*101,42],[m*92,34],[m*98,20]],4.5,{fill:WHT,amp:.5})},
 laughing(){brow(-31,-42,36,-.12,9);brow(31,-42,36,.12,9);for(const m of[-1,1])ink([[m*30-14,0],[m*30-6,-11],[m*30,-14],[m*30+6,-11],[m*30+14,0]],6.5,{amp:.6});
  ink([[-34,18],[0,22],[34,18],[27,46],[0,62],[-27,46]],6,{closed:1,fill:INK});ink([[-15,52],[-7,44],[0,48],[8,44],[15,52],[0,59]],0,{closed:1,fill:WHT,amp:.4});
  for(const m of[-1,1]){ink([[m*100,-22],[m*112,-6],[m*106,12]],5);ink([[m*118,-30],[m*134,-6],[m*125,20]],5)}},
 sleepy(){brow(-30,-28,36,-.24,-1);brow(30,-25,36,.24,-1);for(const m of[-1,1]){ink([[m*29-15,-3],[m*29,1],[m*29+15,-3]],6,{amp:.6});ink([[m*29-9,10],[m*29,13],[m*29+9,10]],3.5,{amp:.5})}
  ink([[-3,30],[7,34],[6,43],[-4,44],[-10,36]],5,{closed:1,fill:INK,amp:.6});ink([[6,41],[9,54],[15,60],[19,52],[13,43]],4,{fill:WHT,amp:.5});}};
// 털목도리 끈: 가운데 선을 따라 뜨개 무늬, 끝은 올이 풀림
function ribbon(C,w,o={}){const q=spline(C),L=q.length,N=i=>{const a=q[Math.max(0,i-3)],b=q[Math.min(L-1,i+3)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[-(b[1]-a[1])/d,(b[0]-a[0])/d]};
  const side=(m,k=1)=>{const r=[];for(let i=0;i<L;i+=9){const n=N(i);r.push([q[i][0]+n[0]*w*k*m,q[i][1]+n[1]*w*k*m])}const n=N(L-1);r.push([q[L-1][0]+n[0]*w*k*m,q[L-1][1]+n[1]*w*k*m]);return r};
  const e=q[L-1],n=N(L-1),t=[n[1],-n[0]];
  if(o.fray)for(let i=0;i<8;i++){const k=(i/7*2-1)*.9,b=[e[0]+n[0]*w*k,e[1]+n[1]*w*k],len=[34,22,40,27,44,20,36,29][i],sw=(rr(i+300)-.5)*18+k*8;
    const S=[[b[0]-t[0]*5,b[1]-t[1]*5],[b[0]+t[0]*len*.5+n[0]*sw*-.4,b[1]+t[1]*len*.5+n[1]*sw*-.4],[b[0]+t[0]*len+n[0]*sw,b[1]+t[1]*len+n[1]*sw]];const keep=sd;ink(S,11,{amp:.5});sd=keep;ink(S,5.2,{amp:.5,color:YEL})}
  const A=side(1),B=side(-1);ctx.beginPath();[...A,...B.reverse()].forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fillStyle=YEL;ctx.fill();B.reverse();
  for(let i=8;i<L-4;i+=6){const m=N(i),d=[m[1],-m[0]];for(const c of[-.5,.5]){const x=q[i][0]+m[0]*w*c,y=q[i][1]+m[1]*w*c,h=w*.3;ink([[x-m[0]*h-d[0]*4,y-m[1]*h-d[1]*4],[x+d[0]*3,y+d[1]*3],[x+m[0]*h-d[0]*4,y+m[1]*h-d[1]*4]],2.3,{amp:.3})}}
  ink(A,6,{amp:1.2});ink(B,6,{amp:1.2});ink([[e[0]+n[0]*w,e[1]+n[1]*w],[e[0]+t[0]*3,e[1]+t[1]*3],[e[0]-n[0]*w,e[1]-n[1]*w]],6,{amp:.8});if(o.cap){const f=q[0],g=N(0);ink([[f[0]+g[0]*w,f[1]+g[1]*w],[f[0]-g[0]*w,f[1]-g[1]*w]],6,{amp:.6})}}
function band(w,h,y,tilt=0){at(0,y,1,tilt,()=>{const P=[[-w,-h*.35],[-w*.55,h*.12-h*.5],[0,-h*.3],[w*.55,h*.12-h*.5],[w,-h*.35],[w+7,h*.2],[w*.6,h*.72],[0,h*.9],[-w*.6,h*.72],[-w-7,h*.2]];ink(P,6,{closed:1,fill:YEL,amp:1.2});
  for(let i=0;i<13;i++){const k=(i/12*2-1)*.88,x=k*w,yy=h*.24*(1-k*k)+h*.06;ink([[x-5,yy-6],[x+1,yy+5],[x+6,yy-6]],2.3,{amp:.3})}})}
function headShape(kind,m){hair(kind,m);ink(egg(),6.5,{closed:1,fill:WHT,amp:2})}
function bust(x,y,s,name,o={}){at(x,y,s,0,()=>{
  ribbon(o.tail||[[30,112],[44,150],[38,196],[46,238]],21,{fray:1});band(60,34,112);band(66,32,92,-.04);
  at(0,o.dy||0,1,o.tilt||0,()=>{headShape(o.hair||'up',1);EX[name]()});ink([[-60,80],[-64,88]],0);band(64,30,95,.03)})}
function body(view){const m=view==='back'?-1:1;at(0,0,1,0,()=>{
  if(view==='side'){ // 왼쪽을 보는 옆모습
    ink([[4,-196],[7,-100],[9,2],[-16,6]],6.5);ink([[2,-196],[-7,-100],[-11,4],[-38,8]],6.5);ink([[0,-388],[5,-300],[2,-194]],6.5);
    ink([[2,-352],[-20,-294],[-34,-228]],6.5);
    at(4,-500,1,.02,()=>{for(const[x,dx,dy]of[[-9,20,-34],[0,34,-42],[9,42,-22]])ink([[x,-90],[x+dx*.3,-90+dy*.8],[x+dx,-90+dy]],5.5,{amp:.8});
      ink(egg(72,93,.1).map(([x,y])=>[x+(y>10&&x<0?-5:0),y]),6.5,{closed:1,fill:WHT,amp:2});brow(-40,-32,32,.06,4);dotI(-46,-4,5.5);ink([[-60,33],[-48,37],[-37,32]],5.5,{amp:.8})});
    at(4,-396,1,0,()=>{ribbon([[22,10],[44,54],[38,112],[48,172],[42,226]],21,{fray:1});band(50,34,14,-.05);band(54,32,-8,.06)});return}
  ink([[0,-196],[-20,-100],[-27,2],[-52,6]],6.5);ink([[0,-196],[21,-100],[27,2],[52,6]],6.5);ink([[0,-388],[2,-290],[0,-194]],6.5);
  {const l=view==='back'?1.62:1,r=view==='back'?1:1.62;ink([[0,-352],[-44*l,-304],[-56*l,-232]],6.5);ink([[0,-352],[44*r,-304],[56*r,-232]],6.5)}
  if(view==='back')ribbon([[-30,-386],[-46,-336],[-38,-276],[-48,-220],[-40,-168]],21,{fray:1});
  at(0,-500,1,0,()=>{headShape('up',m);if(view==='front')EX.calm()});
  if(view==='front')at(0,-396,1,0,()=>{ribbon([[26,12],[42,60],[34,120],[44,176],[36,228]],21,{fray:1})});
  at(0,-396,1,0,()=>{band(58,34,14,view==='back'?-.05:.04);band(64,32,-7,view==='back'?.05:-.04)})})}
