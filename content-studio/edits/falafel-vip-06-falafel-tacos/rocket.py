# The rocket shot, part 1 frames 78-89 (the owner, 26 Dec: «لقطة الجرجير عم تنحط وبتختفي أو بتخف الكمية من قوية لخفيفة»):
# a big bunch lands (78-83) and turns into four leaves at 84. The camera is locked and the taco is the same picture in
# 77 and 86, so the shot is rebuilt from those two: the leaves that stay fall in from above, one after another, and stay.
# Output: rk/n00.png ... n11.png, used in place of 78-89.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
L=lambda i: np.asarray(Image.open(f'rk/{i:03d}.png').convert('RGB')).astype(np.float32)
A,B=L(77),L(86); H,W=A.shape[:2]
d=np.abs(B-A).max(2)
green=(B[...,1]-B[...,0]>6)&(B[...,1]-B[...,2]>8)&(d>14)
green=nd.binary_closing(nd.binary_opening(green,iterations=1),iterations=3); green=nd.binary_fill_holes(green)
lab,n=nd.label(nd.binary_dilation(green,iterations=5)); sz=nd.sum(green,lab,range(1,n+1))
ks=[i+1 for i,s in enumerate(sz) if s>500]
cl=[]
for k in ks:
    m=green&(lab==k); y,x=nd.center_of_mass(m); cl.append(dict(m=m,y=y,x=x,s=int(m.sum())))
cl.sort(key=lambda c:-c['s']); print([(round(c['y']),round(c['x']),c['s']) for c in cl])
# every pixel belongs to its nearest leaf: that region goes from 77 to 86 when the leaf lands (its shadow with it)
dist=np.stack([nd.distance_transform_edt(~c['m']) for c in cl]); own=dist.argmin(0)
near=np.clip(1-(dist.min(0)-45)/40,0,1)                       # far from any leaf: stay on 77
land={0:4,1:6,2:8,3:8,4:5,5:8,6:8}
fall={4:880,3:610,2:360,1:140}                                      # pixels above its place, frames before landing
N=12
for f in range(N):
    base=A.copy()
    w=np.zeros((H,W),np.float32)
    for j in range(len(cl)):
        if f>=land[j]: w=np.maximum(w,nd.gaussian_filter(((own==j)).astype(np.float32),6)*near if f<max(land[j] for j in range(len(cl)))+1 else 1.0)
    if f>max(land[j] for j in range(len(cl))): w=np.ones((H,W),np.float32)
    img=base*(1-w[...,None])+B*w[...,None]
    for j,c in enumerate(cl):
        k=land[j]-f
        if k in fall:
            a=nd.gaussian_filter(nd.binary_erosion(c['m'],iterations=1).astype(np.float32),1.0)
            ang=[0,-10,-22,-34,-45][k]*(1 if j%2 else -1); steps=45; blur=[0,46,62,70,76][k]
            ys,xs=np.where(c['m']); y0,y1,x0,x1=max(0,ys.min()-60),min(H,ys.max()+60),max(0,xs.min()-60),min(W,xs.max()+60)
            sp=np.dstack([B[y0:y1,x0:x1]*a[y0:y1,x0:x1,None],a[y0:y1,x0:x1]])
            sp=nd.rotate(sp,ang,axes=(0,1),reshape=False,order=1,mode='constant')
            acc=np.zeros((H,W,4),np.float32); h,wd=sp.shape[:2]
            for s in np.linspace(-.5,.5,steps):
                oy=int(y0-fall[k]+s*blur); a0,a1=max(0,oy),min(H,oy+h)
                if a1>a0: acc[a0:a1,x0:x1]+=sp[a0-oy:a1-oy]
            acc/=steps; al=np.clip(acc[...,3:4]*1.35,0,1); col=acc[...,:3]/np.maximum(acc[...,3:4],1e-3)
            img=img*(1-al)+np.clip(col,0,255)*al
    Image.fromarray(img.clip(0,255).astype(np.uint8)).save(f'rk/n{f:02d}.png')
im=[Image.open(f'rk/n{f:02d}.png').resize((216,384)) for f in range(N)]
c=Image.new('RGB',(216*6,768)); [c.paste(x,((i%6)*216,(i//6)*384)) for i,x in enumerate(im)]; c.save('rk/m.jpg',quality=85)
