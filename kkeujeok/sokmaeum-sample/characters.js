// 캐릭터 4종. fig(o)와 같은 자세 값을 받아서 장면 코드를 그대로 쓸 수 있다.
let STYLE='person';
const K={skin:'#ffe0c2',hair:'#4a2f26',green:'#3fa884',jean:'#6d8fd6',blush:'#ff9d8f',suit:'#5b6478',pink:'#ff9eb0',wood:'#f6d9a8',cream:'#fff1d6',orange:'#f5a04c',bear:'#a9785a'};
const ROLE=o=>o.role||(o.hair==='boss'?'boss':o.hair==='perm'?'mom':o.scarf?'hero':'extra');
function tube(a,w,col,ink){ // 굵은 팔다리
  const go=()=>{ctx.beginPath();ctx.moveTo(...a[0]);ctx.quadraticCurveTo(a[1][0]+J(1,1),a[1][1]+J(2,1),...a[2])};ctx.lineCap='round';ctx.lineJoin='round';
  if(HALO){go();ctx.lineWidth=w+14+HALO*2;ctx.strokeStyle=C.white;ctx.stroke();return}
  go();ctx.lineWidth=w+14;ctx.strokeStyle=ink;ctx.stroke();go();ctx.lineWidth=w;ctx.strokeStyle=col;ctx.stroke()}
function face2(o,p={}){if(HALO)return;const ink=C.ink,sp=p.sp||34,f={brow:0,browH:0,look:[0,0],mouth:'flat',blink:false,...o},lx=f.look[0]*.8,ly=f.look[1]*.8;
  if(p.blush!==0)for(const s of[-1,1]){ctx.beginPath();ctx.ellipse(s*(sp+20)+lx*.6,24+ly*.5,14,9,0,0,7);ctx.fillStyle=p.blush||K.blush;ctx.globalAlpha=.75;ctx.fill();ctx.globalAlpha=1}
  for(const s of[-1,1]){const ex=s*sp+lx,ey=ly;
    if(f.blink)smooth([[ex-12,ey],[ex,ey+7],[ex+12,ey]],false,{w:7,ink,j:.4});
    else{ctx.beginPath();ctx.ellipse(ex,ey,10,13,0,0,7);ctx.fillStyle=ink;ctx.fill();dot(ex+3.5,ey-5,4,C.white)}
    const by=-29-f.browH+ly*.5,k=f.brow*9;poly([[ex-s*15,by+k],[ex+s*14,by-k]],false,{w:8,ink:p.browC||ink,j:.5})}
  const mx=lx*1.1,my=(p.my||31)+ly*.6;
  ({flat:()=>smooth([[mx-12,my],[mx,my+2],[mx+12,my]],false,{w:6,ink,j:.4}),
    smile:()=>{smooth([[mx-20,my-6],[mx-18,my-6],[mx,my-3],[mx+18,my-6],[mx+20,my-6],[mx+12,my+12],[mx-12,my+12]],true,{w:6,ink,j:.4,fill:C.red})},
    frown:()=>smooth([[mx-16,my+8],[mx-7,my-2],[mx+7,my-2],[mx+16,my+8]],false,{w:6,ink,j:.4}),
    wavy:()=>smooth([[mx-22,my],[mx-13,my-6],[mx-3,my+6],[mx+7,my-6],[mx+15,my+5],[mx+22,my]],false,{w:6,ink,j:.4}),
    o:()=>oval(mx,my+3,9,12,{fill:C.red,w:5,ink,j:.4}),
    talk:()=>oval(mx,my+2,13,5+8*Math.abs(Math.sin(boil*2.1)),{fill:C.red,w:5,ink,j:.4})})[f.mouth]()}
