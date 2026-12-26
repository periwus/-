// 27~31번 연기 묶음: 시계 칸 속 사람, 할머니 눈 치우기, 상자·미끄럼틀 들기, 새벽빛
import{g,INK,PI,S,cl,mx,io,eo,ei,back,rnd,poly,line,ell,at,cel,cam,layer,soft,bits,puff,rays,rect,lin,scr,shadow,GRAN,W}from'./kit.js';
import{H0,stand,hero,who,walk,run,step}from'./act.js';import{KID,BOSS,SEO}from'./people.js';import{DRIVER,ALBA}from'./peopleD.js';
import{DP,crates,crate,shovel,slide,pencil,orb,desk}from'./setsD.js';import{street}from'./sets.js';
export const inD=(D,i,t,o={},s=.56,r=.64)=>{const[x,y]=DP(i,r),h=D===KID?120:D===GRAN?150:176;at(x+(o.dx||0),y+h*s+(o.dy||0),o.rr||0,s,()=>{shadow(0,6,50,.8);who(D,t,0,0,o)})};
export const ALBA2={...ALBA,ua:104,fa:104},KID2={...KID,ua:82,fa:84};
export const carry=(t,x,y=4,o={},n=8,f=walk)=>{const w=Math.sin(t*2.2);f(ALBA2,t,x,y,{hN:[-60,-404],eN:[-108,-270],hF:[62,-404],eF:[112,-270],kN:'open',kF:'open',lean:.02,...o});crates(x+2,y-406,n,t,1,.6)};
export const kidL=(t,x,y=4,o={},s=.86)=>{const dy=o.dy||0;who(KID2,t,x,y,{fN:[-30,0],fF:[32,-3],hN:[-46,-292+dy],eN:[-88,-200],hF:[52,-292+dy],eF:[92,-200],kN:'open',kF:'open',f:{sm:1.6,open:.5,brow:.3},...o});slide(x+6,y-292+dy,s,.05*Math.sin(t*3)+(o.sr||0))};
export const sweep=(t,x,y=4,o={},pop=1)=>{const w=t*17;shadow(x,y+3,60);doSnow(t,x+245,y,pop);shovel(x+196+6*Math.sin(w*2),y-36,.86,-.86);run(GRAN,t,x,y,{sp:17,lean:.3,hN:[60+6*Math.sin(w*2),-150],hF:[106+6*Math.sin(w*2),-112],kN:'fist',kF:'fist',f:{brow:.8,sm:1.2},wind:.3,...o});};
const doSnow=(t,x,y,k)=>{cel(poly([[x-70,y+6],[x-62,y-40],[x-20,y-84-6*Math.sin(t*20)],[x+34,y-70],[x+80,y-34],[x+100,y+8]],18),'#ffffff',14);if(k)for(let i=0;i<3;i++)puff((t*2.4+i/3)%1*.7,x+30+i*14,y-40,5,{d:150,r:30,life:.7,c:'#ffffff'})};
export const dawnT=(a=1)=>scr(()=>{g.save();g.globalCompositeOperation='multiply';g.globalAlpha=a;g.fillStyle=lin(0,0,0,1080,'#ffb0d8','#ffd2b0','#ffe6d8');g.fillRect(0,0,1920,1080);g.restore()});
export const dawn=(t,o={})=>{street(t,o);dawnT(.85);layer(.1,()=>{const G=g.createRadialGradient(500,-420,30,500,-420,700);G.addColorStop(0,'rgba(255,246,170,.8)');G.addColorStop(1,'rgba(255,220,140,0)');g.fillStyle=G;g.fillRect(-300,-1200,1600,1500)})};
export const penPile=(x,y,n,s=1,t=0)=>{for(let i=0;i<n;i++){const q=Math.sqrt(i/n),a=i*2.4;pencil(x+Math.cos(a)*q*330*s,y-Math.max(0,(1-q))*150*s*(.5+.5*rnd(i))-10+Math.sin(a)*q*34*s,s*(.95+.2*rnd(i+4)),rnd(i+9)*6.28,1)}};
export const bossSit=(t,o={},x=0,s=1)=>at(x,0,0,s,()=>{who(BOSS,t,0,-14,{fN:[-24,0],fF:[24,-2],hN:[-60,-150],hF:[62,-150],eN:[-86,-168],eF:[88,-168],kN:'fist',kF:'fist',...o})});
