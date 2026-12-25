import sys,cv2,numpy as np
k=2688/2576
if sys.argv[1]=='paper':   # 비어 있는 종이표를 반듯하게 펴서 꺼냄
    a=cv2.imread(sys.argv[2]);q=np.float32([(601,490),(957,378),(963,568),(630,675)])*k
    w,h=1260,740;p=cv2.warpPerspective(a,cv2.getPerspectiveTransform(q,np.float32([(0,0),(w,0),(w,h),(0,h)])),(w,h),flags=cv2.INTER_CUBIC)
    p=cv2.GaussianBlur(p,(0,0),2);m=p[90:-90,90:-90];p=cv2.resize(m,(w,h));p=np.clip(p.astype(np.float32)*1.05+4,0,255).astype(np.uint8);cv2.imwrite(sys.argv[3],p)
else:
    a=cv2.imread(sys.argv[2]).astype(np.float32);l=cv2.imread(sys.argv[3]);h,w=l.shape[:2]
    q=np.float32([(566,480),(996,350),(980,596),(594,722)])*k;H=cv2.getPerspectiveTransform(np.float32([(0,0),(w,0),(w,h),(0,h)]),q)
    S=a.shape[1],a.shape[0];big=(S[0]*2,S[1]*2);D=np.diag([2,2,1.]);L=cv2.resize(cv2.warpPerspective(l,D@H,big,flags=cv2.INTER_AREA,borderMode=cv2.BORDER_REPLICATE),S,interpolation=cv2.INTER_AREA).astype(np.float32)
    def mask(g=0,dx=0,dy=0):
        m=np.zeros((S[1],S[0]),np.uint8);c=q.mean(0);v=q-c;Q=c+v*(1+g/np.linalg.norm(v,axis=1,keepdims=True))+(dx,dy);cv2.fillPoly(m,[np.round(Q*16).astype(np.int32)],255,cv2.LINE_AA,4);return m.astype(np.float32)[...,None]/255
    s=cv2.GaussianBlur(mask(4,-5,9),(0,0),5)[...,None]*.45;a=a*(1-s)+np.float32([70,16,50])*s          # 그림자(보라)
    o=mask(6);a=a*(1-o)+np.float32([60,18,42])*o;m=mask();a=a*(1-m)+L*m                                  # 먹선 테두리 + 종이
    a=cv2.resize(np.clip(a,0,255).astype(np.uint8),(1280,720),interpolation=cv2.INTER_AREA)
    g=cv2.cvtColor(a,cv2.COLOR_BGR2HSV).astype(np.float32);g[...,1]=np.clip(g[...,1]*1.12,0,255);a=cv2.cvtColor(g.astype(np.uint8),cv2.COLOR_HSV2BGR)
    a=np.clip((a.astype(np.float32)-128)*1.04+131,0,255).astype(np.uint8);cv2.imwrite(sys.argv[4],a,[cv2.IMWRITE_JPEG_QUALITY,95])
