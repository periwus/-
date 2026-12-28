// 4편 인물: 3편과 같은 그림(납작한 색, 딱 떨어지는 그늘, 얇은 선)인데 몸과 얼굴이 돌아간다
import{g,INK,PI,S,cl,poly,line,ell,at,cel,seg,chain}from'/cut3d/cut.js';import{hand5}from'./손.js';import{person,PUPS}from'/cut3d/pup.js';
S.sh='rgb(194,184,234)';S.hand5=hand5;
/* 눈: 3편의 반짝이는 보라 눈동자 */
const iris=(x,y,a,b,c='#5b36c8')=>{const E=(q,w,r,h,k)=>{g.fillStyle=k;g.fill(ell(x+q*a,y+w*b,r*a,h*b))};E(0,0,1,1,'#2a1a5c');g.save();g.clip(ell(x,y,a*.9,b*.92));E(0,.68,.98,.6,c);E(0,1.02,.7,.36,'#9b7cf0');g.restore();E(-.32,-.38,.37,.31,'#fff');E(.42,.3,.2,.14,'#fff')};
S.eye5=(x,y,w,f,z,op)=>{if(S.who.sg)return;const sp=S.who,big=sp.egg?1:sp.eb||.78,X=x+f.look[0]*4*z*w,Y=y-f.look[1]*4*z;
 if(f.sc){const a=11.2*z*(f.eb||1)*big;cel(ell(x,y,a*w,a*1.08),'#fff',0,null,2.6);g.save();g.clip(ell(x,y,a*w,a*1.08));const q=(f.ps||.6)/.6;iris(x+f.look[0]*4*z*w,y-f.look[1]*4*z,5.6*z*w*q*big,6.8*z*q*big);g.restore();if(op<.9)line([[x-a*w,y-a*(2*op-1)],[x+a*w,y-a*(2*op-1)]],3);return}
 const a=5.9*z*w*big,b=8.5*z*big,h=cl(op/.95);if(h<.97){const top=Y-b+b*2*(1-h);g.save();g.beginPath();g.rect(X-a*2,top,a*4,b*3);g.clip();iris(X,Y,a,b,sp.ic);g.restore();line([[X-a*1.3,top],[X+a*1.3,top]],3.4)}else iris(X,Y,a,b,sp.ic)};
/* 대파: 손 안에서 +y 쪽이 잎. 흰 뿌리 → 연두 → 초록으로 이어지는 한 줄기에서 잎이 갈라진다. sw: 흔들림(늦게 따라온다) */
export const leek=(t=0,sw=0,cut=0)=>d=>at(17,0,0,[1,d],()=>{const W=3.2,
  // 잎 하나: 줄기 속(y=34)에서 시작, 벌어지는 각, 길이, 너비, 꺾이는 자리와 꺾인 각
  L=(x,a,l,w,c,z,kn=9,ka=0)=>{const n=16,A=[],B=[],M=[];let X=x,Y=32,q=a*.25;for(let i=0;i<=n;i++){const u=i/n,k=w*Math.min(1,.62+u*1.6)*Math.pow(1-u,.55)+.5,b=u>kn?ka*Math.min(1,(u-kn)*7):0,h=q+b;A.push([X-Math.cos(h)*k,Y+Math.sin(h)*k,3]);B.unshift([X+Math.cos(h)*k,Y-Math.sin(h)*k,3]);if(i<n*.8)M.push([X-k*.12,Y]);q=a*(.25+u*1.1)+sw*u*u*1.1+.05*Math.sin(t*5.2+z*1.7-u*2.5)*u;const H=q+b;X+=Math.sin(H)*l/n;Y+=Math.cos(H)*l/n}
   const p=poly([...A,...B],3);cel(p,c,3.6,null,W);line(M.slice(2),1.7,'rgba(20,84,48,.55)',1)};
  // 실뿌리
  for(let i=-3;i<4;i++)line([[i*2.1,-58],[i*3.4+Math.sin(i*2.3)*2,-66],[i*4.6+sw*-5+Math.sin(i*4.1)*2.5,-73-(i%2?0:4)]],2.3,'#cdb67a',1);
  if(!cut){L(-5,-.62,104,8.5,'#2f9a45',0,.55,-.55);L(5,.66,100,8.5,'#2f9a45',1,.6,.5);L(-2.5,-.27,138,9.5,'#3fae4c',2);L(3,.30,128,9.5,'#49b953',3);L(.5,.03,150,9,'#5ec85c',4)}
  // 줄기: 뿌리 쪽이 볼록하고 위로 갈수록 살짝 벌어진다
  const st=cut?poly([[-8,-57,7],[-10.6,-50,6],[-9,-38,8],[-8.6,18,2],[-5,8,1],[-2,20,1],[2,7,1],[5,19,1],[8.6,10,2],[9,-38,8],[10.6,-50,6],[8,-57,7]],6):poly([[-8,-57,7],[-10.6,-50,6],[-9,-38,8],[-8.4,0,8],[-9.4,30,8],[-11.5,52,3],[-5,45,3],[0,55,3],[5.5,45,3],[11.5,52,3],[9.4,30,8],[8.4,0,8],[9,-38,8],[10.6,-50,6],[8,-57,7]],6);
  cel(st,'#fffef6',4.5,()=>{const G=g.createLinearGradient(0,-8,0,50);G.addColorStop(0,'rgba(214,240,176,0)');G.addColorStop(.35,'#d3efa9');G.addColorStop(.7,'#93d46c');G.addColorStop(1,'#56bb52');g.fillStyle=G;g.fillRect(-20,-10,40,70);line([[-3.4,-52],[-3,0],[-4,40]],1.4,'rgba(96,140,84,.5)');line([[3.6,-50],[3.2,0],[4.2,40]],1.4,'rgba(96,140,84,.5)')},W)});
