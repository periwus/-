// 손 새 그림: 손가락 넷 + 엄지를 하나씩 따로 그린다. 손목이 (0,0), 손끝이 +x, 엄지는 +y 쪽
// 모양: open 편 손(보), fist 주먹(바위), two 가위, rest 힘 뺀 손, up 엄지, flat 받치는 손, grip 쥔 손(mid 에 물건을 그린다)
import{g,INK,PI,S,poly,line,at,fill,stroke}from'/cut3d/cut.js';
// 휘는 손가락 하나: 자리, 뻗는 각, 길이, 굽는 정도, 두께 [뿌리, 끝]
const fg=(x,y,a,l,b=0,r=[5.3,4.9],rd)=>{const n=9,L=[],R=[];let X=x,Y=y,A=a-b*.15;const q=l/n;for(let i=0;i<=n;i++){const u=i/n,w=r[0]+(r[1]-r[0])*u+.45*Math.sin(u*PI*2.1);L.push([X+Math.sin(A)*w,Y-Math.cos(A)*w]);R.push([X-Math.sin(A)*w,Y+Math.cos(A)*w]);if(i<n){A+=b/n;X+=Math.cos(A)*q;Y+=Math.sin(A)*q}}const p=new Path2D();p.moveTo(...L[0]);for(const v of L.slice(1))p.lineTo(...v);p.arc(X,Y,r[1],A-PI/2,A+PI/2);for(const v of R.reverse())p.lineTo(...v);if(rd)p.arc(x,y,r[0],a+PI/2,a+PI*1.5);p.closePath();return{p,tip:[X,Y,A]}};
// 붙은 손가락 묶음: 바깥 테두리를 먼저 한 번에 두르고, 사이는 가는 선으로만 나눈다
export function hand5(k,c,s=1,mid,o={}){g.save();g.scale(s,s);const W=Math.min(3.7,Math.max(2.3,S.lw/s*.88)),t=W*.6,
  many=(L,d=3)=>{for(const p of L)stroke(p,W*2);for(const p of L)fill(p,c,d)},
  // 접힌 손가락은 하나씩 포개되 겹친 자리에 짧은 금만 남긴다
  roll=(L,d=3)=>{for(const p of L)stroke(p,W*2);for(const p of L){stroke(p,t*2);fill(p,c,d)}},
  body=(P,r=8,d=6)=>{const p=poly(P,r);return[()=>stroke(p,W*2),()=>fill(p,c,d)]};
 if(k==='open'||k==='flat'){const f=k==='flat',q=f?.42:1,F=[[-10.6,-.36,21.5],[-3.7,-.11,26.5],[3.4,.10,26],[10,.33,21.5]].map(([y,a,l])=>fg(19,y,a*q,l+6,f?-.12:a*.3,[5.9,5.2]).p),T=fg(4,8,f?.45:.92,28,f?-.2:-.5,[7.4,5.5],1).p,[a,b]=body([[-5,-8.5],[4,-13.5],[19,-16.5],[27,-12],[28,10],[20,16],[6,15],[-5,8.5]]);
  a();stroke(T,W*2);(f?roll:many)(F);fill(T,c,3.4);b();
  line([[8,10.5],[13,4],[13.5,-4]],t,INK,1);line([[21,-8],[18.5,-1.5],[20,5.5]],t*.8,INK,1)}
 else if(k==='rest'){const F=[[-8.6,.10,19,.6],[-2.8,.18,22,.8],[3,.28,21,.95],[8,.42,17,1.05]].map(([y,a,l,h])=>fg(19,y,a,l,h,[5,4.5]).p),[a,b]=body([[-5,-8.5],[6,-12.5],[20,-13.5],[26,-6],[25,9],[14,14],[-5,8.5]]);a();roll(F);b();const T=fg(6,9,.38,20,.1,[6.2,5],1).p;stroke(T,W*2);fill(T,c,3);at(5,6,.35,1,()=>{g.fillStyle=c;g.fillRect(-6,-6,9,11)});}
 else{const two=k==='two',up=k==='up',gr=!!mid,[a,b]=body([[-5,-8.5],[4,-14],[14,-16.5],[24,-14],[25,10],[18,15.5],[6,15.5],[-5,8.5]]);a();
  if(two)many([fg(19,8.2,.17,33,-.05,[5.7,5]).p,fg(19,.6,-.20,35,.05,[5.7,5]).p]);
  if(up){const T=fg(9,8,PI/2-.12,27,.16,[7.2,5.8]).p;stroke(T,W*2);fill(T,c,3.4)}
  b();mid?.();
  // 말아 쥔 손가락 넷: 바깥 마디에서 손바닥 쪽으로 감긴다. 새끼(-y)부터 검지(+y)까지
  const L=[[-12,25.5,gr?16:14],[-4.4,28,gr?20:17],[3.2,28.5,gr?21:17.5],[10.6,26.5,gr?19:16]].filter((_,i)=>!(two&&i>1)).map(([y,x,l],i)=>fg(x,y,PI,l,0,[5.1,4.6],1).p);roll(L,2.6);
  if(up)return g.restore();
  // 엄지: 물건을 쥐면 반대쪽에서 감싸고, 주먹이면 손가락 위를 가로지른다
  const T=gr?fg(4,13,.20,20,-.32,[6.6,5.2],1).p:two?fg(5,11,-.55,20,-.35,[6.4,5.1],1).p:fg(4,12,-.18,20,-.45,[6.4,5.1],1).p;stroke(T,W*2);fill(T,c,3);
  at(gr?1.5:2,gr?9.5:9,0,1,()=>{g.fillStyle=c;g.beginPath();g.ellipse(0,0,6.6,6.4,0,0,7);g.fill()})}
 g.restore()}
