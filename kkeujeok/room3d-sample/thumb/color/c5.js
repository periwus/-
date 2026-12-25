// 5번 「쾅, 끝」 색칠판 (1600x900 좌표, 1920x1080 출력)
const W=1600,H=900,K=1.2,INK='#15132b';const cv=document.getElementById('c');cv.width=1920;cv.height=1080;const main=cv.getContext('2d');let g=main;
let sd=9;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+(b-a)*R();
const smooth=(p,cl,n=16)=>{const o=[],m=p.length,q=i=>cl?p[(i+m)%m]:p[Math.max(0,Math.min(m-1,i))];for(let i=0;i<(cl?m:m-1);i++){const[a,b,c,d]=[q(i-1),q(i),q(i+1),q(i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}if(!cl)o.push(p[m-1]);return o};
const tf=(x,y,k=1,r=0,fl=1)=>p=>p.map(([a,b])=>{a*=k*fl;b*=k;return[x+a*Math.cos(r)-b*Math.sin(r),y+a*Math.sin(r)+b*Math.cos(r)]});
const add=(P,dx=0,dy=0)=>{P.forEach(([a,b],i)=>i?g.lineTo(a+dx,b+dy):g.moveTo(a+dx,b+dy));g.closePath()};
const clip=(P,f)=>{g.save();g.beginPath();add(P);g.clip();f();g.restore()};
const flat=(P,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();add(P);g.fill();g.globalAlpha=1};
const line=(P,w=7,c=INK,s=1,cl=0)=>{const Q=s?smooth(P,cl):P;g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();Q.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(cl)g.closePath();g.stroke()};
// 끝이 가늘어지는 붓선
const brush=(P,w,c=INK)=>{const Q=smooth(P,0),n=Q.length;g.fillStyle=c;for(let i=0;i<n-1;i++){const[a,b]=[Q[i],Q[i+1]],m=6;for(let k=0;k<m;k++){const t=k/m,u=(i+t)/(n-1);g.beginPath();g.arc(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,w/2*(.22+.78*Math.sin(Math.PI*Math.min(1,.06+u*.88))),0,7);g.fill()}}};
const outside=(P,dx,dy,c,a=1)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.rect(-200,-200,2100,1400);add(P,dx,dy);g.fill('evenodd');g.globalAlpha=1};
// 밑색, 그늘, 빛, 먹선
function cel(p,f,{sh,hi,d=[-20,-18],h=[9,11],w=8,s=1,g2,over}={}){const P=s?smooth(p,1):p;const xs=P.map(q=>q[0]),ys=P.map(q=>q[1]);if(g2){const G=g.createLinearGradient(0,Math.min(...ys),0,Math.max(...ys));G.addColorStop(0,f);G.addColorStop(1,g2);flat(P,G)}else flat(P,f);
 clip(P,()=>{if(sh)outside(P,...d,sh);if(hi)outside(P,...h,hi);over&&over(P)});if(w)line(P,w,INK,0,1);return P}
const circ=(x,y,r,ry=r,n=18)=>[...Array(n)].map((_,i)=>[x+Math.cos(i*2*Math.PI/n)*r,y+Math.sin(i*2*Math.PI/n)*ry]);
function arm(p,ws,f,o={}){const P=smooth(p,0,18),N=P.length-1,A=[],B=[];P.forEach((q,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=i/N*(ws.length-1),k=Math.min(ws.length-2,Math.floor(u)),t=(1-Math.cos((u-k)*Math.PI))/2,w=(ws[k]+(ws[k+1]-ws[k])*t)/2;A.push([q[0]-(b[1]-a[1])/d*w,q[1]+(b[0]-a[0])/d*w]);B.push([q[0]+(b[1]-a[1])/d*w,q[1]-(b[0]-a[0])/d*w])});
 const at=(u,v)=>{const x=Math.max(0,Math.min(N-.001,u*N)),i=Math.floor(x),f=x-i,m=q=>[q[i][0]+(q[i+1][0]-q[i][0])*f,q[i][1]+(q[i+1][1]-q[i][1])*f],a=m(A),b=m(B);return[(a[0]*(1+v)+b[0]*(1-v))/2,(a[1]*(1+v)+b[1]*(1-v))/2]};
 const cap=(p,q,sg)=>{const c=[(p[0]+q[0])/2,(p[1]+q[1])/2],R0=Math.hypot(p[0]-q[0],p[1]-q[1])/2,a0=Math.atan2(p[1]-c[1],p[0]-c[0]),z=[];for(let i=1;i<14;i++)z.push([c[0]+Math.cos(a0+sg*i*Math.PI/14)*R0,c[1]+Math.sin(a0+sg*i*Math.PI/14)*R0]);return z};const e1=o.end?cap(A[N],B[N],o.end):[],e0=o.beg?cap(B[0],A[0],o.beg):[];
 cel([...A,...e1,...B.slice().reverse(),...e0],f,{s:0,...o,over:P2=>{if(o.stripe){for(let i=0;i<o.stripe;i++){const u0=(i+.12)/o.stripe,u1=(i+.62)/o.stripe,z=[];for(let k=0;k<=8;k++)z.push(at(u0+.012*Math.sin(k/8*Math.PI),1.05-k*.2625));for(let k=8;k>=0;k--)z.push(at(u1+.012*Math.sin(k/8*Math.PI),1.05-k*.2625));flat(z,'#1c2f7c')}}if(o.sh)outside(P2,...(o.d||[-14,-14]),o.stripe?'rgba(40,50,130,.34)':o.sh);o.more&&o.more(at)}});return at}
const layer=(f,edge=9,shadow=1)=>{const c=document.createElement('canvas');c.width=1920;c.height=1080;const o=g;g=c.getContext('2d');g.scale(K,K);f();g=o;const m=document.createElement('canvas');m.width=1920;m.height=1080;const q=m.getContext('2d');for(let i=0;i<40;i++)q.drawImage(c,Math.cos(i*.157)*edge*K,Math.sin(i*.157)*edge*K);q.globalCompositeOperation='source-in';q.fillStyle='#fff';q.fillRect(0,0,1920,1080);g.save();g.setTransform(1,0,0,1,0,0);if(shadow){g.shadowColor='rgba(8,20,90,.45)';g.shadowBlur=26;g.shadowOffsetX=8;g.shadowOffsetY=12}if(edge)g.drawImage(m,0,0);g.shadowColor='transparent';g.drawImage(c,0,0);g.restore()};
const drop=(x,y,k,r=0)=>{const T=tf(x,y,k,r);cel(T([[0,-46],[20,-4],[20,24],[0,38],[-20,24],[-20,-4]]),'#7fe0ff',{sh:'#2fa6f2',d:[-8*k,-5*k],w:6});flat(smooth(T(circ(-7,10,5,9,10)),1),'#fff')};

function bg(){const G=g.createRadialGradient(700,560,40,760,480,1050);G.addColorStop(0,'#fffbe0');G.addColorStop(.2,'#a9f4ff');G.addColorStop(.5,'#22c8ff');G.addColorStop(1,'#0a6cf0');g.fillStyle=G;g.fillRect(0,0,W,H);
 const ox=700,oy=720;for(let i=0;i<30;i++){const a=i*Math.PI*2/30+rr(-.04,.04),w=rr(.03,.075);const Y=g.createRadialGradient(ox,oy,120,ox,oy,1250);Y.addColorStop(0,'rgba(255,240,60,0)');Y.addColorStop(.22,'rgba(255,240,40,1)');Y.addColorStop(1,'rgba(255,226,0,1)');g.fillStyle=Y;g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+Math.cos(a-w)*1700,oy+Math.sin(a-w)*1700);g.lineTo(ox+Math.cos(a+w)*1700,oy+Math.sin(a+w)*1700);g.fill()}
 for(let y=0;y<9;y++)for(let x=0;x<34;x++){const r=9-y*1.0;if(r>0){g.fillStyle='rgba(6,60,200,.25)';g.beginPath();g.arc(x*50+(y%2)*25,y*26+8,r,0,7);g.fill()}}
 // 부딪힌 자리의 번쩍임
 const st=(rx,ry,n,d,c,wd)=>{const p=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n,q=i%2?1:d*rr(.85,1.2);p.push([ox+Math.cos(a)*rx*q,oy-20+Math.sin(a)*ry*q])}flat(p,c);if(wd)line(p,wd,INK,0,1)};st(430,350,17,1.42,'#ff8a00');st(385,312,17,1.42,'#ffe21a');st(300,240,17,1.42,'#fffef0');
 for(let i=0;i<46;i++){const a=rr(3.25,6.2),r=rr(520,640),l=rr(120,420);brush([[ox+Math.cos(a)*r,oy+Math.sin(a)*r],[ox+Math.cos(a)*(r+l/2),oy+Math.sin(a)*(r+l/2)],[ox+Math.cos(a)*(r+l),oy+Math.sin(a)*(r+l)]],rr(4,9),i%3?'rgba(255,255,255,.9)':'rgba(10,40,150,.55)')}}

