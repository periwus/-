// 한국판 시간표에 외국어 문장을 붙여 자막 파일을 만든다
const fs=require('fs');global.window={};require('vm').runInThisContext(fs.readFileSync(__dirname+'/tl_ko.js','utf8'));
const C=[];for(const s of window.BAP)for(const l of s.lines)l.cap.forEach((c,i)=>C.push({t:s.start+c[0],e:s.start+(l.cap[i+1]?l.cap[i+1][0]:Math.max(l.t+l.v,c[0]+.8)),k:c[1]}));
const z=(n,w=2)=>String(n).padStart(w,'0'),T=x=>{const m=Math.round(x*1000);return z(Math.floor(m/3600000))+':'+z(Math.floor(m/60000)%60)+':'+z(Math.floor(m/1000)%60)+','+z(m%1000,3)};
const wrap=t=>{if(t.length<=44)return t;const m=t.length/2;let b=-1;for(let i=0;i<t.length;i++)if(t[i]===' '&&!'?!:;»'.includes(t[i+1])&&t[i-1]!=='«'&&!(/\d/.test(t[i-1])&&/[\dh]/.test(t[i+1]))&&Math.abs(i-m)<Math.abs(b-m))b=i;return b<0?t:t.slice(0,b)+'\n'+t.slice(b+1)};
for(const g of['en','fr']){const L=fs.readFileSync(__dirname+`/외국어/${g}.txt`,'utf8').trim().split('\n');if(L.length!==C.length)throw g+' 줄 수 '+L.length+' / '+C.length;
let fast=[],long=0;const E=C.map((c,i)=>{const nx=C[i+1]?C[i+1].t:1085.1;return Math.min(nx-.04,Math.max(c.e,c.t+Math.max(1,L[i].length/16)))});
fs.writeFileSync(__dirname+`/외국어/초능력_자막_${g==='en'?'영어':'프랑스어'}.srt`,C.map((c,i)=>{const cps=L[i].length/(E[i]-c.t);if(cps>24)fast.push([i+1,cps.toFixed(0),L[i]]);if(E[i]<=c.t)throw '시간 '+i;if(wrap(L[i]).split('\n').some(x=>x.length>46))long++;return `${i+1}\n${T(c.t)} --> ${T(E[i])}\n${wrap(L[i])}\n`}).join('\n'));
console.log(g,C.length,'빠른 줄',fast.length,'긴 줄',long);if(process.argv[2])fast.forEach(x=>console.log(' ',...x))}
if(process.argv[3])for(const i of[25,60,99,137,160,199,234,280,309,346,380,420,447,470,492,513,541,556]){console.log(C[i].k,'|',fs.readFileSync(__dirname+'/외국어/en.txt','utf8').split('\n')[i],'|',fs.readFileSync(__dirname+'/외국어/fr.txt','utf8').split('\n')[i])}
