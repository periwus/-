# 일본판: 김치 그림을 긴피라(우엉 당근 볶음)로 다시 그리기 -> art/엄마반찬_불_일본.jpg
import cv2,numpy as np,random,math,pathlib
D=pathlib.Path(__file__).parent/'art';im=cv2.imdecode(np.fromfile(str(D/'엄마반찬_불.jpg'),np.uint8),1);random.seed(7);Q=3
P=np.array([(650,718),(664,690),(700,650),(738,604),(800,578),(880,537),(960,517),(1060,509),(1130,517),(1190,543),(1250,579),(1300,610),(1312,634)],float)
# 젓가락에 집은 것: 빨강을 갈색 도는 주황으로
h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(np.float32);x0,y0,x1,y1=346,385,488,645
r=h[y0:y1,x0:x1];red=((r[...,0]<11)|(r[...,0]>168))&(r[...,1]>90);k=cv2.GaussianBlur(cv2.dilate(red.astype(np.float32),np.ones((3,3))),(0,0),1.2)[...,None]
n=r.copy();n[...,0]=np.where(r[...,0]>90,14,np.clip(r[...,0]+10,0,22));n[...,1]*=.86;n[...,2]=np.clip(n[...,2]*1.05,0,255)
a=im[y0:y1,x0:x1].astype(np.float32);im[y0:y1,x0:x1]=(a*(1-k)+cv2.cvtColor(n.astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)*k).astype(np.uint8)
# 통에 담긴 것: 크게 그려 줄인다
X,Y,W,H=620,470,730,270;big=cv2.resize(im[Y:Y+H,X:X+W],None,fx=Q,fy=Q,interpolation=cv2.INTER_CUBIC);poly=((P-[X,Y])*Q).astype(np.int32)
c=big.copy();cv2.fillPoly(c,[poly],(18,40,84),cv2.LINE_AA)
def strip(cx,cy,l,w,an,col,hi,sh):
    d=np.array([math.cos(an),math.sin(an)]);p=np.array([-d[1],d[0]]);b=random.uniform(-.12,.12)*l;t=np.linspace(-1,1,14);mid=np.array([[cx,cy]+d*l/2*u+p*b*(1-u*u) for u in t])
    def rib(o,ww):return np.concatenate([mid+p*(o+ww/2),(mid+p*(o-ww/2))[::-1]]).astype(np.int32)
    cv2.fillPoly(c,[rib(0,w+14)],(14,16,34),cv2.LINE_AA);cv2.fillPoly(c,[rib(0,w)],col,cv2.LINE_AA)
    s=1 if p[1]>0 else -1;cv2.fillPoly(c,[rib(s*w*.3,w*.4)],sh,cv2.LINE_AA);cv2.fillPoly(c,[rib(-s*w*.24,w*.2)[2:-2]],hi,cv2.LINE_AA)
top=lambda x:np.interp(x,P[:,0],P[:,1]);bot=lambda x:718+(x-650)*(634-718)/(1312-650)
G=((70,142,214),(160,215,250),(38,92,160));G2=((112,184,236),(200,238,255),(62,126,190));C=((16,122,255),(120,205,255),(8,74,214))
L=[]
for i in range(210):
    x=random.uniform(672,1296);t,b=top(x),bot(x)
    if b-t<14:continue
    v=random.random();L.append((v,x,t+10+(b-t-8)*v))
L.sort()
for v,x,y in L:
    g=random.random();col=C if g<.4 else (G if g<.75 else G2);slope=math.atan2(top(min(x+30,1311))-top(max(x-30,651)),60)*(1-v)-.12*v
    strip((x-X)*Q,(y-Y)*Q,random.uniform(96,150)*Q,random.uniform(18,25)*Q,slope+random.gauss(0,.3),*col)
for _ in range(10): # 고추 고리
    x=random.uniform(730,1240);y=top(x)+random.uniform(.2,.75)*(bot(x)-top(x));o=(int((x-X)*Q),int((y-Y)*Q));e=(int(17*Q),int(12*Q));an=random.uniform(-30,30)
    cv2.ellipse(c,o,e,an,0,360,(14,16,34),34,cv2.LINE_AA);cv2.ellipse(c,o,e,an,0,360,(30,24,226),22,cv2.LINE_AA)
for _ in range(70): # 깨
    x=random.uniform(690,1285);y=top(x)+random.uniform(.1,.9)*(bot(x)-top(x));o=(int((x-X)*Q),int((y-Y)*Q));an=random.uniform(0,180)
    cv2.ellipse(c,o,(13,8),an,0,360,(20,40,80),-1,cv2.LINE_AA);cv2.ellipse(c,o,(10,6),an,0,360,(205,238,253),-1,cv2.LINE_AA)
# 위쪽은 조금 삐져나오게, 아래는 통 테두리에서 자른다
m=np.zeros(c.shape[:2],np.uint8);cv2.fillPoly(m,[poly],255);m2=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(25,25)))
yy,xx=np.mgrid[0:c.shape[0],0:c.shape[1]];line=(718+(xx/Q+X-650)*(634-718)/(1312-650)-Y)*Q;m2[(yy>line)|(xx<(652-X)*Q)|(xx>(1310-X)*Q)]=0
ch=(np.abs(c.astype(int)-big.astype(int)).sum(2)>6);m=np.where((m2>0)&ch,255,0).astype(np.uint8);k=(m/255.)[...,None]
o=(big*(1-k)+c*k).astype(np.uint8);im[Y:Y+H,X:X+W]=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA)
cv2.imencode('.jpg',im,[1,96])[1].tofile(str(D/'엄마반찬_불_일본.jpg'))