const SK=['#f3c9a2','#e8b289','#f7d8ba','#dba27a'];
export const mk=(sc,o)=>{const p=person({p:[0,0,0],stand:true,...o});sc.add(p);return p};
export const HERO=sc=>mk(sc,{id:'hero',scarf:1});
export const MOM=sc=>mk(sc,{id:'mom4',sp:{kind:'apron',top:'#ff4f9e',b:'#ffd42e',pants:'#6a45c4',shoe:'#ee3a3a',sk:'#ffe2d0',hair:'perm',hc:'#8a3ae8',lash:1,glv:'#ff5fb0',eb:.92,ic:'#8a35e0'}});
export const SUIT=(sc,i)=>mk(sc,{id:'suit',ph:i,sp:{kind:'suit',top:['#343a63','#3d3560','#2f3f63'][i%3],b:'#e8324a',pants:['#2b2f52','#322b50','#273452'][i%3],shoe:'#1d1930',sk:SK[i%4],hair:['comb','short','perm','bald'][i%4],hc:'#2a2440',gl:'#1d1930',sg:1,old:i%2}});
export{PUPS};

/* ---------- 나머지 사람들 ---------- */
export const DUSIK=sc=>mk(sc,{id:'dusik',sp:{kind:'suit',top:'#343a63',b:'#e8324a',pants:'#2b2f52',shoe:'#1d1930',sk:'#eebb92',hair:'comb',hc:'#2a2440',gl:'#1d1930',sg:1,old:1,tap:'#ff9ac0'}});
export const FISH=sc=>mk(sc,{id:'fish',sp:{kind:'vest',top:'#4ab8f0',b:'#2f6fd0',pants:'#454a78',shoe:'#ffb52e',sk:'#e8b289',hair:'cap',hc:'#3a3a5e',hat:'#2f6fd0',brim:'#ffffff',old:1,mus:1}});
export const KID=sc=>mk(sc,{id:'kid4',sp:{kind:'stripe',top:'#ffb52e',b:'#ff7a3a',pants:'#22a8d0',shoe:'#e8324a',sk:'#f7d8ba',hair:'short',hc:'#8a4a26',kid:1}});
export const BAEK=sc=>mk(sc,{id:'baek',sp:{kind:'suit',top:'#f6f3ff',b:'#8a5af0',pants:'#ece8fa',shoe:'#ffffff',sk:'#f0c6a4',hair:'comb',hc:'#4a3a6a',mus:1,fed:'#fdfcff',fb:'#8a5af0'}});
export const CHIEF=sc=>mk(sc,{id:'chief',sp:{kind:'suit',top:'#6a7ab8',b:'#ffb52e',pants:'#4a558a',shoe:'#3a3346',sk:'#eebb92',hair:'bald',hc:'#5a5070',gl:'#2a2040',round:1,old:1}});
export const GOON=(sc,i)=>mk(sc,{id:'goon',ph:i,sp:{kind:'suit',top:['#8a8fb8','#9a8ab0'][i%2],b:'#7a4af0',pants:['#6f7498','#7c6e92'][i%2],shoe:'#3a3346',sk:SK[(i+1)%4],hair:['short','comb','bald'][i%3],hc:'#5a4a3a'}});
export const FOLK=(sc,i)=>mk(sc,{id:'folk',ph:i,sp:[{kind:'knit',top:'#ef8636',b:'#fff1d8',ad:'zig',pants:'#7a4fb0',pd:'dot',shoe:'#f7f7ff',sk:'#eec3a0',hair:'perm',hc:'#f7f6ff',old:1},{kind:'shirt',top:'#5cc4a8',b:'#bdeedd',pants:'#6a5a8a',shoe:'#8a5236',sk:'#e8b289',hair:'bald',hc:'#6a5a88',mus:1,old:1},{kind:'cardi',top:'#ffb52e',b:'#ffffff',pants:'#3f78e8',shoe:'#ffffff',sk:'#f7d8ba',hair:'bob',hc:'#6b4a38',pin:1,lash:1},{kind:'hood',top:'#7facf0',b:'#5a8ad8',pants:'#454a78',shoe:'#ffffff',sk:'#f3c9a2',hair:'short',hc:'#33305c'},{kind:'apron',top:'#e8605a',b:'#fff6e0',pants:'#5a4fb0',shoe:'#e8324a',sk:'#f3c9a2',hair:'perm',hc:'#5a5a78',lash:1,old:1}][i%5]});
export const OMOM=sc=>mk(sc,{id:'omom',sp:{kind:'suit',top:'#3a2a5c',b:'#ff4f9e',pants:'#33264f',shoe:'#1d1930',sk:'#ffe2d0',hair:'perm',hc:'#8a3ae8',lash:1,eb:.92,ic:'#8a35e0'}});
export const YOUNG=(sc,i)=>mk(sc,{id:'young',ph:i,sp:{kind:'suit',top:['#454c80','#4e447a','#3f5480'][i%3],b:'#e8324a',pants:['#3a4070','#42396a','#34466e'][i%3],shoe:'#1d1930',sk:SK[i%4],hair:['short','comb','short','bob'][i%4],hc:['#2a2440','#4a3426','#2a2440','#33305c'][i%4]}});