const Lp=(P,o)=>smooth(P,true,{w:8,j:1,...o});
function permBack(r=88){for(let i=0;i<11;i++){const a=Math.PI*(.86+i*1.28/10);oval(Math.cos(a)*r,Math.sin(a)*r*.93-4,31,31,{fill:K.hair,ink:K.hair,w:4,j:1})}}
function permFront(r=74,y=-6){for(let i=0;i<6;i++){const a=Math.PI*(1.17+i*.66/5);oval(Math.cos(a)*r,Math.sin(a)*r+y,23,20,{fill:K.hair,ink:K.hair,w:4,j:1})}}
const HEAD={
 person(role,o){const ink=C.ink;
  if(role==='mom')permBack();
  for(const s of[-1,1])oval(s*86,8,15,19,{fill:K.skin,ink,w:7,j:.7});
  Lp([[-88,-10],[-72,-62],[-30,-84],[30,-84],[72,-62],[88,-10],[80,42],[46,74],[0,82],[-46,74],[-80,42]],{fill:K.skin,ink,w:9});
  const h={hero:K.hair,extra:'#7c5a3c',boss:'#3a3a42'}[role]||K.hair;
  if(o.back){if(role==='boss')Lp([[-88,-6],[-70,-22],[0,-6],[70,-22],[88,-6],[82,42],[46,66],[0,70],[-46,66],[-82,42]],{fill:h,ink,w:8});else Lp([[-92,-10],[-74,-70],[0,-96],[74,-70],[92,-10],[80,46],[0,66],[-80,46]],{fill:h,ink,w:8});return}
  if(role==='boss'){for(const s of[-1,1])Lp([[s*90,-22],[s*70,-40],[s*76,-6],[s*80,22],[s*92,20]],{fill:h,ink,w:7});
    for(let i=0;i<3;i++)smooth([[-44+i*9,-76+i*3],[-6+i*12,-104+i*6],[44+i*6,-82+i*9]],false,{w:7,ink:h,j:.8})}
  face2(o.face);
  if(role==='boss')smooth([[-26,20],[-14,13],[0,17],[14,13],[26,20]],false,{w:9,ink:h,j:.5});
  if(role==='hero'){poly([[-94,-4],[-90,-52],[-58,-92],[-8,-104],[14,-122],[18,-103],[62,-90],[92,-50],[94,-4],[78,-30],[62,-46],[48,-30],[26,-50],[6,-32],[-16,-52],[-40,-32],[-62,-48],[-78,-28]],true,{fill:h,ink,w:8,j:1.2})}
  if(role==='extra')Lp([[-92,-10],[-84,-60],[-40,-96],[30,-96],[84,-62],[92,-10],[76,-36],[30,-50],[-30,-50],[-76,-36]],{fill:h,ink,w:8});
  if(role==='mom')permFront()},
 cat(role,o){const ink=C.ink,c={hero:K.cream,mom:K.orange,boss:K.bear,extra:'#c9ced9'}[role];
  if(role==='boss')for(const s of[-1,1]){oval(s*66,-66,26,26,{fill:c,ink,w:8});oval(s*66,-66,11,11,{fill:K.wood,w:0,ink:K.wood})}
  else for(const s of[-1,1]){poly([[s*88,-22],[s*82,-112],[s*24,-76]],true,{fill:c,ink,w:9});poly([[s*75,-54],[s*74,-90],[s*48,-74]],true,{fill:K.pink,ink:K.pink,w:4})}
  Lp([[-96,-4],[-78,-60],[-32,-82],[32,-82],[78,-60],[96,-4],[88,44],[50,72],[0,78],[-50,72],[-88,44]],{fill:c,ink,w:9});
  if(o.back)return;
  if(role==='hero'&&!HALO)Lp([[-78,-54],[-34,-80],[4,-80],[-6,-40],[-34,-22],[-66,-22]],{fill:K.orange,w:0,ink:K.orange});
  if(role==='mom')for(const x of[-22,0,22])poly([[x,-80],[x*.8,-56]],false,{w:8,ink:'#c9742a'});
  oval(0,30,38,24,{fill:role==='boss'?K.wood:C.white,w:0,ink:role==='boss'?K.wood:C.white,j:.6});
  face2(o.face,{my:38,sp:38});if(!HALO)Lp([[-9,14],[9,14],[0,23]],{fill:role==='boss'?C.ink:K.pink,ink,w:5,j:.4});
  if(role!=='boss')for(const s of[-1,1])for(const d of[0,14])poly([[s*70,20+d],[s*112,14+d*1.7]],false,{w:5,ink,j:.6});
  if(role==='mom')for(const x of[-34,0,34])oval(x,-88+Math.abs(x)*.16,21,18,{fill:K.hair,ink:K.hair,w:4})},
 mochi(){},pencil(){}
};
function whole(role,o,sh,hip){ // 머리와 몸이 하나인 캐릭터 (말랑이, 연필이)
  const ink=C.ink,x=sh[0],top=sh[1]-172+(o.head?.[1]||0),bot=hip[1]+52;
  if(STYLE==='mochi'){const c={hero:C.white,mom:'#ffd9df',boss:'#cfd8ea',extra:'#eef0f4'}[role];
    if(role==='mom')group(x,sh[1]-82,1,0,()=>permBack(84));
    Lp([[x-58,top+16],[x,top-2],[x+58,top+16],[x+92,sh[1]-70],[x+104,sh[1]+20],[hip[0]+108,bot-40],[hip[0]+70,bot],[hip[0],bot+4],[hip[0]-70,bot],[hip[0]-108,bot-40],[x-104,sh[1]+20],[x-92,sh[1]-70]],{fill:c,ink,w:10});
    if(role==='hero'){poly([[x,top+6],[x+4,top-28]],false,{w:8,ink});for(const s of[-1,1])Lp([[x+4,top-26],[x+4+s*18,top-52],[x+4+s*46,top-46],[x+4+s*32,top-24]],{fill:K.green,ink,w:7})}
    if(role==='boss'&&!o.back)for(let i=0;i<3;i++)smooth([[x-38+i*9,top+6+i*2],[x+i*10,top-20+i*5],[x+42+i*5,top+8+i*6]],false,{w:7,ink,j:.8});
  }else{const c={hero:C.yellow,mom:K.pink,boss:'#5b78c4',extra:'#8fcbb4'}[role],w=62,ty=sh[1]-118;
    poly([[x-w,ty],[x+w,ty],[hip[0]+w,bot-34],[hip[0]-w,bot-34]],true,{fill:c,ink,w:10});
    if(!HALO){ctx.globalAlpha=.16;ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(x+w-30,ty);ctx.lineTo(x+w-5,ty);ctx.lineTo(hip[0]+w-5,bot-36);ctx.lineTo(hip[0]+w-30,bot-36);ctx.fill();ctx.globalAlpha=1}
    poly([[hip[0]-w-3,bot-38],[hip[0]+w+3,bot-38],[hip[0]+w+3,bot-14],[hip[0]-w-3,bot-14]],true,{fill:C.gray,ink,w:8});
    Lp([[hip[0]-w,bot-14],[hip[0]+w,bot-14],[hip[0]+w-4,bot+18],[hip[0],bot+24],[hip[0]-w+4,bot+18]],{fill:'#ff8e9e',ink,w:9});
    const tip=role==='boss'?ty-66:ty-104;poly([[x-w,ty],[x-(role==='boss'?22:4),tip],[x+(role==='boss'?22:4),tip],[x+w,ty],[x+w*.5,ty+13],[x,ty-3],[x-w*.5,ty+13]],true,{fill:K.wood,ink,w:9});
    if(role!=='boss')poly([[x-21,ty-68],[x-4,tip],[x+4,tip],[x+21,ty-68]],true,{fill:C.ink,ink,w:7});
    if(role==='mom')for(let i=0;i<7;i++){const a=Math.PI*(1+i/6);oval(x+Math.cos(a)*62,ty+2+Math.sin(a)*40,25,23,{fill:K.hair,ink:K.hair,w:4})}
  }
  if(!o.back)group(x,sh[1]-(STYLE==='pencil'?62:80)+(o.head?.[1]||0),1,(o.tilt||0)*.6,()=>face2(o.face,{sp:STYLE==='pencil'?26:36}));
}
function body2(o,role,sh,hip,ink){const top={hero:K.green,mom:'#e88b9a',boss:C.white,extra:'#d5dae6'}[role];
  Lp([[sh[0]-22,sh[1]-6],[sh[0]+22,sh[1]-6],[sh[0]+46,sh[1]+16],[hip[0]+48,hip[1]-24],[hip[0]+46,hip[1]+(o.pants?-8:8)],[hip[0],hip[1]+(o.pants?-4:12)],[hip[0]-46,hip[1]+(o.pants?-8:8)],[hip[0]-48,hip[1]-24],[sh[0]-46,sh[1]+16]],{fill:top,ink,w:9})}
