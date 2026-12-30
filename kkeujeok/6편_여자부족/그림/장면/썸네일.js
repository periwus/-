// 썸네일: 40번 줄 「저, 맛없어요!」 장면을 낮은 카메라로 다시 잡는다. 29, 31, 40 자리에 시안 셋. 편.html?s=4&f=썸네일 (&mask=1 이면 인물과 통만)
import{X,play,A,PR,set,prop,PI,cast,village,flame,splash,smoke,mx,rnd,Q7}from'../공통.js';
const MK=new URLSearchParams(location.search).get('mask');let R,S;
set('마을',g=>{S=g;R=village(g);R.boil=1},'day');cast('H','U','W','J','Q');prop('fire2',g=>flame(g,9,1.0));prop('sp',g=>splash(g,30));
const cam=(p,q,f,r)=>()=>({p,q,f,r}),WY=1.62,L={s:['#fff4dc',2.5,[4,8,9]],h:['#ffffff','#d8c0ff',1.4],e:.38,...(MK?{bg:'#ff00ff'}:{})};
const base=t=>{R.go(t);R.meat.visible=false;R.fire.visible=false;if(MK){const P=R.pf.parent;S.children.forEach(c=>c.visible=c===P||c.contains?.(P)||c===R.pot.parent)}};
const S0=new Map(),big=(a,k)=>{const g=a.g;S0.has(g)||S0.set(g,g.scale.clone());g.scale.copy(S0.get(g)).multiplyScalar(k)};
prop('foam',g=>smoke(g,26,'#ffffff'));
const H=(p,ry,k,x={})=>{A.H([p[0],p[1],p[2]],ry,'cry',{hL:[-.52,.56,.3],hR:[.52,.56,.3],gL:'open',gR:'open',dL:[-.3,1,.15],dR:[.3,1,.15],mouth:'scream',look:[0,.05],brow:-1,ps:.7,...x});big(A.H,k)};
const steam=t=>{if(1){PR.foam([0,-50,0]).go(()=>0);return}PR.foam([0,WY,-3.4]).go((i,n)=>[(i/n-.5)*3.4,.2+2.6*rnd(i+4),-.9*rnd(i),.16+.3*rnd(i+8)]);PR.foam.r.m.opacity=.4};
const sh=(n,c,f)=>X(n,'마을',c,(v,u,t)=>{base(t);steam(t);f(t)},{amt:.3,l:L});
sh(29,cam([-.15,2.75,1.05],[.2,2.47,-3.2],49,.05),t=>{H([-.85,.5,-2.6],.14,1.95,{hR:[.46,.22,.5],dR:[.1,1,.3],hL:[-.4,.5,.4],roll:.06});
 A.U([.85,-1.5,-4.7],-.1,'squint',{lean:.42,pitch:.22,mouth:'smile',look:[-.45,-.75]});big(A.U,2.15);A.W([3.0,-1.2,-4.4],-.42,'joy',{lean:.35,pitch:.2,look:[-.6,-.7]});big(A.W,2.0)});
sh(31,cam([-.15,2.75,1.05],[.2,2.47,-3.2],49,.05),t=>{H([-.85,.5,-2.6],.14,1.95,{hR:[.46,.22,.5],dR:[.1,1,.3],hL:[-.4,.5,.4],roll:.06,sp:{gl:0},eb:1.5,ps:.45});
 A.U([.85,-1.5,-4.7],-.1,'joy',{lean:.42,pitch:.22,look:[-.45,-.75]});big(A.U,2.15);A.W([3.0,-1.2,-4.4],-.42,'wow',{lean:.35,pitch:.2,look:[-.6,-.7],hL:[-.12,.42,.4],hR:[.12,.42,.4],gL:'open',gR:'open'});big(A.W,2.0)});
play({noTitle:1,noCap:1});
