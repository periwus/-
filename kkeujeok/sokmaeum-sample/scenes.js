// 하루 1분 속마음 — 도입부 시험 영상 2판 (새 캐릭터 + 빠른 카메라)
STYLE=new URLSearchParams(location.search).get('style')||'kk';const KK=STYLE==='kk';
const press=(x,y)=>KK?dot(x,y,17,INK):oval(x,y,36,36,{fill:K.skin,w:15});
const fig=KK?figKK:fig2,blinkAt=(u,...ts)=>ts.some(t=>u>t&&u<t+.12);
const type=(s,k)=>[...s].slice(0,Math.floor(cl(k)*[...s].length+.001)).join('');
const hand=(s,x,y,size,o={})=>txt(s,x,y,size,{font:'Gaegu',weight:700,...o});
const boss={hair:'boss',tie:true,pants:C.blue},EAR=KK?[84,-318]:[104,-306];
const line=(y,ink)=>poly([[-2600,y],[W+2600,y]],false,{w:8,ink:ink||C.ink});
const ground=(y,c,ink)=>{ctx.fillStyle=c;ctx.fillRect(-2600,y,W+5200,3000);line(y,ink)};
const flat=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
function table(x,y,w,h,o={}){rect(x+30,y+20,w-60,h,{fill:o.front||'#d9b48a',ink:o.ink});rect(x,y-14,w,36,{fill:o.top||'#f0d3ab',ink:o.ink})}
function steam(x,y,u,ink){for(const d of[-18,18]){const p=[];for(let i=0;i<6;i++)p.push([x+d+Math.sin(i*1.4+u*4)*9,y-i*15]);smooth(p,false,{w:6,ink:ink||C.gray,j:.5})}}
function bowl(x,y,s,c){group(x,y,s,0,()=>{smooth([[-40,0],[-32,30],[-14,40],[14,40],[32,30],[40,0]],false,{fill:c||C.white,w:7});oval(0,0,41,11,{fill:C.white,w:7,j:.7})})}
const S=[
{d:3.2,cap:u=>u<1.35?'만약 하루에 딱 한 번,':'남의 속마음이 들린다면요?',out:[1500,0],
 shots:[{a:0,f:[150,500,1.75,-.05],t:[1010,520,1.45,.03],mv:1.35,lin:1},{a:1.35,whip:1,f:[1455,430,2.0,.07]},{a:2.15,f:[960,520,1.9,-.08],t:[960,505,2.7,-.1],mv:.3,k:.3}],hits:[[1.5,16]],
 draw(u){bg('#dff1fb');for(let i=0;i<14;i++)flat(-900+i*270,330+rnd(i)*230,230,700,'#c9e4f3');ground(862,'#f3ead9');const hot=pop(p01(u,1.4,1.7));
  if(hot>.3)burst(1490-u*26,330,205,240+10*Math.sin(u*18),12,{ink:C.red});
  [[-190,1,1.7],[120,1,.2],[430,1,1.4],[1490,-1,2.2],[1830,-1,.9],[2140,-1,3]].forEach(([x0,dir,ph],i)=>{const x=x0+dir*u*26,big=i===3?hot:0;
   fig({x,y:862,s:.86,flip:dir<0,...walk(u*7+ph),lean:4,face:{look:[10,0],mouth:i%2?'smile':'flat',blink:blinkAt(u,.5+i*.4)}});
   const y=362-Math.sin(u*3+i)*7-big*28,w=210+big*110,h=140+big*70;cloud(x,y,w,h,{fill:big>.1?C.yellow:C.white,to:[x+4,476],ts:.7});
   if(big>.1)heart(x,y,1.25*big+.14*Math.sin(u*12));else if(i%2)for(let k=0;k<3;k++)dot(x-36+k*36,y,9,C.ink);else smooth([...Array(9)].map((_,k)=>[x-56+k*14,y+(k%2?16:-16)]),false,{w:6})});
  const h=u>1.45;fig({x:960,y:900,s:1.2,scarf:true,t:u,tilt:h?.1:Math.sin(u*3)*.04,hR:h?[EAR[0]+4,EAR[1]+Math.sin(u*14)*2]:undefined,eR:h?1:-1,al:70,face:{look:h?[14,-6]:[Math.sin(u*4)*12,-3],browH:h?9:3,mouth:h?'o':'flat',blink:blinkAt(u,.8,2.6)}})}},
{d:1.8,cap:()=>'대신, 딱 1분이에요.',in:[1500,0],hits:[[.62,34]],
 shots:[{a:0,f:[640,500,2.6,.35],t:[900,530,1.0,-.03],mv:.45},{a:.62,whip:1,f:[1330,490,1.55,.07],t:[1040,520,1.08,0],mv:.9}],
 draw(u){bg(C.yellow);for(let i=0;i<18;i++){const a=i/18*Math.PI*2+u*.35;ctx.beginPath();ctx.moveTo(960,520);ctx.lineTo(960+Math.cos(a)*3500,520+Math.sin(a)*3500);ctx.lineTo(960+Math.cos(a+.17)*3500,520+Math.sin(a+.17)*3500);ctx.fillStyle='#ffd75f';ctx.fill()}
  group(620,500,1,Math.sin(u*24)*.02,()=>watch(0,30,250,{frac:1-u*.09,rim:C.white}));
  const k=p01(u,.5,.62);if(k>0)group(1335,480,lerp(3,1,k*k),-.05,()=>txt('60초',0,0,330,{font:'Black Han Sans',fill:C.red,sw:44,stroke:C.white}))}},
{d:3.7,cap:u=>u<1.75?'월요일 아침, 회의 시간.':'부장님 표정이 영 안 좋네요.',hits:[[2.75,26]],
 shots:[{a:0,f:[230,650,2.1,-.06],t:[640,640,1.75,.03],mv:1.05,lin:1},{a:1.1,whip:1,f:[1050,340,2.2,.06]},{a:1.75,f:[1420,560,1.45,.1],t:[1420,540,1.7,.08],mv:.5,k:.45},{a:2.75,f:[1420,470,1.9,-.03],t:[1420,452,4.1,-.07],mv:.28}],
 draw(u){bg('#f2ede3');flat(150,170,420,300,'#d8ecf7');rect(150,170,420,300,{w:9});poly([[360,170],[360,470]],false,{w:7});ground(880,'#d8cfc0');
  rect(840,170,420,330,{fill:C.white,w:10});poly([[885,235],[980,290],[1040,265],[1120,380],[1205,440]],false,{w:13,ink:C.red});poly([[1205,398],[1208,443],[1164,440]],false,{w:13,ink:C.red});
  const v=u-2.75,m=v>0;fig({x:1420,y:878,s:1.32,...boss,armsBehind:true,hL:[-34,-128],hR:[34,-128],face:{brow:1.05,browH:-3+(m&&Math.sin(v*30)>.5?3:0),look:m?[Math.sin(v*4)*4,3]:[-12,3],mouth:m?'wavy':'frown',blink:blinkAt(u,2.3)}});
  if(u>1.7){for(let i=0;i<6;i++){const x=1335+i*34;poly([[x,262],[x,300+16*rnd(i)+6*Math.sin(u*6+i)]],false,{w:6,ink:C.navy,j:.8})}drop(1518,390+((u*110)%60),.8)}
  [[190,.3],[420,.9]].forEach(([x,p],i)=>fig({x,y:1030,s:1.05,noLegs:true,face:{look:[14,-2],browH:4,brow:-.6,mouth:i?'flat':'wavy',blink:blinkAt(u,.3+p)}}));
  fig({x:665,y:1030,s:1.12,noLegs:true,scarf:true,t:u,face:{look:[15,-4],browH:5,brow:-.9,mouth:'wavy',blink:blinkAt(u,.7)}});drop(560,600+((u*90)%50),1);
  table(60,800,760,82)}},
{d:2.7,cap:()=>'에이, 모르겠다. 여기다 써 볼게요.',hits:[[1.72,46]],
 shots:[{a:0,f:[840,440,3.2,-.1],t:[840,450,2.0,-.06],mv:.4},{a:.75,whip:1,f:[1130,500,2.3,.1]},{a:1.3,f:[950,500,1.05,-.03],k:-.25},{a:2.05,f:[1000,480,1.2,0],t:[1120,500,7,.7],mv:.6,lin:1}],
 draw(u){bg('#e9f3ea');const P=1.7,k=u<P?ease(p01(u,.9,1.45)):1,down=u>=P,rel=pop(p01(u,P,P+.1));
  const hx=lerp(70,137,k),hy=down?-352:lerp(-150,-405,k);
  fig({x:820,y:1150,s:2.2,scarf:true,t:u,noLegs:true,alR:107,al:62,hL:[-88,-190],hR:[hx,hy],eR:1,tilt:.06,face:{look:[15,u>.7?7:0],brow:u>.55?.8:-.5,browH:u>.55?-2:5,mouth:down?'smile':'flat',blink:blinkAt(u,.35)}});
  watch(1120,510,125,{frac:1,press:down?16:0});if(k>(KK?.93:.05))press(820+hx*2.2,1150+hy*2.2);table(420,690,1100,700);
  if(down)burst(1120,370,90+90*p01(u,P,P+.3),130+150*p01(u,P,P+.3),11,{ink:C.red,w:12});
  const r=ease(p01(u,2.2,2.7))*1100;if(r>0){ctx.beginPath();ctx.arc(1120,510,r,0,7);ctx.fillStyle=C.navy;ctx.fill();ctx.lineWidth=14;ctx.strokeStyle=C.yellow;ctx.stroke()}}},
{d:4.9,hits:[[2.55,40]],
 shots:[{a:0,f:[520,425,5.5,.25],t:[540,440,1.9,-.06],mv:.4},{a:.7,whip:1,f:[1230,400,1.5,.05]},{a:1.75,f:[840,560,1.0,-.05],k:.2},{a:2.55,f:[760,560,1.1,.1],t:[760,730,2.7,-.07],mv:.32},{a:3.55,whip:1,f:[990,560,1.02,.03],k:-.15}],
 hud(u){const L=Math.max(0,60-Math.floor(u*12.4));watch(150,185,82,{frac:1-u/4.9,label:L>=60?'1:00':'0:'+String(L).padStart(2,'0'),rim:C.yellow,ls:58,lsw:12})},
 draw(u){bg(C.navy);const v=u-2.55;for(let i=0;i<9;i++)dot(200+i*230+Math.sin(i*9)*80,120+rnd(i)*860,5,C.navy2);
  if(v<0){fig({x:520,y:990,s:1.75,...boss,ink:C.white,armsBehind:true,hL:[-34,-128],hR:[34,-128],face:{brow:1.05-1.9*ease(p01(u,1.75,1.95)),browH:4*p01(u,1.75,1.95),look:[Math.sin(u*7)*9,2],mouth:'wavy',blink:blinkAt(u,2.2)}});
   const k=pop(p01(u,.65,.9));if(k>0)group(1250,400,k,0,()=>{cloud(0,0,900,430,{to:[-520,40],n:13});hand(type('아… 바지 뜯어졌다.',p01(u,.8,1.45)),-325,4,84,{align:'left'})});
   for(let i=0;i<2;i++)drop(712+i*24,300+((u*130+i*40)%80),1.1,{w:4});
  }else{const sh=Math.sin(v*40)*3,open=pop(p01(v,.75,.95));
   fig({x:760,y:985,s:2.1,...boss,tie:false,back:true,ink:C.white,al:64,hL:[lerp(-34,-92,open)+sh,lerp(-112,-140,open)],hR:[lerp(34,92,open)+sh,lerp(-112,-140,open)],eL:1,eR:-1,
    onPants(){group(0,16,1,0,()=>{poly([[-8,-140],[8,-133],[2,-126],[24,-118],[12,-110],[20,-100],[2,-94],[-16,-99],[-9,-108],[-24,-117],[-3,-125],[-13,-132]],true,{fill:C.white,w:5,j:.5});heart(-4,-114,.18,{w:0});heart(9,-103,.14,{w:0});heart(1,-130,.1,{w:0})})}});
   for(let i=0;i<3;i++)drop(505-i*30,330+((v*190+i*50)%150),1.2,{w:4});
   const k=pop(p01(v,1.05,1.3));if(k>0)group(1390,370,k,0,()=>{cloud(0,0,800,330,{to:[-430,-40],n:13});hand('어쩐지 시원하더라.',0,4,80)})}}},
{d:2.5,cap:()=>'아이고, 아까운 내 1분.',out:[0,1300],hits:[[1.05,50]],
 shots:[{a:0,f:[760,590,3.0,.12],t:[930,600,1.25,.02],mv:.45,k:-.3},{a:1.0,f:[1030,500,1.2,-.05],t:[1040,470,1.38,-.06],mv:.12},{a:1.75,f:[760,600,2.5,.06]}],
 draw(u){bg('#f2ede3');const sag=pop(p01(u,.1,.4));
  fig({x:760,y:1150,s:1.75,scarf:true,t:u,armsBehind:true,noLegs:true,al:74,hL:[-148,-206],hR:[148,-206],eL:1,eR:-1,head:[-6,14*sag],tilt:-.14*sag,face:{look:[-4,6],brow:-1.0,browH:3,mouth:'wavy',blink:u>1.85&&u<2.3}});
  watch(1240,655,100,{frac:0,label:'0:00',ls:66,rim:C.gray,lc:C.red});table(200,790,1500,900);
  const k=p01(u,.9,1.05);if(k>0){ctx.save();ctx.globalAlpha=k;group(1330,300,lerp(3.2,1,k*k),-.12,()=>{rect(-300,-82,600,164,{w:15,ink:C.red,fill:C.white});txt('오늘 사용 끝',0,4,104,{font:'Black Han Sans',fill:C.red})});ctx.restore()}}},
{d:2.9,cap:()=>'그날 밤, 엄마한테서 전화가 왔어요.',in:[0,1300],out:[1500,0],
 shots:[{a:0,f:[440,330,2.4,.06],t:[440,335,1.9,.03],mv:.5},{a:.62,whip:1,f:[1140,560,1.75,-.06]},{a:1.35,f:[1240,585,2.3,.08],k:-.12},{a:1.95,f:[985,520,1.5,.02],t:[985,455,2.3,.07],mv:.35}],
 draw(u){bg(C.navy);const up=ease(p01(u,1.95,2.25)),on=u>.55&&up<.5,bz=on?Math.sin(u*80)*5:0;
  rect(250,150,360,370,{fill:C.navy2,ink:C.white});oval(465,280,62,62,{fill:C.yellow,ink:C.white,w:7});poly([[430,150],[430,520]],false,{ink:C.white,w:7});poly([[250,335],[610,335]],false,{ink:C.white,w:7});
  ground(900,'#16223f',C.white);rect(720,700,900,120,{fill:C.white,ink:C.ink});rect(720,790,900,60,{fill:C.blue,ink:C.white});for(const x of[770,1570])poly([[x,850],[x,900]],false,{w:14,ink:C.white});oval(1520,672,85,38,{fill:C.white});
  const px=1210,py=680;if(up<.5){group(px+bz,py,1.6,1.45,()=>phone(0,0,0,on));if(on)for(const s of[-1,1])for(let i=0;i<2;i++)smooth([[px+s*(62+i*24),py-34-i*8],[px+s*(76+i*26),py-8],[px+s*(62+i*24),py+18+i*8]],false,{ink:C.yellow,w:8})}
  fig({x:980,y:900,s:1.35,scarf:true,t:u,ink:C.white,hip:[0,-158],fL:[-34,0],fR:[34,0],al:70,hL:[-74,-172],hR:up>0?[lerp(130,EAR[0],up),lerp(-180,EAR[1]-28,up)]:[78,-172],eR:up>.3?1:-1,face:{look:on?[16,6]:[-4,2],browH:on?6:0,brow:-.5,mouth:on?'o':'flat',blink:blinkAt(u,1.2,2.5)},onTop(p){if(up>=.5)phone(p.R[0]+2,p.R[1]-14,.1)}});
  const k=pop(p01(u,.65,.85));if(k>0&&up<.6)group(1330,470,k,Math.sin(u*34)*.02,()=>{speech(0,0,300,180,[-115,170],{fill:C.yellow});txt('엄마',0,2,108)})}},
{d:4.3,in:[1500,0],shots:[{a:0,f:[1400,490,1.22,.04]},{a:1.65,whip:1,f:[480,465,1.25,-.05]},{a:3.05,f:[960,560,1.12,.03],t:[960,540,1.0,0],mv:.4}],
 draw(u){bg(C.navy);const mt=u>.2&&u<1.3,ht=u>1.8&&u<3.0,hang=u>3.6;
  ctx.save();ctx.beginPath();ctx.moveTo(1100,-1000);ctx.lineTo(W+3000,-1000);ctx.lineTo(W+3000,H+1000);ctx.lineTo(820,H+1000);ctx.closePath();ctx.clip();bg(C.yellow);ctx.restore();poly([[1100,-820],[820,H+1000]],false,{w:16,ink:C.white,j:0});
  poly([[-2600,930],[918,930]],false,{ink:C.white,w:8});poly([[918,930],[W+2600,930]],false,{w:8});
  fig({x:400,y:930,s:1.35,scarf:true,t:u,ink:C.white,al:70,hR:EAR,eR:1,face:{look:ht?[-10,4]:[8,0],browH:2,brow:-.4,mouth:ht?'talk':'flat',blink:blinkAt(u,1.2,2.9)},onTop(p){phone(p.R[0]+2,p.R[1]-14,.1)}});
  group(700,850,1,0,()=>{poly([[-46,-66],[46,-66],[34,76],[-34,76]],true,{fill:C.white});poly([[-42,-20],[42,-20],[37,30],[-37,30]],true,{fill:C.red,w:7});poly([[-52,-70],[52,-70]],false,{w:14,ink:C.gray});poly([[-20,-78],[60,-112]],false,{w:8,ink:C.white})});
  fig({x:1230,y:930,s:1.25,flip:true,hair:'perm',apron:true,al:70,hR:EAR,eR:1,face:{look:hang?[0,8]:[6,2],browH:3,brow:-.6,mouth:mt?'talk':hang?'flat':'smile',blink:blinkAt(u,1.0,3.3)},onTop(p){phone(p.R[0]+2,p.R[1]-14,.1)}});
  table(1420,760,450,170);bowl(1505,706,.95);bowl(1635,706,.95,C.red);bowl(1768,706,.95);steam(1505,680,u,C.white);steam(1768,680,u+2,C.white);
  const a=pop(p01(u,.15,.38));if(a>0)group(1490,225,a,0,()=>{speech(0,0,620,220,[-190,160]);hand('밥은 먹었어?',0,4,108)});
  const b=pop(p01(u,1.75,1.98));if(b>0)group(465,190,b,0,()=>{speech(0,0,740,200,[-50,140]);hand('응, 먹었어. 끊을게.',0,4,82)})}},
{d:3.1,cap:()=>'그때 엄마는, 무슨 생각을 했을까요?',shots:[{a:0,f:[1400,690,2.4,-.05],t:[1060,680,2.1,.02],mv:.85,lin:1},{a:.85,whip:1,f:[650,470,2.1,.06]},{a:1.7,f:[900,480,1.35,.03],t:[900,520,1.05,0],mv:.5,k:-.2}],
 draw(u){bg(C.yellow);const dn=ease(p01(u,.9,1.4));ground(900,'#f2b52c');
  fig({x:640,y:898,s:1.35,hair:'perm',apron:true,al:70,hR:[lerp(EAR[0],80,dn),lerp(EAR[1],-168,dn)],eR:dn<.5?1:-1,tilt:.1*dn,face:{look:[lerp(4,12,dn),lerp(2,10,dn)],browH:3,brow:-1,mouth:'flat',blink:blinkAt(u,1.2,2.4)},onTop(p){phone(p.R[0]+2,p.R[1]-14,.1)}});
  table(900,720,720,165);bowl(1010,666,1);bowl(1160,666,1,C.red);bowl(1330,666,1);bowl(1500,666,1);steam(1010,640,u,C.white);steam(1500,640,u+1,C.white);
  const k=pop(p01(u,1.5,1.75));if(k>0)group(1110,270,k,0,()=>{cloud(0,0,560,270,{to:[-300,80],n:12});for(let r=0;r<2;r++)smooth([...Array(15)].map((_,i)=>[-168+i*24,-34+r*66+(i%2?15:-15)*(1+.3*Math.sin(i*2+u*5))]),false,{w:8,ink:C.gray,j:2.5})})}},
{d:3.4,cap:u=>u<1.15?'하필 오늘 1분은,':'벌써 다 썼는데 말이죠.',hits:[[.25,18],[.6,18],[.95,18]],
 shots:[{a:0,f:[1120,490,2.6,.1],t:[1120,490,2.1,.07],mv:.3},{a:1.15,whip:1,f:[830,455,2.0,-.08]},{a:2.05,f:[950,520,1.5,.03],t:[950,560,.8,0],mv:1.3,lin:1,k:-.25,drift:0}],
 draw(u){bg(C.navy);const t1=[.25,.6,.95].some(t=>u>t&&u<t+.14),sad=u>1.25,hy=t1?-350:-392;
  fig({x:820,y:1150,s:2.2,scarf:true,t:u,noLegs:true,ink:C.white,alR:sad?66:107,al:62,hL:[-88,-190],hR:sad?[92,-190]:[137,hy],eR:sad?-1:1,tilt:sad?.13:.06,head:sad?[0,10]:[0,0],face:{look:sad?[12,10]:[15,7],brow:sad?-1.1:-.7,browH:sad?0:5,mouth:sad?'frown':'o',blink:blinkAt(u,1.7,2.9)}});
  watch(1120,510,125,{frac:0,label:'0:00',ls:84,press:t1?16:0,rim:C.gray,lc:u%.35<.2||sad?C.red:C.gray});if(!sad)press(820+137*2.2,1150+hy*2.2);table(420,690,1100,300,{ink:C.ink});line(1010,C.white)}},
{d:2.5,hits:[[.3,22]],shots:[{a:0,f:[1130,430,3.2,-.25],t:[960,540,1.0,0],mv:.45,drift:.02}],
 draw(u){bg(C.navy);line(930,C.white);fig({x:270,y:928,s:1.2,scarf:true,t:u,ink:C.white,tilt:.08,hR:[100,-262+Math.sin(u*12)*14],eR:1,face:{look:[12,-6],browH:4,mouth:'smile',blink:blinkAt(u,1.3)}});
  group(1130,430,1,0,()=>{cloud(0,0,1320,620,{to:[-745,110],n:15,w:11});txt('하루에 딱 1분,',0,-86,116,{font:'Black Han Sans'});txt('속마음이 들린다면?',0,64,132,{font:'Black Han Sans',fill:C.red})});txt('끄적끄적',1700,1002,58,{fill:C.white})}}
];
let acc=0;S.forEach(s=>{s.t=acc;acc+=s.d});window.TOTAL=acc;
window.ready=(async()=>{const all='만약하루에딱한번,남의속마음이들린다면요?대신1분이에요.60초월일아침회의시간부장님표정영안좋네요에이모르겠다여기써볼게아…바지뜯어졌다어쩐시원하더라고까운내오늘사용끝그날밤엄한테서전화가왔밥은먹었응끊을때무슨생각했필벌썼는데말죠끄적0:123456789';
  await Promise.all(['400 60px Jua','700 60px Gaegu','400 60px "Black Han Sans"'].map(f=>document.fonts.load(f,all)));return TOTAL})();
