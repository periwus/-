# 우리 마크: 노란 동그라미 + 불끈 힘준 빨간 팔. python3 armbadge.py 나갈.png
import sys,cv2,numpy as np
N=1600;K=(24,20,26);R=(206,34,40);Y=(255,214,32);im=np.zeros((N,N,4),np.uint8)
def disc(r,c):cv2.circle(im,(800,800),r,(*c[::-1],255),-1,cv2.LINE_AA)
disc(770,K);disc(728,R);disc(610,K);disc(580,Y)
m=np.zeros((N,N),np.uint8)
def cap(a,b,r0,r1):
    for t in np.linspace(0,1,80):cv2.circle(m,(int(a[0]+(b[0]-a[0])*t),int(a[1]+(b[1]-a[1])*t)),int(r0+(r1-r0)*t),255,-1)
cap((560,1010),(600,640),118,82)          # 아래팔
cap((560,1030),(1090,1040),112,150)       # 위팔
cv2.ellipse(m,(850,880),(215,170),-6,0,360,255,-1) # 알통
cv2.ellipse(m,(1110,980),(165,205),12,0,360,255,-1) # 어깨
cv2.ellipse(m,(655,545),(150,122),-8,0,360,255,-1);cv2.ellipse(m,(735,560),(92,104),0,0,360,255,-1) # 주먹
cl=np.zeros((N,N),np.uint8);cv2.circle(cl,(800,800),560,255,-1)
m=cv2.GaussianBlur(m,(0,0),13);m=((m>127)*255).astype(np.uint8);m&=cl
o=cv2.dilate(m,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(65,65)))&cv2.dilate(cl,np.ones((21,21)))
def put(q,c):
    a=cv2.GaussianBlur(q,(0,0),1.6).astype(np.float32)[...,None]/255;im[...,:3]=(im[...,:3]*(1-a)+np.array(c[::-1])*a).astype(np.uint8)
put(o,K);put(m,R)
def sp(P,w,c=K):
    P=np.array(P,float);Q=[]
    for i in range(len(P)-1):
        a,b,d,e=P[max(i-1,0)],P[i],P[i+1],P[min(i+2,len(P)-1)]
        for t in np.linspace(0,1,24):Q.append(.5*(2*b+(d-a)*t+(2*a-5*b+4*d-e)*t*t+(3*b-a-3*d+e)*t**3))
    n=len(Q)
    for i,q in enumerate(Q):cv2.circle(im,(int(q[0]),int(q[1])),max(2,int(w*(.3+.7*np.sin(np.pi*i/n)))),(*c[::-1],255),-1,cv2.LINE_AA)
for P,w in[([(672,820),(720,900),(810,955),(910,965)],15),([(985,800),(1010,870),(1000,950)],13),([(590,455),(610,520),(596,590)],11),([(668,440),(688,515),(674,590)],11),([(745,470),(758,530),(742,590)],11),([(560,640),(650,668),(760,650)],13)]:sp(P,w)
for P,w in[([(760,765),(850,738),(940,758)],13),([(520,800),(500,900),(492,985)],12),([(560,475),(545,520),(545,560)],9)]:sp(P,w,(255,150,120))
cv2.imwrite(sys.argv[1],im)
