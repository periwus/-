// 1~3편 한국판 시간표에 터키어 문장을 붙여 자막 파일을 만든다: node 자막만들기.js
const fs=require('fs'),K=__dirname+'/..';
const tl=p=>JSON.parse(fs.readFileSync(p,'utf8').split('=').slice(1).join('=').trim().replace(/;$/,''));
const txt=f=>fs.readFileSync(__dirname+'/'+f,'utf8').trim().split('\n').map((l,i)=>{const m=l.match(/^(\d+) (.*)$/);if(+m[1]!==i+1)throw f+' '+(i+1);return m[2]});
const z=(n,w=2)=>String(n).padStart(w,'0'),T=x=>{const m=Math.round(x*1000);return z(Math.floor(m/3600000))+':'+z(Math.floor(m/60000)%60)+':'+z(Math.floor(m/1000)%60)+','+z(m%1000,3)};
const wrap=t=>{if(t.length<=42)return t;const m=t.length/2;let b=-1;for(let i=0;i<t.length;i++)if(t[i]===' '&&Math.abs(i-m)<Math.abs(b-m))b=i;return b<0?t:t.slice(0,b)+'\n'+t.slice(b+1)};
const A=(e,L)=>{let k=0;const C=[];for(const s of e)for(const l of s.lines)l.cap.forEach((c,i)=>C.push({t:s.start+c[0],e:s.start+(l.cap[i+1]?l.cap[i+1][0]:Math.max(l.t+l.v,c[0]+.8)),x:L[k++]}));if(k!==L.length)throw '줄 수 '+k+' / '+L.length;return C};
const B=(e,L)=>{let k=0;const C=[];for(const s of e)for(const l of s.lines){const p=L[k++].replace(/([^.?!]) \/ /g,'$1 ').split(' / '),n=p.reduce((a,b)=>a+b.length+4,0);let u=l.t;for(const x of p){const d=l.d*(x.length+4)/n;C.push({t:u,e:u+d,x});u+=d}}if(k!==L.length)throw '줄 수 '+k;return C};
for(const[f,o,C,END]of[['1편_속마음.txt','속마음',L=>B(JSON.parse(fs.readFileSync(K+'/sokmaeum-main/timeline.json','utf8')),L),334.1],['2편_엄마반찬.txt','엄마반찬',L=>A(tl(K+'/bap-main/tl_ko.js'),L),482.5],['3편_초능력.txt','초능력',L=>A(tl(K+'/3h-main/tl_ko.js'),L),1085.1]]){
 const c=C(txt(f)).filter(x=>x.x!=='...');let fast=[],long=0;
 fs.writeFileSync(`${__dirname}/${o}_자막_터키어.srt`,c.map((x,i)=>{const nx=c[i+1]?c[i+1].t:END,e=Math.min(nx-.04,Math.max(x.e,x.t+Math.max(1,x.x.length/16))),cps=x.x.length/(e-x.t);if(e<=x.t)throw '시간 '+x.x;if(cps>23)fast.push(cps.toFixed(0)+' '+x.x);if(wrap(x.x).split('\n').some(y=>y.length>44))long++;return `${i+1}\n${T(x.t)} --> ${T(e)}\n${wrap(x.x)}\n`}).join('\n'));
 console.log(o,c.length,'빠른 줄',fast.length,'긴 줄',long,'끝',c.at(-1).t.toFixed(1));fast.forEach(y=>console.log('  ',y))}
