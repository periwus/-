# 옛 세 가닥을 지우고 배경 결로 메운다: python3 clean9.py k9f.png
import sys,cv2,numpy as np
p=sys.argv[1];X=int(sys.argv[2])if len(sys.argv)>2 else 0;im=cv2.imread(p);b=im[0:100,560+X:900+X].copy()
hsv=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);m=((hsv[...,0]>100)&(hsv[...,0]<135)&(hsv[...,1]>40)).astype(np.uint8);m[84:]=0;m[:,460+X:]=0;m[:,:130+X]=0
m=cv2.dilate(m,np.ones((19,19)));f=im.copy();f[0:100,120+X:460+X]=b;m3=cv2.GaussianBlur(m.astype(np.float32),(0,0),2)[...,None];cv2.imwrite(p,(im*(1-m3)+f*m3).astype(np.uint8))
