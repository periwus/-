# 9번 배경을 시합장으로: python3 arena9.py 연필원본.png 글씨전완성.png 깊이.raw 나갈.png
import sys,cv2,numpy as np
raw=cv2.imread(sys.argv[1]).astype(np.float32);im=cv2.imread(sys.argv[2]).astype(np.float32);H,W=im.shape[:2]
z=np.frombuffer(open(sys.argv[3],'rb').read(),np.uint8).reshape(H,W,4)[::-1];bg=z[...,0]>254
eye=np.array([-.2,4.4,2.7]);at=np.array([.42,1.,.37]);fov=np.radians(51);roll=-14;down,side=.06,.075

rl=np.radians(roll);tn=np.tan(fov/2);nm=lambda v:v/np.linalg.norm(v)
f=nm(at-eye);r=nm(np.cross(f,[0,1,0]));up=np.cross(r,f);c,s=np.cos(rl),np.sin(rl)
def ray(X,Y):
    ux=((X+.5-side*W)*2-W)/H;uy=((H-Y-.5+down*H)*2-H)/H;a=c*ux+s*uy;b=-s*ux+c*uy
    return f+(a[...,None]*r+b[...,None]*up)*tn
def proj(p):
    q=np.asarray(p,float)-eye;d=q@f;a=q@r/d/tn;b=q@up/d/tn;ux=c*a-s*b;uy=s*a+c*b
    return ((ux*H+W)/2+side*W-.5,H-.5-((uy*H+H)/2-down*H),H/2/tn/d)
Y,X=np.mgrid[0:H,0:W].astype(np.float64);d=ray(X,Y);F=-1.;t=(F-eye[1])/np.minimum(d[...,1],-.05);P=eye+d*t[...,None]
cx,cz=.35,.3;dx,dz=P[...,0]-cx,P[...,2]-cz;R=np.hypot(dx,dz);an=np.arctan2(dz,dx)
C=lambda *v:np.array(v[::-1],np.float32)
b=np.zeros((H,W,3),np.float32);b[:]=C(24,20,52)
def lay(m,col):
    global b
    m=np.clip(m,0,1)[...,None].astype(np.float32);b=b*(1-m)+col*m
ss=lambda e,v,w:np.clip((e-v)/w+.5,0,1);w=.03
RS=3.0
lay(ss(9.,R,.2),C(40,34,82));lay(ss(RS+.55,R,w),C(60,20,40));lay(ss(RS+.28,R,w),C(190,40,48));lay(ss(RS,R,w),C(250,196,70));lay(ss(RS-.13,R,w),C(70,92,176))
lay(((an*12/np.pi)%2<1)*ss(RS-.13,R,w)*.35,C(110,136,214));lay(ss(RS-.8,R,w)*ss(-(RS-.9),-R,w),C(226,232,250))
# 탁자 위로 떨어지는 빛
pool=np.exp(-(R/2.7)**2)[...,None];b+=pool*C(120,104,60)
# 관중석: 멀리 있는 줄부터
rng=np.random.default_rng(11);A=[]
for k in range(9):
    rr=4.35+.86*k;y=F+.12+.34*k;n=int(2*np.pi*rr/.82)
    for i in range(n):A.append((rr,y,2*np.pi*(i+.5*(k%2))/n+rng.normal()*.02))
A=[(np.linalg.norm(np.array([cx+q*np.cos(a),y,cz+q*np.sin(a)])-eye),q,y,a) for q,y,a in A];A.sort(reverse=True)
b=np.clip(b,0,255);Z=2;B=cv2.resize(b,(W*Z,H*Z)).astype(np.uint8)
SH=[(196,72,84),(74,112,190),(226,164,64),(92,160,128),(150,98,176),(214,120,92),(90,96,140)];SK=[(250,238,224),(244,214,186),(232,190,156)];HR=[(38,30,50),(74,48,44),(44,44,78),(120,92,70)]
def el(p,rx,ry,col,ang=0,ol=0):
    q=(int(p[0]*Z),int(p[1]*Z));a=(max(1,int(rx*Z)),max(1,int(ry*Z)))
    if ol:cv2.ellipse(B,q,(a[0]+ol,a[1]+ol),ang,0,360,(34,22,24),-1,cv2.LINE_AA)
    cv2.ellipse(B,q,a,ang,0,360,tuple(int(v) for v in col[::-1]),-1,cv2.LINE_AA)
