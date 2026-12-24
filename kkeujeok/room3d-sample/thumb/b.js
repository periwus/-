/* 썸네일 나: 화난 부장님의 속마음 */
import {load,big,bubble,bolt,glow,vivid,SMUG} from './thumb/lib.js';await load('부장님다들려요…짜장?짬뽕?','部長、聞こえてます…昼めし何にしよ');
c1.visible=c2.visible=kt.visible=paw.visible=sub.visible=BW.visible=rays.visible=oo.visible=jj.visible=ck.visible=false;dd.forEach(m=>m.visible=false);cr.forEach(m=>m.visible=false);
go({END:2,shots:[{a:0,cam:()=>({p:[.36,1.5,0],q:[2.2,1.41,0],f:43,r:0})}],world:()=>{S.frz=0;mood(0);
  hero.position.set(2.1,.12,.66);hero.rotation.y=-Math.PI/2-.26;hero.scale.setScalar(1.12);hero.pose({...SMUG,mouth:'smirk',yaw:-.08});
  boss.position.set(2.1,-.1,-.72);boss.rotation.y=-Math.PI/2+.3;boss.scale.setScalar(1.12);boss.pose({t:.4,sc:1,hL:[-.2,.34,.32],hR:[.2,.34,.32],gL:'fist',gR:'fist',dL:[.8,.5,.3],dR:[-.8,.5,.3],bq:[[1.7,-1.2],[1.7,-1.2]],open:.66,lid:1.1,look:[.35,.1],mouth:'frown',vein:1,lean:.08,blush:.0})},
 over:t=>{const o=K.o2,ja=t>.5;vivid(o,'saturate(1.5) contrast(1.2)');glow(THREE,S,hero);bubble(o,ja,925,450,ja?470:440,300,[715,640],ja?['昼めし','何にしよ']:['짜장?','짬뽕?'],ja?84:120);bolt(o,[1128,592],[1320,500],7);ja?big(o,ja,[['部長、','#fff'],['聞こえてます…','#ffe600']],172):big(o,ja,[['부장님, ','#fff'],['다 들려요…','#ffe600']],220)}});
