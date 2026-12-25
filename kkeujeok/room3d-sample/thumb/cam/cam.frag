#version 300 es
precision highp float;
uniform vec3 eye,at;uniform float fov,roll;uniform vec2 res;uniform vec3 hf,gf;uniform int pass;uniform float capeA,top,big;
out vec4 o;
float el(vec3 p,vec3 c,vec3 r){p-=c;float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/max(b,1e-4);}
float cp(vec3 p,vec3 a,vec3 b,float r,float s){vec3 q=p-a,d=b-a;float h=clamp(dot(q,d)/dot(d,d),0.,1.);return length(q-d*h)-mix(r,s,h);}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float bx(vec3 p,vec3 c,vec3 b,float r){p=abs(p-c)-b;return length(max(p,0.))+min(max(p.x,max(p.y,p.z)),0.)-r;}
mat3 look(vec3 f){f=normalize(f);vec3 r=normalize(cross(vec3(0,1,0),f)),u=cross(f,r);return mat3(r,u,f);}
#define GH (vec3(1.3,2.36,.25)+vec3(-.12,-.3,.3)*top)
const vec3 HH=vec3(-1.4,1.62,.12);const float GS=1.32;
vec2 mn(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
vec2 map(vec3 p){vec2 r=vec2(1e3,0.);
 // 책상
 r=mn(r,bx(p,vec3(.35,-.1,.45),vec3(2.35,.08,1.28),.02),8.);
 r=mn(r,cp(p,vec3(.35,-.5,.45),vec3(.35,-2.2,.45),.22,.3),8.);
 // ---- 주인공 ----
 if(length(p-vec3(-1.6,.7,.2))<3.6){
 vec3 q=(p-HH)*look(hf);
 float hd=el(q,vec3(0,.02,0),vec3(.55,.68,.54));hd=sm(hd,el(q,vec3(0,-.2,0),vec3(.53,.5,.52)),.1);r=mn(r,hd,1.);
 float ha=el(q,vec3(0,.2,-.06),vec3(.61,.66,.61));float cut=q.z*.62-q.y+.17+.1*sin(q.x*3.4+.5);ha=max(ha,cut);ha=sm(ha,cp(q,vec3(.3,.62,.3),vec3(-.3,.72,.28),.13,.1),.14);
 ha=sm(ha,cp(q,vec3(.12,.56,.46),vec3(-.02,.36,.56),.08,.045),.06);ha=sm(ha,cp(q,vec3(-.02,.36,.56),vec3(-.1,.3,.56),.045,.02),.03);r=mn(r,ha,2.);
 for(int i=0;i<3;i++){float s=float(i)-1.;float d=min(cp(q,vec3(s*.05,.68,-.05),vec3(s*.12,.92,-.05),.035,.03),cp(q,vec3(s*.12,.92,-.05),vec3(s*.3+.05,1.02,-.05),.03,.02));r=mn(r,d,2.);}
 vec3 W=mix(vec3(-.27,1.05,.97),vec3(-.72,.98,1.02),top);
 float b=cp(p,vec3(-1.62,-.9,0),vec3(-1.55,.58,.05),.46,.34);
 b=sm(b,cp(p,vec3(-1.5,.62,.4),vec3(-.95,.14,.82),.15,.13),.12);b=min(b,cp(p,vec3(-.95,.14,.82),W,.13,.1));
 b=sm(b,cp(p,vec3(-1.5,.6,-.35),vec3(-.95,.14,-.25),.15,.13),.12);b=min(b,cp(p,vec3(-.95,.14,-.25),vec3(-1.0,.72,.02),.13,.1));r=mn(r,b,4.);
 // 턱 괸 손
 float h=el(p,vec3(-1.03,.9,.08),vec3(.17,.17,.17));for(int i=0;i<3;i++){float s=float(i)*.085-.085;h=sm(h,cp(p,vec3(-.98+s*.3,.9,.12+s),vec3(-1.02,1.08,.12+s),.05,.045),.02);}r=mn(r,h,1.);
 // 겨루는 손: 세 손가락은 접고 새끼손가락만
 vec3 H=mix(vec3(-.13,1.27,1.),vec3(-.55,1.14,1.06),top);h=el(p,H,vec3(.17,.18,.17));h=sm(h,cp(p,W,H,.09,.12),.06);
 for(int i=0;i<3;i++){float s=float(i)*.1;vec3 k=H+vec3(.11-s*.35,.1+s*.45,.02);h=sm(h,cp(p,k,k+vec3(.1,-.02,.08),.058,.056),.02);h=sm(h,cp(p,k+vec3(.1,-.02,.08),k+vec3(.03,-.1,.16),.056,.05),.015);}
 h=sm(h,cp(p,H+vec3(-.06,.0,.13),H+vec3(.05,.1,.2),.055,.05),.03);
 vec3 J=mix(vec3(.07,1.02,1.03),vec3(-.12,1.1,1.1),top);float pk=1.+.35*top;h=sm(h,cp(p,H+vec3(.08,-.08,.02),J,.062*pk,.055*pk),.03);h=sm(h,cp(p,J,vec3(.09,.62,1.04),.055*pk,.05*pk),.02);r=mn(r,h,1.);
 // 망토
 vec3 c=p-vec3(-1.62,.86,.05);vec3 d=normalize(vec3(-1.,.35*capeA+.02,-.35));float t=dot(c,d);vec3 sd=normalize(cross(d,vec3(0,1,0))),up=cross(sd,d);float w=.36+.42*clamp(t,0.,3.);float v=dot(c,sd),u=dot(c,up)-.22*sin(t*2.6+v*1.3)-.1*sin(v*5.+t);
 float cc=max(abs(u)-.035,max(abs(v)-w,max(-t,t-2.6)))*.55;r=mn(r,cc,3.);
 float kn=min(cp(p,vec3(-1.62,.86,-.36),vec3(-1.18,.8,.2),.1,.1),cp(p,vec3(-1.62,.86,.46),vec3(-1.18,.8,.2),.1,.1));kn=sm(kn,el(p,vec3(-1.14,.78,.22),vec3(.12,.12,.12)),.05);kn=min(kn,cp(p,vec3(-1.14,.76,.2),vec3(-1.06,.5,.02),.05,.1));kn=min(kn,cp(p,vec3(-1.14,.76,.24),vec3(-1.04,.5,.4),.05,.1));r=mn(r,kn,3.);}
 // ---- 거인 ----
 p=(p-vec3(.1,0.,1.05))/big+vec3(.1,0.,1.05);vec2 keep=r;r=vec2(1e3,0.);
 if(length(p-vec3(1.9,1.,.3))<3.4){
 float tk=el(p,vec3(2.4,.7,0),vec3(.8,1.15,1.05));tk=sm(tk,el(p,vec3(1.85,1.2,.42),vec3(.42,.42,.52)),.1);tk=sm(tk,el(p,vec3(1.85,1.2,-.45),vec3(.42,.42,.52)),.1);r=mn(r,tk,6.);
 float a=el(p,vec3(2.2,1.78,.42),vec3(.42,.36,.6));a=sm(a,el(p,vec3(2.2,1.78,-.42),vec3(.42,.36,.6)),.2);a=sm(a,cp(p,vec3(2.0,1.7,.1),GH,.42,.34),.15);
 for(int i=0;i<2;i++){float s=i==0?1.:-1.;a=sm(a,cp(p,vec3(1.75,1.95,.1+s*.25),vec3(1.9,1.65,.1+s*.42),.09,.12),.06);}
 // 앞팔: 어깨 공, 이두, 삼두, 아래팔
 float m=el(p,vec3(2.02,1.48,1.12),vec3(.54,.56,.54));for(int i=0;i<3;i++){float s=float(i)-1.;m=sm(m,cp(p,vec3(2.05+s*.12,1.75,1.45),vec3(1.8+s*.17,1.16,1.52),.17,.1),.05);}
 m=sm(m,el(p,vec3(1.6,.92,1.22),vec3(.4,.46,.42)),.06);m=sm(m,el(p,vec3(1.98,.72,1.3),vec3(.36,.56,.38)),.07);m=sm(m,cp(p,vec3(1.62,.32,1.3),vec3(1.8,.6,1.3),.24,.28),.08);
 float f=cp(p,vec3(1.55,.36,1.28),vec3(.52,.36,1.06),.32,.17);f=sm(f,el(p,vec3(1.25,.48,1.18),vec3(.46,.34,.36)),.08);f=sm(f,el(p,vec3(1.2,.34,1.42),vec3(.45,.27,.24)),.05);m=sm(m,f,.05);
 // 핏줄
 if(top<.5)m=sm(m,min(cp(p,vec3(1.35,1.2,1.5),vec3(1.4,.95,1.62),.02,.03),cp(p,vec3(1.4,.95,1.62),vec3(1.55,.75,1.6),.03,.02)),.04);
 m=sm(m,min(cp(p,vec3(.62,.5,1.2),vec3(.95,.6,1.42),.025,.03),cp(p,vec3(.95,.6,1.42),vec3(1.3,.52,1.62),.03,.03)),.04);
 a=sm(a,m,.05);
 // 먼 팔: 책상을 움켜쥔다
 float n=el(p,vec3(2.05,1.5,-1.15),vec3(.52,.54,.52));n=sm(n,el(p,vec3(1.95,.95,-1.45),vec3(.36,.48,.36)),.06);n=sm(n,cp(p,vec3(1.95,.6,-1.5),vec3(1.25,.18,-.95),.28,.16),.08);n=sm(n,el(p,vec3(1.1,.12,-.85),vec3(.26,.16,.24)),.05);a=sm(a,n,.05);r=mn(r,a,5.);
 // 주먹
 float k=el(p,vec3(.3,.37,.98),vec3(.27,.36,.24));k=sm(k,cp(p,vec3(.52,.36,1.06),vec3(.35,.37,1.),.18,.22),.08);
 for(int i=0;i<4;i++){float y=.1+float(i)*.165,e=float(i==1||i==2)*.03;vec3 A=vec3(.0-e,y,.86),B=vec3(-.09-e,y,1.14),C=vec3(.16,y,1.28),D=vec3(.32,y,1.2);float z=min(cp(p,A,B,.1,.098),min(cp(p,B,C,.098,.092),cp(p,C,D,.092,.085)));k=sm(k,z,.022);}
 k=sm(k,cp(p,vec3(.52,.5,1.2),vec3(.33,.62,1.36),.12,.11),.05);k=sm(k,cp(p,vec3(.33,.62,1.36),vec3(.08,.64,1.36),.11,.09),.02);r=mn(r,k,5.);
 // 땀방울
 for(int i=0;i<0;i++){float a=float(i)*1.05-.35;vec3 c=GH+vec3(-.15+.95*cos(a)*(.9+.12*sin(float(i)*4.)),.35+.8*sin(a)*.9,.45+.15*cos(float(i)*2.));if(i==4||i==3)continue;r=mn(r,el(p,c,vec3(.055,.1,.055)*(1.+.3*sin(float(i)*3.))),12.);}
 // 머리
 vec3 q=(p-GH)*look(gf)/GS;float g=el(q,vec3(0,.12,-.02),vec3(.4,.44,.42));g=sm(g,el(q,vec3(0,-.24,.06),vec3(.46,.32,.42)),.12);g=sm(g,el(q,vec3(0,-.42,.16),vec3(.3,.18,.28)),.08);
 g=sm(g,cp(q,vec3(-.22,.2,.36),vec3(.22,.2,.36),.085,.085),.05);g=min(g,el(q,vec3(.42,.02,0),vec3(.07,.13,.09)));g=min(g,el(q,vec3(-.42,.02,0),vec3(.07,.13,.09)));g=sm(g,el(q,vec3(0,-.03,.46),vec3(.09,.085,.09)),.02);r=mn(r,g*GS,5.5);
 for(int i=0;i<2;i++){float s=i==0?1.:-1.;r=mn(r,el(q,vec3(s*.155,.1,.36),vec3(.17,.19,.15))*GS,11.);}
 float gh=el(q,vec3(0,.2,-.06),vec3(.45,.45,.45));gh=max(gh,q.z*.9-q.y+.14);r=mn(r,gh*GS,7.);
 float mu=min(cp(q,vec3(0,-.12,.5),vec3(.2,-.14,.44),.075,.07),cp(q,vec3(.2,-.14,.44),vec3(.36,-.05,.36),.065,.02));vec3 qm=vec3(-q.x,q.yz);mu=min(mu,min(cp(qm,vec3(0,-.12,.5),vec3(.2,-.14,.44),.075,.07),cp(qm,vec3(.2,-.14,.44),vec3(.36,-.05,.36),.065,.02)));r=mn(r,mu*GS,7.);}
 r.x*=big;return keep.x<r.x?keep:r;}
float bow(vec2 q,vec2 a,vec2 b,float w){vec2 d=b-a;float h=clamp(dot(q-a,d)/dot(d,d),0.,1.);return length(q-a-d*h)-w;}
// 칠: 눈, 입, 줄무늬
vec3 paint(float m,vec3 p){if((m>4.8&&m<7.6)||m>10.5)p=(p-vec3(.1,0.,1.05))/big+vec3(.1,0.,1.05);
 if(m<1.5){vec3 c=vec3(1.);if(length(p-HH)<.85){vec3 q=(p-HH)*look(hf);if(q.z>.1){for(int i=0;i<2;i++){float s=i==0?1.:-1.;vec2 e=vec2(q.x-s*.2,q.y+.0);float r=length(e/vec2(.165,.17));float lid=.035;if(r<1.&&e.y<lid){c=vec3(1.);if(length(e-vec2(.0,-.03))<.075)c=vec3(.12,.1,.25);}if(abs(r-1.)<.035&&e.y<lid)c=vec3(.1);if(abs(e.y-lid)<.012&&abs(e.x)<.19)c=vec3(.1);
   float br=s>0.?min(bow(q.xy,vec2(.08,.25),vec2(.2,.3),.024),bow(q.xy,vec2(.2,.3),vec2(.34,.25),.024)):min(bow(q.xy,vec2(-.08,.2),vec2(-.2,.22),.024),bow(q.xy,vec2(-.2,.22),vec2(-.34,.17),.024));if(br<0.)c=vec3(.1);}
   float mo=min(bow(q.xy,vec2(-.12,-.3),vec2(.08,-.33),.009),bow(q.xy,vec2(.08,-.33),vec2(.2,-.26),.009));if(mo<0.)c=vec3(.1);}}return c;}
 if(m<2.5)return vec3(.2,.25,.55);if(m<3.5)return vec3(.88,.13,.17);
 if(m<4.5){float s=p.y;if(p.x>-1.12&&p.z>.55)s=dot(p-vec3(-.95,.14,.82),normalize(vec3(.68,.91,.15)));return fract(s*4.2)<.5?vec3(.27,.28,.36):vec3(1.);}
 if(m<5.2)return vec3(.96,.66,.48);
 if(m<5.8){vec3 c=vec3(.95,.5,.36),q=(p-GH)*look(gf)/GS;if(q.z>.05){vec2 e=q.xy-vec2(0,-.3);vec2 a=abs(e)/vec2(.27,.115);float r=pow(a.x,3.)+pow(a.y,3.);if(r<1.){c=vec3(1.);if(abs(e.y)<.01||abs(fract(e.x/.09+.5)-.5)<.09)c=vec3(.15);}if(abs(r-1.)<.2)c=vec3(.13,.05,.06);
   for(int i=0;i<2;i++){float s=i==0?1.:-1.;if(bow(q.xy,vec2(s*.04,.24),vec2(s*.33,.35),.042)<0.)c=vec3(.12);}}return c;}
 if(m<6.5)return vec3(.93,.93,.97);if(m<7.5)return vec3(.2,.16,.17);
 if(m<9.){vec2 k=p.xz-vec2(.15,1.05);vec3 c=vec3(.98,.8,.55);if(p.y>-.03){for(int i=0;i<11;i++){float a=float(i)*.571+.3*sin(float(i)*5.3);vec2 q0=vec2(0.);for(int j=0;j<4;j++){float b=a+.42*sin(float(i)*3.1+float(j)*2.4);vec2 q1=q0+vec2(cos(b),sin(b))*(.24+.07*sin(float(i)*7.+float(j)));if(bow(k,q0,q1,.028-.0065*float(j))<0.)c=vec3(.16,.1,.1);q0=q1;}}if(abs(fract(p.z*2.2)-.5)<.012)c*=.6;}return c;}
 if(m<10.5)return vec3(.8,.82,.95);
 if(m>11.5)return vec3(.6,.86,1.);vec3 q=(p-GH)*look(gf)/GS;float s=q.x>0.?1.:-1.;vec2 e=vec2(q.x-s*.155,q.y-.1);return length(e-vec2(0.,-.07))<.036?vec3(.08):vec3(1.);}
vec3 nr(vec3 p){vec2 e=vec2(.0015,-.0015);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}
void main(){vec2 u=(gl_FragCoord.xy*2.-res)/res.y;float cr=cos(roll),sr=sin(roll);u=mat2(cr,-sr,sr,cr)*u;vec3 f=normalize(at-eye),r=normalize(cross(f,vec3(0,1,0))),up=cross(r,f);vec3 d=normalize(f+(u.x*r+u.y*up)*tan(fov*.5));
 float t=.02;vec2 h=vec2(0.);bool ok=false;for(int i=0;i<150;i++){h=map(eye+d*t);if(abs(h.x)<.0012*t+.0004){ok=true;break;}t+=h.x*.8;if(t>14.)break;}
 if(!ok){if(pass==2){o=vec4(1.);return;}o=pass==0?vec4(1.,1.,1.,1.):vec4(.5,.5,.5,1.);return;}
 vec3 p=eye+d*t,n=nr(p);if(pass==2){float z=clamp(t/16.,0.,.9999)*255.;o=vec4(floor(z)/255.,fract(z),0.,1.);return;}if(pass==1){o=vec4(n*.5+.5,clamp(t/10.,0.,1.));return;}
 vec3 L=normalize(vec3(-.25,.85,.75));float df=max(dot(n,L),0.),s=1.,k=.05;for(int i=0;i<28;i++){float q=map(p+n*.02+L*k).x;s=min(s,9.*q/k);k+=clamp(q,.03,.25);if(s<.01||k>4.)break;}s=clamp(s,0.,1.);
 float ao=0.;for(int i=1;i<5;i++){float e=.07*float(i);ao+=(e-map(p+n*e).x)/float(i);}ao=clamp(1.-1.6*ao,0.,1.);
 o=vec4(paint(h.y,p),clamp((.25+.75*df*s)*ao,0.,1.)*.98+.01);if(h.y>9.5&&h.y<10.5)o=vec4(1.,1.,1.,.75);}