for D,q,y,a in A:
    x0,z0=cx+q*np.cos(a),cz+q*np.sin(a);u,v,sc=proj([x0,y+.75,z0])
    if not(-80<u<W+80 and -80<v<H+80) or D<2:continue
    dk=np.clip(1.12-.085*(q-4.3),.42,1.);sh=lambda col:tuple(np.array(col)*dk*np.array([.92,.88,1.0]))
    bu,bv,_=proj([x0,y+.15,z0]);h=.27*sc;tl=np.degrees(np.arctan2(bv-v,bu-u))-90;ol=max(1,int(sc*.022*Z))
    col=SH[rng.integers(7)];el((bu,bv),.36*sc,.34*sc,sh(col),tl,ol)
    if rng.random()<.55:   # 번쩍 든 두 손
        for sg in(-1,1):
            hu,hv,_=proj([x0-sg*.42*np.sin(a),y+1.15,z0+sg*.42*np.cos(a)]);su,sv,_=proj([x0-sg*.3*np.sin(a),y+.4,z0+sg*.3*np.cos(a)])
            for wd,cc in((.17,(34,22,24)),(.12,sh(col)[::-1])):cv2.line(B,(int(su*Z),int(sv*Z)),(int(hu*Z),int(hv*Z)),tuple(int(e) for e in cc),max(1,int(wd*sc*Z)),cv2.LINE_AA)
            el((hu,hv),.09*sc,.09*sc,sh(SK[0]),0,ol)
    hr=HR[rng.integers(4)];tu,tv=v-0,0
    ux,uy=(u-bu),(v-bv);L=np.hypot(ux,uy)+1e-6;ux/=L;uy/=L
    el((u+ux*h*.18,v+uy*h*.18),h*1.04,h*1.04,sh(hr),0,ol);el((u-ux*h*.14,v-uy*h*.14),h*.9,h*.88,sh(SK[rng.integers(3)]),0)
    px,py=-uy,ux
    for sg in(-1,1):
        e=(u+sg*px*h*.34,v+sg*py*h*.34);el(e,h*.2,h*.24,sh((255,255,255)),0,1);el(e,h*.08,h*.08,(30,24,40))
    el((u-ux*h*.55,v-uy*h*.55),h*.17,h*.22,sh((110,34,44)))
b=cv2.resize(B,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
bl=cv2.GaussianBlur(b,(0,0),2.2);k=np.clip((R-3.2)/1.2,0,1)[...,None].astype(np.float32);b=b*(1-k)+bl*k
# 관중은 어둡고 푸르게 눌러 두 사람이 먼저 보이게
g=b.mean(2,keepdims=True);n=(b*.55+g*.45)*C(118,112,190)/255*.98+C(10,8,26);b=b*(1-k)+n*k
# 천장 조명 빛줄기
beam=np.zeros((H,W),np.float32)
for x0,x1,wd in((620,560,150),(1010,900,170)):
    q=np.zeros((H,W),np.uint8);cv2.fillConvexPoly(q,np.int32([[x0-26,-20],[x0+26,-20],[x1+wd,470],[x1-wd,470]]),255);beam+=cv2.GaussianBlur(q.astype(np.float32)/255,(0,0),16)*np.clip(1-Y/480,0,1).astype(np.float32)
b=b+beam[...,None]*C(255,226,150)*.20
# 탁자 그림자
fg0=(~bg).astype(np.float32);sd=cv2.GaussianBlur(np.roll(np.roll(fg0,26,0),-10,1),(0,0),22)[...,None];b*=1-.5*sd
df=np.abs(im-raw).sum(2)
# 새로 그린 머리는 앞쪽, 지운 옛 가닥은 뒤쪽
new=cv2.GaussianBlur(im,(0,0),1);dark=(new.sum(2)<330)&(df>60);dark=cv2.morphologyEx(dark.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3)))
ca=np.zeros((H,W),np.uint8);ca[62:300,225:612]=1;hr=((im[...,0]>im[...,2]+22)&(im[...,0]<215)).astype(np.uint8)*ca;hr=cv2.morphologyEx(cv2.morphologyEx(hr,cv2.MORPH_OPEN,np.ones((5,5))),cv2.MORPH_CLOSE,np.ones((17,17)))
dark|=hr
hat=np.zeros((H,W),np.uint8);hat[:420,180:680]=1
old=(hsv:=cv2.cvtColor(np.clip(raw,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV));om=((old[...,0]>100)&(old[...,0]<135)&(old[...,1]>40)).astype(np.uint8);om[84:]=0;om[:,580:]=0;om[:,:250]=0;om=cv2.dilate(om,np.ones((13,13)))
fg=(~bg).astype(np.uint8);fg[om>0]=0;fg|=dark*hat;fg=cv2.morphologyEx(fg,cv2.MORPH_CLOSE,np.ones((5,5)))
# 머리 안쪽의 하이라이트는 메운다
cn,_=cv2.findContours(dark*hat,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
for q in cn:
    if cv2.contourArea(q)>4000:cv2.drawContours(fg,[q],-1,1,-1)
fg=cv2.dilate(fg,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5)))
rim=cv2.GaussianBlur(cv2.dilate(fg,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))).astype(np.float32),(0,0),2.)[...,None]
b=b*(1-rim*.92)+C(255,232,170)*rim*.92
M=cv2.GaussianBlur(fg.astype(np.float32),(0,0),.9)[...,None];o=b*(1-M)+im*M
cv2.imwrite(sys.argv[4],np.clip(o,0,255).astype(np.uint8))
