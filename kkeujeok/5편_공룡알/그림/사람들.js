// 5편 인물: 어린 당신, 짝꿍, 선생님, 아랫집 아저씨, 부장님, 반 아이들
import{mk,MOM as M0}from'./인물.js';
export{HERO}from'./인물.js';export const MOM=M0;
export const PAL=sc=>mk(sc,{id:'pal',sp:{kind:'check',top:'#2fc48a',b:'#0f8a68',pants:'#5a4a9a',shoe:'#ff7a3a',sk:'#f0c49a',hair:'bob',hc:'#33305c',gl:'#ff6a3a',round:1,lash:0}});
export const TEACH=sc=>mk(sc,{id:'teach',sp:{kind:'cardi',top:'#8a6af0',b:'#ffffff',pants:'#3a3f78',shoe:'#e8324a',sk:'#f7d8ba',hair:'bob',hc:'#7a4326',gl:'#2a2040',round:1,lash:1}});
export const NEIGH=sc=>mk(sc,{id:'neigh',sp:{kind:'vest',top:'#5cb87a',b:'#fff3df',pants:'#6a5a8a',shoe:'#8a5236',sk:'#e8b289',hair:'bald',hc:'#5a5070',gl:'#2a2040',round:1,mus:0,old:1}});
export const VET=sc=>mk(sc,{id:'vet',sp:{kind:'cardi',top:'#ffffff',b:'#7fd8e8',pants:'#5a7ab0',shoe:'#ffffff',sk:'#f0c49a',hair:'comb',hc:'#4a3a5a',gl:'#2a2040',round:1,lash:0}});
export const BOSS=sc=>mk(sc,{id:'boss5',sp:{kind:'suit',top:'#4a4a9c',b:'#e8324a',pants:'#3b3b78',shoe:'#3a3346',sk:'#e8b289',hair:'comb',hc:'#2f2740',mus:1,old:1}});
const K=[['stripe','#ff6a5a','#ffffff','short','#3a2a26'],['hood','#ffb52e','#ff8a2a','bob','#6b46b8'],['tee','#4ab8f0','#ffffff','short','#8a4a26'],['knit','#ff8ab8','#ffffff','bob','#33305c'],['check','#ffd23f','#e0a020','short','#2a2636'],['tee','#a8dc7a','#ffffff','perm','#7a4326'],['hood','#9a7cf0','#7a5cd8','short','#c06a34'],['cardi','#ff9a4a','#ffffff','bob','#4a2f22']],SK=['#f3c9a2','#f7d8ba','#e8b289','#eec3a0','#d99a70'];
export const KID=(sc,i)=>{const[k,t,b,h,c]=K[i%8];return mk(sc,{id:'k5',ph:i,sp:{kind:k,top:t,b,pants:['#3f78e8','#454a78','#6a5a8a','#22a8d0'][(i*3)%4],shoe:'#ffffff',sk:SK[(i*2)%5],hair:h,hc:c,lash:h==='bob'&&i%2?1:0}})};
