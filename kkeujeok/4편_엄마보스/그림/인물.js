// 4편 인물: 3편과 같은 그림(납작한 색, 딱 떨어지는 그늘, 얇은 선)인데 몸과 얼굴이 돌아간다
import{g,INK,PI,S,cl,poly,line,ell,at,cel,seg,chain}from'/cut3d/cut.js';import{hand5}from'./손.js';import{person,PUPS}from'/cut3d/pup.js';
S.sh='rgb(194,184,234)';S.hand5=hand5;
/* 눈: 3편의 반짝이는 보라 눈동자 */
const iris=(x,y,a,b,c='#5b36c8')=>{const E=(q,w,r,h,k)=>{g.fillStyle=k;g.fill(ell(x+q*a,y+w*b,r*a,h*b))};E(0,0,1,1,'#2a1a5c');g.save();g.clip(ell(x,y,a*.9,b*.92));E(0,.68,.98,.6,c);E(0,1.02,.7,.36,'#9b7cf0');g.restore();E(-.32,-.38,.37,.31,'#fff');E(.42,.3,.2,.14,'#fff')};
S.eye5=(x,y,w,f,z,op)=>{if(S.who.sg)return;const sp=S.who,big=sp.egg?1:sp.eb||.78,X=x+f.look[0]*4*z*w,Y=y-f.look[1]*4*z;
 if(f.sc){const a=11.2*z*(f.eb||1)*big;cel(ell(x,y,a*w,a*1.08),'#fff',0,null,2.6);g.save();g.clip(ell(x,y,a*w,a*1.08));const q=(f.ps||.6)/.6;iris(x+f.look[0]*4*z*w,y-f.look[1]*4*z,5.6*z*w*q*big,6.8*z*q*big);g.restore();if(op<.9)line([[x-a*w,y-a*(2*op-1)],[x+a*w,y-a*(2*op-1)]],3);return}
 const a=5.9*z*w*big,b=8.5*z*big,h=cl(op/.95);if(h<.97){const top=Y-b+b*2*(1-h);g.save();g.beginPath();g.rect(X-a*2,top,a*4,b*3);g.clip();iris(X,Y,a,b,sp.ic);g.restore();line([[X-a*1.3,top],[X+a*1.3,top]],3.4)}else iris(X,Y,a,b,sp.ic)};
/* 대파: 손 안에서 +y 쪽이 잎 */
export const leek=(t=0,w=0)=>d=>{const L=(x,a,l,c,z)=>at(x,30*d,0,[1,d],()=>{const n=8,A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,q=a*u+w*u*u*.6+.05*Math.sin(t*6+z+u*3),X=Math.sin(q)*l*u,Y=Math.cos(q)*l*u,k=(11*(1-u)**.6+1.2);A.push([X-k,Y,4]);B.unshift([X+k,Y,4])}cel(poly([...A,...B],4),c,4,null,3);line([[0,8],[Math.sin(a*.5+w*.2)*l*.55,Math.cos(a*.5+w*.2)*l*.55]],1.8,'#1f6b36')});
 L(-6,-.52,118,'#2f9a45',0);L(7,.56,112,'#2f9a45',1);L(0,-.2,146,'#43b551',2);L(3,.2,134,'#5cc75e',3);
 for(let i=-3;i<4;i++)line([[17+i*3,-46*d],[17+i*5.5,-60*d-(i%2?4:0)*d]],2.6,'#d8c48a');
 cel(poly([[4,46*d],[30,46*d],[31,0],[30,-46*d],[17,-52*d],[4,-46*d],[3,0]],6),'#ffffff',6,()=>{g.fillStyle='#8fd46a';g.fillRect(-10,Math.min(26*d,60*d),60,34);g.fillStyle='#c9efaa';g.fillRect(-10,Math.min(12*d,26*d),60,14);line([[13,44*d],[12.5,-46*d]],1.8,'#9ab98a');line([[22,44*d],[22,-46*d]],1.8,'#9ab98a')},3.2)};
const SK=['#f3c9a2','#e8b289','#f7d8ba','#dba27a'];
export const mk=(sc,o)=>{const p=person({p:[0,0,0],stand:true,...o});sc.add(p);return p};
export const HERO=sc=>mk(sc,{id:'hero',scarf:1});
export const MOM=sc=>mk(sc,{id:'mom4',sp:{kind:'apron',top:'#ff4f9e',b:'#ffd42e',pants:'#6a45c4',shoe:'#ee3a3a',sk:'#ffe2d0',hair:'perm',hc:'#8a3ae8',lash:1,glv:'#ff5fb0',eb:.92,ic:'#8a35e0'}});
export const SUIT=(sc,i)=>mk(sc,{id:'suit',ph:i,sp:{kind:'suit',top:['#343a63','#3d3560','#2f3f63'][i%3],b:'#e8324a',pants:['#2b2f52','#322b50','#273452'][i%3],shoe:'#1d1930',sk:SK[i%4],hair:['comb','short','perm','bald'][i%4],hc:'#2a2440',gl:'#1d1930',sg:1,old:i%2}});
export{PUPS};
