// 자주 쓰는 연기: 망토 없는 당신, 걷기, 달리기, 떨어지기
import{g,INK,PI,S,cl,mx,io,eo,rnd,poly,line,ell,at,cel,doll,HERO,shadow}from'./kit.js';
export const H0={...HERO,back:null};
export const step=(w,p,L=25)=>{const a=w+p,s=Math.sin(a),c=Math.cos(a);return[-s*L+4,-Math.max(0,c)*13,c>0?-.35*Math.max(0,Math.sin(a+.6)):0]};
export const stand={fN:[-20,0],fF:[22,-3],hN:[-34,-138],hF:[34,-128]};
export const hero=(t,x,y=4,o={})=>doll(o.cape?HERO:H0,{t,x,y,...stand,...o});
export const who=(D,t,x,y=4,o={})=>doll(D,{t,x,y,...stand,...o});
export const walk=(D,t,x,y=4,o={})=>{const w=t*(o.sp||8);return doll(D,{t,x,y,lean:.08,hy:3*Math.cos(w*2),fN:step(w,0),fF:step(w,PI),hN:[8+30*Math.sin(w),-112],hF:[8-30*Math.sin(w),-114],...o})};
export const run=(D,t,x,y=4,o={})=>{const w=t*(o.sp||19);return doll(D,{t,x,y,lean:.42,hy:-6+7*Math.cos(w*2),fN:[-Math.sin(w)*54-6,-24-26*Math.max(0,Math.cos(w)),-.5*Math.max(0,Math.sin(w))],fF:[Math.sin(w)*54-6,-24-26*Math.max(0,-Math.cos(w)),-.5*Math.max(0,-Math.sin(w))],hN:[40+50*Math.sin(w),-158],hF:[40-50*Math.sin(w),-160],wind:.55,...o})};
export const fall=(D,t,x,y,o={})=>doll(D,{t,x,y,pv:190,fN:[-52+18*Math.sin(t*15),-46+14*Math.cos(t*13)],fF:[56+16*Math.sin(t*14),-40+14*Math.cos(t*16)],hN:[-92+16*Math.sin(t*17),-292+18*Math.cos(t*15)],hF:[104+16*Math.sin(t*16),-286+18*Math.cos(t*18)],kN:'open',kF:'open',wind:.5,f:{wide:1.5,open:.95,brow:-1.2,sweat:1},...o});
// 한 팔을 머리 위로 뻗어 무거운 것을 받치는 당신. 손바닥은 (x+92, y-400) 언저리
export const LONG={...HERO,ua:104,fa:106},LONG0={...LONG,back:null};
export const lift=(t,x,y=4,o={})=>doll(o.cape?LONG:LONG0,{t,x,y,fN:[-36,0],fF:[38,-3],hN:[-46,-132],eN:[-70,-172],hF:[92,-392+(o.dy||0)],eF:[112,-286],kF:'open',wF:.3,...o});
export const wristW=(t,x,y=4,o={})=>lift(t,x,y,{hN:[18,-176],eN:[-54,-150],late:0,...o}); // 다른 손은 손목시계 보기
export const crowdRow=(F,t,x,y,s,gap,k,talk,o={})=>F.forEach((f,i)=>fan(f,x+(i-(F.length-1)/2)*gap+14*Math.sin(i*5),y+(i%2)*(o.st??18),s,t,typeof k==='function'?k(i):k,talk));
import{fan}from'./cast.js';
