// 5번 「쾅, 끝」 색칠판 (1600x900 좌표, 1920x1080 출력)
const W=1600,H=900,K=1.2,INK='#15132b';const cv=document.getElementById('c');cv.width=1920;cv.height=1080;const main=cv.getContext('2d');let g=main,LW=.8;
let sd=9;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const smooth=(p,cl,n=16)=>{const o=[],m=p.length,q=i=>cl?p[(i+m)%m]:p[Math.max(0,Math.min(m-1,i))];for(let i=0;i<(cl?m:m-1);i++){const[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}if(!cl)o.push(p[m-1]);return o};
const tf=(x,y,k=1,r=0,fl=1)=>p=>p.map(([a,b])=>{a*=k*fl;b*=k;return[x+a*Math.cos(r)-b*Math.sin(r),y+a*Math.sin(r)+b*Math.cos(r)]});
const add=(P,dx=0,dy=0)=>{P.forEach(([a,b],i)=>i?g.lineTo(a+dx,b+dy):g.moveTo(a+dx,b+dy));g.closePath()};
const clip=(P,f)=>{g.save();g.beginPath();add(P);g.clip();f();g.restore()};
const flat=(P,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();add(P);g.fill();g.globalAlpha=1};
const line=(P,w=7,c=INK,s=1,cl=0)=>{const Q=s?smooth(P,cl):P;g.strokeStyle=c;g.lineWidth=w*LW;g.lineCap=g.lineJoin='round';g.beginPath();Q.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(cl)g.closePath();g.stroke()};
// 끝이 가늘어지는 붓선
const brush=(P,w,c=INK)=>{const Q=smooth(P,0),n=Q.length;g.fillStyle=c;for(let i=0;i<n-1;i++){const[a,b]=[Q[i],Q[i+1]],m=6;for(let k=0;k<m;k++){const t=k/m,u=(i+t)/(n-1);g.beginPath();g.arc(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,w*LW/2*(.22+.78*Math.sin(Math.PI*Math.min(1,.06+u*.88))),0,7);g.fill()}}};
const outside=(P,dx,dy,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.rect(-200,-200,2100,1400);add(P,dx,dy);g.fill('evenodd');g.globalAlpha=1};
const inkHatch=(P,d,xs,ys)=>{g.save();g.beginPath();g.rect(-200,-200,2100,1400);add(P,d[0]*1.25,d[1]*1.25);g.clip('evenodd');const x0=Math.min(...xs)-20,x1=Math.max(...xs)+20,y0=Math.min(...ys)-20,y1=Math.max(...ys)+20,h=y1-y0;if(x1-x0>70){g.strokeStyle='rgba(20,15,60,.42)';g.lineCap='round';for(let x=x0-h;x<x1;x+=8.5*rr(.8,1.25)){g.lineWidth=rr(1.1,2.3);g.beginPath();g.moveTo(x,y1);g.lineTo(x+h*.8,y0);g.stroke()}}g.restore()};
// 밑색, 그늘, 빛, 먹선
function cel(p,f,{sh,hi,d=[-20,-18],h=[9,11],w=8,s=1,g2,over,noh}={}){const P=s?smooth(p,1):p;const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]);if(g2){const G=g.createLinearGradient(0,Math.min(...ys),0,Math.max(...ys));G.addColorStop(0,f);G.addColorStop(1,g2);flat(P,G)}else flat(P,f);
 clip(P,()=>{if(sh){outside(P,...d,sh);if(!noh)inkHatch(P,d,xs,ys)}if(hi)outside(P,...h,hi);over&&over(P)});if(w)line(P,w,INK,0,1);return P}
