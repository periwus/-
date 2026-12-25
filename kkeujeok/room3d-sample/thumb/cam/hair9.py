# 9번 그림 위에 주인공 머리카락을 손그림으로: python3 hair9.py 들어온.png 나갈.png (가로 1600)
import sys,cv2,numpy as np
im=cv2.imread(sys.argv[1]).astype(np.float32);H,W=im.shape[:2];Z=4;rng=np.random.default_rng(5)
DY=float(sys.argv[3])if len(sys.argv)>3 else 0
DX=float(sys.argv[4])if len(sys.argv)>4 else 0
def sp(p,c=False,n=16):
    p=np.array(p,float)+[DX,DY];m=len(p);o=[]
    for i in range(m if c else m-1):
        a,b,q,d=[p[k%m] if c else p[min(max(k,0),m-1)] for k in(i-1,i,i+1,i+2)]
        for t in np.linspace(0,1,n,endpoint=False):o.append(.5*(2*b+(q-a)*t+(2*a-5*b+4*q-d)*t*t+(3*b-a-3*q+d)*t**3))
    if not c:o.append(p[-1])
    return np.array(o)
def put(col,f):
    global im
    m=np.zeros((H*Z,W*Z),np.uint8);f(m);a=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)[...,None]/255;im=im*(1-a)+np.array(col,np.float32)[::-1]*a
fill=lambda P:lambda m:cv2.fillPoly(m,[np.round(P*Z).astype(np.int32)],255)
def ln(p,w,taper=True,c=False,col=(38,36,52)):
    P=sp(p,c)
    def f(m):
        n=len(P)
        for i in range(n-1):
            t=i/(n-1);ww=w*(1 if not taper else .35+.65*np.sin(np.pi*min(1,t*1.15+.05)));cv2.line(m,tuple(np.round(P[i]*Z).astype(int)),tuple(np.round(P[i+1]*Z).astype(int)),255,max(1,int(ww*Z)))
    put(col,f)
NV,HI=(30,34,74),(84,104,182)
# 옆으로 넘긴 머리: 오른쪽 가르마에서 왼쪽으로 크게 물결
top=[(160,304),(130,262),(110,200),(100,130),(112,70),(156,34),(222,14),(300,8),(368,20),(424,56),(468,112),(492,176),(488,226)]
hl=[(474,206),(462,176),(440,158),(420,146),(404,140),(380,124),(352,128),(300,136),(262,140),(232,168),(206,170),(190,206),(174,222),(170,262)]
O=np.vstack([sp(top),sp(hl)]);put(NV,fill(O))
put(HI,fill(sp([(140,110),(170,66),(240,40),(320,38),(300,54),(230,62),(176,92),(150,134)],True)));put(HI,fill(sp([(400,62),(436,96),(456,134),(444,130),(418,100)],True)))
for p,w in[([(384,122),(350,70),(280,54),(190,82),(134,150)],6),([(376,126),(330,92),(256,88),(180,124),(140,196)],6),([(356,128),(300,112),(236,126),(178,168),(152,236)],5),([(388,122),(424,110),(458,140),(478,190)],5),([(386,118),(400,70),(378,34)],5),([(300,136),(262,132),(214,152)],4)]:ln(p,w)
ln(np.vstack([O[::6],O[:1]])-[DX,DY],7,False)
# 이마로 흘러내린 앞머리 한 가닥 (글자처럼 보이지 않게, 끝만 동그랗게 말림)
C=[(372,120),(346,118),(318,130),(298,152),(290,178),(298,202),(318,212),(334,202),(334,186),(322,180)]
P=sp(C)
def curl(k):
    def f(m):
        n=len(P)
        for i in range(n-1):
            t=i/(n-1);w=(21*(1-t)**.55+3)*1.0+k;cv2.line(m,tuple(np.round(P[i]*Z).astype(int)),tuple(np.round(P[i+1]*Z).astype(int)),255,int(w*Z))
    return f
put((38,36,52),curl(9));put(NV,curl(0));ln([(350,113),(318,124),(298,148),(289,174)],3.4,True,False,HI)
# 정수리 세 가닥을 다시 얹는다
for p in[[(238,16),(222,-14),(186,-30)],[(276,10),(276,-24),(292,-44)],[(318,12),(340,-14),(376,-22)]]:ln(p,11,False)
im+=rng.normal(size=(H,W,1))*3;cv2.imwrite(sys.argv[2],np.clip(im,0,255).astype(np.uint8))
