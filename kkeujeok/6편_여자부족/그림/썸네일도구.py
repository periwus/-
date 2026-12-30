# 썸네일 합치기: python3 썸네일도구.py 그림.jpg 인물만.jpg 인물과공룡.jpg 나갈.png  (뒤는 흐리게, 공룡은 조금 어둡게, 인물 둘레는 흰 테두리). 글씨는 썸네일글씨.js
import numpy as np,cv2,sys
from PIL import Image,ImageEnhance
R=lambda p:np.array(Image.open(p).convert('RGB'))
def fg(p):
    m=R(p).astype(np.int32);f=(~((m[...,0]>150)&(m[...,1]<110)&(m[...,2]>150)&(m[...,0]+m[...,2]-2*m[...,1]>330))).astype(np.uint8)
    f=cv2.morphologyEx(cv2.morphologyEx(f,cv2.MORPH_OPEN,np.ones((3,3),np.uint8)),cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));n,lb,st,_=cv2.connectedComponentsWithStats(f)
    return np.isin(lb,[i for i in range(1,n) if st[i,4]>4000]).astype(np.uint8)
S=lambda f,s:cv2.GaussianBlur(f.astype(np.float32),(0,0),s)[...,None]
def sat(b,k,v): h=cv2.cvtColor(np.clip(b/255,0,1).astype(np.float32),cv2.COLOR_RGB2HSV);h[...,1]=np.clip(h[...,1]*k,0,1);h[...,2]=np.clip(h[...,2]*v,0,1);return cv2.cvtColor(h,cv2.COLOR_HSV2RGB)*255
a=R(sys.argv[1]).astype(np.float32);p=fg(sys.argv[2]);d=fg(sys.argv[3])
c=sat(cv2.GaussianBlur(a,(0,0),6),1.12,.95);y,x=np.mgrid[0:a.shape[0],0:a.shape[1]];g=np.exp(-(((x-1000)/760)**2+((y-330)/430)**2))[...,None];c=c*(1-.5*g)+np.array([122,92,232])*.5*g  # 주인공 뒤 보랏빛
c=c*(1-S(d,1.1))+a*.9*S(d,1.1);o=S(cv2.dilate(p,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(23,23))),1.3);c=c*(1-o)+255*o;f=S(p,1.1);c=c*(1-f)+a*f
ImageEnhance.Contrast(Image.fromarray(np.clip(c,0,255).astype(np.uint8))).enhance(1.06).save(sys.argv[4])
