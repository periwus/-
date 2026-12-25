# 입체 자료를 연필 그림으로: python3 pencil.py 폴더 이름 가로 나갈.png
import sys,numpy as np,cv2
D,N,W,O=sys.argv[1],sys.argv[2],int(sys.argv[3]),sys.argv[4];H=W*9//16;rd=lambda i:np.frombuffer(open(f'{D}/{N}_{i}.raw','rb').read(),np.uint8).reshape(H,W,4)[::-1].astype(np.float32)/255
a,b=rd(0),rd(1);col,li=a[...,:3],a[...,3];z=rd(2);nm,dp=b[...,:3],(z[...,0]*255+z[...,1])/255*16;k=W/1600;rng=np.random.default_rng(3);bg=(z[...,0]>.999)
def gr(x):return np.hypot(cv2.Sobel(x,cv2.CV_32F,1,0,ksize=3),cv2.Sobel(x,cv2.CV_32F,0,1,ksize=3))
ed=np.maximum.reduce([np.clip(gr(np.log(dp+.05))*2.2-.16,0,1),np.clip(sum(gr(nm[...,i])for i in range(3))*.75-.62,0,1),np.clip(sum(gr(cv2.GaussianBlur(col[...,i],(0,0),.7))for i in range(3))*.5-.25,0,1)])
Y,X=np.mgrid[0:H,0:W].astype(np.float32);nz=lambda s:cv2.resize(rng.normal(size=(int(H/s)+2,int(W/s)+2)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
def wob(im,amp,s):return cv2.remap(im,X+amp*nz(s),Y+amp*nz(s),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
e=cv2.dilate(ed,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(3,3)));sil=np.clip(gr(np.log(dp+.05))*1.2-.25,0,1);e=np.maximum(e,cv2.dilate(sil,cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(5,5))));e=cv2.GaussianBlur(e,(0,0),.9)
line=np.maximum(wob(e,1.0*k,38),.65*wob(e,2.2*k,60))
def hat(an,g):
    c,s=np.cos(an),np.sin(an);v=(X*c+Y*s)/(g*k)+.35*nz(70);return np.clip(1.25-np.abs((v%1)-.5)*6,0,1)
sh=cv2.GaussianBlur(li,(0,0),2);h1=hat(.75,9)*np.clip((.62-sh)*3,0,1);h2=hat(-.5,8)*np.clip((.33-sh)*4,0,1);ht=np.maximum(h1*.55,h2*.75)
pap=np.array([246,242,232],np.float32)/255;sat=(col.max(2)-col.min(2))[...,None];base=pap*np.where(sat>.06,col*.92+.08,col)
base*=(1-.18*np.clip(.6-sh,0,.6)[...,None]/.6);ink=np.array([43,43,48],np.float32)/255
# 빈 곳: 시장의 어두운 저녁은 빗금으로만
r=cv2.GaussianBlur(np.clip(np.hypot(X/W-.45,(Y/H-.55)*.7)*1.5-.35,0,1),(0,0),20)
ht=np.where(bg,np.maximum(hat(.75,10)*r*.8,hat(-.55,9)*np.clip(r-.25,0,1)),ht)
al=np.clip(np.maximum(line*.95,ht),0,1)*(.78+.3*np.clip(nz(1.3)*.5+.5,0,1));im=base*(1-al[...,None])+ink*al[...,None];im+=rng.normal(size=(H,W,1))*.018
cv2.imwrite(O,(np.clip(im,0,1)*255)[...,::-1].astype(np.uint8))
