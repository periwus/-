// 손 새 그림: 손가락 넷 + 엄지를 하나씩 따로 그린다. 손목이 (0,0), 손끝이 +x, 엄지는 +y 쪽
// 모양: open 편 손(보), fist 주먹(바위), two 가위, rest 힘 뺀 손, up 엄지, flat 받치는 손, grip 쥔 손(mid 에 물건을 그린다)
import{g,INK,PI,S,poly,line,at,cel,fill,stroke}from'/cut3d/cut.js';
// 휘는 손가락 하나: 자리, 뻗는 각, 길이, 굽는 정도, 두께 [뿌리, 끝]
const fg=(x,y,a,l,b=0,r=[5.3,4.9],rd)=>{const n=9,L=[],R=[];let X=x,Y=y,A=a-b*.15;const q=l/n;for(let i=0;i<=n;i++){const u=i/n,w=r[0]+(r[1]-r[0])*u+.45*Math.sin(u*PI*2.1);L.push([X+Math.sin(A)*w,Y-Math.cos(A)*w]);R.push([X-Math.sin(A)*w,Y+Math.cos(A)*w]);if(i<n){A+=b/n;X+=Math.cos(A)*q;Y+=Math.sin(A)*q}}const p=new Path2D();p.moveTo(...L[0]);for(const v of L.slice(1))p.lineTo(...v);p.arc(X,Y,r[1],A-PI/2,A+PI/2);for(const v of R.reverse())p.lineTo(...v);if(rd)p.arc(x,y,r[0],a+PI/2,a+PI*1.5);p.closePath();return{p,tip:[X,Y,A]}};
export function hand5(k,c,s=1,mid,o={}){g.save();g.scale(s,s);const W=Math.min(3.9,Math.max(2.5,S.lw/s*.92)),t=W*.62,F=(...a)=>cel(fg(...a).p,c,3.1,null,W),root=(x,y)=>{g.fillStyle=c;g.beginPath();g.ellipse(x-1.5,y-2.6,6.2,5.4,.3,0,7);g.fill()},palm=(P,r=7,d=6)=>{const p=poly(P,r);return[()=>stroke(p,W*2),()=>fill(p,c,d)]};
 if(k==='open'||k==='flat'){const f=k==='flat',sp=f?.35:1,[a,b]=palm([[-5,-8],[5,-13],[20,-16.5],[28,-12],[29,10],[21,16],[5,14],[-5,8]]);a();F(5,9,f?.42:.98,27,f?-.2:-.55,[6.6,5]);
  [[-11.6,-.40,23],[-4,-.13,29.5],[3.8,.10,29],[11,.34,24]].forEach(([y,q,l])=>F(21,y,q*sp,l+4,f?-.12:q*.35,[5.1,4.7]));b();
  line([[7,9.5],[12,3.5],[12.5,-4]],t,INK,1);line([[21,-9],[17,-2],[18.5,6]],t*.8,INK,1)}
 else if(k==='rest'){const[a,b]=palm([[-5,-8],[6,-12],[21,-13],[27,-6],[25,9],[14,14],[-5,8]]);a();[[-9.4,.12,20,.55],[-3.6,.2,23,.75],[2.2,.3,22,.95],[7.6,.42,18,1.1]].forEach(([y,q,l,h])=>F(20,y,q,l,h,[4.6,4.1]));b();F(6,8.5,.42,21,.12,[6,4.9],1);root(6,7);line([[21,-6.4],[25,-6]],t*.8);line([[21.5,-.6],[25.5,.4]],t*.8)}
 else{const P=[[-5,-8],[5,-14],[17,-17],[26,-14],[27,10],[20,15],[7,14],[-5,8]],[a,b]=palm(P,8);const Y=[-11.4,-4,3.6,10.8],two=k==='two',up=k==='up';a();
  if(two){F(20,-8,-.30,34,-.05,[5,4.6]);F(20,-1,.16,35,.05,[5,4.6])}
  if(up)F(12,-10,-PI/2-.12,25,-.18,[6.8,5.6]);b();mid?.();
  // 말아 쥔 손가락: 마디가 앞(+x), 끝이 손바닥 쪽
  Y.forEach((y,i)=>{if(two&&i<2)return;F(27-(i===0||i===3?1.8:0),y,PI,i===3?11.5:13.5,(i-1.5)*-.05,[5.4,4.7],1)});
  if(up){line([[5,-6],[9,-2]],t)}else{F(5,11,.16,two?20:19,-.75,[6,5.2],1);root(5,10)}
  if(!two&&!up&&!mid)line([[2,-7],[7,-10]],t)}
 g.restore()}
