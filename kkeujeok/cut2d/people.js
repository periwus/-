// 시험본 말투의 새 인물들: 보통 사람(person), 근육 거인(hulk)
import{g,INK,PI,S,cl,mx,poly,line,ell,at,stroke,fill,cel,seg,chain,eye,iris,mouth}from'/cut2d/cut.js';
import{blob}from'/cut2d/cast.js';
const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const shoe=(c,sole='#f4efe6',s=1)=>()=>at(0,0,0,s,()=>{cel(poly([[-13,-8],[6,-9],[14,-1],[30,3],[31,13],[-15,13]],4),c,6);line([[-14,9],[30,9]],2,sole)});
export const shade=(h,k)=>{const n=parseInt(h.slice(1),16),f=s=>Math.round(cl(((n>>s)&255)*k,0,255)).toString(16).padStart(2,'0');return'#'+f(16)+f(8)+f(0)};
/* 머리: 목이 (0,0), 앞은 +x */
const HAIR={
 short:h=>{cel(poly([[-37,-40],[-39,-84],[-25,-108],[8,-116],[34,-104],[39,-78],[27,-86],[8,-86],[-8,-82],[-15,-62],[-21,-40]],7),h,9);line([[-6,-112],[-14,-94]],2);line([[14,-112],[20,-96]],2)},
 part:h=>{cel(poly([[-37,-38],[-39,-84],[-26,-110],[4,-120],[36,-108],[40,-72],[32,-80],[4,-98],[-8,-80],[-15,-60],[-21,-38]],7),h,9);line([[4,-118],[-4,-98]],2)},
 flat:h=>{cel(poly([[-36,-46],[-37,-84],[-34,-118],[34,-122],[37,-84],[30,-90],[-8,-88],[-15,-66],[-21,-46]],4),h,9);for(const x of[-22,-8,6,20])line([[x,-118],[x-1,-104]],2)},
 comb:h=>{cel(poly([[-37,-40],[-40,-86],[-28,-112],[-4,-122],[30,-124],[52,-108],[44,-90],[24,-88],[4,-90],[-10,-82],[-16,-62],[-22,-40]],9),h,11,()=>{line([[-30,-92],[-8,-108],[34,-110]],2.4,'#c96f12',1);line([[-32,-78],[-14,-94],[18,-98]],2.4,'#c96f12',1)});},
 bowl:h=>{cel(poly([[-37,-44],[-40,-84],[-24,-110],[10,-114],[37,-98],[40,-70],[28,-74],[6,-73],[-12,-74],[-16,-44]],9),h,9);line([[2,-108],[-2,-92]],2)},
 bob:h=>{cel(poly([[-40,-14],[-44,-80],[-26,-110],[8,-117],[36,-104],[41,-74],[28,-84],[6,-90],[-8,-80],[-13,-46],[-18,-12]],8),h,10);line([[-28,-94],[-32,-40]],2)},
 pony:h=>{cel(poly([[-34,-96],[-62,-84],[-66,-30],[-52,-24],[-42,-72]],8),h,8);HAIR.part(h)},
 bun:h=>{cel(ell(-22,-122,17),h,7);HAIR.part(h)},
 bald:h=>{cel(poly([[-37,-38],[-37,-72],[-24,-86],[-15,-72],[-18,-52],[-22,-36]],6),h,6);for(const x of[-6,2,10])line([[x,-98],[x+5,-112]],2.2)},
 perm:h=>blob([[-34,-54,15],[-38,-78,17],[-27,-101,17],[-7,-113,18],[15,-110,17],[33,-95,15],[-18,-80,15]],h,8)};
