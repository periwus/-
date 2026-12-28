import numpy as np,cv2,sys
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
S='/tmp/claude-0/s/260731527490/scratchpad/공룡/';a=np.array(Image.open(S+'th/01.00.jpg').convert('RGB')).astype(np.float32);m=np.array(Image.open(S+'thm/01.00.jpg').convert('RGB')).astype(np.int32)
bg=(m[...,0]>150)&(m[...,1]<110)&(m[...,2]>150);fg=(~bg).astype(np.uint8);fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5),np.uint8));fg=cv2.morphologyEx(fg,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
f=cv2.GaussianBlur(fg.astype(np.float32),(0,0),1.2)[...,None];r=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(23,23));o=cv2.GaussianBlur(cv2.dilate(fg,r).astype(np.float32),(0,0),1.3)[...,None]
b=cv2.GaussianBlur(a,(0,0),4);h=np.array(Image.fromarray(b.astype(np.uint8)).convert('HSV')).astype(np.float32);h[...,1]=np.clip(h[...,1]*1.45,0,255);b=np.array(Image.fromarray(h.astype(np.uint8),'HSV').convert('RGB')).astype(np.float32)*np.array([.9,.93,1.0])
c=b*(1-o)+255*o;c=c*(1-f)+a*f;im=Image.fromarray(np.clip(c,0,255).astype(np.uint8));im=ImageEnhance.Contrast(im).enhance(1.06)
im.save(S+'썸네일_글씨없음.png')