function giant(){const T=tf(1178,336,.98,-.05),C=(p,f,o)=>cel(T(p),f,o),Lc=(p,w,c)=>brush(T(p),w,c);
 // 체육복 몸
 C([[-150,250],[-400,300],[-560,460],[-600,760],[640,760],[610,460],[420,300],[150,250]],'#2fd45a',{sh:'#0f9a48',hi:'#a5ff9c',d:[-34,-22],h:[8,14],over:()=>{[1,-1].forEach(s=>{line(T([[s*352,296],[s*462,470],[s*486,780]]),24,'#fff');line(T([[s*300,292],[s*408,476],[s*430,780]]),13,'#fff')});for(let i=0;i<5;i++)line(T([[-250+i*110,520+i%2*30],[-210+i*110,570+i%2*20],[-150+i*110,560+i%2*30]]),7,'#0f9a48')}});
 line(T([[4,330],[8,520],[4,770]]),16,'#ffe14a',1);line(T([[4,330],[8,520],[4,770]]),5,INK);for(let q=352;q<760;q+=20)line(T([[-9,q],[17,q+4]]),4,INK,0);
 // 목, 옷깃
 C([[-150,190],[150,190],[172,320],[0,378],[-172,320]],'#f79a6b',{sh:'#d8683f',w:7});
 [-1,1].forEach(s=>C([[s*6,352],[s*60,300],[s*176,236],[s*236,262],[s*214,340],[s*86,410]],'#fff',{sh:'#bfe8d0',d:[-10,-12],w:7}));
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

function hero(){const T=tf(300,640,.92);
 // 몸: 줄무늬와 멜빵
 cel(T([[-150,0],[150,0],[222,130],[232,400],[-232,400],[-222,130]]),'#fff',{sh:'#c4d2f5',d:[-22,0],w:8,over:P=>{for(let q=26;q<380;q+=58)flat(smooth(T([[-260,q+10],[-90,q-2],[90,q-2],[260,q+10],[260,q+40],[90,q+28],[-90,q+28],[-260,q+40]]),1),'#1c2f7c');outside(P,-24,0,'rgba(40,50,130,.32)')}});
 [-1,1].forEach(s=>{cel(T([[s*84,-10],[s*132,-10],[s*128,230],[s*80,230]]),'#3b8cff',{sh:'#1d55cf',hi:'#a6d6ff',d:[-9,0],h:[6,0],s:0,w:7});[-1,1].forEach(e=>{g.setLineDash([9,8]);line(T([[s*106+e*15,-4],[s*103+e*15,226]]),2.6,'#fff',0);g.setLineDash([])})});
 // 붕어빵을 든 팔
 arm([[178,694],[84,790],[52,716],[140,640]],[112,116,96,80],'#fff',{stripe:7,sh:1,d:[-12,-6],w:8});
 // 누르는 팔
 arm([[392,760],[470,596],[620,548],[716,668]],[140,152,150,100],'#fff',{stripe:8,sh:1,d:[-8,-18],w:9});
 // 목도리
 cel(T([[-206,-60],[-110,-30],[0,-20],[110,-30],[206,-60],[214,26],[124,84],[0,100],[-124,84],[-214,26]]),'#ffd42a',{sh:'#f09a00',hi:'#fff3a0',d:[-8,-24],h:[4,11],w:8,over:()=>{for(let r=0;r<3;r++)for(let i=-9;i<9;i++)line(T([[i*24,-2+r*32-Math.abs(i)*4.4],[i*24+12,14+r*32-Math.abs(i)*4.4],[i*24+24,-2+r*32-Math.abs(i+1)*4.4]]),4,'#e08a00',0)}});
 // 머리
 const h=tf(300,426,.94,-.04),C=(p,f,o)=>cel(h(p),f,o);
 [[[-20,-256],[-38,-322],[-96,-352]],[[2,-262],[4,-334],[12,-388]],[[24,-256],[46,-322],[106,-346]]].forEach(p=>{line(h(p),25,INK);line(h(p),12,'#1f348f');line(h(p.map(([a,b])=>[a-3,b-1])),3.5,'#6f93f2')});
 const EGG=[[0,-270],[92,-238],[165,-150],[205,-20],[202,110],[146,217],[0,252],[-146,217],[-202,110],[-205,-20],[-165,-150],[-92,-238]];
 C(EGG,'#fffdf4',{sh:'#bcd2f7',hi:'#fff',d:[-30,-20],w:9,over:()=>{[[150,118]].forEach(([a,b])=>{const[x,y]=h([[a,b]])[0],q=g.createRadialGradient(x,y,4,x,y,50);q.addColorStop(0,'rgba(255,110,120,.6)');q.addColorStop(1,'rgba(255,110,120,0)');g.fillStyle=q;g.fillRect(x-60,y-60,120,120)});flat(smooth(h(circ(-104,-176,32,17)),1),'#fff')}});
 // 태연한 반쯤 감은 눈
 [-1,1].forEach(s=>{const cx=s*82+12,E=smooth(h(circ(cx,0,70,72)),1);flat(E,'#fff');clip(E,()=>{const[a,b]=h([[cx+24,14]])[0];g.fillStyle='#24409c';g.beginPath();g.arc(a,b,32,0,7);g.fill();g.fillStyle=INK;g.beginPath();g.arc(a,b,22,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(a+9,b-1,8,0,7);g.fill();flat(h([[cx-90,-90],[cx+90,-90],[cx+90,-4],[cx-90,-4]]),'#dbe7fb');flat(h([[cx-90,-4],[cx+90,-4],[cx+90,9],[cx-90,9]]),'rgba(80,110,190,.35)')});line(E,8,INK,0,1);line(h([[cx-78,-5],[cx,-8],[cx+78,-5]]),13)});
 brush(h([[-134,-104],[-84,-128],[-24,-98]]),25);brush(h([[34,-120],[100,-158],[158,-124]]),25);
 // 볼록한 볼과 우물우물 입
 brush(h([[134,78],[176,104],[158,158]]),8);brush(h([[10,136],[40,146],[64,122]]),11);
 // 붕어빵: 꼬리부터 한 입, 얼굴이 보이게
 {const F=tf(178,560,1.12,-.3),D=(p,f,o)=>cel(F(p),f,o);D([[-126,6],[-96,-50],[-20,-68],[46,-44],[62,-34],[58,-14],[74,-6],[66,14],[78,26],[60,40],[40,46],[-16,68],[-92,54]],'#f4a840',{sh:'#b85c12',hi:'#ffe9ae',d:[-10,-13],h:[5,9],w:8.5,g2:'#db7c20',over:()=>{[[-22,-32],[-22,2],[-22,36],[10,-16],[10,20],[36,2]].forEach(([a,b])=>line(F([[a-8,b-14],[a+8,b],[a-8,b+14]]),5,'#9a4a0c'));line(F([[-58,-52],[-42,0],[-58,52]]),6,'#9a4a0c');flat(smooth(F([[52,-60],[48,-30],[42,-10],[54,0],[46,18],[56,30],[44,60],[110,60],[110,-60]]),1),'#4d1712');flat(smooth(F([[68,-60],[60,-34],[56,-14],[72,-5],[64,14],[76,27],[60,60],[110,60],[110,-60]]),1),'#ffe2a6')}});
  g.fillStyle=INK;g.beginPath();g.arc(...F([[-84,-14]])[0],9.5,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(...F([[-87,-17]])[0],3.4,0,7);g.fill();line(F([[-112,18],[-98,20],[-90,12]]),5)}
 // 잡은 손
 {const M=tf(150,636,.98,.2);cel(M([[-46,-30],[-6,-50],[42,-36],[54,8],[32,46],[-24,50],[-54,14]]),'#fffdf4',{sh:'#bcd2f7',d:[-9,-10],w:8});[-16,8,32].forEach(q=>brush(M([[q,-42],[q+7,-16],[q,6]]),7))}
 [[300,618,7],[322,640,5],[284,650,5]].forEach(([a,b,c])=>cel(circ(a,b,c),'#e08a2a',{w:3.5}))}

function table(){const top=[[-40,770],[330,776],[470,812],[590,858],[700,880],[830,856],[960,806],[1080,770],[1640,752],[1640,960],[-40,960]];const G=g.createLinearGradient(0,740,0,900);G.addColorStop(0,'#ffc477');G.addColorStop(1,'#d9762a');flat(top,G);clip(top,()=>{for(let i=0;i<9;i++)line([[-20,792+i*17],[400,798+i*18],[820,800+i*20],[1620,776+i*19]],4,'rgba(170,82,20,.5)');line([[-40,776],[330,782],[470,818],[590,864],[700,886],[830,862],[960,812],[1080,776],[1640,758]],9,'#fff0c0',0);
  const cr=(a)=>{line(a,14,'#5c2208',0);line(a.map(([x,y])=>[x+2,y+5]),4,'#ffdf9d',0)};[[[640,872],[520,880],[440,858],[330,884],[250,872]],[[600,870],[500,905]],[[760,868],[900,884],[980,858],[1110,886],[1190,866]],[[330,884],[230,840],[150,858],[60,820],[-20,836]],[[230,840],[200,806]],[[1190,866],[1300,806],[1390,850],[1500,798],[1620,822]],[[1390,850],[1420,890]],[[1300,806],[1290,776]]].forEach(cr)});line(top,9,INK,0,1)}
const shard=(x,y,k,r)=>{const T=tf(x,y,k,r);cel(T([[-34,-10],[8,-24],[36,-2],[10,20],[-22,16]]),'#ffbb66',{sh:'#b85c18',hi:'#fff0c0',d:[-7,-9],h:[4,5],s:0,w:6})};
const dust=(x,y,k)=>{const B=[[-58,8,30],[-22,-14,38],[24,-18,34],[60,6,30],[4,14,36]];g.fillStyle=INK;B.forEach(([a,b,c])=>{g.beginPath();g.arc(x+a*k,y+b*k,c*k+8,0,7);g.fill()});g.fillStyle='#f0cf9c';B.forEach(([a,b,c])=>{g.beginPath();g.arc(x+a*k,y+b*k,c*k,0,7);g.fill()});g.fillStyle='#fff8e6';B.forEach(([a,b,c])=>{g.beginPath();g.arc(x+a*k-3,y+b*k-7*k,c*k*.86,0,7);g.fill()})};

function clash(){
 // 꺾여 누운 거인 팔
 arm([[1236,790],[1130,812],[990,808],[872,796]],[150,182,184,158],'#2fd45a',{beg:-1,sh:'#0f9a48',hi:'#a5ff9c',d:[-6,-34],h:[2,13],w:9,more:at=>{for(const v of[.12,-.16]){const p=[];for(let i=0;i<=20;i++)p.push(at(i/20,v));line(p,v>0?22:11,'#fff',0)}[[.3,.5],[.52,.62],[.72,.5]].forEach(([u,v])=>line([at(u,v+.3),at(u+.03,v),at(u-.01,v-.25)],7,'#0f9a48'))}});
 // 벌어진 손가락
 [[604,752,474,664,-1],[584,786,414,744,0],[588,820,428,828,1]].forEach(([a,b,c,d,e])=>{const m=[(a+c)/2-6,(b+d)/2-16];arm([[a+20,b],m,[c,d]],[70,60,56],'#ff8a1f',{end:-1,sh:'#d64a00',hi:'#ffd08a',d:[-4,-16],h:[3,9],w:8.5})});
 cel([[866,706],[740,692],[620,708],[562,766],[594,842],[720,880],[862,882]],'#ff8a1f',{sh:'#d64a00',hi:'#ffd08a',d:[-6,-34],h:[4,12],w:9});
 cel([[842,694],[896,690],[908,896],[850,900]],'#fff',{sh:'#c4d2f5',d:[-12,-10],s:0,w:8});line([[872,700],[880,890]],5,'#0f9a48',0);
 // 주인공 팔과 손
 {const M=tf(722,708,1.86,.12);cel(M([[-62,-34],[-20,-58],[36,-52],[63,-14],[60,30],[26,53],[-34,51],[-66,20]]),'#fffdf4',{sh:'#bcd2f7',d:[-14,-20],w:9});[-34,-6,22].forEach(q=>brush(M([[q,0],[q-4,26],[q+2,50]]),10));brush(M([[-62,-2],[-30,-15],[4,-5]]),9)}}

function draw(){g.scale(K,K);bg();layer(giant,10);[[886,176,1.5,.25],[1500,236,1.5,-.3],[838,300,1.05,.35],[1528,372,1.1,-.35],[1452,470,1.2,-.1]].forEach(d=>layer(()=>drop(...d),5,0));layer(hero,10);table();layer(()=>{[[352,852,.62],[1355,846,.7]].forEach(d=>dust(...d));clash()},8);
 [[560,404,1,.4],[680,330,1.35,-.5],[806,470,1.1,.8],[628,232,.8,1.4],[770,196,.7,.2],[524,250,.7,-.9],[868,600,.9,.1],[70,760,1.1,.5],[1440,770,1.2,-.3],[560,130,.55,.7]].forEach(d=>layer(()=>shard(...d),5,0));
 // 힘이 터지는 선
 [[560,560,520,470],[900,640,960,570],[640,500,630,410],[800,520,850,430]].forEach(q=>{});
 const V=g.createRadialGradient(760,470,520,800,450,1120);V.addColorStop(0,'rgba(0,20,120,0)');V.addColorStop(1,'rgba(0,30,150,.16)');g.fillStyle=V;g.fillRect(0,0,W,H)}
window.go=()=>{draw();return cv.toDataURL('image/png')};
