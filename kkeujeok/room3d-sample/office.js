// 1장의 회의실을 다시 쓴다 (9장, 15장)
import {build} from './room.js';import {person,box,std,mx,col,W1,VI} from './kit.js';
const SKY=col('#3a2bb0'),CE=col('#e9e4ff'),CD=col('#2a1a80');
export function office(K){const{S,scene,L,hero}=K,rm=build(scene,S.R);for(const l of[L.sun,L.key,L.hemi,L.spot])l.visible=false;
  const boss=person({id:'boss',p:[2.72,0,0],face:-Math.PI/2,stand:true,pants:'#33327a',cuff:'#ffffff',hair:'comb',mus:true,old:true,bw:.056,rx:.043,ry:.062,shoe:'#24104f',ph:1}),c1=person({id:'c1',p:[-.38,0,-.98],pants:'#2a6cff',cuff:'#ef3fa6',hair:'bob',lash:true,ph:2}),c2=person({id:'c2',p:[-1.0,0,1.0],face:Math.PI,pants:'#33327a',cuff:'#00a08a',hair:'short',glasses:true,ph:3});scene.add(boss,c1,c2);hero.position.set(.9,0,-.98);
  box(.36,.045,.26,std('#0a84ff'),rm.room,[1.33,.767,-.6],[0,.12,0]);box(.33,.045,.24,std('#ff2f8a'),rm.room,[1.33,.812,-.6],[0,-.08,0]);for(const[y,r]of[[.767,.12],[.812,-.08]])box(.325,.033,.235,std('#fff8e8'),rm.room,[1.342,y,-.592],[0,r,0]);
  const mood=(fz,who)=>{rm.sun.intensity=4.6*(1-fz);rm.key.intensity=1.35-1.15*fz;rm.hemi.intensity=.75-.45*fz;rm.hemi.color.copy(W1).lerp(VI,fz);scene.environmentIntensity=.62-.5*fz;rm.spot.intensity=34*fz;if(who){rm.spot.position.set(who[0]+.7,3.0,who[2]+1.6);rm.spot.target.position.set(who[0],1.1,who[2]);rm.spot.target.updateMatrixWorld()}rm.raym.opacity=.2*(1-fz);rm.sky.color.copy(W1).lerp(SKY,fz);rm.ceil.color.copy(CE).lerp(CD,fz);rm.ceil.emissiveIntensity=.35*(1-fz);rm.gm.emissiveIntensity=.18-.1*fz};
  return{rm,boss,c1,c2,mood}}