const acc={gl:c=>(lx)=>{for(const x of[lx+3,lx+25]){const p=poly([[x-12,-65],[x+11,-65],[x+10,-45],[x-11,-45]],5);g.fillStyle='rgba(220,240,255,.35)';g.fill(p);stroke(p,3.6,c)}line([[lx+13,-56],[lx+15,-56]],3,c);line([[lx-9,-57],[-20,-54]],3,c)},must:c=>lx=>cel(poly([[lx+2,-27],[lx+9,-34],[lx+22,-34],[lx+29,-27],[lx+20,-29],[lx+14,-31],[lx+9,-28]],2),c,0,null,2.4),beard:c=>()=>cel(poly([[-14,-42],[-8,-26],[8,-26],[18,-34],[34,-32],[30,-12],[14,2],[-8,0]],7),c,6,null,3)};
export const face=(o)=>(f,d,t)=>{chain([seg([0,8],[2,-20],[[0,o.nw||13],[1,o.nw||13]],o.sk)]);if(!f.none)cel(poly([[-30,-34],[-31,-74],[-14,-100],[16,-100],[34,-80],[35,-54],[40,-46],[35,-38],[31,-18],[14,-4],[-8,-6]],10),f.red?'#f08a6c':o.sk,16);const lx=4+(d.lookX||0),ly=d.lookY||0;
 if(!f.none){S.ic=o.ic||['#8a5230','#2f8f5a','#3a7bd8','#a8602a','#5a4ac8'][Math.floor((o.ph||0)*7)%5];if(o.beard)acc.beard(o.beard)(lx);cel(ell(-18,-48,7,10),f.red?'#f08a6c':o.sk,4,null,3);eye(lx+4,-55+ly,f,1.12);eye(lx+25,-55+ly,f,1.12);const b=f.brow||0,u=f.up||0;line([[lx-5,-75+ly-u+b*5],[lx+11,-76+ly-u-b*4]],4.4,o.brow||o.hair||INK);line([[lx+19,-76+ly-u-b*4],[lx+33,-75+ly-u+b*5]],4.4,o.brow||o.hair||INK);if(o.gl)acc.gl(o.gl)(lx);line([[lx+15,-46],[lx+19,-38],[lx+13,-37]],2.2);if(o.must)acc.must(o.must)(lx);mouth(lx+14,-21+(o.must?3:0),f,1);if(f.blush){g.fillStyle='rgba(255,110,120,.5)';g.fill(ell(lx-6,-36,7,4));g.fill(ell(lx+30,-36,5,4))}}
 (HAIR[o.hs]||HAIR.short)(o.hair||'#2b2233');if(f.none)cel(poly([[-34,-20],[-36,-84],[-20,-104],[16,-106],[36,-88],[36,-24],[20,-10],[-18,-10]],12),o.hair||'#2b2233',16);o.hat?.(t);
 if(f.sweat)for(const[x,y,k]of[[-26,-92,0],[42,-84,.45]]){const u=(t*1.1+k)%1;at(x,y+u*30,0,.8*(1-u*.4),()=>cel(new Path2D('M0,-14 C9,-2 9,9 0,9 C-9,9 -9,-2 0,-14Z'),'#8fdcff',4,null,2.6))}
 if(f.vein)at(-8,-88,0,1+.15*Math.sin(t*40),()=>{line([[-8,0],[-2,-5],[3,0],[9,-4]],2.6,'#b8323a');line([[-2,-5],[-2,-10]],2.4,'#b8323a')})};
