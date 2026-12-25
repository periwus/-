# 오른쪽 아래 희미한 반짝이 자국 지우기: 단색 배경 그림들에서 흰색이 덮인 정도를 재고, 그만큼 되돌림
# python3 -I thumb/clean_star.py 그림.png 결과.png
import sys,cv2,glob,os,numpy as np
H=os.path.dirname(os.path.abspath(__file__));c=os.path.join(H,'star_alpha.npy');R=70
if not os.path.exists(c):
    A=[]
    for f in sorted(glob.glob(os.path.join(H,'../../bap-main/썸네일/근육맨/muscle_*.png'))):
        a=cv2.imread(f).astype(np.float32);
        cx,cy=1438,2016;q=a[cy-R:cy+R,cx-R:cx+R]
        yy,xx=np.mgrid[-R:R,-R:R]/52.;d=np.sqrt(abs(xx))+np.sqrt(abs(yy));o=d>1.35
        M=np.c_[xx[o],yy[o],xx[o]**2,yy[o]**2,xx[o]*yy[o],np.ones(o.sum())];F=np.stack([xx,yy,xx**2,yy**2,xx*yy,np.ones_like(xx)],-1)
        bg=np.stack([F@np.linalg.lstsq(M,q[...,k][o],rcond=None)[0] for k in range(3)],-1);al=((q-bg)/(255-bg)).mean(2);print(os.path.basename(f),cx,cy,al.max().round(3));A.append(al)
    al=np.median(A,0);al=np.clip(cv2.GaussianBlur(al.astype(np.float32),(0,0),.8),0,1);al=(al+al[:,::-1])/2;al[al<.03]=0;np.save(c,al)
al0=np.load(c)
a=cv2.imread(sys.argv[1]).astype(np.float32)
# 자리와 크기: 1a 그림에서 맞춘 값을 그대로 쓴다(자국은 늘 같은 자리). 다시 맞추려면 셋째 인자로 fit
P=(2436.25,1260.5,.89,1.03) if len(sys.argv)<4 else None
def one(cx,cy,z,s):
    M=np.float32([[z,0,R*(1-z)+cx-int(cx)],[0,z,R*(1-z)+cy-int(cy)]]);al=np.clip(cv2.warpAffine(al0.astype(np.float32),M,(2*R,2*R),flags=cv2.INTER_AREA)*s,0,.8)[...,None]
    q=a[int(cy)-R:int(cy)+R,int(cx)-R:int(cx)+R];return al,(q-255*al)/(1-al)
def score(p):
    al,r=one(*p);g=cv2.GaussianBlur(al[...,0],(0,0),1);E=np.hypot(cv2.Sobel(g,5,1,0),cv2.Sobel(g,5,0,1))>.1;return np.hypot(cv2.Sobel(r,5,1,0),cv2.Sobel(r,5,0,1)).mean(2)[E].mean()
if P is None:
    P=min(((x,y,z,1.) for x in np.arange(2430,2442,1.) for y in np.arange(1252,1266,1.) for z in np.arange(.84,1.02,.02)),key=score)
    P=min(((P[0]+x,P[1]+y,P[2]+z,s) for x in(-.5,0,.5) for y in(-.5,0,.5) for z in(-.01,0,.01) for s in(.9,.95,1,1.05,1.1)),key=score);print('맞춘 값',P,score(P))
al,r=one(*P);cx,cy=int(P[0]),int(P[1]);a[cy-R:cy+R,cx-R:cx+R]=np.where(al>.01,r,a[cy-R:cy+R,cx-R:cx+R]);o=np.clip(a,0,255).astype(np.uint8)
m=np.zeros(o.shape[:2],np.uint8);g=cv2.GaussianBlur(al.reshape(2*R,2*R),(0,0),.6);k=np.ones((3,3));m[cy-R:cy+R,cx-R:cx+R]=((cv2.dilate(g,k)-cv2.erode(g,k))>.12)*255  # 실선 테두리만 얇게 메움
cv2.imwrite(sys.argv[2],cv2.inpaint(o,m,3,cv2.INPAINT_TELEA))