const circ=(x,y,r,ry=r,n=18)=>[...Array(n)].map((_,i)=>[x+Math.cos(i*2*Math.PI/n)*r,y+Math.sin(i*2*Math.PI/n)*ry]);
function arm(p,ws,f,o={}){const P=smooth(p,0,18),N=P.length-1,A=[],B=[];P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/N*(ws.length-1),k=Math.min(ws.length-2,Math.floor(u)),t=(1-Math.cos((u-k)*Math.PI))/2,w=(ws[k]+(ws[k+1]-ws[k])*t)/2;A.push([q[0]-(b[1]-a[1])/d*w,q[1]+(b[0]-a[0])/d*w]);B.push([q[0]+(b[1]-a[1])/d*w,q[1]-(b[0]-a[0])/d*w])});
 const at=(u,v)=>{const x=Math.max(0,Math.min(N-.001,u*N)),i=Math.floor(x),f=x-i,m=q=>[q[i][0]+(q[i+1][0]-q[i][0])*f,q[i][1]+(q[i+1][1]-q[i][1])*f],a=m(A),b=m(B);return[(a[0]*(1+v)+b[0]*(1-v))/2,(a[1]*(1+v)+b[1]*(1-v))/2]};
 const cap=(p,q,sg)=>{const c=[(p[0]+q[0])/2,(p[1]+q[1])/2],R0=Math.hypot(p[0]-q[0],p[1]-q[1])/2,a0=Math.atan2(p[1]-c[1],p[0]-c[0]),z=[];for(let i=1;i<14;i++)z.push([c[0]+Math.cos(a0+sg*i*Math.PI/14)*R0,c[1]+Math.sin(a0+sg*i*Math.PI/14)*R0]);return z};const e1=o.end?cap(A[N],B[N],o.end):[],e0=o.beg?cap(B[0],A[0],o.beg):[];
 cel([...A,...e1,...B.slice().reverse(),...e0],f,{s:0,...o,over:P2=>{if(o.stripe){for(let i=0;i<o.stripe;i++){const u0=(i+.12)/o.stripe,u1=(i+.62)/o.stripe,z=[];for(let k=0;k<=8;k++)z.push(at(u0+.012*Math.sin(k/8*Math.PI),1.05-k*.2625));for(let k=8;k>=0;k--)z.push(at(u1+.012*Math.sin(k/8*Math.PI),1.05-k*.2625));flat(z,'#1c2f7c')}}if(o.sh)outside(P2,...(o.d||[-14,-14]),o.stripe?'rgba(40,50,130,.34)':o.sh);o.more&&o.more(at)}});return at}
const layer=(f,edge=9,shadow=1,ec='#fff6c8',fx='')=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;const o=g;g=c.getContext('2d');g.scale(K,K);f();g=o;const m=document.createElement('canvas');m.width=1920;m.height=1080;const q=m.getContext('2d');for(let i=0;i<40;i++)q.drawImage(c,Math.cos(i*.157)*edge*K,Math.sin(i*.157)*edge*K);q.globalCompositeOperation='source-in';q.fillStyle=ec;q.fillRect(0,0,1920,1080);g.save();g.setTransform(1,0,0,1,0,0);if(shadow){g.shadowColor=shadow===2?'rgba(255,170,20,.95)':'rgba(20,5,90,.6)';g.shadowBlur=shadow===2?38:26;if(shadow!==2){g.shadowOffsetX=8;g.shadowOffsetY=14}}if(edge)g.drawImage(m,0,0);g.shadowColor='transparent';if(fx)g.filter=fx;g.drawImage(c,0,0);g.restore()};
const drop=(x,y,k,r=0)=>{const T=tf(x,y,k,r);cel(T([[0,-46],[20,-4],[20,24],[0,38],[-20,24],[-20,-4]]),'#7fe0ff',{sh:'#2fa6f2',d:[-8*k,-5*k],w:6});flat(smooth(T(circ(-7,10,5,9,10)),1),'#fff')};