/* 보통 사람. o: T 몸통, sw 어깨, sk, top, pants, tt(옷 꼴), hs, hair, gl, must … */
export const person=o=>{const sk=o.sk||'#f2cda9',top=o.top||'#5aa6d8',pn=o.pants||'#4a4f7e',T=o.T||112,w=o.sw||74,k=w/74,sl=o.sleeve||top,bare=o.bare;return{T,sw:w,sd:19,ua:o.ua||62,fa:o.fa||62,th:o.th||60,sn:o.sn||58,ft:13,hs:o.hands||1.02,ph:o.ph||1,sk,shoe:shoe(o.shoe||'#4a4258','#f4efe6'),
 leg:(h,q,a)=>chain([seg(h,q,[[0,19*k],[.5,18*k],[1,14]],pn),seg(q,a,[[0,14],[1,13]],pn)]),
 arm:(s,e,h)=>{const n=[h[0]+(e[0]-h[0])*.1,h[1]+(e[1]-h[1])*.1];chain([seg(s,e,[[0,14*k],[.4,14*k],[1,11]],bare?sk:sl),seg(e,n,[[0,11],[.35,12],[1,9.5]],bare?sk:sl)]);if(bare)chain([seg(s,mx(s,e,.6),[[-.08,15*k],[1,17*k]],sl)])},
 torso(d,b){const B=poly([[-34*k,10],[36*k,10],[40*k,-34],[42*k,-b+16],[27*k,-b-3],[-24*k,-b-3],[-40*k,-b+14],[-38*k,-34]],8);cel(B,top,18,()=>{o.deco?.(b,k);
   if(o.tt==='suit'){g.fillStyle=o.inner||'#ffffff';g.fill(poly([[-6,-b-8],[30*k,-b-8],[16,-b+58]],2));line([[-8,-b-4],[15,-b+58],[32*k,-b-4]],3);line([[15,-b+58],[13,12]],2.6);if(o.tie)cel(poly([[7,-b+2],[18,-b+2],[21,-b+44],[15,-b+54],[9,-b+44]],2),o.tie,3,null,2.4);if(o.bow){cel(poly([[13,-b+8],[-6,-b-2],[-6,-b+18]],3),o.bow,3,null,2.8);cel(poly([[13,-b+8],[30,-b-2],[30,-b+18]],3),o.bow,3,null,2.8)}}
   if(o.tt==='zip'){line([[12,-b],[10,12]],3);rect(-60,-4,130,20,shade(top,.8));line([[-60,-4],[70,-4]],2.4)}
   if(o.tt==='check'){for(let x=-40;x<50;x+=20)rect(x,-b-10,6,b+30,'rgba(20,40,60,.28)');for(let y=-b;y<10;y+=20)rect(-60,y,130,6,'rgba(20,40,60,.28)')}
   if(o.tt==='stripe')for(let y=-b+10;y<10;y+=22)rect(-60,y,130,10,'#fdfbf4');
   if(o.apron){g.fillStyle=o.apron;g.fill(poly([[-18,14],[50,14],[50,-b+34],[-4,-b+34],[-18,-50]],5));line([[-18,14],[-18,-50],[-4,-b+34],[50,-b+34]],3);line([[-4,-b+34],[-14,-b-4]],5)}
   line([[-28*k,-30],[-14*k,-37]],2);line([[16*k,-22],[30*k,-17]],2)});if(o.lan){line([[-8,-b],[12,-b+48],[26,-b]],3.4,o.lan);cel(poly([[2,-b+48],[22,-b+48],[22,-b+74],[2,-b+74]],3),'#fff',3,null,2.8)}if(o.neckt)cel(poly([[-20*k,-b-5],[24*k,-b-5],[20*k,-b+7],[-16*k,-b+7]],4),o.neckt,4,null,3)},
 head:face({...o,sk})}};
