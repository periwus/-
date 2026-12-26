// 시험본(팔씨름_새방식) 그림 방식으로 전편 장면을 그리는 틀. 줄 시간표(tl_ko / tl_ja)에 맞춰 컷을 넘긴다
import{g,cv,INK,PI,S,cl,mx,io,eo,ei,back,spr,rnd,poly,line,ell,at,stroke,fill,cel,cam,layer,soft,use,base}from'/cut2d/cut.js';
export*from'/cut2d/cut.js';export*from'/cut2d/cast.js';
S.sh='rgb(194,184,234)';
export const NO=+new URLSearchParams(location.search).get('s'),SC=window.BAP.find(s=>s.no===NO),JA=!!window.JAD,by=Object.fromEntries(SC.lines.map(l=>[l.n,l])),DUR=SC.dur;
if(JA)Object.assign(JAD.D,{'케첩':'ケチャップ','막차 3':'最終 3','약국':'薬局','빵집':'パン屋','분식':'うどん','책방':'本屋','꽃집':'花屋','만두':'肉まん','편의점':'コンビニ'});
export const pick=(ko,ja)=>JA?ja:ko;
export const tm=(n,f=0,s=0)=>by[n].t+f*by[n].v+s;            // 줄 n 의 f 할 + s 초 자리 시각
export const talk=(n,t)=>{const l=by[n],q=t-l.t;if(q<0||q>l.v)return 0;return cl(.42+.5*Math.sin(q*23)+.35*Math.sin(q*37+1),0,1)}; // 줄 n 을 말하는 입 벌림
export const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
export const set=(x,y,z,r=0)=>{const m=S.mv;cam.x=x;cam.y=y;cam.z=m?z*m.z:z;cam.r=m?r+m.r:r},W=f=>layer(1,f);
export const lin=(x0,y0,x1,y1,...c)=>{const G=g.createLinearGradient(x0,y0,x1,y1);c.forEach((q,i)=>G.addColorStop(i/(c.length-1),q));return G};
export const full=c=>{g.save();g.setTransform(base.k,0,0,base.k,0,0);g.fillStyle=c;g.fillRect(0,0,1920,1080);g.restore()};
export const scr=f=>{g.save();g.setTransform(base.k,0,0,base.k,0,0);f();g.restore()};   // 화면 좌표로 그리기
export const shadow=(x,y,w,k=1)=>{g.save();g.globalAlpha=.32*k;g.fillStyle='#4a2d7e';g.fill(poly([[x-w,y],[x-w*.6,y-10],[x+w*.6,y-11],[x+w*1.7,y+7],[x+w*1.8,y+17],[x+w*.5,y+14],[x-w*.5,y+13]],14));g.restore()};
export const star=(x,y,r,a=0,c='#ffd23f',w=3.4)=>at(x,y,a,1,()=>cel(poly([...Array(10)].map((_,j)=>{const q=j%2?r*.42:r,b=j/10*2*PI;return[Math.sin(b)*q,-Math.cos(b)*q]}),1.5),c,r*.25,null,w));
export const drop=(x,y,s=1)=>at(x,y,0,s,()=>cel(new Path2D('M0,-12 C8,-2 8,8 0,8 C-8,8 -8,-2 0,-12Z'),'#8fdcff',4,null,2.4));
export const flash=(a,c='#fff')=>{if(a>0)scr(()=>{g.globalAlpha=cl(a);g.fillStyle=c;g.fillRect(0,0,1920,1080)})};
// 집중선(가운데로), 속도선(옆으로)
export const zoomL=(t,k=1,c='rgba(255,255,255,.85)',cx=960,cy=520)=>scr(()=>{g.fillStyle=c;const n=46,z=Math.floor(t*18);for(let i=0;i<n;i++){const r=Math.sin(i*91.7+z*13.1)*.5+.5,a=i/n*6.283+r*.09,R=(560+r*330)/Math.max(.35,k),w=.006+.016*((i*7+z)%5)/5;g.beginPath();g.moveTo(cx+Math.cos(a)*R*1.25,cy+Math.sin(a)*R*.8);g.lineTo(cx+Math.cos(a-w)*1500,cy+Math.sin(a-w)*1500);g.lineTo(cx+Math.cos(a+w)*1500,cy+Math.sin(a+w)*1500);g.fill()}});
export const spd=(t,k=1,c='rgba(255,255,255,.8)',ang=0)=>scr(()=>{g.fillStyle=c;const z=Math.floor(t*20);g.translate(960,540);g.rotate(ang);g.translate(-960,-540);for(let i=0;i<26;i++){const r=Math.abs(Math.sin(i*57.3+z*7.7)),y=r*1080,l=(300+700*Math.abs(Math.sin(i*31+z)))*k,x=Math.abs(Math.sin(i*17.1+z*3.3))*2300-400;if(y>250&&y<850&&i%3)continue;g.beginPath();g.ellipse(x,y,l/2,3+5*r,0,0,7);g.fill()}});
// 햇살 무늬 배경
export const sun=(t,c1='#ff3d7f',c2='#ffb52a',cx=960,cy=560,n=18)=>scr(()=>{g.fillStyle=c1;g.fillRect(0,0,1920,1080);g.fillStyle=c2;for(let i=0;i<n;i++){const a=i/n*2*PI+t*.25,w=PI/n;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*2400,cy+Math.sin(a)*2400);g.lineTo(cx+Math.cos(a+w)*2400,cy+Math.sin(a+w)*2400);g.fill()}});
/* ---------- 글씨 ---------- */
const TINT={'당신':'#fff27a','부장':'#9fe8ff','엄마':'#ffc2dc','기사':'#a8ffd0','대리':'#a8ffd0','아저씨':'#ffd9a0','서연':'#ffb8f0','사회자':'#d8c8ff','할머니':'#e8ffa0','꼬마':'#ffd0a0','버스':'#a8ffd0','알바':'#c8f0ff','지구대장':'#a0ffb0','우주인':'#d8e8ff','구조대':'#ffc0a8'};
const caps=SC.lines.flatMap(l=>l.cap.map(c=>[c[0],c[1],l.who,l.t+l.v]));
const capt=t=>{let c=null;for(const x of caps)if(t>=x[0]-.03)c=x;if(!c||t>c[3]+.5)return;let z=JA?60:68;ctx.font=`400 ${z}px "Jua"`;const w=ctx.measureText(c[1]).width;if(w>1760)z*=1760/w;txt(c[1],960,985,z,{font:'Jua',fill:TINT[c[2]]||'#ffffff',sw:18,stroke:'#24104f'})};
const pop=k=>k<=0?0:back(k,2.4);
const title=(t,s,a=.1,b=2.3)=>{if(t<a||t>b)return;const v=t-a,k=pop(cl(v/.25))*(1-io((t-b+.2)/.2));group(960,135,k,-.02+.012*Math.sin(t*5),()=>{let z=125;ctx.font=`400 ${z}px "Black Han Sans"`;const w=ctx.measureText(s).width;if(w>1500)z*=1500/w;txt(s,0,0,z,{font:'Black Han Sans',fill:'#ffe600',sw:40,stroke:'#24104f'})})};
const PC=['#ffe600','#ff6fb5','#4fdcff','#8dff6a','#ff9a3a'],PF=JA?'Mochiy Pop One':'Black Han Sans';
// 추임새: 글자가 하나씩 튀어나온다. x,y 는 화면 자리(가운데), z 는 글자 크기
const popW=(s,v,x,y,z,o)=>{const end=o.e||1.5;if(v<=0||v>end)return;ctx.save();ctx.font=`400 ${z}px "${PF}"`;const cs=[...s],w=cs.map(c=>c===' '?z*.3:ctx.measureText(c).width+z*.06),tot=w.reduce((a,b)=>a+b,0);let X=cl(x,tot/2+50,1870-tot/2)-tot/2,n=0;ctx.translate(0,y);ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineJoin='round';
 cs.forEach((c,i)=>{const cx=X+w[i]/2;X+=w[i];if(c===' ')return;const u=v-i*.05,k=pop(cl(u/.22))*(1-io((v-end+.18)/.18)),q=n++;if(u<=0||k<=0)return;ctx.save();ctx.translate(cx+2*Math.sin(v*71+i*2),2*Math.cos(v*83+i)-z*.05*Math.abs(Math.sin(v*7+i*.8)));ctx.rotate((o.r??-.06)+.05*Math.sin(v*6+i*1.7)+(1-Math.min(1,k))*.8);ctx.scale(k,k);for(let j=5;j>=0;j--){ctx.lineWidth=z*.23;ctx.strokeStyle=j?'#4a1fa8':'#24104f';ctx.strokeText(c,j*z*.012,j*z*.02)}ctx.lineWidth=z*.085;ctx.strokeStyle='#fff';ctx.strokeText(c,0,0);ctx.fillStyle=o.c||PC[q%5];ctx.fillText(c,0,0);ctx.restore()});ctx.restore()};