// 6번 「한 손에 날아가는 영웅」: 낮은 카메라, 기울인 화면, 한 점 원근
const VX=800,VY=400,TILT=-.075;
const img=u=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src=u});
const buf=(f,blur=0,a=1)=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;const o=g;g=c.getContext('2d');g.scale(K,K);f();g=o;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;if(blur)g.filter=`blur(${blur}px)`;g.drawImage(c,0,0);g.restore()};
const tilt=f=>{g.save();g.translate(VX,VY);g.rotate(TILT);g.scale(1.13,1.13);g.translate(-VX,-VY);f();g.restore()};
const lg=(x0,y0,x1,y1,...c)=>{const G=g.createLinearGradient(x0,y0,x1,y1);c.forEach((q,i)=>G.addColorStop(i/(c.length-1),q));return G};
const glow=(x,y,r,c,a=1)=>{const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,c);G.addColorStop(1,'rgba(255,255,255,0)');g.globalAlpha=a;g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1};
// 원근: 옆벽 위의 점. d=깊이(1이면 화면 앞, 클수록 멀다), h=높이, s=왼쪽 -1 오른쪽 1
const PJ=(s,x,h,d)=>[VX+s*x/d,VY-h/d];
function market(){
 g.fillStyle=lg(0,-150,0,560,'#1a1fa0','#2b49ea','#14a5f5','#ffc85a');g.fillRect(-300,-300,2300,1500);
 for(let i=0;i<60;i++){g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(rr(100,1500),rr(-100,220),rr(1,3),0,7);g.fill()}
 glow(VX,VY-10,380,'rgba(255,214,90,.95)');
 // 길바닥 (눈 덮인 돌바닥)
 g.fillStyle=lg(0,VY,0,1000,'#ffe7b0','#b9c9ff','#7f92ee');g.fillRect(-300,VY,2300,700);for(let i=-14;i<15;i++)line([[VX,VY],[VX+i*240,VY+900]],2.5,'rgba(70,80,190,.35)',0);[7,5,3.6,2.7,2.1,1.7,1.4].forEach(d=>line([[-400,VY+420/d],[2000,VY+420/d]],2.5,'rgba(70,80,190,.35)',0));
 // 양쪽 가게: 멀리서 가까이
 const cols=[['#ff4d4d','#fff'],['#ffb400','#fff'],['#19c37d','#fff'],['#ff5fa2','#fff'],['#2f8cff','#fff']];
 for(let k=6;k>=0;k--)for(const s of[-1,1]){const d0=[1.02,1.42,1.95,2.7,3.8,5.4,8][k],d1=[1.42,1.95,2.7,3.8,5.4,8,12][k],X=980,c=cols[(k*2+(s>0?1:0))%5];
  const q=(h0,h1,x0=X,x1=X)=>[PJ(s,x0,h0,d0),PJ(s,x0,h1,d0),PJ(s,x1,h1,d1),PJ(s,x1,h0,d1)];
  // 벽, 등불 켜진 가게 속
  let P=q(-420,860);flat(P,['#5a3fd0','#7044c8','#4a56dc'][k%3]);flat(q(-420,250),'#ffcf6b');flat(q(-420,-160),'#c8622a');flat(q(-160,-130),'#ffe2a0');
  // 진열된 과일과 상자
  for(let i=0;i<7;i++){const d=1/((1/d0)*(1-(i+.5)/7)+(1/d1)*(i+.5)/7);for(let r=0;r<2;r++){const[a,b]=PJ(s,X-30-r*40,-135+r*-30+18,d);g.fillStyle=['#ff7a2a','#ff3b4e','#8edb3a','#ffd21f'][(k+i+r)%4];g.beginPath();g.arc(a,b,40/d,0,7);g.fill();g.lineWidth=5/d;g.strokeStyle='rgba(60,20,40,.7)';g.stroke();g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(a-12/d,b-14/d,9/d,0,7);g.fill()}}
  // 창
  for(let i=0;i<3;i++){const u=t=>1/((1/d0)*(1-t)+(1/d1)*t),a=u(.12+i*.3),b=u(.3+i*.3),W1=[PJ(s,X,520,a),PJ(s,X,720,a),PJ(s,X,720,b),PJ(s,X,520,b)];flat(W1,(i+k)%3?'#ffe27a':'#8fb0ff');line(W1,7/d0,'rgba(30,20,90,.8)',0,1)}
  line(P,8/d0,'rgba(30,20,90,.75)',0,1);
  // 줄무늬 차양: 길 쪽으로 나옴
  for(let i=0;i<8;i++){const u=t=>1/((1/d0)*(1-t)+(1/d1)*t),a=u(i/8),b=u((i+1)/8),z=[PJ(s,X,400,a),PJ(s,X-230,262,a),PJ(s,X-230,262,b),PJ(s,X,400,b)];flat(z,c[i%2]);const e=[PJ(s,X-230,264,a),PJ(s,X-230,196,a),PJ(s,X-230,178,(a+b)/2),PJ(s,X-230,196,b),PJ(s,X-230,264,b)];flat(e,i%2?'#e6e2ff':c[0]);flat(e,'rgba(60,20,120,.18)')}
  line(q(262,262,X-230,X-230).slice(1,3),7/d0,'rgba(30,20,90,.8)',0)}
 // 전구 줄: 소실점으로 모인다
 for(const x of[-560,-190,190,560]){for(let k=0;k<13;k++){const d=1.0*Math.pow(1.24,k),dn=d*1.24,a=PJ(1,x,620,d),b=PJ(1,x,620,dn),m=[(a[0]+b[0])/2,(a[1]+b[1])/2+26/d];line([a,m,b],4/d,'#2a1c70');for(const p of[a,m]){glow(p[0],p[1]+10/d,86/d,'rgba(255,224,90,.95)');g.fillStyle='#fffbd8';g.beginPath();g.arc(p[0],p[1]+12/d,17/d,0,7);g.fill();g.lineWidth=3/d;g.strokeStyle='#d07a00';g.stroke()}}}}
