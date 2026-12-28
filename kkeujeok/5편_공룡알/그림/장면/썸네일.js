// 썸네일 시안: 73번 줄 「강아지예요」 장면을 낮은 카메라로 다시 잡는다. 72, 73, 74 자리에 시안 셋. &mask=1 이면 인물만(흰 테두리 만들 때)
import{THREE,X,play,A,set,PI,G,cast,dinos,classroom,klass}from'../공통.js';
const MK=new URLSearchParams(location.search).get('mask');
let C;set('교실',g=>C=classroom(g,{board:'fold'}),'room');cast('H','P','T');const K=klass(),[D]=dinos(1);
const off=[1,2,5,6,9,10,13,14],day=()=>{C.reset();C.open(0);C.board('fold');A.H.g.scarf(true);C.visible=!MK;off.forEach(i=>{C.dk[i].visible=C.ch[i].visible=false})};
const kids=t=>MK||K(t,(i,x)=>off.includes(i)?null:{s:'shock',ry:(x<0?-1.9:1.9)}),cam=(p,q,f,r)=>()=>({p,q,f,r});
const cool={hR:[.13,.3,.36],gR:'fist',hL:[.08,.14,.32],gL:'fist',dR:[-.2,.9,.2],roll:.06},gasp={hL:[-.4,.3,.25],hR:[.4,.3,.25],gL:'open',gR:'open',dL:[-.5,1,.1],dR:[.5,1,.1]};
const L={s:['#fff4dc',2.5,[3,8,-9]],h:['#ffffff','#d8c0ff',1.5],e:.42,lp:[0,2.2,-2.5],lamp:3,...(MK?{bg:'#ff00ff'}:{})};
const sh=(n,c,d,h,t2)=>X(n,'교실',c,(v,u,t)=>{day();kids(t);D(...d[0]).go({dog:1,sit:1,mouth:'smile',...d[1]});A.H(h[0],h[1],'cool',{...cool,...h[2]});A.T(t2[0],t2[1],'pop',{...gasp,...t2[2]})},{amt:.3,l:L});
// 가: 멍구 얼굴이 천장까지 닿고, 당신은 왼쪽 앞, 선생님은 오른쪽 아래에서 올려다본다
sh(72,cam([.0,1.35,-3.9],[-.0,1.72,0],52,.03),[[[-.6,-.4,.3],PI+.12,3.35],{look:[.1,-.25],pitch:.12,tilt:-.06}],[[1.0,-.1,-2.25],PI-.12,{hR:[.08,.36,.34],hL:[.1,.12,.32]}],[[-1.2,-.36,-2.2],PI-.12,{pitch:-.2,yaw:.12,look:[-.5,.6],eb:1.5,sc:1,ps:.42,sp:{gl:0},hL:[-.44,.16,.2],hR:[.44,.16,.2]}]);
// 나: 더 바짝
sh(73,cam([.12,1.25,-3.75],[0,1.6,0],50,-.05),[[[-.38,-.7,.1],PI+.05,3.7],{look:[.1,-.2],pitch:.1,mouth:'grin'}],[[.9,-.1,-2.35],PI-.1,{}],[[-1.02,-.4,-2.2],PI+.4,{pitch:-.12}]);
// 다: 낮게 올려다봄
sh(74,cam([.1,.75,-3.7],[0,1.75,0],56,.06),[[[-.42,-.2,.4],PI+.06,3.2],{look:[0,-.4],pitch:.28}],[[.95,0,-2.1],PI-.1,{}],[[-1.1,-.15,-1.95],PI+.42,{pitch:-.1}]);
play({noTitle:1});
