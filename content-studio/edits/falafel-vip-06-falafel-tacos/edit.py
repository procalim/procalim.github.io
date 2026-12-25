# Falafel tacos (N° 5's second filling), the cut: the boats' order (the empty shell at the lens, the filling, whoosh, how the
# taco is made, the oven, which joins frame one). Sources 24 fps, 720x1280, scaled to 1080x1920. Frame-exact. No text: the
# owner sets the lines in Modern Blood. Output: 242 frames, 10.08 s; uploaded as falafel-tacos-reel-v1.mp4 (be95ef51).
# P1 = part 1 (be333355) with frames 78-89 rebuilt by rocket.py; P2 = part 2 (221a731e) with 113-144 mended by crack.py.
import subprocess, numpy as np
from PIL import Image
SRC = {'P1': '../p1f.mp4', 'P2': '../p2f.mp4'}
SEGS = [  # (src, first, last, speed, zoom from, zoom to, centre x, centre y, what)
  ('P1', 22, 27, 0.67, 1.38, 1.52, .44, .47, 'frame one: the empty baked shell at the lens, sharp from the first frame'),
  ('P1', 28, 53, 1.1, 1, 1, .5, .5, 'the pink beetroot labneh spread in'),
  ('P1', 54, 77, 1.0, 1.0, 1.22, .5, .56, 'the grilled chicken laid in: the push-in in second two'),
  ('P1', 78, 89, 1.0, 1, 1, .5, .5, 'the rocket: the leaves that fall are the leaves that stay'),
  ('P1', 91, 107, 1.0, 1.15, 1.22, .5, .56, 'the toasted almonds'),
  ('P1', 108, 127, 1.0, 1.0, 1.15, .5, .55, 'the four tacos, almonds falling'),
  ('P2', 0, 22, 1.0, 1.0, 1.1, .5, .5, 'the finished taco lifted to the lens'),
  'WHOOSH',
  ('P2', 27, 58, 1.3, 1, 1, .5, .5, 'a ball of the ready mix set on the paper and pressed'),
  ('P2', 59, 79, 1.1, 1, 1, .5, .5, 'rolled thin between two papers'),
  ('P2', 80, 95, 1.0, 1, 1, .5, .5, 'the paper peeled: a thin green round'),
  ('P2', 96, 103, 1.0, 1, 1, .5, .5, 'sesame'),
  ('P2', 104, 112, 1.0, 1, 1, .5, .5, 'olive oil brushed on'),
  ('P2', 113, 123, 1.0, 1, 1, .5, .5, 'the round hung over the bars of the oven rack: the taco shape'),
  ('P2', 124, 144, 1.0, 1.0, 1.28, .38, .66, 'baked golden in the oven; then frame one again, the loop'),
]
OUT = 'falafel-tacos-reel.mp4'
run = lambda c: subprocess.run(c, check=True)
ENC = ['-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
def seg(k, src, a, b, sp, z0, z1, cx, cy):
    n = round((b - a + 1) / sp)
    if z0 == 1 and z1 == 1:
        geo = 'scale=1080:1920:flags=lanczos'
    else:
        geo = (f"scale=2160:3840:flags=lanczos,zoompan=z='{z0}+({z1}-{z0})*(1-pow(1-on/{max(1, n - 1)},2))':d=1:x='max(0,min(iw-iw/zoom,iw*{cx}-iw/zoom/2))'"
               f":y='max(0,min(ih-ih/zoom,ih*{cy}-ih/zoom/2))':s=1080x1920:fps=24")
    vf = f"trim=start_frame={a}:end_frame={b + 1},setpts=(PTS-STARTPTS)/{sp},fps=24,{geo},unsharp=5:5:0.45:5:5:0,setsar=1,trim=end_frame={n}"
    af = f"atrim=start={a / 24:.5f}:end={(b + 1) / 24:.5f},asetpts=PTS-STARTPTS" + (f',atempo={sp}' if sp != 1.0 else '') + f",aresample=48000,apad,atrim=end={n / 24:.5f}"
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', SRC[src], '-vf', vf, '-af', af] + ENC + [f'seg{k:02d}.mp4'])
    return n
def radial(img, smax, cx, cy, copies=10):
    w, h = img.size; acc = np.zeros((h, w, 3), np.float32)
    for s in np.linspace(1.0, smax, copies):
        cw, ch = w / s, h / s; x0 = min(max(0, w * cx - cw / 2), w - cw); y0 = min(max(0, h * cy - ch / 2), h - ch)
        acc += np.asarray(img.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((w, h), Image.BILINEAR), np.float32)
    return Image.fromarray((acc / copies).clip(0, 255).astype(np.uint8))
files, frames, bounds, k = [], 0, [], 0
for item in SEGS:
    if item == 'WHOOSH':
        wi = len(files); files.append('whoosh.mp4'); frames += 4; bounds.append(frames); k += 1; continue
    src, a, b, sp, z0, z1, cx, cy, _ = item
    n = seg(k, src, a, b, sp, z0, z1, cx, cy); files.append(f'seg{k:02d}.mp4'); frames += n; bounds.append(frames); k += 1
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-sseof', '-0.1', '-i', files[wi - 1], '-update', '1', '-frames:v', '1', 'wA.png'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', files[wi + 1], '-frames:v', '1', 'wB.png'])
A, B = Image.open('wA.png').convert('RGB'), Image.open('wB.png').convert('RGB')
for i, (img, s, cy) in enumerate([(A, 1.25, .5), (A, 1.7, .5), (B, 1.7, .55), (B, 1.25, .55)]):
    radial(img, s, .5, cy).save(f'wf{i}.png')
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-framerate', '24', '-i', 'wf%d.png', '-f', 'lavfi', '-i', 'anoisesrc=color=pink:amplitude=0.35:duration=0.1667:sample_rate=48000',
     '-filter_complex', '[0:v]scale=1080:1920,setsar=1,format=yuv420p[v];[1:a]lowpass=f=2500,afade=t=in:d=0.07,afade=t=out:st=0.09:d=0.075,aformat=channel_layouts=stereo[a]',
     '-map', '[v]', '-map', '[a]', '-frames:v', '4', '-t', '0.1667'] + ENC + ['whoosh.mp4'])
N = len(files); total = frames / 24
fc = ''.join(f'[{i}:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[a{i}];' for i in range(N)) + ''.join(f'[{i}:v][a{i}]' for i in range(N)) + f'concat=n={N}:v=1:a=1[cv][ca];[cv]setpts=N/(24*TB),trim=end_frame={frames}[vo];[ca]asetpts=N/SR/TB,loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=stereo[ao]'
run(['ffmpeg', '-nostdin', '-v', 'error', '-y'] + sum([['-i', x] for x in files], []) + ['-filter_complex', fc, '-map', '[vo]', '-map', '[ao]', '-t', f'{total:.4f}',
     '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT])
print('frames', frames, 'total', round(total, 3), 'bounds', bounds)
