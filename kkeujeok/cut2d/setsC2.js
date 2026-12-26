// 벼랑 장면 공통(22~26): 2번 장면과 같은 자세, 힘 빛, 길 위 사람들, 눈송이, 거울 틀
import{g,INK,PI,S,cl,mx,io,eo,rnd,poly,line,ell,at,cel,stroke,cam,layer,soft,rect,lin,scr,shadow,watch,sec,HERO,GRAN,mkFan}from'./kit.js';
import{hero,who,lift,wristW,crowdRow}from'./act.js';import{KID,MOM,KIM,BOSS,SEO}from'./people.js';
import{busC,lights,A0,BX,BYa,bpt,bunny,tbox,pigeon,tophat,inside,seatB,wheel,DRV,SEO as _S}from'./setsC.js';
export const HX=262;
export const glow=(x,y,r,a,c='255,236,110')=>{if(a<=0)return;const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.45,`rgba(${c},${a*.42})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,2*r,2*r)};
// 받치고 있는 당신 + 버스. o.h 당신 자세, o.b 버스 옵션, o.a 기울기, o.f 자세 함수
export const HOLD=(t,o={})=>{const a=o.a??A0(t);if(o.l!==0)lights(a);shadow(HX+4,8,64);const p=bpt(a,302,-22);(o.f||lift)(t,HX+(o.hx||0),4,{f:{sm:1,brow:.3},wind:.12,dy:4*Math.sin(t*1.7),...o.h});busC(t,a,{n:0,...o.b});if(o.g!==0)glow(HX+94,-398,150,(o.g??.5)+.06*Math.sin(t*5))};
// 내린 사람들(길 위, y=-430)
export const PEOPLE=[[KID,-430],[MOM,-540],[GRAN,-660],[BOSS,-790],[KIM,-920]];
export const out=(t,k=()=>({}),o={})=>{for(let i=4;i>=0;i--){const[D,x]=PEOPLE[i],q=k(i)||{},j=Math.sin(t*6+i*2);shadow(x,-426,52);who(D,t+i,x,-430,{hN:[16,-172+2*j],hF:[40,-176+2*j],kN:'fist',kF:'fist',f:{brow:1,m:i%2?'wave':'line',sm:-.6,wide:i%2?1.1:0,...q.f},...q});if(o.props!==0){if(i===4){const hy=-430-KIM.ft-KIM.th-KIM.sn;}}}};
export const flake=(x,y,s,r,c='#ffffff')=>at(x,y,r,s,()=>{for(const[w,q]of[[13,INK],[6.5,c]])for(let i=0;i<6;i++)at(0,0,i*PI/3,1,()=>{line([[0,0],[0,-46]],w,q);line([[0,-26],[-13,-40]],w*.85,q);line([[0,-26],[13,-40]],w*.85,q)});cel(ell(0,0,8),'#c8f0ff',2,null,2.6)});
// 뒷거울 틀(화면 좌표)
export const mirror=(o={})=>scr(()=>{const p=new Path2D();p.rect(-20,-20,1960,1120);p.addPath(poly([[330,150],[1590,150],[1650,300],[1610,800],[1500,860],[420,860],[310,800],[270,300]],60));g.fillStyle='#3a2f86';g.fill(p,'evenodd');const q=poly([[330,150],[1590,150],[1650,300],[1610,800],[1500,860],[420,860],[310,800],[270,300]],60);stroke(q,46);stroke(q,34,'#8a94d8');stroke(q,8,'#dfe6ff');g.fillStyle='rgba(255,255,255,.16)';g.fill(poly([[1180,150],[1330,150],[960,860],[810,860]],2));cel(poly([[900,-20],[1020,-20],[1000,120],[920,120]],8),'#8a94d8',12,null,7);for(const[x,c]of[[120,'#ff8fb4'],[1800,'#8fe0b4']]){line([[x,-10],[x,250]],9);line([[x,-10],[x,250]],4,'#ffcf2e');cel(poly([[x-46,250],[x+46,250],[x+40,350],[x,390],[x-40,350]],14),c,12,null,6)}});
export const dim=(a,c='#2a1f8e')=>scr(()=>{g.globalAlpha=a;g.fillStyle=c;g.fillRect(0,0,1920,1080)});
export const drops=(t,x,y,n=6)=>{for(let i=0;i<n;i++){const w=(t*1.3+i/n)%1;at(x+Math.sin(i*4.1)*90,y+w*190,0,1.1,()=>cel(new Path2D('M0,-12 C8,-2 8,8 0,8 C-8,8 -8,-2 0,-12Z'),'#8fdcff',4,null,2.4))}};