/* 근육 거인: 팔·가슴이 큰 사람 */
export const hulk=o=>{const sk=o.sk,A=o.sleeve||sk,gl=o.glove||sk;return{T:190,sw:o.sw||180,sd:36,ua:120,fa:114,th:o.th||86,sn:o.sn||88,ft:15,hs:1.75,ph:o.ph||1.2,sk:gl,shoe:shoe(o.shoe||'#3a3346',o.sole||'#8a80a8',1.35),
 leg:(h,k,a)=>chain([seg(h,k,[[0,40],[.4,38],[1,26]],o.pants),seg(k,a,[[0,25],[.4,27],[1,21]],o.pants)]),
 arm:(s,e,h)=>{chain([seg(s,e,[[-.06,32,30],[.18,49,40],[.5,49,36],[.8,33,28],[1,26,25]],A),seg(e,mx(e,h,.97),[[0,28,28],[.3,40,33],[.62,31,27],[1,20,19]],A)]);const a=Math.atan2(e[1]-s[1],e[0]-s[0]);at(...mx(s,e,.52),a,1,()=>{line([[-30,14],[-4,25],[24,16]],2.6,INK,1);line([[-24,-32],[-2,-36]],2)});at(...mx(e,h,.35),Math.atan2(h[1]-e[1],h[0]-e[0]),1,()=>{line([[-6,12],[26,8]],2.2);line([[-10,-14],[16,-18]],2)});if(o.cuff)chain([seg(mx(e,h,.74),mx(e,h,.99),[[0,28],[1,26]],o.cuff)]);if(o.strap)chain([seg(mx(s,e,-.2),mx(s,e,.12),[[0,30,26],[1,44,38]],o.top)])},
 torso(d,T){cel(poly([[-48,10],[52,10],[62,-60],[96,-126],[92,-T+10],[46,-T-13],[-46,-T-13],[-94,-T+12],[-92,-120],[-56,-58]],12),o.top,42,()=>{o.deco?.(T);line([[-72,-118],[-40,-96],[-4,-104]],2.8,INK,1);line([[18,-104],[56,-98],[80,-120]],2.8,INK,1);line([[-34,-46],[-14,-42]],2.2);line([[18,-42],[40,-48]],2.2)});if(o.belt)cel(poly([[-52,-8],[56,-8],[54,14],[-50,14]],4),o.belt,6,null,3.6);o.over?.(T)},
 head(f,d,t){chain([seg([-4,12],[0,-22],[[0,42],[1,32]],sk)]);at(0,-8,0,o.hsz||1.06,()=>face({...o,nw:26})(f,d,t));if(o.collar)cel(poly([[-44,14],[-36,-10],[-14,2],[12,6],[38,-8],[46,14],[12,24]],6),o.collar,7)}}};
