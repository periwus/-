// 마무리 처리: 구석 그늘(AO) + 뒤 배경만 흐리게 + 색 진하게
import * as THREE from 'three';
export function finish(R,w=1920,h=1080){const rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:4,depthTexture:new THREE.DepthTexture(w,h,THREE.FloatType)}),U={c:{value:rt.texture},d:{value:rt.depthTexture},px:{value:new THREE.Vector2(1/w,1/h)},nf:{value:new THREE.Vector2(.05,60)},foc:{value:2},amt:{value:.55},pr:{value:1},dark:{value:0}};
  // 배경 흐림과 구석 그늘은 원래 부드러운 그림이라 반 크기로 계산한다 (속도 때문). 또렷한 곳은 온 크기 그대로 쓴다
  const hw=w/2,hh=h/2,half=new THREE.WebGLRenderTarget(hw,hh,{type:THREE.HalfFloatType,depthBuffer:false}),quick=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,samples:0,depthTexture:new THREE.DepthTexture(w,h,THREE.FloatType)});U.b={value:half.texture};
  const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',HD=`varying vec2 v;uniform sampler2D c,d,b;uniform vec2 px,nf;uniform float foc,amt,pr,dark;
  float iz(vec2 u){float z=texture2D(d,u).x;return (nf.y-z*(nf.y-nf.x))/(nf.x*nf.y);} // 1/거리
  float cocf(float z){return clamp((z-foc)/z,0.,1.)*amt*13.;}`;
  const m1=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:U,vertexShader:VS,fragmentShader:HD+`
  void main(){vec2 u=v+px*.5;vec4 s=texture2D(c,u);float bg=smoothstep(.0,1.,s.a),i0=iz(u),z=1./i0,o=0.;
     for(int i=0;i<10;i++){float a=float(i)*2.399+1.,r=(.035+.024*float(i))*pr*i0*.5;vec2 q=vec2(cos(a),sin(a)*px.y/px.x)*r;float e=(.5*(iz(u+q)+iz(u-q))-i0)*z*z;o+=smoothstep(.003,.05,e)*(1.-smoothstep(.12,.5,e));}
     float coc=max(1.,cocf(z));vec4 t=vec4(min(s.rgb,vec3(6.))*bg,bg);
     for(int i=0;i<22;i++){float a=float(i)*2.399,r=sqrt((float(i)+.5)/22.)*coc;vec4 k=texture2D(c,v+vec2(cos(a),sin(a))*r*px);float wt=smoothstep(.5,1.,k.a);t+=vec4(min(k.rgb,vec3(6.))*wt,wt);}
     gl_FragColor=vec4(t.a>.01?t.rgb/t.a:s.rgb,o/10.);}`});
  const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:U,vertexShader:VS,fragmentShader:HD+`
  vec3 srgb(vec3 x){return mix(x*12.92,1.055*pow(max(x,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,x));}
  void main(){vec4 s=texture2D(c,v);vec3 col=s.rgb;float bg=smoothstep(.0,1.,s.a);
   if(bg>.01){vec4 g=texture2D(b,v);float ao=1.-.3*g.a,coc=cocf(1./iz(v));
     col=mix(col,g.rgb,smoothstep(1.,2.6,coc)*bg);
     col*=mix(vec3(1.),mix(vec3(.34,.16,.55),vec3(1.),ao),bg);}
   col=mix(col,1.-exp(-(col-.72)/.42)*.28,step(.72,col)*bg); // 밝은 곳만 부드럽게 눌러 준다
   col=pow(max(col,0.),vec3(.95))*1.02;float l=dot(col,vec3(.21,.72,.07));col=max(mix(vec3(l),col,mix(1.07,1.16,bg)),0.);
   vec2 q=v-.5;float vg=smoothstep(.45,.95,length(q*vec2(1.15,1.)));col*=mix(vec3(1.),mix(vec3(.5,.35,.75),vec3(.16,.05,.5),dark),vg*mix(.18,.8,dark));
   gl_FragColor=vec4(srgb(clamp(col,0.,1.)),1.);}`});
  const sc=new THREE.Scene(),cam=new THREE.Camera(),q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m);q.frustumCulled=false;sc.add(q);
  return{U,draw(scene,c,focus,dark,fast){const T=fast?quick:rt;U.c.value=T.texture;U.d.value=T.depthTexture;U.nf.value.set(c.near,c.far);U.foc.value=focus*1.12;U.pr.value=1/Math.tan(c.fov*Math.PI/360)*(h/w);U.dark.value=dark;R.setRenderTarget(T);R.render(scene,c);q.material=m1;R.setRenderTarget(half);R.render(sc,cam);q.material=m;R.setRenderTarget(null);R.render(sc,cam)}}}
