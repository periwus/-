// 1. 시장 한복판
import{THREE,sc,X,play,CM,O,F,KF,A,PR,actor,prop,set,at3,headAt,mx,io,eo,sg,cl,rnd,back,PI,st,pop,walk,bowP,speaking,zoomL,spd,flash,S2D,x2,leek,HERO,MOM,SUIT,FOLK}from'../틀.js';import{market}from'../시장.js';import{bag,dog,card}from'../소품.js';import{suits,merch,shadowMom,lens}from'../시장사람.js';
set('시장',g=>market(g));actor('hero',HERO(sc),1.06);actor('mom',MOM(sc),1.2);const gang=suits(17),mer=merch(6);prop('bag',g=>bag(g));prop('dog',g=>dog(g));shadowMom();
const holdBag=()=>PR.bag(at3(A.hero.g,'R'),A.hero.g.rotation.y);
const LK=(t,s=.05)=>({itR:leek(t,s),gR:'grip'}),stand={fL:[-.14,.055,.02],fR:[.14,.055,0]};
const momHold=(t,x={})=>({gL:'fist',hL:[-.27,.12,.2],aL:.31,dL:[.7,-.2,.7],gR:'grip',hR:[.56,.24,.14],aR:.29,dR:[.95,-.2,.3],itR:leek(t,.05*Math.sin(t*2)),...stand,...x});
// 1. 하늘에서 전구 줄 사이로 떨어진다
X(1,'시장',KF([0,[.4,15,7],[0,0,-3],54,.18],[.5,[.25,1.0,5.0],[0,1.1,-2.5],54,.05,'x'],[1,[-.5,.62,3.6],[.05,1.15,-3],48,-.03,'io']),(v,u,t)=>{mer();const w=t*6.4,z=-.4-v*.75;A.hero([.55,z],PI,'soft say',{...walk(w),hR:[.29,.0,.1],gR:'fist',dR:[0,-1,.15],hL:[-.29,.05,-.18*Math.sin(w)],yaw:.25*Math.sin(t*1.7)});holdBag();const w2=t*6;A.mom([-.5,z-1.5],PI,'smirk',{...walk(w2),...momHold(t),fL:walk(w2).fL,fR:walk(w2).fR})});
// 2. 대파 끝에서 엄마 얼굴로
X(2,'시장',(v,u,t)=>{const h=at3(A.mom.g,'R'),f=headAt(A.mom.g),k=io(sg(u,.12,.72)),q=mx([h.x+.35,h.y+.85,h.z],[f.x,f.y,f.z],k);return{p:mx([h.x+.9,h.y+1.3,h.z+1.5],[f.x+.35,f.y-.05,f.z+2.1],k),q,f:44,r:mx(.3,-.04,k)}},(v,u,t)=>{mer();const z=-2.2+v*.5,w=t*6;A.mom([0,z],.1,v>1.6?'smirk':'cool',{...walk(w),hR:[.55,.3,.14],gR:'grip',dR:[.9,.12,-.1],aR:.29,itR:leek(t,.12*Math.sin(w-1)),hL:[-.27,.12,.2],gL:'fist',aL:.31,dL:[.7,-.2,.7],look:[.1,0]});A.hero([.95,z-1.6],0,'happy',{...walk(w+1),hR:[.29,0,.1],gR:'fist',dR:[0,-1,.15]});holdBag()});
// 3. 두 줄 사이를 바닥에 붙어 쏜살같이
const MZ=-9.0;
X(3,'시장',KF([0,[0,.35,4.4],[0,1.3,-4],58,0],[.3,[.1,.3,2.8],[0,1.3,-6],62,.06,'i'],[.72,[-.15,.42,-5.6],[0,1.15,-11],62,-.1,'io'],[1,[.05,.7,-6.2],[0,1.3,-10],50,0,'o']),(v,u,t)=>{gang(i=>({b:0,s:'flat'}));A.mom([-.2,MZ],0,'smirk',momHold(t));A.hero([.98,MZ-.7],0,v>1.2?'worry':'happy',{hR:[.29,0,.1],gR:'fist',dR:[0,-1,.15],look:[Math.sin(t*3)*.8,0]});holdBag()},{o:(v,u,t)=>{if(u>.28&&u<.75)spd(t,.9,0)},amt:.5});
// 4. 도미노처럼 숙인다 -> 엄마 얼굴
X(4,'시장',KF([0,[-1.0,1.9,3.2],[1.5,1.35,-2.2],52,-.05],[.5,[.5,1.5,-2.6],[-.6,1.25,-7.6],54,.07,'io'],[1,[-.1,2.15,-5.7],[.1,1.45,MZ],44,-.03,'x']),(v,u,t)=>{gang((i,z)=>({b:back(sg(v,.05+(-.4-z)*.11,.3+(-.4-z)*.11),1.4),s:'flat'}));A.mom([-.2,MZ],0,'smirk',momHold(t));A.hero([.98,MZ-.7],0,'pop',{hR:[.29,0,.1],gR:'fist',dR:[0,-1,.15]});holdBag()},{hit:[[.2,.02],[.5,.02],[.8,.03],[1.2,.05]],o:(v,u,t)=>{if(v>1.15&&v<1.55)zoomL(t,1)},amt:.4});
// 5. 주인공 얼굴로 쿵
X(5,'시장',CM([.3,2.1,MZ+4.2],[.4,1.45,MZ+.7],[.42,1.6,MZ+2.75],[.42,1.42,MZ+.7],46,{e:'x',r:.06,r1:-.05}),(v,u,t)=>{gang((i,z)=>({b:1,off:z>MZ-.1}));A.hero([.5,MZ+.7],-.1,'pop say trem',{hL:[-.5,.42+.02*Math.sin(t*20),.2],gL:'open',dL:[-.35,1,.1],hR:[.29,0,.1],gR:'fist',dR:[0,-1,.15],look:[Math.sin(t*2.2)*.9,0]});holdBag();A.mom([-.75,MZ-.3],.3,'smirk',momHold(t))},{hit:[.15,.06],o:(v,u,t)=>{if(v<.7)zoomL(t,1.1-v*.6)},amt:.45});
// 6. 엄마 어깨 너머로 떠는 사내들
X(6,'시장',CM([.75,2.15,MZ-2.9],[-.35,1.15,MZ+2.4],[1.05,1.95,MZ-2.5],[-.5,1.2,MZ+2.2],50,{r:.03,r1:-.03}),(v,u,t)=>{gang(i=>({b:1+.03*Math.sin(t*40+i*2),s:'trem',x:{sweat:1}}));A.mom([.1,MZ],0,'cool say',momHold(t,{yaw:.95*pop(sg(v,.1,.45)),gL:'flat',hL:mx([-.27,.12,.2],[-.55,.42,.3],pop(sg(v,.5,.8))),dL:mx([.7,-.2,.7],[-.7,.2,.7],sg(v,.5,.8))}));A.hero([-1.05,MZ-.5],.9,'stare',{look:[.6,0]})},{amt:.3});
// 7. 고개 끄덕이는 상인들과 강아지
X(7,'시장',KF([0,[-1.3,1.45,-.4],[-3.05,1.5,-1.15],40,.05],[.2,[-1.25,1.45,-.5],[-3.05,1.5,-1.15],40,.02,'l'],[.3,[1.3,1.6,-4.2],[3.05,1.5,-4.95],40,-.05,'io'],[.48,[1.35,1.6,-4.3],[3.05,1.5,-4.95],40,-.02,'l'],[.58,[-1.4,1.55,-8.0],[-3.05,1.5,-8.7],40,.05,'io'],[.72,[-1.35,1.55,-8.1],[-3.05,1.5,-8.7],40,.02,'l'],[.84,[.2,.62,-6.6],[.35,.5,-8.6],40,-.06,'io'],[1,[.22,.6,-7.0],[.35,.52,-8.6],38,0,'l']),(v,u,t)=>{mer('nod smirk');const d=PR.dog([.35,0,-8.6],0,1.05);d.h.rotation.x=.25+.3*Math.sin(t*7);d.t.rotation.z=.6*Math.sin(t*16)},{o:(v,u,t)=>{for(const[a,b]of[[.2,.3],[.48,.58],[.72,.84]])if(u>a&&u<b)spd(t,1.1)}});
// 8. 그림자가 골목 끝까지
X(8,'시장',KF([0,[.55,.35,1.9],[0,.35,.3],50,.08],[.3,[.3,.9,2.2],[0,.6,-.9],52,.03,'io'],[1,[-.35,6.6,4.4],[0,.0,-9.5],52,-.03,'io']),(v,u,t)=>{A.mom([0,.4],PI,'smirk',momHold(t,{itR:leek(t,.1*Math.sin(t*2))}));PR.sh([0,.045,.35],0,[mx(1.35,2.5,u),1,mx(.6,9.2,io(sg(v,.35,2.2)))])},{lt:'dusk',l:{s:['#ffb070',2.6,[-1,6,13]]},hit:[1.9,.03]});
// 9. 선글라스 속으로 빨려 든다
X(9,'시장',(v,u,t)=>{const f=headAt(gang.g(4)),k=sg(u,.05,.62),d=mx(2.6,.34,k*k*(3-2*k));return{p:[f.x+d*.94,f.y+.03,f.z+d*.32],q:[f.x,f.y+.045*sg(d,1.4,.4),f.z+.12*(1-sg(d,1.2,.4))*0],f:36,r:.1*(1-k)}},(v,u,t)=>{gang(i=>({b:0,s:i%2?'trem flat':'worry trem',x:{sweat:1}}))},{o:(v,u,t)=>lens(sg(u,.5,.7),u,t),amt:.4});
play({pops:{3:[480,320,190],4:[1430,300,230,{f:.9,r:.08}],5:[1500,330,210,{f:.7}],7:[1480,280,170,{f:.8}],8:[960,360,250,{f:.8,c:'#ffe600',r:0}],9:[1500,250,170,{f:.95}]}});