// 놀란 시장 사람들 (약: 작고 흐리고 비슷한 색)
function crowd(){const f=(x,y,k,c,hair)=>{const T=tf(x,y,k);flat(smooth(T([[-70,60],[70,60],[110,240],[-110,240]]),1),c);line(T([[-70,60],[70,60],[110,240],[-110,240]]),8*k,'#2a1c70',1,1);[-1,1].forEach(s=>{line(T([[s*80,110],[s*140,40],[s*110,-40]]),46*k,'#2a1c70');line(T([[s*80,110],[s*140,40],[s*110,-40]]),32*k,c)});flat(circ(...T([[0,0]])[0],70*k,82*k),'#ffd9b8');line(circ(...T([[0,0]])[0],70*k,82*k),8*k,'#2a1c70',1,1);flat(smooth(T([[-74,-10],[-64,-80],[0,-104],[64,-80],[74,-10],[30,-50],[-30,-50]]),1),hair);[-26,26].forEach(a=>{const[p,q]=T([[a,-8]])[0];g.fillStyle='#fff';g.beginPath();g.arc(p,q,20*k,0,7);g.fill();g.lineWidth=4*k;g.strokeStyle='#2a1c70';g.stroke();g.fillStyle='#2a1c70';g.beginPath();g.arc(p,q,6*k,0,7);g.fill()});flat(circ(...T([[0,40]])[0],18*k,26*k),'#7a1530')};
 [[-250,.40,'#7f9bff','#5b3a86'],[-175,.34,'#ff9db0','#7a4a3a'],[-105,.28,'#8fe0c0','#4a3a86'],[-45,.24,'#ffd080','#5b3a86'],[20,.23,'#b0a0ff','#7a4a3a'],[80,.27,'#8fd0ff','#4a3a86'],[150,.33,'#ffb080','#5b3a86'],[235,.40,'#a0e090','#7a4a3a'],[330,.46,'#ff9db0','#4a3a86']].forEach(([a,k,c,h])=>f(VX+a,VY+40+k*40,k,c,h))}

// 전광판
function sign(t){const T=tf(700,118,1,-.03);[[-150,-260],[150,-260]].forEach(([a,b])=>{line(T([[a,b],[a,-70]]),16,'#1e1650',0);line(T([[a,b],[a,-70]]),8,'#8a93d8',0)});
 const O=[[-250,-86],[236,-104],[246,96],[-240,84]],I=[[-226,-64],[213,-80],[221,72],[-218,61]];const O2=O.map(([a,b])=>[a+14,b+18]);flat(T(O2),'#161040');line(T(O2),9,INK,0,1);flat(T(O),lg(450,20,950,220,'#ffd94a','#ff9a1a'));line(T(O),9,INK,0,1);flat(T(I),lg(0,40,0,200,'#ff2a3a','#c4001f'));line(T(I),7,INK,0,1);
 for(let i=0;i<34;i++){const u=i/34*4,e=Math.floor(u),f=u-e,a=O[e],b=O[(e+1)%4],c=I[e],d=I[(e+1)%4],p=T([[((a[0]+c[0])/2)*(1-f)+((b[0]+d[0])/2)*f,((a[1]+c[1])/2)*(1-f)+((b[1]+d[1])/2)*f]])[0];g.fillStyle=i%2?'#fff':'#fff3a0';g.beginPath();g.arc(...p,6.5,0,7);g.fill();g.lineWidth=2;g.strokeStyle='#a04a00';g.stroke()}
 g.save();g.translate(700,116);g.transform(1,-.055,-.04,1,0,0);g.font=`400 ${t.z}px "${t.f}"`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=22;g.strokeStyle='#4d0010';g.strokeText(t.t,0,6,420);g.shadowColor='#fff27a';g.shadowBlur=26;g.fillStyle='#fff';g.fillText(t.t,0,4,420);g.shadowBlur=0;g.fillStyle=lg(0,-60,0,70,'#ffffff','#fff6b0');g.fillText(t.t,0,4,420);g.restore()}

const OR={sh:'#d64a00',hi:'#ffdf9d'},GR={sh:'#0c8f47',hi:'#b4ffa0'};
// 근육과 주름
const fold=(L,c='#08703a')=>L.forEach(([a,b,d,w=7])=>brush([a,b,d],w,c));
function shoe(x,y,k,r){const T=tf(x,y,k,r);// 카메라로 날아오는 밑창
 cel(T([[-86,-150],[10,-184],[104,-146],[122,-40],[92,60],[96,150],[0,196],[-92,150],[-84,50],[-112,-50]]),'#ff7a2a',{sh:'#c43d00',hi:'#ffd08a',d:[-14,-16],w:10});
 cel(T([[-64,-130],[10,-158],[82,-126],[98,-40],[70,60],[74,136],[0,170],[-70,136],[-62,50],[-88,-46]]),'#fff',{sh:'#b9c6f4',d:[-12,-14],w:8});
 clip(smooth(T([[-64,-130],[10,-158],[82,-126],[98,-40],[70,60],[74,136],[0,170],[-70,136],[-62,50],[-88,-46]]),1),()=>{for(let i=0;i<5;i++)line(T([[-90,-112+i*32],[-40,-128+i*32],[4,-108+i*32],[50,-128+i*32],[104,-108+i*32]]),12,'#7f92de',0);for(let i=0;i<3;i++)line(T([[-76,86+i*28],[76,86+i*28]]),12,'#7f92de',0)})}