/* ---------- 이번 편에 나오는 사람들 ---------- */
export const GYMB=hulk({sk:'#c98a5e',top:'#ffcb2e',pants:'#3f4470',hs:'flat',hair:'#2a2438',shoe:'#ff5a4a',strap:1,belt:'#8a4a2a',hat:()=>{cel(poly([[-38,-86],[38,-90],[38,-76],[-38,-72]],3),'#ff4d5e',4,null,3.4)},deco:T=>{g.fillStyle='#c98a5e';g.fill(poly([[-40,-T-20],[52,-T-20],[26,-T+44],[-14,-T+44]],14));line([[-40,-T-16],[-14,-T+44],[26,-T+44],[52,-T-16]],3)}});
export const CAPT=hulk({sk:'#f6d3ae',top:'#22b866',sleeve:'#22b866',glove:'#ff9130',cuff:'#ffffff',pants:'#1a9c56',shoe:'#ff9130',sole:'#fff',hs:'comb',hair:'#f39a26',brow:'#b86a10',collar:'#1a9c56',hsz:1.12,sw:190,belt:'#ffffff',deco:T=>{line([[4,-T-14],[4,12]],5,'#fff');line([[4,-T-14],[4,12]],2)},over:T=>{at(42,-112,0,1,()=>{cel(ell(0,0,25),'#4aa8f0',7,()=>{g.fillStyle='#7fe06a';g.fill(ell(-9,-9,13,8,.4));g.fill(ell(11,8,10,12,-.3));g.fill(ell(-8,16,9,5))},3.4)})}});
export const KIM=person({sk:'#f4d2b0',top:'#2fae92',tt:'suit',tie:'#ff9a3a',pants:'#3a3f66',hs:'part',hair:'#2a2438',gl:'#ff4a5e',lan:0,ph:2.6,shoe:'#6a4a3a'});
export const MC=person({sk:'#eab98f',top:'#7a3fd0',tt:'suit',bow:'#ffcf2e',pants:'#5a2fa8',hs:'comb',hair:'#3a2a3a',must:'#3a2a3a',shoe:'#2a2040',ph:.4});
export const KID=person({T:78,sw:58,ua:44,fa:42,th:36,sn:34,sk:'#f7d8b8',top:'#ff9a3a',tt:'stripe',pants:'#2f8fd0',hs:'bowl',hair:'#5e3c2c',shoe:'#ff4d5e',hands:.9,ph:3});
export const MOM=person({T:104,sw:66,sk:'#f6d3b4',top:'#ff8fc0',tt:'zip',pants:'#6a5ab8',hs:'bob',hair:'#4a2c3a',shoe:'#fff',ph:1.7});
export const UNCLE=person({T:116,sw:92,sk:'#e3aa80',top:'#c98a4a',apron:'#fff3d8',pants:'#5a5470',hs:'bald',hair:'#8a8398',must:'#8a8398',ph:.8});
export const BOSS=person({T:122,sw:92,sk:'#e8b48c',top:'#3f4a86',tt:'suit',tie:'#e8324a',pants:'#333c70',hs:'part',hair:'#3a3346',must:'#3a3346',shoe:'#2a2040',ph:2});
/* 서연: 보라 단발, 머리핀, 큰 눈, 분홍 가디건 */
const HB='M-6,-118 C-46,-118 -58,-86 -56,-52 C-55,-26 -56,-8 -46,6 C-36,14 -20,12 -10,6 L34,6 C46,4 52,-8 50,-30 C54,-70 50,-116 -6,-118Z',FC='M-26,-60 C-28,-92 -4,-102 14,-101 C36,-98 42,-74 41,-54 C40,-32 30,-12 14,-4 C6,-1 -4,-4 -12,-12 C-22,-24 -26,-42 -26,-60Z',
 BG='M-34,-26 C-40,-56 -44,-116 4,-119 C44,-118 50,-86 46,-46 C44,-34 41,-30 39,-28 C42,-46 41,-62 34,-75 C31,-70 27,-69 22,-68 C23,-74 22,-79 20,-83 C14,-73 4,-68 -8,-67 C-6,-71 -5,-75 -5,-79 C-14,-70 -19,-58 -19,-44 C-19,-34 -21,-26 -24,-18 C-29,-18 -33,-21 -34,-26Z';
