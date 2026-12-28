import{sc,set,actor,prop,X,play,CM,O,HERO,MOM,A,PR,PI}from'./틀.js';import{room}from'./밤집.js';import{home}from'./버스집.js';import{town}from'./동네.js';import{dino,egg,shellHat}from'./공룡.js';
set('home',g=>home(g),'room');set('town',g=>town(g),'day');set('v',g=>{},'void',{bg:'#bfe6ff',fg:['#bfe6ff',60,120]});
const H=actor('H',HERO(sc)),M=actor('M',MOM(sc));const D=[0,1,2,3,4,5].map(i=>prop('d'+i,g=>dino(g))),E=prop('e',g=>egg(g)),E2=prop('e2',g=>egg(g)),HT=prop('ht',g=>shellHat(g));
const T=(s,c,go,o)=>{X0.push([s,c,go,o])},X0=[];
T('v',CM([0,1.5,7.4],[0,1.32,0],undefined,undefined,40),(v,u,t)=>{E([-3.9,0,0],.1,.75).go(0);D[0]([-2.9,0,0],.25,.55).go({mouth:'o',look:[.5,.4]});HT([-2.88,.57,.03],0,.5);D[1]([-1.75,0,0],.3,.95).go({mouth:'smile'});H([-.55,0,0],0,'happy hips');D[2]([1.0,0,0],-.15,1.5).go({mouth:'grin',arm:.5});D[3]([3.15,0,-.3],-.3,2.35).go({mouth:'smile'})});
T('home',CM([.9,1.05,2.2],[.55,.72,-.6],undefined,undefined,46),(v,u,t)=>{D[0]([.75,0,-.55],-.12,1).go({mouth:'smile',dog:1,look:[-.2,.2]});H([-.45,0,-.9],.35,'smug hipL');M([1.95,0,-1.0],-.5,'squint think')});
T('v',CM([0,.9,3],[0,.62,0],undefined,undefined,40),(v,u,t)=>{D[0]([-1.15,0,0],.35,1).go({mouth:'grin',open:-.1,dog:1,arm:.6});D[1]([0,0,0],0,1).go({mouth:'sad',tear:1,t:.3,slant:.25});D[2]([1.2,0,0],-1.1,1).go({mouth:'smile',walk:2.4,dog:1})});
T('town',CM([2.8,.8,5],[0,1.7,0],undefined,undefined,50),(v,u,t)=>{H([-1.5,0,1.2],.6,'shock up2');D[0]([.4,0,-.6],-.2,3).go({mouth:'roar',arm:.7,look:[-.4,-.6]})});
X0.forEach(([s,c,go,o],i)=>X(i,s,c,go,o));play({noTitle:1});
