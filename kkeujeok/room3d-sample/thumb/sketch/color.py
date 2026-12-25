# color.js 의 자리마다 색을 심는다
s=open('color.js',encoding='utf8').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]);s=s.replace(a,b)
SK="K('#ffffff','#c4c0fb')";PT="K('#2f7bff','#1d49d8')";YL="K('#ffdf2b','#f7a80a')";RD="K('#ff4150','#cc1746')";GD="K('#ffd23a','#f09a12')"
s=s.replace("const K=","const SK=()=>K(...(window.SKN||['#ffffff','#c4c0fb'])),",1).replace("=(c,h,d)=>","K=(c,h,d)=>",1) if False else s
s=s.replace("INK='#1c1440'","INK='#1c1440';let SKN=['#ffffff','#c4c0fb'];const SK=()=>K(...SKN);const _z=0",1)
# 머리와 손
r("function head(x,y,k,o={}){","function head(x,y,k,o={}){SK();");r("function hand(x,y,k,r=0,o={}){","function hand(x,y,k,r=0,o={}){SK();")
r("function mom(x,y,k,o={}){const T=tf(x,y,k,o.r||0,o.fl||1);","function mom(x,y,k,o={}){const T=tf(x,y,k,o.r||0,o.fl||1);const HR=()=>K('#7a4660','#4b2746');HR();")
r("head(x,y,k,{...o,nohair:1});[[-150,-205,74]","head(x,y,k,{...o,nohair:1});[-1,1].forEach(q=>{g.globalAlpha=.55;g.fillStyle='#ff7f8e';g.beginPath();const c=T([[q*140,92]])[0];g.ellipse(c[0],c[1],34*k,20*k,0,0,7);g.fill();g.globalAlpha=1});HR();[[-150,-205,74]")
s=s.replace("'#a9a49a'","'#ff6f86'")
i=s.index("if(m==='gasp')");s=s[:i]+s[i:].replace("{f:INK,w:w*1.2}","{f:'#7d1238',w:w*1.2}",1)
# 눈동자에 보랏빛
r("fill(T(C),1,INK,.88);","fill(T(C),1,INK);fill(T(C.map(([a,b])=>[(a-px)*.72+px,(b-py)*.72+py+5])),1,o.iris||'#6a49ff');fill(T(C.map(([a,b])=>[(a-px)*.42+px,(b-py)*.42+py])),1,INK);SK();const PW=PAPER;PAPER='#fff';")
# 머리카락 남색
r("{w:Math.max(3.4,15*k),n:2,j:1,a:.95}","{w:Math.max(3.4,17*k),n:2,j:1,a:.95}")
# 목도리
r("scarf=function(x,y,k,o={}){scarf0(x,y,k,o);","scarf=function(x,y,k,o={}){"+YL+";scarf0(x,y,k,o);")
# 팔
i=s.index("arm=function(T,k,s,e,h,o={}){const m=");s=s[:i]+s[i:].replace("arm=function(T,k,s,e,h,o={}){","arm=function(T,k,s,e,h,o={}){SK();",1)
s=s.replace("fill(q,0);g.save();trace(q);g.clip();for(let i=0;i<4;i++)","fill(q,0,'#fff');g.save();trace(q);g.clip();for(let i=0;i<4;i++)")
# 몸
i=s.index("body=function(x,y,k,o={}){const T=tf(x,y,k);\n");A,B=s[:i],s[i:]
def b(a,c,n=1):
    global B
    assert B.count(a)>=1,a[:80];B=B.replace(a,c,n)
b("const T=tf(x,y,k);\n","const T=tf(x,y,k);const PT=()=>"+PT+";PT();\n");b(".forEach((p,i)=>{const at=mt(",".forEach((p,i)=>{PT();const at=mt(")
b("shape(N,{s:0,w:4,h:{a:.5,gap:6,an:.6}})","K('#7fb6ff','#4e8bf5');shape(N,{s:0,w:4,h:{a:.5,gap:6,an:.6}});PT()")
b("const[a,b]=p[2];shape(T([[a-64","const[a,b]=p[2];K('#8fc4ff','#5a96f0');shape(T([[a-64")
b("// 운동화\n","// 운동화\n"+RD+";");b("shape(T([[a-s*66,b+42]","K('#ffffff','#c9d4ff');shape(T([[a-s*66,b+42]")
b("fill(B);g.save();","K('#ffffff','#bcb8f6');fill(B);g.save();")
b("const F=T([[-92,176]","PT();const F=T([[-92,176]");b("shape(T([[-46,216]","K('#5a9bff','#2f66e6');shape(T([[-46,216]")
b("[-1,1].forEach(s=>{tube(T([[s*74,200]","[-1,1].forEach(s=>{PT();tube(T([[s*74,200]");b("shape(T([[s*74-26,172]",GD+";shape(T([[s*74-26,172]")
s=A+B
# 엄마 옷
i=s.index("let momBody=function(x,y,k,o={}){");A,B=s[:i],s[i:]
b(".forEach((p,i)=>{tube(",".forEach((p,i)=>{K('#ffd9b8','#f0a88c');tube(");b("if(!(o.bare===i))shape(","if(!(o.bare===i))K('#ff5d8f','#d3306c'),shape(")
b("shape(T([[-110,-10]","K('#b07cff','#8048e6');shape(T([[-110,-10]");b("shape(T([[-80,70]","K('#ff9fd2','#f067b0');shape(T([[-80,70]");b("shape(T([[0,230]","K('#fff','#ffd2ea');shape(T([[0,230]")
b("[[-160,160],[-184,240]","K('#fff27a','#ffd23a');[[-160,160],[-184,240]")
s=A+B
# 통
r("function tub(x,y,k,r,t,o={}){const T=tf(x,y,k,r);","function tub(x,y,k,r,t,o={}){const T=tf(x,y,k,r);const WH=()=>K('#ffffff','#bcd4ff');WH();")
r("o.food(T);g.restore()}","o.food(T);g.restore()}WH();");r("shape(T([[-180,-34]","K('#fff6d8','#ffe6a0');shape(T([[-180,-34]")
r("const chop=(x,y,k,r)=>{","const chop=(x,y,k,r)=>{K('#eef3ff','#9fb0d8');")
s=s.replace("g.fillStyle=INK;g.globalAlpha=.86;if(o.t2)","g.fillStyle=o.tc||INK;g.globalAlpha=1;if(o.t2)")
open('color.js','w',encoding='utf8').write(s)