function openHand(x,y,k,r,fl=1){const T=tf(x,y,k,r,fl);[[[-52,-20],[-96,-86],[-118,-150]],[[-22,-44],[-36,-126],[-40,-206]],[[16,-46],[30,-130],[42,-208]],[[50,-24],[88,-96],[116,-160]]].forEach(p=>arm(T(p),[62*k,60*k,50*k],'#ff8a1f',{end:-fl,...OR,d:[-7,-9],h:[4,7],w:8}));arm(T([[44,34],[112,24],[164,-22]]),[66*k,62*k,50*k],'#ff8a1f',{end:-fl,...OR,d:[-7,-9],h:[4,7],w:8});
 cel(T([[-74,-14],[-40,-62],[20,-70],[68,-34],[82,28],[52,82],[-6,98],[-60,76],[-84,30]]),'#ff8a1f',{...OR,d:[-14,-14],h:[6,9],w:8});brush(T([[-50,6],[-6,24],[54,0]]),7,'#c43d00');brush(T([[-40,40],[4,52],[44,34]]),6,'#c43d00')}

function flying(){
 // 몸통은 멀리, 머리와 신발은 가까이
 // 다리 둘
 const pipe=(p,w,o={})=>arm(p,w,'#2fd45a',{...GR,d:[-16,-14],h:[7,9],w:9,more:at=>{for(const v of[.12,-.13]){const q=[];for(let i=0;i<=24;i++)q.push(at(i/24,v));line(q,v>0?19:9,'#fff',0)}},...o});
 // 뒤쪽 다리: 위로 번쩍
 {const T=tf(1188,42,.74,-.75);cel(T([[-60,-40],[30,-60],[120,-34],[190,6],[204,50],[-66,56]]),'#ff7a2a',{...OR,d:[-10,-12],w:9});cel(T([[-74,44],[206,40],[212,74],[-72,80]]),'#fff',{sh:'#b9c6f4',d:[-6,-8],s:0,w:8});[[20,-50,60,-10],[56,-50,98,-8]].forEach(q=>line(T([[q[0],q[1]],[q[2],q[3]]]),9,'#fff'))}
 pipe([[1330,300],[1360,170],[1290,90],[1215,62]],[190,170,130,104]);fold([[[1300,170],[1350,150],[1410,170],9],[[1310,200],[1360,186],[1410,206],8]]);
 // 앞쪽 다리: 카메라로 뻗어 밑창이 크게
 pipe([[1370,360],[1470,330],[1500,230]],[220,230,190],{more:null});fold([[[1430,250],[1490,290],[1560,280],10],[[1410,290],[1480,330],[1560,320],10],[[1400,350],[1470,384],[1540,360],9]]);
 shoe(1478,150,1.02,.3);
 // 몸통
 cel([[930,560],[1010,430],[1180,300],[1330,230],[1440,300],[1450,430],[1330,560],[1180,680],[1010,700],[920,650]],'#2fd45a',{...GR,d:[-30,-26],h:[9,12],w:10,over:()=>{fold([[[1230,560],[1300,500],[1390,470],12],[[1200,610],[1290,560],[1380,540],10],[[1260,330],[1330,330],[1390,370],10],[[1150,640],[1190,600],[1200,540],9]]);}});
 // 휘젓는 팔과 쫙 편 손
 pipe([[1170,610],[1310,680],[1410,640]],[190,180,126],{d:[-14,-24],h:[6,10]});fold([[[1250,630],[1280,680],[1340,700],10],[[1300,600],[1330,650],[1380,660],8]]);
 openHand(1484,584,.82,.75);cel([[1376,582],[1420,566],[1462,662],[1424,694]],'#fff',{sh:'#b9c6f4',d:[-10,-10],s:0,w:8});
 // 눌린 팔: 굵은 근육에서 책상의 장갑까지 이어지는 대각선
 arm([[1080,540],[960,610],[850,680],[740,752],[690,778]],[210,232,190,176,140],'#30d860',{...GR,d:[-10,-34],h:[4,14],w:10,more:at=>{for(const v of[.1,-.2]){const p=[];for(let i=0;i<=24;i++)p.push(at(i/24,v));line(p,v>0?22:11,'#fff',0)}}});
 fold([[[930,560],[960,610],[950,670],11],[[900,590],[922,640],[910,700],9],[[860,630],[880,672],[866,722],8],[[800,664],[820,712],[806,760],8],[[1000,540],[1030,590],[1020,640],10]]);
 {const T=tf(1096,372,.7,.42),C=(p,f,o)=>cel(T(p),f,o),Lc=(p,w,c)=>brush(T(p),w,c);
 C([[-150,170],[150,170],[180,330],[0,400],[-180,330]],'#f79a6b',{sh:'#d8683f',w:9});
 [-1,1].forEach(s=>C([[s*6,372],[s*60,310],[s*186,226],[s*256,262],[s*224,360],[s*86,430]],'#fff',{sh:'#a9dcc4',d:[-10,-12],w:9}));
 // 귀
 [-1,1].forEach(s=>{C([[s*182,-70],[s*240,-92],[s*262,-14],[s*204,44]],'#ffb184',{sh:'#e97a50',d:[-10,-10],w:7});Lc([[s*206,-48],[s*236,-50],[s*222,0]],6)});
 // 얼굴
 const face=[[-150,-250],[0,-275],[150,-250],[186,-120],[198,0],[270,110],[266,240],[152,326],[36,340],[0,326],[-36,340],[-152,326],[-266,240],[-270,110],[-198,0],[-186,-120]];
 C(face,'#ffc69b',{sh:'#f28d5e',hi:'#fff0dc',d:[-34,-22],h:[9,12],w:9,g2:'#ffb080',over:()=>{
  const G=g.createLinearGradient(...T([[0,-270]])[0],...T([[0,-20]])[0]);G.addColorStop(0,'rgba(60,90,255,.62)');G.addColorStop(1,'rgba(90,140,255,0)');g.fillStyle=G;g.fillRect(800,0,800,420);for(let i=-7;i<8;i++)line(T([[i*24,-260],[i*24,-196+(i*37%5)*14]]),4,'rgba(30,50,170,.75)',0);
  [-1,1].forEach(s=>{const[a,b]=T([[s*196,150]])[0],q=g.createRadialGradient(a,b,5,a,b,74);q.addColorStop(0,'rgba(255,70,60,.6)');q.addColorStop(1,'rgba(255,70,60,0)');g.fillStyle=q;g.fillRect(a-90,b-90,180,180)})}});
 Lc([[0,322],[-6,304],[2,292]],7);[-1,1].forEach(s=>{Lc([[s*222,80],[s*246,130],[s*244,190]],7,'#c9552f')});
 // 튀어나온 눈
 [-1,1].forEach(s=>{const e=circ(s*100,-66,98,112);C(e,'#fff',{sh:'#b9d2ff',d:[-16,-16],w:10});const[a,b]=T([[s*100-28,-4]])[0];g.fillStyle='#2b6fd6';g.beginPath();g.arc(a,b,21,0,7);g.fill();g.lineWidth=5;g.strokeStyle=INK;g.stroke();g.fillStyle=INK;g.beginPath();g.arc(a,b,10.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(a-7,b-8,5.5,0,7);g.fill();
  [[s*170,-120,s*146,-108],[s*184,-84,s*156,-80],[s*178,-44,s*152,-52]].forEach(q=>Lc([[q[0],q[1]],[(q[0]+q[2])/2,(q[1]+q[3])/2+5],[q[2],q[3]]],4.5,'#ff5a5a'));Lc([[s*30,56],[s*96,74],[s*158,48]],7,'#c9552f')});
 C([[-24,28],[4,-14],[36,30],[8,52],[-18,46]],'#ffb184',{sh:'#ee7a4d',hi:'#fff3e4',d:[-9,-8],h:[6,7],w:7});
 // 떡 벌어진 입
 C([[-104,104],[0,78],[108,100],[138,196],[104,290],[0,314],[-104,292],[-134,196]],'#7a0f24',{sh:'#4c0619',d:[0,22],w:10,over:()=>{flat(smooth(T([[-90,300],[-60,232],[-6,250],[52,228],[98,300],[0,340]]),1),'#ff6f86');flat(smooth(T([[-66,300],[-44,252],[-10,262],[10,300]]),1),'#ff9dad');flat(smooth(T([[-120,86],[0,60],[120,82],[104,140],[0,128],[-104,146]]),1),'#fff');line(T([[-104,146],[0,128],[104,140]]),6);for(let i=-2;i<3;i++)line(T([[i*36,84],[i*36,130]]),3.5,'#a9b7d8',0)}});
 // 바람에 선 머리
 C([[-196,-120],[-214,-250],[-150,-330],[-40,-372],[110,-420],[300,-430],[452,-396],[360,-362],[474,-300],[336,-290],[400,-206],[250,-220],[204,-96],[172,-206],[40,-240],[-90,-226]],'#5a3322',{sh:'#2c1512',hi:'#b9713f',d:[-14,-26],h:[6,14],w:9,over:()=>{[[-150,-250,40,-344,300,-376],[-110,-240,70,-310,330,-316],[30,-254,170,-286,300,-256]].forEach((q,i)=>brush(T([[q[0],q[1]],[q[2],q[3]],[q[4],q[5]]]),i?10:14,i?'#2c1512':'#c98350'))}});
 [-1,1].forEach(s=>Lc([[s*36,-214],[s*104,-268],[s*180,-218]],38,INK));}
}
const rock=(x,y,k,r,c=0)=>{const T=tf(x,y,k,r),A=[[-60,-16],[-14,-46],[44,-34],[66,8],[22,44],[-40,36]],B=[[-60,-16],[-14,-46],[44,-34],[16,-6],[-30,2]];flat(T(A),c?'#c8652a':'#b0561f');flat(T(B),'#ffc981');flat(T([[16,-6],[44,-34],[66,8],[22,44]]),'#e58a3c');line(T(A),8,INK,0,1);line(T([[-30,2],[16,-6],[22,44]]),4,'#7a3510',0);line(T([[-46,-14],[-12,-36],[30,-30]]),3,'#fff0c8',0)};
// 책상: 낮은 눈높이, 앞으로 넓게 벌어지고 손 밑이 꺼짐
function table(){const Y=x=>702-(x-590)*.045,top=[[-60,Y(-60)],[330,Y(330)],[470,Y(470)+22],[590,Y(590)+46],[720,Y(720)+22],[860,Y(860)],[1660,Y(1660)],[1660,960],[-60,960]];
 flat(top,lg(0,660,0,900,'#ffb765','#f08a35','#b8521a'));clip(top,()=>{for(let i=-16;i<22;i++){const x=590+i*86;line([[590+(x-590)*.62,640],[590+(x-590)*2.2,960]],5,'rgba(120,45,10,.55)',0);line([[593+(x-590)*.62,640],[597+(x-590)*2.2,960]],2.5,'rgba(255,225,160,.6)',0);for(let j=0;j<2;j++){const y=rr(720,890),u=(y-640)/320,xx=590+(x+43-590)*(.62+1.58*u);line([[xx-8,y-24],[xx+rr(-6,6),y],[xx+10,y+26]],2.6,'rgba(120,45,10,.45)')}}
  glow(600,770,420,'rgba(255,250,190,.95)');
  // 원근에 맞춘 금
  const ox=600,oy=786;for(let i=0;i<13;i++){const a=i*Math.PI*2/13+.2,L=[[ox+Math.cos(a)*70,oy+Math.sin(a)*24]];for(let k=1;k<6;k++){const r=70+k*rr(75,120),b=a+rr(-.16,.16);L.push([ox+Math.cos(b)*r*(1+.25*k*Math.max(0,Math.sin(b))),oy+Math.sin(b)*r*.42])}for(let k=0;k<L.length-1;k++){const w=17-k*2.8;line([L[k],L[k+1]],w,'#4a1804',0);line([[L[k][0]+2,L[k][1]+w*.42],[L[k+1][0]+2,L[k+1][1]+w*.36]],3,'#ffe2a0',0);if(k===1||k===2){const b=a+(k%2?.5:-.5);line([L[k],[L[k][0]+Math.cos(b)*80,L[k][1]+Math.sin(b)*34]],7,'#4a1804',0)}}}
 });line(top.slice(0,7),10,INK,0);line(top.slice(0,7).map(([a,b])=>[a,b+9]),5,'#fff0c0',0)}
// 눌린 장갑
function glove(){[[540,800,430,770,372,730],[530,822,410,822,340,800],[548,846,440,868,366,866]].forEach(([a,b,c,d,e,f],i)=>arm([[a,b],[c,d],[e,f]],[74,70,56],'#ff8a1f',{end:-1,...OR,d:[-4,-16],h:[3,9],w:9}));
 cel([[770,690],[650,700],[540,740],[496,800],[530,862],[640,884],[770,866],[826,780]],'#ff8a1f',{...OR,d:[-6,-34],h:[4,13],w:10});brush([[560,840],[640,858],[740,838]],8,'#c43d00');
 cel([[752,676],[812,660],[866,800],[806,852],[776,780]],'#fff',{sh:'#b9c6f4',d:[-14,-12],s:0,w:9});line([[788,674],[826,752],[836,824]],6,'#0f9a48')}
function shock(){const ox=600,oy=770;for(const[r,a,w]of[[250,.95,16],[360,.7,11],[500,.45,8]]){g.globalAlpha=a;line(circ(ox,oy,r,r*.3,40),w,'#fff',1,1);g.globalAlpha=1}
 for(let i=0;i<30;i++){const a=rr(-.75,3.0),r=rr(270,340),l=rr(90,300);brush([[ox+Math.cos(a)*r,oy+Math.sin(a)*r*.62],[ox+Math.cos(a)*(r+l/2),oy+Math.sin(a)*(r+l/2)*.62],[ox+Math.cos(a)*(r+l),oy+Math.sin(a)*(r+l)*.62]],rr(6,15),i%4?'#fff':'#ffe63a')}}
const puffs=(L,a=1)=>{g.globalAlpha=a;for(const c of['#7a5fd0','#f3cfa0','#fff7e4'])L.forEach(([x,y,r])=>{g.fillStyle=c;const o=c==='#7a5fd0'?6:0,z=c==='#fff7e4';g.beginPath();g.arc(x-(z?r*.1:0),y-(z?r*.16:0),r*(z?.84:1)+o,0,7);g.fill()});g.globalAlpha=1};

async function draw(H0,t){const hero=await img(H0);g.scale(K,K);
 buf(()=>tilt(market),2.2);buf(()=>tilt(crowd),1.6);
 // 배경을 한 덩어리로 누르고 가운데만 밝게
 g.fillStyle='rgba(28,24,190,.30)';g.fillRect(0,0,W,H);glow(660,700,520,'rgba(255,214,70,.8)');
 // 부딪힌 곳에서 퍼지는 빛줄기
 g.save();g.globalCompositeOperation='screen';for(let i=0;i<20;i++){const a=3.2+i*.165+rr(-.03,.03),w=rr(.015,.04);const G=g.createRadialGradient(600,770,150,600,770,1200);G.addColorStop(0,'rgba(255,214,80,.62)');G.addColorStop(1,'rgba(255,150,40,.05)');g.fillStyle=G;g.beginPath();g.moveTo(600,770);g.lineTo(600+Math.cos(a-w)*1500,770+Math.sin(a-w)*1500);g.lineTo(600+Math.cos(a+w)*1500,770+Math.sin(a+w)*1500);g.fill()}g.restore();
 {const V=g.createRadialGradient(700,480,420,800,450,1050);V.addColorStop(0,'rgba(20,0,110,0)');V.addColorStop(1,'rgba(20,0,110,.62)');g.fillStyle=V;g.fillRect(0,0,W,H)}
 layer(()=>sign(t),0);
 // 날아간 길
 for(let i=0;i<16;i++){const o=rr(-190,190);g.globalAlpha=.85;brush([[760+o*.5,700+o],[1010+o*.7,560+o*.9],[1300+o,250+o*.8]].map(([a,b])=>[a+rr(-20,20),b]),rr(4,12),i%3?'#fff':'#ffe63a');g.globalAlpha=1}

 const S0=.5*1659/1728,PH=[606,742],D=q=>q.map(([x,y])=>[PH[0]+(x-1290)*.5,PH[1]+(y-1360)*.5]),put=()=>g.drawImage(hero,PH[0]-(1290*1728/1659+300)*S0,PH[1]-(1360*1728/1659+300)*S0,hero.width*S0,hero.height*S0);
 // 붕어빵 (왼손 뒤)
 layer(()=>{const F=tf(...D([[196,712]])[0],.84,-1.2),Q=(p,f,o)=>cel(F(p),f,o);const HI={sh:'#b85c12',hi:'#ffefb8',d:[-10,-13],h:[5,9],w:9,g2:'#e08420'};Q([[40,-60],[20,-104],[-26,-98],[-44,-50]],'#f0a13c',HI);Q([[34,60],[6,100],[-34,92],[-40,48]],'#d97a1e',HI);Q([[136,8],[112,-48],[60,-72],[0,-70],[-60,-46],[-96,-74],[-104,-30],[-104,34],[-96,76],[-60,48],[0,72],[66,72],[116,54]],'#ffb44a',{...HI,over:()=>{[[26,-32],[26,4],[26,38],[-6,-34],[-6,2],[-6,36],[-38,-16],[-38,18]].forEach(([a,b])=>line(F([[a+8,b-13],[a-8,b],[a+8,b+13]]),5.5,'#9a4a0c'));line(F([[62,-62],[44,0],[62,62]]),7,'#9a4a0c')}});line(F([[134,26],[116,30],[108,20]]),6);
  g.fillStyle=INK;g.beginPath();g.arc(...F([[88,-16]])[0],9,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(...F([[91,-19]])[0],3.4,0,7);g.fill()},4,2);
 layer(put,5,2,'#fff6c8','saturate(1.4) contrast(1.1) brightness(1.03)');
 table();buf(shock);puffsLayer();layer(flying,5,2);
 [[930,262,1.15,.95],[890,350,.8,1.05],[1290,440,1.05,-.6],[1262,540,.8,-.8]].forEach(d=>layer(()=>drop(...d),4,0));

 layer(glove,5,2);
 layer(()=>clip(D([[1160,850],[1530,800],[1560,1452],[1136,1452],[1128,1230],[1200,1130]]),put),0,1,'#fff','saturate(1.4) contrast(1.1) brightness(1.03)');
 // 주먹이 장갑에 남긴 그늘과 번쩍임
 [[806,560,.8,.2],[752,440,.95,.9],[842,440,.45,1.7],[706,330,.5,.3],[388,690,.6,.4]].forEach(d=>layer(()=>rock(...d),4,0));
 // 카메라 바로 앞을 스치는 큰 조각
 buf(()=>{rock(118,838,2.2,.5);rock(980,866,1.5,-.4)},2.5);buf(()=>{rock(1200,790,.85,.8);rock(262,790,.75,-.7)});
}
function puffsLayer(){buf(()=>puffs([[330,790,40],[390,812,46],[290,824,34],[900,792,44],[960,772,38],[850,820,34],[1010,800,30]]),.6,.95)}
window.go=async(H0,t)=>{await document.fonts.load(`400 90px "${t.f}"`,t.t);await draw(H0,t);return cv.toDataURL('image/png')};
