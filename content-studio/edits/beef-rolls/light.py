# WITHDRAWN 29 Nov with v7: a single curve on the whole frame lifts the blacks to grey. Kept for the record only.
# Lift a dark generation's light shot by shot to its reference, keeping the blacks (29 Nov, the rolls v7).
# Run in the Higgsfield sandbox /home/user/next4 with v2.mp4 (the generation) and ref2.mp4 (the reference, media 3429772a).
# Each shot (cut where the 68x120 grey frame difference is over 18) gets a gamma, searched from 1.0 to 2.4, with a small
# black point, until its mean luma reaches the reference's at the same seconds; chroma rises a little with the gamma.
import subprocess, numpy as np, json
W,H=1080,1920; YS=W*H; CS=(W//2)*(H//2)
def small(f,fps):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'fps={fps},scale=68:120,format=gray','-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.uint8).reshape(-1,120,68).astype(np.float32)
ours=small('v2.mp4',25); ref=small('ref2.mp4',25)
n=len(ours); ref=ref[:n] if len(ref)>=n else np.concatenate([ref,np.repeat(ref[-1:],n-len(ref),0)])
d=np.abs(np.diff(ours,axis=0)).mean((1,2)); cuts=[0]+[i+1 for i in range(len(d)) if d[i]>18]+[n]
segs=[(a,b) for a,b in zip(cuts[:-1],cuts[1:]) if b>a]
def curve(g,bp):
    x=np.arange(256)/255.0; y=x**(1.0/g); y=np.clip((y-bp)/(1-bp),0,1); return (y*255+0.5).astype(np.uint8)
plan=[]; lut=[None]*n; sat=[1.0]*n
for a,b in segs:
    o=ours[a:b]; t=ref[a:b].mean(); m=o.mean()
    best=(1.0,0.0)
    if m<t:
        for g in np.arange(1.0,2.41,0.02):
            bp=(np.percentile(o,1)/255.0)**(1.0/g)*0.85-(np.percentile(o,1)/255.0)*0.85
            bp=max(0.0,min(bp,0.12))
            c=curve(g,bp); mm=c[o.astype(np.uint8)].mean(); best=(g,bp)
            if mm>=t: break
    c=curve(*best)
    for i in range(a,b): lut[i]=c; sat[i]=1+0.18*(best[0]-1)
    plan.append((a,b,round(float(m)),round(float(t)),round(float(c[o.astype(np.uint8)].mean())),round(best[0],2)))
json.dump(plan,open('light_plan.json','w'))
dec=subprocess.Popen(['ffmpeg','-v','error','-i','v2.mp4','-f','rawvideo','-pix_fmt','yuv420p','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','yuv420p','-s',f'{W}x{H}','-r','25','-i','-','-i','v2.mp4','-map','0:v','-map','1:a','-c:v','libx264','-crf','14','-preset','medium','-pix_fmt','yuv420p','-c:a','copy','graded.mov'],stdin=subprocess.PIPE)
i=0
while True:
    buf=dec.stdout.read(YS+2*CS)
    if len(buf)<YS+2*CS: break
    f=np.frombuffer(buf,dtype=np.uint8)
    y=lut[min(i,n-1)][f[:YS]]
    uv=f[YS:].astype(np.float32)-128; uv=np.clip(uv*sat[min(i,n-1)]+128,0,255).astype(np.uint8)
    enc.stdin.write(y.tobytes()); enc.stdin.write(uv.tobytes()); i+=1
enc.stdin.close(); enc.wait(); print('frames',i)