const seoHead=(f,d,t)=>{const h='#7a4fc9',sk=f.red?'#ff9d86':'#ffe3cd',lx=5+(d.lookX||0),ly=d.lookY||0,sw=1.6*Math.sin(t*2.6);
 cel(new Path2D(HB),h,12,()=>{line([[-46,-60],[-44,-8]],2,'#5a34a8',1);line([[-34,-40],[-33,4]],2,'#5a34a8',1)});
 if(f.none){return}
 chain([seg([0,10],[3,-16],[[0,10.5],[1,10.5]],'#f7cdb2')]);cel(new Path2D(FC),sk,11);
 g.fillStyle=f.blush||f.red?'rgba(255,95,125,.55)':'rgba(255,130,150,.32)';g.fill(ell(lx-9,-33+ly*.5,8,4.6));g.fill(ell(lx+29,-33+ly*.5,6,4.4));
 S.ic='#6a3ad8';S.ic2='#2a1a5c';const ex=(f.ex||0)*.7,ey=(f.ey||0)*.6,u=f.up||0,b=f.brow||0;
 for(const[x,q]of[[lx,1],[lx+24,.88]]){const y=-48+ly,W=8.3*q*(f.wide?Math.min(1.22,.96+.18*f.wide):1),H=(f.wide?12.6:11.8)*(1-(f.sq||0)*.8),o=q===1?-1:1;
  if(f.shut){const e=f.shut>0&&!((f.sm||0)>0)?4:-4;line([[x-W,y+1],[x,y+1+e],[x+W,y+1]],3.2,INK,1);line([[x+o*W,y+1],[x+o*(W+5),y+1-(e<0?-3:3)]],2.4);continue}
  {const q2=f.sq||0,wd=(f.wide||0)>1.25;if(wd){cel(ell(x,y,W+2.4,H+1.4),'#fff',0,null,2);iris(x+ex*.7,y+ey*.7,W*.72,H*.74)}else iris(x+ex,y+ey+(q2?1.5:0),W,H)}g.strokeStyle=INK;g.lineCap='round';g.lineWidth=3.5;g.beginPath();g.moveTo(x-o*(W+.8),y-H*.5);g.quadraticCurveTo(x-o*W*.2,y-H*1.42,x+o*(W+1),y-H*.38);g.quadraticCurveTo(x+o*(W+2),y-H*.18,x+o*(W+4.6),y-H*.2);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(x+o*W*.72,y-H*.78);g.quadraticCurveTo(x+o*(W+.5),y-H*.84,x+o*(W+3.2),y-H*.98);g.stroke();}
 
 line([[lx+14.6,-32.5+ly*.6],[lx+16.4,-31.2+ly*.6]],2,'#d98a72');mouth(lx+13,-20+ly*.5,f,.82);
 cel(new Path2D(BG),h,7,()=>{g.strokeStyle='rgba(214,180,255,.75)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-22,-92);g.quadraticCurveTo(0,-107,28,-97);g.stroke();line([[-12,-114],[-20,-88]],1.8,'#5a34a8',1);line([[16,-116],[24,-94]],1.8,'#5a34a8',1)});
 S.ic2=0;{const c=Math.max(-.22,b);line([[lx-9,-66+ly-u+c*4.5],[lx-1,-69.5+ly-u],[lx+8,-68+ly-u-c*4.5]],2.8,'#3d2478',1);line([[lx+18,-68+ly-u-c*4.5],[lx+25,-69.5+ly-u],[lx+31,-66+ly-u+c*4.5]],2.8,'#3d2478',1)}
 at(-20+sw*.1,-84,-.5,1,()=>{cel(ell(-6,0,7.5,5),'#ffd63a',0,null,2.6);cel(ell(7,0,7.5,5),'#3ad8f0',0,null,2.6);cel(ell(.5,0,3,3),'#fff',0,null,2)});
 if(f.sweat)for(const[x,y,k]of[[-30,-88,0],[46,-82,.45]]){const q=(t*1.1+k)%1;at(x,y+q*30,0,.8*(1-q*.4),()=>cel(new Path2D('M0,-14 C9,-2 9,9 0,9 C-9,9 -9,-2 0,-14Z'),'#8fdcff',4,null,2.6))}
 if(f.vein)at(-8,-96,0,1+.15*Math.sin(t*40),()=>{line([[-8,0],[-2,-5],[3,0],[9,-4]],2.6,'#b8323a');line([[-2,-5],[-2,-10]],2.4,'#b8323a')})};
export const SEO=person({T:104,sw:60,sk:'#ffe3cd',top:'#ff8cc0',pants:'#3f78e8',hs:'bob',hair:'#7a4fc9',shoe:'#fff',ph:1.1,hands:.94,deco:(b,k)=>{g.fillStyle='#ffffff';g.fill(poly([[2*k,14],[24*k,14],[26*k,-b-8],[-10*k,-b-8]],3));line([[2*k,14],[-10*k,-b-6]],2.8);line([[24*k,14],[27*k,-b-6]],2.8);cel(poly([[7,-b+10],[-12*k,-b-6],[-16*k,-b+12],[-2,-b+24]],2),'#ffffff',3,null,2.6);cel(poly([[9,-b+10],[27*k,-b-6],[30*k,-b+10],[18,-b+23]],2),'#ffffff',3,null,2.6);for(const y of[-62,-40,-18])cel(ell(-3+(y+62)*.09,y,2.8),'#ffcf2e',0,null,1.8);g.fillStyle='#ee6aa6';g.fillRect(-60,2,64,12)}});SEO.head=seoHead;