/* ---------- 구석 시계 ---------- */
export const hms=s=>{s=Math.floor(s);return[s/3600|0,(s/60|0)%60,s%60].map(x=>String(x).padStart(2,'0')).join(':')},sec=s=>s.split(':').reduce((a,b)=>a*60+ +b,0);
export const wtime=(W,t)=>{let c=null;for(const w of W)if(t>=tm(w[0],w[1]||0)-1e-3)c=w;if(!c||!c[2])return null;return sec(c[2])+(t-tm(c[0],c[1]||0))*(c[3]??1)};
const hud=(W,t)=>{const s=wtime(W,t);if(s===null)return;const w=hms(Math.min(s,W.max||1e9)),hot=s>=75000&&s<79200,on=s>=68400&&s<79200;let a=1e9;for(const q of W)if(q[2]){a=tm(q[0],q[1]||0);break}const k=pop(cl((t-a)/.25)),be=hot?1+.06*Math.max(0,Math.sin(t*6.28)):1;ctx.save();ctx.translate(1740,112);ctx.scale(k*be,k*be);ctx.rotate(.05);ctx.lineWidth=8;ctx.strokeStyle='#24104f';ctx.fillStyle=on?'#ffe600':'#b8b4d8';ctx.beginPath();ctx.roundRect(-62,-100,124,200,26);ctx.fill();ctx.stroke();ctx.fillStyle=on?'#ffb300':'#9a96c0';ctx.beginPath();ctx.roundRect(-140,-58,280,116,34);ctx.fill();ctx.stroke();ctx.fillStyle='#24104f';ctx.beginPath();ctx.roundRect(-122,-40,244,80,18);ctx.fill();txt(w,0,3,52,{font:'Black Han Sans',fill:hot?'#ff5a7a':on?'#fff27a':'#d8d4ff',sw:0});ctx.restore()};
/* ---------- 손목시계 / 벽시계 (가운데 0,0, 반지름 100 기준) ---------- */
export const watch=(x,y,s,sc,o={})=>at(x,y,o.r||0,s,()=>{const hot=sc>=78900&&sc<79200||o.hot;if(!o.nostrap)cel(poly([[-46,-(o.st||240)],[46,-(o.st||240)],[50,o.st||240],[-50,o.st||240]],10),'#ffd21f',14,()=>{for(let i=0;i<4;i++)for(const q of[-1,1]){if(122+i*30>(o.st||240)-12)continue;g.fillStyle='#b98400';g.fill(ell(0,q*(122+i*30),7))}},4.2/s**.5);cel(poly([[98,-14],[122,-14],[122,14],[98,14]],5),'#ff4d74',5,null,4.2/s**.5);cel(ell(0,0,108),'#ffab1a',14,null,4.6/s**.5);cel(ell(0,0,90),'#fffdf4',12,null,3/s**.5);const fr=cl((79200-sc)/10800);g.beginPath();g.arc(0,0,82,-PI/2,-PI/2+2*PI*fr);g.lineWidth=9;g.strokeStyle=hot?'#ff3b5c':'#ffc23a';g.stroke();for(let i=0;i<12;i++){const a=i*PI/6;line([[Math.cos(a)*(i%3?68:63),Math.sin(a)*(i%3?68:63)],[Math.cos(a)*74,Math.sin(a)*74]],i%3?2.4:4.2)}at(0,0,sc%60/60*2*PI,1,()=>line([[0,12],[0,-60]],3.4,'#ff3b5c'));g.fillStyle='#ff3b5c';g.fill(ell(0,0,5));text2(hms(sc),0,26,o.z||38,hot?'#ff2f4a':INK)});
const text2=(s,x,y,z,c)=>{g.save();g.font=`400 ${z}px "Black Han Sans"`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y);g.restore()};
export const wclock=(x,y,s,h,m,o={})=>at(x,y,o.r||0,s,()=>{cel(ell(0,0,100),o.c||'#ff4d74',12,null,4.4/s**.5);cel(ell(0,0,82),'#fffdf4',12,null,3/s**.5);for(let i=0;i<12;i++){const a=i*PI/6;line([[Math.cos(a)*64,Math.sin(a)*64],[Math.cos(a)*73,Math.sin(a)*73]],i%3?2.6:5)}at(0,0,(h%12+m/60)*PI/6,1,()=>line([[0,8],[0,-38]],8));at(0,0,m/60*2*PI,1,()=>line([[0,10],[0,-58]],5.4));g.fillStyle=INK;g.fill(ell(0,0,7))});
/* ---------- 진행기 ---------- */
const SH=[];
// X(줄 | [줄,할,초] | ['a',줄,몇째], 그리기(v 컷 안 초, u 0~1, t 장면 초), {hit:[초,세기], o:덧그림, mb:번짐 겹 수})
export const X=(w,draw,o={})=>{let t,n;if(typeof w==='number'){n=w;t=by[w].t}else if(w[0]==='a'){n=w[1];const a=by[n].act;t=by[n].t+a[0]+a[1]*w[2]/a[2]+(w[3]||0)}else{n=w[0];t=tm(...w)}if(!SH.length)t=0;SH.push({t,n,draw,...o})};
/* ---------- 그전 영상의 카메라 ---------- 컷마다 돈 각도, 높낮이, 다가간 만큼을 그대로 옮긴다 (campath_말.js) */
const CP=window.CAMP?.[NO];S.nw=[8,9,17,25,29,30,31].includes(NO);   // 바깥과 경기장은 벽이 없어서 앞뒤 어긋남만 쓴다 (빠르다)

