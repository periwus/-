// 20번 서연 씨의 질문
import{g,INK,PI,S,cl,mx,io,eo,ei,back,rnd,poly,line,ell,at,stroke,cel,cam,layer,soft,bits,puff,rays,arcs,rect,set,W,shadow,scr,lin,X,play,tm,talk,star,drop,flash,zoomL,spd,JA}from'./kit.js';
import{H0,hero,who,walk}from'./act.js';import{street,snow}from'./sets.js';import{SEO}from'./people.js';import{mitten}from'./setsD.js';import{busF,beam}from'./setsE.js';
const HX=-130,SX=140;
const night=(t,b=3,gx=0)=>{street(t,{night:1,blur:b});W(()=>{const G=g.createRadialGradient(gx,-170,40,gx,-170,600);G.addColorStop(0,'rgba(255,226,150,.4)');G.addColorStop(1,'rgba(255,210,150,0)');g.fillStyle=G;g.fillRect(gx-700,-800,1400,1200);g.fillStyle='rgba(255,236,160,.35)';g.fill(ell(gx,20,300,34))})};
const LOW={hN:[2,-150],hF:[40,-152],kN:'none',kF:'none'};
const seo=(t,x,o={},m=1)=>{shadow(x,8,56);const d=o.dir??-1;who(SEO,t,x,6,{dir:-1,...(m?LOW:{}),...o});if(m){mitten(x+d*0,6-146,.78,-.22*-d);mitten(x+d*42,6-148,.78,.3*-d)}};
const him=(t,x,o={})=>{shadow(x,8,60);return hero(t,x,6,o)};
/* 퇴근길, 서연 씨가 멈춰 선다 */
X(228,(v,u,t)=>{const x=mx(-420,20,cl(v/2.0)),st=v>=2.0,hx=mx(-240,330,cl(v/2.7)),tn=io((v-2.7)/.35),k=io((v-2.0)/.7);set(mx(x+130,mx(60,180,tn),k),mx(-200,-240,u),mx(1.5,1.75,k),.03*Math.sin(u*4));night(t,2,20);W(()=>{shadow(hx,8,58);v<2.7?walk(H0,t,hx,6,{f:{sm:1.5,shut:v<1.8?1:0}}):hero(t,hx,6,{dir:tn>.5?-1:1,f:{wide:1.35,open:.35,brow:-.4}});st?seo(t,x,{dir:1,hr:.1,lookY:6,f:{brow:.8,ey:4,sm:-.4}}):(shadow(x,8,54),walk(SEO,t,x,6,{f:{brow:.6,ey:3}}))});snow(t,70,1.2)});
/* 왜 맨날, 열 시 전에 사라져요? */
X(229,(v,u,t)=>{const k=io(u*1.1);set(mx(-60,SX-55,k),mx(-300,-250,k),mx(1.35,2.3,k),mx(.05,-.02,k));night(t,4,SX);W(()=>{him(t,HX,{hN:[-76,-160],kN:'open',f:{wide:1.4,open:.3,brow:-.7,sweat:1}});seo(t,SX,{f:{brow:-.35,open:.75*talk(229,t),sm:-.4}})});snow(t,60,1.2)});
X([229,.5],(v,u,t)=>{set(mx(HX+50,HX+12,u),mx(-250,-262,u),mx(2.3,2.75,io(u)),mx(-.05,.04,u));night(t,6,HX);W(()=>{him(t,HX,{hr:.03*Math.sin(t*14),hN:[-92,-168],hF:[78,-196],kN:'open',kF:'open',f:{wide:1.55,open:.4,brow:-1.1,sweat:1,ex:4}});seo(t,SX,{f:{brow:-.3,open:.7*talk(229,t)}})});snow(t,40,1.2)},{o:(v,u,t)=>v<.4&&zoomL(t,.6)});
/* 말할까요 */
X(230,(v,u,t)=>{const a=u*2*PI;set(HX+60*Math.sin(a),-262-26*Math.cos(a),mx(1.9,2.9,io(u)),.16*Math.sin(a));night(t,7,HX);W(()=>{rays(HX,-250,230,1100,20,{w:.05,c:'rgba(190,170,255,.35)',a0:t*.5});him(t,HX,{hN:[-30,-150],hF:[42,-204],eF:[84,-150],kF:'fist',hr:.05*Math.sin(t*2),f:{wide:1.15,m:'wave',brow:-1,sweat:1,ex:7*Math.sin(t*3),ey:-2}});for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;g.globalAlpha=(1-q)*.9;cel(ell(HX+90+i*14+30*q,-380-60*i-20*q,10+13*i),'#ffffff',4,null,3.4);g.globalAlpha=1}});snow(t,50,1.2)});
/* 숨기는 거 있어도 괜찮아요 */
X(231,(v,u,t)=>{const k=io((v-1.2)/1.5);set(mx(SX-20,SX-24,k),mx(-150,-254,k),mx(4.0,2.5,k),mx(-.06,.03,k));night(t,6,SX);W(()=>{if(k>.6)him(t,HX,{f:{wide:1.3,open:.2,brow:-.3}});const f=.02*Math.sin(t*7);seo(t,SX,{hr:k<.5?.14:-.02+f,lookY:k<.5?6:0,f:{sm:1.5,blush:1,open:.65*talk(231,t),ey:k<.5?5:0,shut:v>2.55&&v<3.0?1:0}});if(v>2.6){const q=cl((v-2.6)*2.4);star(SX+4,-206,26*Math.sin(q*PI),t*3,'#ffffff')}});snow(t,50,1.2)});
/* 도망가는 건, 좀 서운해요 */
X(232,(v,u,t)=>{const k=eo(u*1.1);set(mx(SX-40,0,k),mx(-262,-440,k),mx(2.2,.98,k),mx(.03,0,k));night(t,mx(5,0,k),0);W(()=>{him(t,HX,{lookY:5,hr:.09,f:{brow:-1.1,sm:-1,ey:4}});seo(t,SX,{hr:.1,lookY:4,f:{brow:1,sm:-1,open:.6*talk(232,t),ey:3}})});snow(t,110,1.15)});
/* 오늘은, 안 갈게요 */
X(233,(v,u,t)=>{const k=eo((v-.6)/.3);set(mx(HX+20,HX+36,u),mx(-240,-262,k),mx(2.0,2.45,k)+.1*u,mx(.05,-.03,k));night(t,5,HX);W(()=>{if(k>.5)rays(HX,-250,240,1100,22,{w:.05,c:'rgba(255,250,210,.4)',a0:t*.3});seo(t,SX,{f:v>2?{sm:1.7,blush:1,wide:1.2,gl:1}:{wide:1.35,open:.3,brow:.4}});him(t,HX,k<.3?{hr:.08,lookY:4,f:{brow:-1,sm:-.6}}:{lean:.05,hN:[-46,-150],hF:[66,-214],eF:[94,-150],kF:'fist',kN:'fist',f:{brow:.85,sm:1.1,open:.7*talk(233,t),blush:1}})});snow(t,50,1.2)});
X([233,.62],(v,u,t)=>{set(mx(-20,6,u),mx(-240,-232,u),mx(1.75,1.95,io(u)),mx(-.02,.02,u));night(t,3,0);W(()=>{him(t,HX,{hN:[-46,-150],hF:[66,-206],eF:[94,-150],kF:'fist',kN:'fist',f:{brow:.6,sm:1.5,open:.6*talk(233,t),blush:1}});seo(t,SX,{f:{sm:1.7,blush:1,wide:1.2,gl:1,shut:v>.9?1:0}})});snow(t,60,1.2)});
/* 하필 오늘이었죠: 등 뒤에서 버스 불빛이 다가온다 */
X(234,(v,u,t)=>{const k=ei(io(u*1.02)),sh=5*k*Math.sin(t*44);set(sh,mx(-262,-250,u)+sh*.6,mx(1.45,1.75,u),.02*Math.sin(t*2));street(t,{night:1,blur:4});W(()=>{const s=mx(.16,1.62,k),y=mx(-34,46,k);g.fillStyle='rgba(40,20,90,.25)';g.fill(ell(0,y,190*s,14*s));soft(()=>busF(0,y,s,t),{blur:mx(2.4,0,k)});const r=mx(80,430,k);for(const q of[-1,1])beam(q*120*s,y-86*s,r,.9);});snow(t,60,1.1);W(()=>{const w=v>2.6;him(t,HX-110,{f:w?{wide:1.4,open:.3,brow:-.6}:{sm:1.6,blush:1,shut:v<1.0?1:0}});seo(t,SX+105,{f:w?{wide:1.35,open:.3,brow:.5}:{sm:1.6,blush:1}})})},{o:(v,u,t)=>flash(.95*ei(Math.max(0,(u-.8)*5)),'#fff6d0')});
play({pops:{232:[960,230,190,{f:.5}],234:[960,200,180,{f:.55}]},watch:[[229,0,'21:30:00'],[234,0,'21:39:30']]});
