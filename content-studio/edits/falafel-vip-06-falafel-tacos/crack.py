# The oven shot (part 2 frames 113-144): the front shell has a split in its rim. Closed with the shell's own surface, taken
# 85 px to the right in the same frame (so the colour bakes with it), sheared so the rim meets. Tracked: 113-123 move.
import cv2, numpy as np
R=lambda i: cv2.imread(f'ov/{i:03d}.png')
ref=R(124); H,W=ref.shape[:2]
g=lambda im: cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(5,5),0)
M={i:np.float32([[1,0,0],[0,1,0]]) for i in range(124,145)}          # ref -> frame
cur=M[124].copy(); x0,x1,y0,y1=40,330,760,1000
pts0=cv2.goodFeaturesToTrack(g(ref)[y0:y1,x0:x1],300,.01,6)+np.float32([x0,y0]); p=pts0.copy(); ok=np.ones(len(p),bool); prev=g(ref)
for i in range(123,112,-1):
    im=g(R(i)); q,st,_=cv2.calcOpticalFlowPyrLK(prev,im,p,None,winSize=(41,41),maxLevel=5); ok&=st.ravel()==1
    A,inl=cv2.estimateAffine2D(pts0[ok],q[ok],ransacReprojThreshold=3); M[i]=A.astype(np.float32)
    p=cv2.transform(pts0,A).astype(np.float32); prev=im; print(i,int(inl.sum()),int(ok.sum()),np.round(A,2).tolist())
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
poly=np.array([(194,832),(226,832),(226,940),(230,1046),(150,1016),(160,965),(176,900)],np.int32)
m=np.zeros((H,W),np.uint8); cv2.fillPoly(m,[poly],255); m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),5)
f=np.interp(xx,[150,190,230],[34,19,-7]).astype(np.float32); f*=np.clip((yy-800)/190,0,1)
mx,my=xx+85,yy+f
for i in range(113,145):
    im=R(i); inv=cv2.invertAffineTransform(M[i])
    st=cv2.warpAffine(im,inv,(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)      # frame in ref place
    src=cv2.remap(st,mx,my,cv2.INTER_CUBIC)
    # light: the patch takes the low-frequency colour of the shell on both sides of the split
    sh=((xx>110)&(xx<270)&(yy>850)&(yy<990)&~((xx>172)&(xx<215))).astype(np.float32)
    lo=lambda a,w: cv2.GaussianBlur(a*w[...,None],(0,0),30)/np.maximum(cv2.GaussianBlur(w,(0,0),30),1e-3)[...,None]
    gain=np.clip(lo(st.astype(np.float32),sh)/np.maximum(lo(src.astype(np.float32),sh),1),.8,1.25)
    pt=np.clip(src*gain,0,255)
    back=cv2.warpAffine(pt.astype(np.float32),M[i],(W,H),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); a=cv2.warpAffine(m,M[i],(W,H))[...,None]
    cv2.imwrite(f'ov/f{i:03d}.png',np.clip(im*(1-a)+back*a,0,255).astype(np.uint8))
