// 마무리 처리: 구석 그늘(AO) + 뒤 배경만 흐리게 + 색 진하게
import * as THREE from 'three';
export function finish(R,w=1920,h=1080){const rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4,depthTexture:new THREE.DepthTexture(w,h,THREE.FloatType)}),U={c:{value:rt.texture},d:{value:rt.depthTexture},px:{value:new THREE.Vector2(1/w,1/h)},nf:{value:new THREE.Vector2(.05,60)},foc:{value:2},amt:{value:1},pr:{value:1},dark:{value:0}};
  const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:U,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`varying vec2 v;uniform sampler2D c,d;uniform vec2 px,nf;uniform float foc,amt,pr,dark;
  float iz(vec2 u){float z=texture2D(d,u).x;return (nf.y-z*(nf.y-nf.x))/(nf.x*nf.y);} // 1/거리
  vec3 srgb(vec3 x){return mix(x*12.92,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,x));}
  void main(){vec4 s=texture2D(c,v);vec3 col=s.rgb;float bg=smoothstep(.0,1.,s.a);
   if(bg>.01){float i0=iz(v),z=1./i0,o=0.;
     for(int i=0;i<10;i++){float a=float(i)*2.399+1.,r=(.035+.024*float(i))*pr*i0*.5;vec2 q=vec2(cos(a),sin(a)*px.y/px.x)*r;q.y=sin(a)*r/(px.x/px.y)*1.;float e=(.5*(iz(v+q)+iz(v-q))-i0)*z*z;o+=smoothstep(.003,.05,e)*(1.-smoothstep(.12,.5,e));}
     float ao=1.-.62*o/10.;
     float coc=clamp((z-foc)/z,0.,1.)*amt*13.;coc=coc<1.?0.:coc;
     if(coc>0.){vec4 t=vec4(col*bg,bg);for(int i=0;i<22;i++){float a=float(i)*2.399,r=sqrt((float(i)+.5)/22.)*coc;vec4 k=texture2D(c,v+vec2(cos(a),sin(a))*r*px);float wt=smoothstep(.5,1.,k.a);k.rgb=min(k.rgb,vec3(6.));t+=vec4(k.rgb*wt,wt);}col=mix(col,t.rgb/t.a,bg);}
     col*=mix(vec3(1.),mix(vec3(.34,.16,.55),vec3(1.),ao),bg);}
   col=mix(col,1.-exp(-(col-.72)/.42)*.28,step(.72,col)*bg); // 밝은 곳만 부드럽게 눌러 준다
   float l=dot(col,vec3(.21,.72,.07));col=max(mix(vec3(l),col,mix(1.,1.18,bg)),0.);
   vec2 q=v-.5;float vg=smoothstep(.45,.95,length(q*vec2(1.15,1.)));col*=mix(vec3(1.),mix(vec3(.5,.35,.75),vec3(.16,.05,.5),dark),vg*mix(.55,.95,dark));
   gl_FragColor=vec4(srgb(clamp(col,0.,1.)),1.);}`});
  const sc=new THREE.Scene(),cam=new THREE.Camera(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;sc.add(q);
  return{U,draw(scene,c,focus,dark){U.nf.value.set(c.near,c.far);U.foc.value=focus*1.12;U.pr.value=1/Math.tan(c.fov*Math.PI/360)*(h/w);U.dark.value=dark;R.setRenderTarget(rt);R.render(scene,c);R.setRenderTarget(null);R.render(sc,cam)}}}
