// 끄적이 그림체로 자세를 그린다 (fig2와 같은 값을 받음)
function faceKK(o,role){if(HALO)return;const f={brow:0,browH:0,look:[0,0],mouth:'flat',blink:false,...o},lx=f.look[0]*.9,ly=f.look[1]*.9;
  for(const m of[-1,1]){const x=m*27+lx,y=-4+ly;f.blink?ink([[x-12,y],[x,y+5],[x+12,y]],5.5,{amp:.5}):dotI(x,y,6);
    brow(m*28+lx*.7,-32-f.browH*1.5+ly*.4,36,-m*f.brow*.42,f.brow>.5?0:4)}
  const x=lx,y=34+ly*.6,P=a=>a.map(p=>[p[0]+x,p[1]+y]);
  ({flat:()=>ink(P([[-13,0],[0,1],[13,0]]),5.5,{amp:.6}),smile:()=>ink(P([[-24,-8],[0,-5],[24,-8],[18,13],[0,22],[-18,13]]),5.5,{closed:1,fill:INK,amp:.7}),
    frown:()=>ink(P([[-17,8],[0,-3],[17,8]]),6,{amp:.6}),wavy:()=>ink(P([[-23,1],[-14,-6],[-4,5],[6,-6],[15,5],[23,-1]]),5.5,{amp:.4}),
    o:()=>ink(P([[0,-10],[12,0],[12,14],[0,24],[-12,14],[-12,0]]),5.5,{closed:1,fill:INK,amp:.7}),
    talk:()=>{const h=4+10*Math.abs(Math.sin(boil*2.1));ink(P([[-14,0],[0,-h*.7],[14,0],[0,h]]),5.5,{closed:1,fill:INK,amp:.5})}})[f.mouth]();
  if(role==='boss')ink([[x-26,22+ly*.6],[x-13,14],[x,19],[x+13,14],[x+26,22+ly*.6]],9,{amp:.6})}
function drawKK(o){const role=ROLE(o),hip=o.hip||[0,-130],lean=o.lean||0,sh=o.sh||[hip[0]+lean,hip[1]-108],al=o.al||66;
  sid+=60;sd=sid*7+boil*131;
  group(o.x,o.y,o.s||1,o.rot||0,()=>{if(o.flip)ctx.scale(-1,1);const a0=[sh[0],sh[1]+18];
    const L=ik(hip,o.fL||[-26,0],68,68,o.kL??-1),R=ik(hip,o.fR||[26,0],68,68,o.kR??-1),A=ik(a0,o.hL||[-50,-140],al,al,o.eL??1),B=ik(a0,o.hR||[72,-146],o.alR||al,o.alR||al,o.eR??-1);
    const arm=a=>ink([a[0],a[1],a[2]],6.5,{amp:1.1}),leg=(a,d)=>ink([a[0],a[1],a[2],[a[2][0]+d*20,a[2][1]+1]],6.5,{amp:1.1});
    if(o.armsBehind){arm(A);arm(B)}else if(!o.back&&!o.armsFront)arm(A);
    if(!o.noLegs){leg(L,o.toe||-1);leg(R,o.toe||1);
      if(o.pants){const c='#4b4b50';for(const a of[L,R])tube([a[0],a[1],[a[2][0],a[2][1]-20]],22,c,INK);ink([[-36,-150],[0,-154],[36,-150],[44,-118],[36,-88],[0,-82],[-36,-88],[-44,-118]],6.5,{closed:1,fill:c});if(!HALO)o.onPants?.()}}
    ink([[hip[0],hip[1]-(o.pants?22:0)],[(hip[0]+sh[0])/2+2,(hip[1]+sh[1])/2],[sh[0],sh[1]-10]],6.5,{amp:1});
    if(o.tie)ink([[sh[0]-8,sh[1]+4],[sh[0]+8,sh[1]+4],[sh[0]+13,sh[1]+52],[sh[0],sh[1]+70],[sh[0]-13,sh[1]+52]],5.5,{closed:1,fill:INK,amp:.7});
    if(o.apron){ink([[sh[0]-19,sh[1]+24],[sh[0]+19,sh[1]+24],[hip[0]+40,hip[1]+34],[hip[0],hip[1]+40],[hip[0]-40,hip[1]+34]],6,{closed:1,fill:WHT,amp:1});ink([[-14,hip[1]-12],[-12,hip[1]+10],[12,hip[1]+10],[14,hip[1]-12]],4.5,{amp:.6})}
    group(sh[0]+(o.head?.[0]||0)+lean*.3,sh[1]-88+(o.head?.[1]||0),.93,o.tilt||0,()=>{
      if(role==='mom')for(let i=0;i<9;i++){const a=Math.PI*(.9+i*1.2/8);ink([...Array(7)].map((_,j)=>{const t=j/7*6.283;return[Math.cos(a)*78+Math.cos(t)*23,Math.sin(a)*88-2+Math.sin(t)*23]}),6,{closed:1,fill:WHT})}
      if(role==='hero')hair(o.face?.mouth==='o'?'spike':(o.face?.brow||0)<-.95?'droop':'up',o.back?-1:1);
      ink(egg(),7,{closed:1,fill:WHT,amp:1.8});
      if(role==='boss'){for(let i=0;i<3;i++)ink([[-50+i*7,-66-i*6],[-6+i*8,-108-i*4],[52-i*2,-68-i*8]],5,{amp:.9});for(const m of[-1,1])if(!o.back)ink([[m*74,-8],[m*62,2],[m*76,12],[m*64,22]],5,{amp:.6})}
      if(role==='boss'&&o.back)for(let i=0;i<9;i++)ink([[-62+i*15.5,18],[-60+i*15,44]],5,{amp:.8});
      if(role==='mom'&&!o.back)for(let i=0;i<4;i++){const x=-42+i*28;ink([...Array(7)].map((_,j)=>{const t=j/7*6.283;return[x+Math.cos(t)*18,-82+Math.abs(x)*.22+Math.sin(t)*15]}),5.5,{closed:1,fill:WHT})}
      if(!o.back)faceKK(o.face,role)});
    if(o.scarf){const w=Math.sin((o.t||0)*4)*5;at(sh[0],sh[1]-6,.84,0,()=>{ribbon(o.noLegs?[[-34,8],[-74,-8+w*.4],[-112,8+w],[-150,-12+w*2]]:[[28,10],[44,54],[36+w*.5,106],[46+w,158]],20,{fray:1});band(56,32,14,.04);band(62,30,-6,-.04)})}
    if(!o.armsBehind||o.back){if(o.armsFront||o.back)arm(A);arm(B)}
    if(!HALO)o.onTop?.({L:A[2],R:B[2],sh})})}
function figKK(o){if(o.ink===C.white){const k=sid;HALO=8;drawKK(o);HALO=0;sid=k}drawKK(o)}