const sq=(x,m)=>m*Math.tanh(x/m);
const NOMV={12:[120]};   // 화면 가운데에 맞춘 그림이라 돌리면 어긋나는 컷
const mvAt=(s,q)=>{if(!CP||(NOMV[NO]||[]).includes(s.n))return null;const m0=s.t+s.d*.5;let p=CP[0];for(const c of CP)if(m0>=c.a-.01)p=c;const n=p.o.length,at=t=>{const k=cl((t-p.a)*30,0,n-1),i=Math.min(n-2,Math.floor(k)),f=k-i;return p.o[i].map((v,j)=>v+(p.o[i+1][j]-v)*f)},M=at(m0),c=at(q),near=Math.abs(M[0])<1.1,sgn=[.24,-.2,.26,-.24][SH.indexOf(s)%4];
 let y0=near?cl(M[0]*.85,-.5,.5):sgn,dy=c[0]-M[0];let lo=1e9,hi=-1e9;for(const o of p.o){lo=Math.min(lo,o[0]);hi=Math.max(hi,o[0])}
 if(hi-lo<.05){if(Math.abs(y0)<.1)y0=sgn;dy+=.16*((q-s.t)/s.d-.5)*(sgn>0?1:-1)}
 const dz=c[2]-M[2];return{ya:y0+sq(dy,.55),pi:cl(M[1],-.12,.42)+sq(c[1]-M[1],.3),z:Math.exp(cl(dz*.45,-.24,.1)),r:cl((c[3]-M[3])*.6,-.1,.1)}};
