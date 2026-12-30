# 썸네일 합치기: python3 썸네일도구.py 그림.jpg 인물만.jpg 나갈.png  (뒤는 흐리게, 인물 둘레는 흰 테두리). 글씨는 썸네일글씨.js 로 통 앞면에 얹는다
import numpy as np,cv2,sys
from PIL import Image,ImageEnhance
a=np.array(Image.open(sys.argv[1]).convert('RGB')).astype(np.float32);m=np.array(Image.open(sys.argv[2]).convert('RGB')).astype(np.int32)
bg=(m[...,0]>150)&(m[...,1]<110)&(m[...,2]>150);fg=(~bg).astype(np.uint8);fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));fg=cv2.morphologyEx(fg,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
n,lb,st,_=cv2.connectedComponentsWithStats(fg);fg=np.isin(lb,[i for i in range(1,n) if st[i,4]>9000]).astype(np.uint8)
f=cv2.GaussianBlur(fg.astype(np.float32),(0,0),1.2)[...,None];o=cv2.GaussianBlur(cv2.dilate(fg,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(23,23))).astype(np.float32),(0,0),1.3)[...,None]
b=cv2.GaussianBlur(a,(0,0),6);h=cv2.cvtColor(b/255,cv2.COLOR_RGB2HSV);h[...,1]=np.clip(h[...,1]*1.3,0,1);b=cv2.cvtColor(h,cv2.COLOR_HSV2RGB)*255*np.array([.96,.95,1.0])
c=b*(1-o)+255*o;c=c*(1-f)+a*f;im=ImageEnhance.Contrast(Image.fromarray(np.clip(c,0,255).astype(np.uint8))).enhance(1.06).convert('RGBA')
im.convert('RGB').save(sys.argv[3])
