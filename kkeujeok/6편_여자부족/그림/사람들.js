// 6편 인물: 당신, 부장님, 김 대리, 서연 씨, 여전사 열 명
import{mk}from'./인물.js';export{HERO}from'./인물.js';
export const BOSS=sc=>mk(sc,{id:'boss5',sp:{kind:'suit',top:'#4a4a9c',b:'#e8324a',pants:'#3b3b78',shoe:'#3a3346',sk:'#e8b289',hair:'comb',hc:'#2f2740',mus:1,old:1}});
export const KIM=sc=>mk(sc,{id:'kim',sp:{kind:'check',top:'#18b894',b:'#0a8a72',pants:'#454a78',shoe:'#ffffff',sk:'#f3c9a2',hair:'short',hc:'#2d2a55',gl:'#e8324a',eb:.72}});
export const SEO=sc=>mk(sc,{id:'seo',sp:{kind:'cardi',top:'#ff6fb0',b:'#ffffff',pants:'#3f78e8',shoe:'#ffffff',sk:'#f7d8ba',hair:'bob',hc:'#6b46b8',pin:1,lash:1,fem:1,eb:1.02}});
const GL='#f4e6cc';
// 우지끈(대장): 은보라 짧은 머리, 이마 흉터, 가장 큰 덩치
export const UJI=sc=>mk(sc,{id:'uji',hip:1.0,hs:.76,al:.31,sp:{kind:'war',fem:1,top:'#5d4aa8',b:'#c9b8f0',arm:'#e9e2f7',pants:'#3c3566',boot:'#7a5238',shoe:'#5a3a2a',glv:GL,sk:'#e3ab82',hair:'spike',hc:'#c7bdf0',scar:1,lash:1,wd:1.62,ak:1.6,eb:.92,ic:'#7a6af0'}});
// 와르르(둘째): 주황 곱슬
export const WAR=sc=>mk(sc,{id:'war',hip:.96,hs:.79,al:.3,sp:{kind:'war',fem:1,top:'#1f9c86',b:'#ffd36a',arm:'#fff1d6',pants:'#7a4a2e',boot:'#5a4a3a',shoe:'#5a3a2a',glv:GL,sk:'#f0c096',hair:'perm',hc:'#ff8a2e',lash:1,wd:1.42,ak:1.4,eb:.95,ic:'#d8661e'}});
// 쨍그랑(막내): 민트 양갈래, 작은 몸집
export const JJ=sc=>mk(sc,{id:'jj',hip:.8,hs:.9,sp:{kind:'war',fem:1,kidw:1,top:'#ff8f7a',b:'#fff0c8',arm:'#fff6e4',pants:'#4a6ab8',boot:'#8a5a3a',shoe:'#6a4530',glv:GL,sk:'#f8d8bc',hair:'short',tw:'#ff5a8a',hc:'#6fe0c0',lash:1,wd:1.02,ak:1,eb:1.05,ic:'#1fa88a'}});
// 말 없는 여전사 일곱
const Q=[['#c8503c','#ffd9a0','#f3e6d0','#4a3a52','mane','#3a2c58','#c98a5e'],['#3f7fd0','#ffe08a','#eef2ff','#4a3f36','short','#8a4a2a','#f0c4a0'],['#d99a2a','#7a4a1e','#fff0d0','#3f5a4a','mane','#d8433a','#a86a44'],['#5a9a48','#f2e6a0','#fff6e0','#5a3f6a','bob','#f0d070','#f6d4b4'],['#a04a8a','#ffc8e8','#fbeaf6','#38405e','short','#24324f','#d89a70'],['#4a5a70','#a8e0f0','#e8eef4','#6a4a34','bob','#b86a34','#eebd96'],['#e07a3a','#fff0c0','#fff4e0','#3a4a6a','short','#5a7ad8','#8f5a3c']];
export const SIS=(sc,i)=>{const[t,b,a,p,h,hc,sk]=Q[i%7];return mk(sc,{id:'sis'+i,ph:i,hip:[.98,.92,.95,.9,.98,.94,.92][i%7],hs:.8,al:.3,sp:{kind:'war',fem:1,top:t,b,arm:a,pants:p,boot:['#6a4a3a','#8a6a4a'][i%2],shoe:'#5a3a2a',glv:GL,sk,hair:h,hc,tail:[0,1,0,0,2,0,1][i%7],lash:1,tw0:0,wd:[1.45,1.32,1.5,1.36,1.38,1.48,1.42][i%7],ak:[1.42,1.3,1.5,1.35,1.35,1.45,1.4][i%7],eb:.92,ic:['#6a4ad0','#3a7ad0','#b0502a','#4a9a4a','#8a4ab0','#3a8a9a','#5a5ad0'][i%7]}})};
