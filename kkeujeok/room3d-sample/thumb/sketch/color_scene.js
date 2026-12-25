// 11번 구도, 밝은 만화 색
const kimC=(T,n=26)=>{const O=(p,c,h)=>{K(c,h);shape(T(p),{h:{a:.4}})};
 O([[-240,-92],[-215,-165],[-130,-218],[0,-240],[130,-215],[210,-160],[242,-92]],'#e8232f','#a80f2c');
 // 배춧잎 켜켜이
 for(let r=0;r<3;r++)for(let i=0;i<7-r;i++){const x=-190+r*30+i*(380-r*60)/(6-r),y=-108-r*42-14*Math.sin(i*2+r),w=48,a=(i-3+r/2)*.14,R=(u,v)=>[x+u*Math.cos(a)-v*Math.sin(a),y+u*Math.sin(a)+v*Math.cos(a)];
  const L=[R(-w,16),R(-w*.9,-14),R(-w*.4,-32),R(0,-26),R(w*.45,-36),R(w*.95,-12),R(w,16),R(0,24)];O(L,(i+r)%3?'#ff5a3c':'#ff8a4a','#dc2030');K('#fff3d0','#ffd49a');shape(T([R(-14,18),R(-9,-8),R(0,-18),R(9,-8),R(14,18),R(0,22)]),{w:2.6});thin(T([R(-8,-4),R(-26,-20)]),{s:0});thin(T([R(8,-4),R(28,-22)]),{s:0});
  g.fillStyle='rgba(255,255,255,.9)';g.beginPath();const c=T([R(-w*.55,-10)])[0];g.ellipse(c[0],c[1],11,5,-.6+a,0,7);g.fill()}
 for(let i=0;i<34;i++){const x=rr(-215,215),y=-104-rr(0,1)*110*(1-(x/250)**2);K(i%4?'#c80f22':'#54c83c','#8a0a1a');const c=T([[x,y]])[0],z=i%4?rr(3,6):rr(6,10);g.fillStyle=PAPER;g.beginPath();g.ellipse(c[0],c[1],z*1.4,z*.8,rr(0,3),0,7);g.fill()}
 for(let i=0;i<16;i++){const x=rr(-205,205),y=-110-rr(0,1)*105*(1-(x/250)**2),c=T([[x,y]])[0];g.fillStyle='#fff3cf';g.strokeStyle=INK;g.lineWidth=1.4;g.beginPath();g.ellipse(c[0],c[1],7,4,rr(0,3),0,7);g.fill();g.stroke()}};
function room(){const G=(x0,y0,x1,y1,...c)=>{const q=g.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>q.addColorStop(i/(c.length-1),k));return q};
 g.save();g.filter='blur(5px)';g.fillStyle=G(0,0,0,800,'#ffe9a8','#ffd48a');g.fillRect(0,0,W,800);
 // 창밖 파란 하늘
 g.fillStyle='#fff';g.fillRect(760,-30,560,520);g.fillStyle=G(0,0,0,480,'#38b6ff','#bdf0ff');g.fillRect(785,-10,510,475);g.fillStyle='#fff';[[880,330,60],[950,300,80],[1030,335,60],[1190,150,46],[1240,130,60]].forEach(([x,y,z])=>{g.beginPath();g.arc(x,y,z,0,7);g.fill()});g.fillStyle='#6fd66a';g.beginPath();g.ellipse(900,500,260,90,0,0,7);g.ellipse(1220,510,260,110,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(1030,-20,20,490);g.fillRect(780,220,520,16);
 // 찬장과 조리대
 g.fillStyle='#4fd0c0';g.fillRect(1340,-20,300,250);g.fillStyle='#37b3a6';g.fillRect(1340,218,300,16);g.fillRect(1480,-20,8,240);g.fillStyle='#ffd23a';g.beginPath();g.arc(1462,150,10,0,7);g.arc(1506,150,10,0,7);g.fill();
 g.fillStyle='#fff7e0';g.fillRect(620,560,1000,46);g.fillStyle='#4fd0c0';g.fillRect(620,606,1000,200);g.fillStyle='#37b3a6';[820,1020,1220,1420].forEach(x=>g.fillRect(x,606,8,200));g.fillStyle='#ff6a5a';g.beginPath();g.ellipse(1190,520,66,46,0,0,7);g.fill();g.fillStyle='#fff';g.fillRect(1120,500,140,12);g.fillStyle='#58c24a';g.beginPath();g.arc(735,500,46,0,7);g.arc(690,520,36,0,7);g.arc(775,525,36,0,7);g.fill();g.fillStyle='#ff8a3a';g.fillRect(695,530,80,44);
 g.restore();g.fillStyle=G(0,790,0,900,'#f6b26a','#d98242');g.fillRect(0,790,W,110);g.strokeStyle='rgba(140,70,30,.5)';g.lineWidth=3;[822,858].forEach(y=>{g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()});for(let i=0;i<14;i++){g.beginPath();g.moveTo(i*130+(i%2)*40,790);g.lineTo(i*150-70+(i%2)*40,900);g.stroke()}
 // 햇살
 g.save();g.globalCompositeOperation='screen';g.fillStyle='rgba(255,240,170,.35)';[[800,-20,980,-20,520,900,180,900],[1080,-20,1240,-20,980,900,700,900]].forEach(q=>{g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(q[2],q[3]);g.lineTo(q[4],q[5]);g.lineTo(q[6],q[7]);g.fill()});g.restore()}
