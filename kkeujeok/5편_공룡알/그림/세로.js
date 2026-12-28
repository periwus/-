// 세로 쇼츠(v=1)에서만 바꾸는 카메라와 덧그림. K: 화면을 얼마나 넓게 볼지, dq/dp: 보는 곳/카메라 자리를 얼마나 옮길지([처음],[끝] 두 개도 됨)
import{S2D,txt,x2,cl,io,sg,back,PI}from'./틀.js';
const PX=f=>{x2.save();x2.setTransform(1,0,0,1,0,0);f(x2);x2.restore()};
// 이빨 사이로 내다보기: 세로로 긴 입
const mouth=(v,u,t)=>PX(g=>{const k=1+.03*Math.sin(t*2),X=540,Y=900,A=490*k,B=690*k;g.fillStyle='#8a1c48';g.beginPath();g.rect(0,0,1080,1920);g.moveTo(X+A,Y);g.ellipse(X,Y,A,B,0,0,PI*2,true);g.closePath();g.fill('evenodd');g.strokeStyle='#24104f';g.lineWidth=12;g.beginPath();g.ellipse(X,Y,A,B,0,0,7);g.stroke();g.fillStyle='#fff';g.lineWidth=9;for(const s of[-1,1])for(let i=0;i<9;i++){const a=(i-4)*.27,x=X+Math.sin(a)*A,y=Y+s*Math.cos(a)*B,h=150*(.7+.3*Math.cos(a*1.6));g.beginPath();g.moveTo(x-52,y+s*24);g.quadraticCurveTo(x-6,y-s*h*1.05,x+4,y-s*h);g.quadraticCurveTo(x+28,y-s*h*.7,x+52,y+s*24);g.closePath();g.stroke();g.fill()}
 const n=Math.min(60,42+Math.floor(v*7));big(g,n+'개',850,215,130,'#ffe600',1+.12*Math.exp(-((v*7)%1)*4))});
const big=(g,s,x,y,z,c,k=1,r=0)=>{if(k<=0)return;g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);g.font=`400 ${z}px "Black Han Sans"`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';for(let j=5;j>=0;j--){g.lineWidth=z*.26;g.strokeStyle=j?'#4a1fa8':'#24104f';g.strokeText(s,j*z*.012,j*z*.02)}g.fillStyle=c;g.fillText(s,0,0);g.restore()};
const card=v=>{const a=v-1.0;if(a<=0)return;PX(g=>{big(g,'제일 무서운 말은',540,270,124,'#ffffff',back(cl(a/.2),1.8),-.03);big(g,'본편에',540,455,210,'#ffe600',a<.22?0:back(cl((a-.22)/.2),2)*(1+.03*Math.sin(a*9)),-.03)})};
window.SVO={
 sh:{1:{K:1.95,dq:[[0,.38,0],[0,.05,0]]},53:{K:1.35,dq:[.42,.18,0]},54:{dq:[[.1,-.12,0],[-.05,.08,0]]},55:{dq:[0,.05,0]},57:{K:1.85,dq:[.02,.0,0]},58:{K:1.95,dq:[0,.04,0]},84:{K:1.5},87:{K:1.6,o:mouth},89:{K:1.9,dq:[[-.45,.05,0],[-.55,.1,0]]},91:{K:1.9,dq:[-.14,.05,0],o:v=>{const w=v-1.97*.6;if(w>0)PX(g=>big(g,'띠용',540,330,190,'#fff',back(cl(w/.2),2),-.1+.1*Math.sin(w*30)*Math.exp(-w*3)))}},92:{K:2.05,dq:[0,.22,0]},94:{K:1.5},96:{K:2.0,c:(v,u)=>({p:[.3-.2*io(u),1.4-.2*io(u),2.9-.3*io(u)],q:[-1.42,1.27-.05*io(u),0],f:44-3*io(u),r:-.03+.05*io(u)}),o:card}},
 capY:{96:1530},
 // 추임새 자리 [x, y, 크기, {f: 그 줄 말의 몇 할에서}]
 pops:{1:[250,330,170,{f:.8}],58:[860,260,180,{f:.5}],84:[540,330,210,{f:.55}],88:[800,330,200,{f:.42,e:1.1}],92:[540,300,190,{f:.72}]}};
