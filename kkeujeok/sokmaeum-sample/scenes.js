// 하루 1분 속마음 — 도입부 시험 영상
const blinkAt=(u,...ts)=>ts.some(t=>u>t&&u<t+.13);
const type=(s,k)=>[...s].slice(0,Math.floor(cl(k)*[...s].length+.001)).join('');
const hand=(s,x,y,size,o={})=>txt(s,x,y,size,{font:'Gaegu',weight:700,...o});
const boss={hair:'boss',tie:true,pants:C.blue};
function table(x,y,w,h,o={}){rect(x+30,y+20,w-60,h,{fill:o.front||C.pale,ink:o.ink});rect(x,y-14,w,36,{fill:o.top||C.white,ink:o.ink})}
function steam(x,y,u,ink){for(const d of[-18,18]){const p=[];for(let i=0;i<6;i++)p.push([x+d+Math.sin(i*1.4+u*4)*9,y-i*15]);smooth(p,false,{w:6,ink:ink||C.gray,j:.5})}}
function bowl(x,y,s,c){group(x,y,s,0,()=>{smooth([[-40,0],[-32,30],[-14,40],[14,40],[32,30],[40,0]],false,{fill:c||C.white,w:7});oval(0,0,41,11,{fill:C.white,w:7,j:.7})})}
const S=[
{d:4.0,cap:u=>u<1.75?'만약 하루에 딱 한 번,':'남의 속마음이 들린다면요?',draw(u){
  bg(C.white);const hot=pop(p01(u,1.75,2.2));
  cam(1+.06*ease(u/4),W/2,H/2+20,()=>{
    poly([[-60,866],[W+60,866]],false,{w:8});
    const ppl=[[120,1,.2],[430,1,1.4],[1490,-1,2.2],[1830,-1,.9]];
    if(hot>.3)burst(1490-u*26,368,205,240+10*Math.sin(u*14),12,{ink:C.red});
    ppl.forEach(([x0,dir,ph],i)=>{const x=x0+dir*u*26,big=i===2?hot:0;
      fig({x,y:862,s:.86,flip:dir<0,...walk(u*5.2+ph),lean:4,face:{look:[10,0],mouth:i%2?'smile':'flat',blink:blinkAt(u,.7+i*.6)}});
      const y=415-Math.sin(u*2+i)*6-big*30,w=210+big*110,h=140+big*70;
      cloud(x,y,w,h,{fill:big>.1?C.yellow:C.white,to:[x+4,525],ts:.7});
      if(big>.1)heart(x,y,1.25*big+.12*Math.sin(u*9));
      else if(i===0)for(let k=0;k<3;k++)dot(x-36+k*36,y,9,C.ink);
      else smooth([...Array(9)].map((_,k)=>[x-56+k*14,y+(k%2?16:-16)]),false,{w:6});
    });
    const h=u>1.75;
    fig({x:960,y:888,s:1.3,scarf:true,t:u,tilt:h?.1:Math.sin(u*1.6)*.03,hL:[-46,-138],hR:h?[70,-322+Math.sin(u*10)*2]:[46,-138],eR:h?1:-1,al:70,
      face:{look:h?[14,-6]:[Math.sin(u*2.4)*12,-3],browH:h?11:3,mouth:h?'o':'flat',blink:blinkAt(u,1.0,3.1)}});
  })}},
{d:2.3,cap:()=>'대신, 딱 1분이에요.',draw(u){bg(C.yellow);
  const k=pop(p01(u,0,.4));group(640,470,k,(1-p01(u,0,.5))*-.4+Math.sin(u*16)*.012,()=>watch(0,30,250,{frac:1-u*.07,rim:C.white}));
  const k2=pop(p01(u,.45,.8));if(k2>0)group(1335,480,k2,-.05,()=>txt('60초',0,0,330,{font:'Black Han Sans',fill:C.red,sw:44,stroke:C.white}));}},
{d:4.3,cap:u=>u<1.9?'월요일 아침, 회의 시간.':'부장님 표정이 영 안 좋네요.',draw(u){bg(C.white);
  const close=u>=1.9,v=u-1.9;
  cam(close?2.0+v*.08:1+u*.02,close?1400:W/2,close?545:H/2,()=>{
    if(!close)poly([[-60,880],[W+60,880]],false,{w:8});
    rect(840,170,420,330,{fill:C.white,w:10});poly([[885,235],[980,290],[1040,265],[1120,380],[1205,440]],false,{w:13,ink:C.red});poly([[1205,398],[1208,443],[1164,440]],false,{w:13,ink:C.red});
    const tw=close?(Math.sin(v*22)>.6?3:0):0;
    fig({x:1420,y:878,s:1.32,...boss,armsBehind:true,hL:[-34,-128],hR:[34,-128],al:64,eL:1,eR:-1,face:{brow:1.05,browH:-3+tw,look:close?[Math.sin(v*3)*5,3]:[-12,2],mouth:close?'wavy':'frown',blink:blinkAt(u,3.2)}});
    if(close){for(let i=0;i<6;i++){const x=1345+i*30;poly([[x,268],[x,310+18*rnd(i)+6*Math.sin(v*5+i)]],false,{w:6,ink:C.navy,j:.8})}
      drop(1512,410+((v*70)%60),.8)}
    else{[[190,.3],[420,1.1]].forEach(([x,p],i)=>fig({x,y:1010,s:1.05,noLegs:true,hL:[-50,-190],hR:[50,-190],face:{look:[14,-2],browH:4,brow:-.4,mouth:'flat',blink:blinkAt(u,.6+p)}}));
      fig({x:660,y:1010,s:1.12,noLegs:true,scarf:true,t:u,hL:[-50,-190],hR:[50,-190],face:{look:[15,-4],browH:8,brow:-.8,mouth:'wavy',blink:blinkAt(u,.9)}});
      drop(575,600+((u*60)%50),.9);
      table(60,790,740,90)}
  })}},
{d:2.9,cap:()=>'에이, 모르겠다. 여기다 써 볼게요.',draw(u){bg(C.pale);const pr=u>1.75,k=ease(p01(u,.9,1.7));
  cam(1+.05*ease(u/2.9),W/2,H/2,()=>{
    group(1150,540,1,pr?Math.sin(u*60)*.02:0,()=>watch(0,0,120,{frac:1,press:pr?14:0}));
    fig({x:760,y:1150,s:2.2,scarf:true,t:u,al:lerp(70,104,k),alR:76,armsFront:true,halo:C.pale,hR:[134,-250],eR:1,hL:[lerp(-60,177,k),lerp(-150,-350+(pr?6:-8),k)],eL:1,
      tilt:.06,face:{look:[15,u>.8?6:0],brow:u>.8?.75:-.4,browH:u>.8?0:5,mouth:pr?'smile':'flat',blink:blinkAt(u,.45)}});
    if(pr)ctx.save(),ctx.beginPath(),ctx.rect(1000,0,800,395),ctx.clip(),burst(1150,370,70+70*p01(u,1.75,2.1),110+110*p01(u,1.75,2.1),9,{ink:C.red,w:11}),ctx.restore();
  })},wipe:[2.4,1150,400]},
{d:5.2,draw(u){bg(C.navy);const L=Math.max(0,60-Math.floor(u*11.6)),lab=L>=60?'1:00':'0:'+String(L).padStart(2,'0');
  const back=u>=2.7,v=u-2.7;
  if(!back){fig({x:520,y:990,s:1.75,...boss,armsBehind:true,ink:C.white,hairInk:C.white,hL:[-34,-128],hR:[34,-128],al:64,face:{brow:1.05-1.7*ease(p01(u,.9,1.3)),browH:5*p01(u,.9,1.3),look:[Math.sin(u*5)*9,2],mouth:'wavy',blink:blinkAt(u,2.1)}});
    const k=pop(p01(u,.35,.75));if(k>0)group(1210,400,k,0,()=>{cloud(0,0,900,430,{to:[-545,60],n:13,ink:C.ink});hand(type('아… 바지 뜯어졌다.',p01(u,.7,1.7)),-325,4,84,{align:'left'})});
    for(let i=0;i<2;i++)drop(675+i*22,330+((u*90+i*40)%80),1.1,{w:4});
  }else{cam(1+.16*pop(p01(v,.0,.3)),W/2,560,()=>{
    const sh=Math.sin(v*34)*3,open=p01(v,1.0,1.3);
    fig({x:760,y:985,s:2.25,...boss,tie:false,back:true,ink:C.white,hairInk:C.white,al:66,hL:[lerp(-30,-74,open)+sh,-118],hR:[lerp(30,74,open)+sh,-118],eL:1,eR:-1,
      onPants(){smooth([[0,-150],[0,-130],[0,-86]],false,{w:4,ink:C.white,j:.4});
        poly([[-6,-140],[6,-132],[0,-126],[20,-118],[10,-110],[18,-100],[2,-95],[-14,-99],[-8,-108],[-20,-117],[-3,-125],[-11,-132]],true,{fill:C.white,ink:C.ink,w:4,j:.5});
        heart(-3,-114,.17,{w:0});heart(8,-104,.14,{w:0});heart(1,-128,.1,{w:0})}});
    for(let i=0;i<3;i++)drop(565-i*30,330+((v*150+i*50)%150),1.2,{w:4});
    const k=pop(p01(v,1.15,1.5));if(k>0)group(1360,370,k,0,()=>{cloud(0,0,800,330,{to:[-455,-40],n:13});hand('어쩐지 시원하더라.',0,4,80)})})}
  watch(150,185,82,{frac:1-u/5.2,label:lab,rim:C.yellow,ls:58,lsw:12});}},
{d:2.9,cap:()=>'아이고, 아까운 내 1분.',draw(u){bg(C.white);const sag=ease(p01(u,.1,.7));
  fig({x:760,y:1120,s:1.75,scarf:true,t:u,armsBehind:true,noLegs:true,al:80,hL:[-128,-196],hR:[128,-196],eL:1,eR:-1,head:[-6,8*sag],tilt:-.16*sag,sh:[0,-238+22*sag],face:{look:[-4,6],brow:-1.0,browH:4,mouth:u>.6?'wavy':'flat',blink:u>1.9&&u<2.5}});
  table(260,790,1400,240);
  watch(1230,655,100,{frac:0,label:'0:00',ls:66,rim:C.gray,lc:C.red});
  const k=p01(u,1.15,1.32);if(k>0){const s=lerp(2.6,1,k*k);ctx.save();ctx.globalAlpha=k;group(1330,320,s,-.12,()=>{rect(-300,-82,600,164,{w:15,ink:C.red,fill:C.white});txt('오늘 사용 끝',0,4,104,{font:'Black Han Sans',fill:C.red})});ctx.restore()}}},
{d:3.2,cap:()=>'그날 밤, 엄마한테서 전화가 왔어요.',draw(u){bg(C.navy);const up=ease(p01(u,2.0,2.5)),on=u>.5&&up<.5,bz=on?Math.sin(u*70)*4:0;
  cam(1+.05*ease(u/3.2),W/2,H/2,()=>{
    rect(250,150,360,370,{fill:C.navy2,ink:C.white});oval(465,280,62,62,{fill:C.yellow,ink:C.white,w:7});poly([[430,150],[430,520]],false,{ink:C.white,w:7});poly([[250,335],[610,335]],false,{ink:C.white,w:7});
    poly([[-60,900],[W+60,900]],false,{w:8,ink:C.white});
    rect(720,700,900,120,{fill:C.white,ink:C.ink});rect(720,790,900,60,{fill:C.blue,ink:C.white});for(const x of[770,1570])poly([[x,850],[x,900]],false,{w:14,ink:C.white});
    oval(1520,672,85,38,{fill:C.white,ink:C.ink});
    const px=1190,py=678;
    if(up<.5){group(px+bz,py,1.5,1.45,()=>phone(0,0,0,on));if(on){for(const s of[-1,1])for(let i=0;i<2;i++)smooth([[px+s*(58+i*24),py-34-i*8],[px+s*(72+i*26),py-8],[px+s*(58+i*24),py+18+i*8]],false,{ink:C.yellow,w:8})}}
    fig({x:980,y:900,s:1.35,scarf:true,t:u,ink:C.white,hip:[0,-158],fL:[-44,0],fR:[8,0],kL:1,kR:1,al:70,hL:[-50,-170],hR:up>0?[lerp(96,60,up),lerp(-170,-322,up)]:[60,-165],eR:up>.3?1:-1,
      face:{look:u>.6&&up<.6?[16,6]:[-4,2],browH:u>.6?7:0,brow:-.5,mouth:u>.6&&up<.4?'o':'flat',blink:blinkAt(u,.35,1.7)},onTop(p){if(up>=.5)phone(p.R[0]+4,p.R[1]-6,.12)}});
    const k=pop(p01(u,.6,.95));if(k>0&&up<.6)group(1300,400,k,Math.sin(u*30)*.015,()=>{speech(0,0,330,190,[-95,190],{fill:C.yellow});txt('엄마',0,2,112,{font:'Jua'})})
  })}},
{d:4.9,draw(u){bg(C.navy);const hang=u>4.35;
  ctx.save();ctx.beginPath();ctx.moveTo(1010,-10);ctx.lineTo(W+10,-10);ctx.lineTo(W+10,H+10);ctx.lineTo(910,H+10);ctx.closePath();ctx.clip();bg(C.yellow);ctx.restore();
  poly([[1010,-20],[910,H+20]],false,{w:16,ink:C.white});
  const mt=u>.25&&u<1.5,ht=u>2.2&&u<4.1;
  poly([[-40,930],[924,930]],false,{ink:C.white,w:8});poly([[924,930],[W+40,930]],false,{w:8});
  fig({x:400,y:930,s:1.35,scarf:true,t:u,ink:C.white,al:70,hR:[62,-318],eR:1,hL:[-46,-138],face:{look:ht?[-10,4]:[8,0],browH:3,brow:-.3,mouth:ht?'talk':'flat',blink:blinkAt(u,1.2,3.4)},onTop(p){phone(p.R[0]+4,p.R[1]-6,.12)}});
  group(690,850,1,0,()=>{poly([[-46,-66],[46,-66],[34,76],[-34,76]],true,{fill:C.white});poly([[-42,-20],[42,-20],[37,30],[-37,30]],true,{fill:C.red,w:7});poly([[-52,-70],[52,-70]],false,{w:14,ink:C.gray});poly([[-20,-78],[60,-112]],false,{w:8,ink:C.white})});
  fig({x:1230,y:930,s:1.3,flip:true,hair:'perm',apron:true,al:70,hR:[62,-318],eR:1,hL:[-40,-150],face:{look:hang?[0,8]:[6,2],browH:4,brow:-.6,mouth:mt?'talk':(hang?'flat':'smile'),blink:blinkAt(u,1.9,3.8)},onTop(p){phone(p.R[0]+4,p.R[1]-6,.12)}});
  table(1400,760,460,150);bowl(1490,706,.95);bowl(1620,706,.95,C.red);bowl(1755,706,.95);steam(1490,680,u,C.white);steam(1755,680,u+2,C.white);
  const a=pop(p01(u,.2,.5));if(a>0)group(1480,250,a,0,()=>{speech(0,0,620,230,[-190,185]);hand('밥은 먹었어?',0,4,108)});
  const b=pop(p01(u,2.1,2.4));if(b>0)group(465,235,b,0,()=>{speech(0,0,760,220,[-50,185],{ink:C.ink});hand('응, 먹었어. 끊을게.',0,4,82)});}},
{d:3.4,cap:()=>'그때 엄마는, 무슨 생각을 했을까요?',draw(u){bg(C.yellow);const dn=ease(p01(u,.2,.9));
  cam(1+.08*ease(u/3.4),W/2+60,H/2,()=>{
    poly([[-60,900],[W+60,900]],false,{w:8});
    fig({x:640,y:898,s:1.4,hair:'perm',apron:true,al:70,hL:[-40,-150],hR:[lerp(62,48,dn),lerp(-318,-168,dn)],eR:dn<.5?1:-1,tilt:.1*dn,face:{look:[lerp(4,12,dn),lerp(2,10,dn)],browH:4,brow:-.9,mouth:'flat',blink:blinkAt(u,1.3,2.6)},onTop(p){phone(p.R[0]+4,p.R[1]-8,.1)}});
    table(900,720,720,165);bowl(1010,666,1);bowl(1160,666,1,C.red);bowl(1330,666,1);bowl(1500,666,1);steam(1010,640,u,C.white);steam(1500,640,u+1,C.white);
    const k=pop(p01(u,1.0,1.4));if(k>0)group(1090,290,k,0,()=>{cloud(0,0,560,270,{to:[-315,60],n:12});for(let r=0;r<2;r++)smooth([...Array(15)].map((_,i)=>[-168+i*24-(r?0:0),-34+r*66+(i%2?15:-15)*(1+.3*Math.sin(i*2+u*3))]),false,{w:8,ink:C.gray,j:2.5})});
  })}},
{d:3.7,cap:u=>u<1.35?'하필 오늘 1분은,':'벌써 다 썼는데 말이죠.',draw(u){bg(C.navy);const t1=u%.62<.16&&u>.35&&u<2.2,sad=u>2.1;
  cam(1.0+.07*ease(u/3.7),W/2,H/2,()=>{
    group(1175,540,1,0,()=>watch(0,0,140,{frac:0,label:'0:00',ls:84,press:t1?16:0,rim:C.gray,ink:C.white,lc:u%.62<.4||sad?C.red:C.gray}));
    fig({x:760,y:1150,s:2.2,scarf:true,t:u,ink:C.white,al:sad?70:108,alR:76,halo:C.navy,armsFront:true,hR:[132,-246],eR:1,hL:sad?[-50,-150]:[188,-366+(t1?8:-4)],eL:1,tilt:sad?.14:.07,head:sad?[2,10]:[0,0],
      face:{look:sad?[12,10]:[15,7],brow:sad?-1.1:-.7,browH:sad?2:7,mouth:sad?'frown':'flat',blink:blinkAt(u,1.5,2.8)}});
  })}},
{d:2.6,draw(u){bg(C.navy);const k=pop(p01(u,.1,.5));
  poly([[-60,930],[W+60,930]],false,{w:8,ink:C.white});
  fig({x:270,y:928,s:1.2,scarf:true,t:u,ink:C.white,tilt:.1,hL:[-46,-138],hR:[46,-138],face:{look:[14,-9],browH:7,mouth:'smile',blink:blinkAt(u,1.4)}});
  if(k>0)group(1130,430,k,0,()=>{cloud(0,0,1320,620,{to:[-765,120],n:15,w:11});txt('하루에 딱 1분,',0,-86,116,{font:'Black Han Sans',fill:C.ink});txt('속마음이 들린다면?',0,64,132,{font:'Black Han Sans',fill:C.red})});
  txt('끄적끄적',1700,1002,58,{fill:C.white})}}
];
let acc=0;S.forEach(s=>{s.t=acc;acc+=s.d});window.TOTAL=acc;
window.render=t=>{ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;boil=Math.floor(t*7)%4;sid=0;
  let i=S.findIndex(s=>t<s.t+s.d-1e-6);if(i<0)i=S.length-1;const s=S[i],u=t-s.t;s.draw(u);
  if(s.wipe&&u>s.wipe[0]){const[a,x,y]=s.wipe,r=ease(p01(u,a,s.d))*1700;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fillStyle=C.navy;ctx.fill();ctx.lineWidth=16;ctx.strokeStyle=C.yellow;ctx.stroke()}
  caption(s.cap?.(u))};
window.ready=(async()=>{const all='만약하루에딱한번,남의속마음이들린다면요?대신1분이에요.60초월일아침회의시간부장님표정영안좋네요에이모르겠다여기써볼게아…바지뜯어졌다어쩐시원하더라고까운내오늘사용끝그날밤엄한테서전화가왔밥은먹었응끊을때무슨생각했필벌썼는데말죠끄적0:123456789';
  await Promise.all(['400 60px Jua','700 60px Gaegu','400 60px "Black Han Sans"'].map(f=>document.fonts.load(f,all)));render(0);return TOTAL})();