const glow=(f,c,b,n=2)=>{const z=document.createElement('canvas');z.width=W;z.height=H;const m=g.getTransform();const G0=g;return z};
function layer(f,rim){const z=document.createElement('canvas');z.width=W;z.height=H;const o=g;g=z.getContext('2d');f();g=o;if(rim){g.save();g.shadowColor=rim[0];g.shadowBlur=rim[1];for(let i=0;i<(rim[2]||3);i++)g.drawImage(z,0,0);g.restore();const u=document.createElement('canvas');u.width=W;u.height=H;const q=u.getContext('2d');for(let i=0;i<16;i++)q.drawImage(z,Math.cos(i*.393)*7,Math.sin(i*.393)*7);q.globalCompositeOperation='source-in';q.fillStyle=rim[3]||'#fff';q.fillRect(0,0,W,H);g.drawImage(u,0,0)}g.drawImage(z,0,0)}
const sh=(x,y,rx,ry,a=.35)=>{g.save();g.globalAlpha=a;g.fillStyle='#4a1f5a';g.filter='blur(7px)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.restore()};
window.color=async(o={})=>{await document.fonts.load('400 60px "Black Han Sans"','엄마 김치500kg');window.NT=!!o.nt;sd=72;g.setTransform(1,0,0,1,0,0);room();
 // 주인공 뒤 빛
 {const q=g.createRadialGradient(400,430,40,400,430,620);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.45,'rgba(255,246,150,.9)');q.addColorStop(1,'rgba(255,214,60,0)');g.fillStyle=q;g.fillRect(0,0,1100,900);g.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<22;i++){const a=i*.2856+.1,w=.05;g.beginPath();g.moveTo(400,430);g.lineTo(400+900*Math.cos(a-w),430+900*Math.sin(a-w));g.lineTo(400+900*Math.cos(a+w),430+900*Math.sin(a+w));g.globalAlpha=.45;g.fill()}g.globalAlpha=1}
 sh(420,868,300,26,.45);sh(930,850,330,24,.35);sh(1385,872,150,16,.4);crack(400,850,1.4);K('#e59a55','#a85a2a');[[230,880,13],[560,872,16],[650,790,10],[180,800,9]].forEach(b=>blob(...b));
 layer(()=>{SKN=['#ffe0c2','#f5ab90'];mama(1385,592,.475,.08);const q=[1545,850];K('#ff5d8f','#d3306c');shape([[q[0]-26,q[1]-8],[q[0]+30,q[1]-16],[q[0]+36,q[1]+10],[q[0]-24,q[1]+16]],{h:{a:.5}});SKN=['#ffffff','#c4c0fb']},['rgba(255,255,255,.9)',14,2]);
 layer(()=>{const k=.76,x=400,y=385,T=body(x,y,k);
  arm(T,k,[-196,30],[-330,150],[-300,-70],{in:-1,fold:1});const c=T([[-300,-110]])[0];chop(c[0],c[1]+10,.55,-.05);hand(c[0],c[1],.72,0,{fist:1});K('#ff5a3c','#c4122a');blob(c[0]-8,c[1]-192,34);K('#fff3d0','#ffd49a');blob(c[0]-14,c[1]-196,12);
  arm(T,k,[196,30],[430,285],[648,165],{in:1});const d=T([[668,98]])[0];hand(d[0],d[1],1.25,.05,{});
  tub(905,235,1.42,-.07,'엄마 김치',{food:o.food||kimC,t2:'500kg',z:96,tc:'#d3122e'});
  scarf(x,y-8,.60,{});head(x,205,.66,{look:[.35,.1],open:.5,mouth:'chew',fx:14,bq:[[.1,0],[.6,1.1]]})},['rgba(255,240,120,1)',26,3]);
 g.strokeStyle=INK;spd(1385,470,9,185,230,-2.7,-.45);
 return cv.toDataURL('image/png')};