function drawFig2(o){const ink=C.ink,role=ROLE(o),one=STYLE==='mochi'||STYLE==='pencil',hip=o.hip||[0,-130],lean=o.lean||0,sh=o.sh||[hip[0]+lean,hip[1]-108];
  const skin=STYLE==='person'?K.skin:STYLE==='cat'?{hero:K.cream,mom:K.orange,boss:K.bear,extra:'#c9ced9'}[role]:STYLE==='mochi'?{hero:C.white,mom:'#ffd9df',boss:'#cfd8ea',extra:'#eef0f4'}[role]:C.white;
  const sleeve=one?skin:{hero:K.green,mom:'#e88b9a',boss:C.white,extra:'#d5dae6'}[role],trou=one?skin:(o.pants||{hero:K.jean,mom:'#8c6bb1',extra:'#8b93a8',boss:C.blue}[role]);
  const aw=one?14:22,sx=STYLE==='mochi'?92:STYLE==='pencil'?58:32,sy=one?34:16,al=o.al||66,lw=one?14:25;
  group(o.x,o.y,o.s||1,o.rot||0,()=>{if(o.flip)ctx.scale(-1,1);
    const lx=one?26:20,L=ik([hip[0]-lx,hip[1]+(one?30:0)],[(o.fL||[-30,0])[0]-2,(o.fL||[0,0])[1]-14],one?54:62,one?54:62,o.kL??-1),Rg=ik([hip[0]+lx,hip[1]+(one?30:0)],[(o.fR||[30,0])[0]+2,(o.fR||[0,0])[1]-14],one?54:62,one?54:62,o.kR??-1);
    const A=ik([sh[0]-sx,sh[1]+sy],o.hL||[-(sx+26),-140],al,al,o.eL??1),B=ik([sh[0]+sx,sh[1]+sy],o.hR||[sx+26,-140],o.alR||al,o.alR||al,o.eR??-1);
    const arm=a=>{tube(a,aw,sleeve,ink);oval(a[2][0],a[2][1],one?12:16,one?12:16,{fill:one&&STYLE==='pencil'?C.white:skin,ink,w:7,j:.6})};
    const leg=(a,d)=>{tube([a[0],a[1],[a[2][0],a[2][1]-4]],lw,trou,ink);Lp([[a[2][0]-17,a[2][1]-6],[a[2][0]+17+d*6,a[2][1]-6],[a[2][0]+20+d*10,a[2][1]+13],[a[2][0]-20+d*10,a[2][1]+13]],{fill:role==='boss'?C.ink:role==='hero'?C.red:C.white,ink,w:7,j:.6})};
    if(!o.back){if(o.armsBehind){arm(A);arm(B)}else if(!o.armsFront)arm(A)}
    if(STYLE==='cat'&&role!=='boss'&&!o.noLegs){const c=skin,s=Math.sin((o.t||0)*2.4)*10;tube([[hip[0]-34,hip[1]-4],[hip[0]-104,hip[1]+24],[hip[0]-96+s,hip[1]-66]],15,c,ink)}
    if(!o.noLegs){leg(L,o.toe||-1);leg(Rg,o.toe||1)}
    if(one){whole(role,o,sh,hip);if(o.onPants)group(0,34,1,0,()=>{Lp([[-46,-148],[46,-148],[58,-112],[40,-82],[-40,-82],[-58,-112]],{fill:C.blue,ink,w:8});HALO||o.onPants()})}
    else{if(!o.noLegs)Lp([[hip[0]-44,hip[1]-20],[hip[0]+44,hip[1]-20],[hip[0]+48,hip[1]+20],[hip[0]+22,hip[1]+36],[hip[0]-22,hip[1]+36],[hip[0]-48,hip[1]+20]],{fill:trou,ink,w:8});
      if(!HALO)o.onPants?.();body2(o,role,sh,hip,ink)}
    if(role==='boss'&&!o.back&&STYLE!=='x'){const y=sh[1]+(one?22:6);poly([[sh[0]-11,y],[sh[0]+11,y],[sh[0]+7,y+15],[sh[0]+17,y+60],[sh[0],y+80],[sh[0]-17,y+60],[sh[0]-7,y+15]],true,{fill:C.red,ink,w:7,j:.6})}
    if(role==='mom'){const w=one?62:32;poly([[sh[0]-w*.8,sh[1]+30],[sh[0]+w*.8,sh[1]+30],[hip[0]+w+8,hip[1]+(one?36:26)],[hip[0]-w-8,hip[1]+(one?36:26)]],true,{fill:C.white,ink,w:7});HALO||heart(sh[0],hip[1]-22,.36,{w:5})}
    const hc=STYLE==='pencil'?C.red:C.yellow,hw=STYLE==='mochi'?104:STYLE==='pencil'?70:52,hy=one?sh[1]+16:sh[1]-4;
    if(o.scarf){const sw=Math.sin((o.t||0)*3)*6;poly([[sh[0]+hw*.35,hy],[sh[0]+hw*.35+32,hy],[sh[0]+hw*.35+42+sw,hy+78],[sh[0]+hw*.35+6+sw,hy+82]],true,{fill:hc,ink,w:8});if(!HALO)poly([[sh[0]+hw*.35+7+sw*.8,hy+62],[sh[0]+hw*.35+39+sw*.8,hy+58]],false,{w:6,ink,j:.5})}
    if(!one)group(sh[0]+(o.head?.[0]||0)+lean*.3,sh[1]-88+(o.head?.[1]||0),1,o.tilt||0,()=>HEAD[STYLE](role,o));
    if(o.scarf)Lp([[-hw,-15],[-hw*.5,-9],[hw*.5,-9],[hw,-15],[hw+3,8],[hw*.5,20],[-hw*.5,20],[-hw-3,8]].map(p=>[sh[0]+p[0],hy+p[1]]),{fill:hc,ink,w:8});
    if(!o.armsBehind||o.back){if(o.armsFront||o.back)arm(A);arm(B)}
    if(!HALO)o.onTop?.({L:A[2],R:B[2],sh})})}
function fig2(o){const dark=o.ink===C.white;if(dark){const keep=sid;HALO=9;drawFig2(o);HALO=0;sid=keep}drawFig2(o)}