const acc=document.createElement('canvas');acc.width=1920;acc.height=1080;const ag=acc.getContext('2d');
export const play=({watch:WT,pops:PP={},over,title:TT=true,vig=.2}={})=>{SH.forEach((s,i)=>{if(i&&s.t<=SH[i-1].t)console.error('차례 어긋남 '+s.n);s.d=(SH[i+1]?.t??DUR)-s.t});
 for(const l of SC.lines)if(l.pop&&!PP[l.n])console.error('추임새 자리 없음 '+l.n);
 const HT=SH.filter(s=>s.hit).map(s=>[s.t+(s.hit[0]||0),s.hit[1]||.03]);
 window.render=(t,one)=>{const i=Math.max(0,SH.findLastIndex(s=>t>=s.t-1e-6)),s=SH[i],n=one?1:(s.mb||1);
  for(let j=0;j<n;j++){const q=Math.max(s.t,t-(n>1?(1-j/(n-1))*.017:0)),v=q-s.t;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.fillStyle='#8f82d8';g.fillRect(0,0,1920,1080);let sx=0,sy=0;for(const[h,a]of HT){const e=q-h;if(e>=0&&e<.9){const k=a*430*Math.exp(-e*7);sx+=k*Math.sin(e*95);sy+=k*Math.cos(e*80)}}S.mv=mvAt(s,q);const hh=S.mv?1:0;Object.assign(cam,{x:0,y:-260,z:1,r:0,sx:sx+hh*(5*Math.sin(q*2.3)+3*Math.sin(q*3.7+1)),sy:sy+hh*(4*Math.cos(q*2.9)+2*Math.sin(q*4.3)),b3:0,ya:S.mv?.ya||0,pi:S.mv?.pi||0});if(S.dolls){if(S.lastShot!==i){S.lastShot=i;S.dolls=[];g.save();s.draw(v,cl(v/s.d),q);g.restore()}S.last=S.dolls.slice(0,12);S.dolls=[]}g.save();s.draw(v,cl(v/s.d),q);g.restore();if(n>1){ag.globalAlpha=1/(j+1);ag.drawImage(cv,0,0)}}
  g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';if(n>1){g.drawImage(acc,0,0)}
  if(vig){const G=g.createRadialGradient(960,520,560,960,540,1200);G.addColorStop(0,'rgba(60,20,110,0)');G.addColorStop(1,`rgba(60,20,120,${vig})`);g.fillStyle=G;g.fillRect(0,0,1920,1080)}
  s.o?.(t-s.t,cl((t-s.t)/s.d),t);for(const l of SC.lines)if(l.pop&&PP[l.n]){const[x,y,z=170,o={}]=PP[l.n];popW(l.pop,t-tm(l.n,o.f??.35,o.d||0),x,y,JA&&NO!==17?z*Math.min(1,2.7/[...l.pop].length):z,o)}
  if(TT)title(t,SC.title);if(WT)hud(WT,t);over?.(t);capt(t)};
 window.SHOTS=SH.map(s=>+(s.t+s.d*(+new URLSearchParams(location.search).get('m')||.55)).toFixed(3));window.CUTS=SH.map(s=>[+s.t.toFixed(3),s.n]);
 window.ready=(async()=>{const all=SC.lines.map(l=>l.cap.map(c=>c[1]).join('')+l.pop).join('')+SC.title+'0123456789!?.…:동네팔씨름대회일등한우세트';await Promise.all(['Jua','Black Han Sans',...(JA?['Mochiy Pop One']:[])].map(f=>document.fonts.load(`400 60px "${f}"`,all)));render(0,1);return DUR})()};
