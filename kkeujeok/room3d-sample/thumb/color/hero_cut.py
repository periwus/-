# 근육맨 기준 그림(3b)에서 주인공만 오려 내고, 머리와 주먹을 카메라 쪽으로 키운다
import cv2,numpy as np,sys
im=cv2.imread('/home/user/-/kkeujeok/bap-main/썸네일/근육맨/muscle_3b.png');h,w=im.shape[:2]
m=np.zeros((h+2,w+2),np.uint8);f=cv2.GaussianBlur(im,(0,0),1.0)
for p in[(2,2),(w-3,2),(2,h-3),(w-3,h-3),(w//2,int(h*.9)),(int(w*.68),int(h*.56))]:
    cv2.floodFill(f.copy(),m,p,0,(3,3,3),(3,3,3),4|cv2.FLOODFILL_MASK_ONLY|(255<<8))
fg=(m[1:-1,1:-1]==0).astype(np.uint8)
fg=cv2.morphologyEx(fg,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
n,l,st,_=cv2.connectedComponentsWithStats(fg);k=1+np.argmax(st[1:,4]);fg=(l==k).astype(np.uint8)
a=cv2.GaussianBlur(cv2.erode(fg,np.ones((3,3),np.uint8)).astype(np.float32),(0,0),1.1)
cv2.imwrite(sys.argv[1]+'/hero_mask.png',(a*255).astype(np.uint8))
rgba=np.dstack([im.astype(np.float32)*a[...,None],a*255])
pad=300;rgba=cv2.copyMakeBorder(rgba,pad,0,pad,pad,cv2.BORDER_CONSTANT);H,W=rgba.shape[:2]
Y,X=np.mgrid[0:H,0:W].astype(np.float32)
def grow(X,Y,cx,cy,r0,r1,s,ax=1):
    d=np.hypot((X-cx)*ax,Y-cy);t=np.clip((d-r0)/(r1-r0),0,1);t=t*t*(3-2*t);z=(1/s)*(1-t)+t
    return cx+(X-cx)*z,cy+(Y-cy)*z
q=1728/1659
mx,my=grow(X,Y,845*q+pad,520*q+pad,560,900,1.42)   # 머리: 목도리 위를 중심으로
# 목 아래는 덜 키운다
b=np.clip((Y-(560*q+pad))/260,0,1);b=b*b*(3-2*b);mx=mx*(1-b)+X*b;my=my*(1-b)+Y*b
x2,y2=grow(mx,my,1290*q+pad,1320*q+pad,120,420,1.22)
out=cv2.remap(rgba,x2,y2,cv2.INTER_AREA if 0 else cv2.INTER_LINEAR)
al=out[...,3:4]/255;o=np.where(al>.003,out[...,:3]/np.maximum(al,.003),0)
cv2.imwrite(sys.argv[1]+'/hero.png',np.dstack([np.clip(o,0,255),out[...,3]]).astype(np.uint8));print(W,H)
