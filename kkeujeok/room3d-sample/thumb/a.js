/* 썸네일 가: 소개팅, 고춧가루 */
import {load,big,bubble,bolt,glow,vivid,SMUG} from './thumb/lib.js';await load('나한테반했네…말해?말아?','完全に惚れてる…言う？言わない？');
M.visible=F.visible=false;scene.children.forEach(m=>{if(Math.abs(m.position.x-.3)<.001&&Math.abs(m.position.y-.735)<.001)m.visible=false});gc[0].position.set(.0,.735,.1);hearts.forEach(m=>m.visible=false);kk.visible=leaf.visible=ck.visible=sp.visible=false;
go({END:2,shots:[{a:0,cam:()=>({p:[0,1.5,1.74],q:[0,1.36,0],f:43,r:0})}],world:()=>{light(L,[0,.8,0],[2.6,6,5],3.6);L.freeze(0,[0,3,2],[0,1,0]);T0.position.z=.2;
  hero.visible=true;hero.position.set(.65,-.06,.02);hero.rotation.y=-.26;hero.scale.setScalar(1.12);hero.pose({...SMUG,mouth:'smug',fleck:3.1,yaw:-.08});
  date.visible=true;date.position.set(-.76,-.02,-.02);date.rotation.y=.42;date.pose({t:0,sc:1,open:.9,lid:0,look:[.8,-.25],bq:[[-.9,.7],[-.9,.7]],mouth:'wavy',blush:1,sweat:1,yaw:0,roll:-.08,hL:[-.17,.27,.33],hR:[.13,.5,.33],gR:'open',dR:[-.45,1,.1]})},
 over:t=>{const o=K.o2,ja=t>.5;vivid(o);glow(THREE,S,hero,[T0]);bubble(o,ja,925,425,ja?470:440,300,[700,600],ja?['言う？','言わない？']:['말해?','말아?'],ja?74:120);bolt(o,[1128,566],[1325,470],7);ja?big(o,ja,[['完全に','#fff'],['惚れてる…','#ffe600']],198):big(o,ja,[['나한테 ','#fff'],['반했네…','#ffe600']],240)}});
