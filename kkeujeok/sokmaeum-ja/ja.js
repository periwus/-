// 일본어판으로 그리기: 한국판 장면 파일은 그대로 두고, 글자를 그리는 순간에 사전(data.js)으로 바꾼다
{const {D,W,G}=JAD,KO=/[가-힣ㄱ-ㅎㅏ-ㅣ]/,JP=/[^\x00-\x7f–-…○×÷·♡♥▲]/,FT={'Jua':'"Mochiy Pop One"','Black Han Sans':'"Mochiy Pop One"','Gaegu':'"Yusei Magic"'},P=CanvasRenderingContext2D.prototype,F=P.fillText,S=P.strokeText,M=P.measureText,miss=new Set;
const tr=s=>{s=String(s);const j=D[s];if(j!==undefined)return j;if(KO.test(s)&&!miss.has(s)){miss.add(s);console.error('번역 없음: '+s)}return s};
// 원래 글자가 차지하던 폭을 넘으면 그만큼 줄인다. FIT 이 있으면(자막, 생각 풍선) 그 폭에 맞춘다
let FIT=0;const put=(g,s)=>{const j=tr(s);if(!JP.test(j)&&j===s)return null;const m=/^(.*?)([\d.]+)px (.*)$/.exec(g.font),fam=m[3].replace(/"/g,'').split(',')[0],z=+m[2],w0=M.call(g,s).width,nf=(FT[fam]||m[3])+',"Mochiy Pop One",'+m[3];g.font=`400 ${z}px ${nf}`;const w=M.call(g,j).width,mx=FIT||(j===s?1e9:Math.max(w0*(W[s]||1.12),z*(j.length<3?1.05:.9)*Math.min(j.length,2)*.5+w0*.5)),T0=g.getTransform(),cw=g===window.ctx||g.canvas.id==='c'?1e9:g.canvas.width*(g.textAlign==='center'?.95:.62)/Math.hypot(T0.a,T0.b),k=Math.min(1,Math.min(mx,cw)/w);if(k<1)g.font=`400 ${z*k}px ${nf}`;return j};
const wrap=o=>function(s,x,y,...r){this.save();const j=put(this,s);if(j!==null&&this.lineWidth>this.measureText('W').width*2)this.lineWidth*=.9;o.call(this,j===null?String(s):j,x,y,...r);this.restore()};
P.fillText=wrap(F);P.strokeText=wrap(S);P.measureText=function(s){const f=this.font;const j=put(this,s),r=M.call(this,j===null?String(s):j);this.font=f;return r};
const all=[...new Set(Object.values(D).join('')+'月火水木金土日…？！。、（）')].join(''),fl=document.fonts.load.bind(document.fonts),ready=Promise.all(['"Mochiy Pop One"','"Yusei Magic"'].map(f=>fl('400 60px '+f,all))).then(r=>r.forEach(x=>{if(!x.length)console.error('일본어 글꼴 없음')}));
document.fonts.load=(f,t)=>Promise.all([fl(f,t),ready]).then(r=>r[0]);
// 생각 구름과 말풍선은 안에 들어갈 글자의 폭을 보고 크기를 정한다
const cl0=cloud,sp0=speech,tx0=txt;let pend=null;const later=f=>(x,y,w,h,...r)=>{pend=[f,x,y,w,h,r]};cloud=later(cl0);speech=later(sp0);
txt=(s,x,y,z,o={})=>{if(!pend)return tx0(s,x,y,z,o);const[f,cx,cy,w,h,r]=pend;pend=null;ctx.save();ctx.font=`400 ${z}px ${o.font==='Gaegu'?'"Yusei Magic"':'"Mochiy Pop One"'}`;const tw=M.call(ctx,tr(s)).width;ctx.restore();const X=ctx.getTransform().e,room=2*Math.min(X,1920-X)+40,w2=Math.max(Math.min(tw/.76+20,room,1560),w*.72,380);f(cx,cy,w2,h,...r);FIT=w2*.78;tx0(s,x,y,z,o);FIT=0};
caption=s=>{if(!s)return;FIT=1790;tx0(s,960,985,62,{font:'Jua',fill:'#ffffff',sw:18,stroke:C.ink});FIT=0};
// 입체 글자: 장면과 원래 낱자로 찾아 차례로 내준다
const pg=location.pathname.split('/').pop().replace('.html',''),n={};window.JAG=c=>{const a=G[pg]?.[c];return a?a[(n[c]=(n[c]??-1)+1)%a.length]:null};window.JA1=JAD.S1}
