# Falafel nests (N° 9), the cut: the boats' order (after, whoosh, the making, the shaping that joins frame one), frame-exact.
# Sources (24 fps, 1080x1920): T = take 9e78bee5 (the making 0-116 only), P2 = 2d2e0510 (round nests shaped, raw, baked,
# lifted), P3 = 1bf2595f (the filling on P2's nests). No text: the owner sets the lines in his own font.
# Output: 268 frames, 11.17 s; uploaded as falafel-nests-reel-v1.mp4 (82d65417).
import subprocess, numpy as np
from PIL import Image
SRC = {'T': '../take.mp4', 'P2': '../p2.mp4', 'P3': '../p3.mp4'}
SEGS = [  # (src, first, last, speed, zoom from, zoom to, centre y, what)
  ('P2', 134, 144, 1.0, 1, 1, .5, 'frame one: the baked round nest turned at the lens, the hollow'),
  ('P3', 0, 23, 1.5, 1, 1, .5, 'the spinach spooned in and pressed'),
  ('P3', 24, 45, 1.5, 1.0, 1.25, .5, 'the feta crumbled: the push-in in second two'),
  ('P3', 54, 70, 1.5, 1, 1, .5, 'the nests filled on the tray, the egg comes in'),
  ('P3', 71, 91, 1.25, 1, 1, .5, 'the egg cracked into the nest'),
  ('P3', 92, 119, 1.4, 1, 1, .5, 'baked: Aleppo pepper on the yolk'),
  ('P3', 120, 144, 1.3, 1, 1, .5, 'the finished nest lifted to the lens'),
  'WHOOSH',
  ('T', 6, 51, 1.5, 1, 1, .5, 'the processor: chickpeas, herbs, onion'),
  ('T', 52, 61, 1.3, 1, 1, .5, 'the green mix into the bowl'),
  ('T', 62, 95, 1.5, 1, 1, .5, 'tahini, flour, spices'),
  ('T', 96, 116, 1.4, 1, 1, .5, 'kneading'),
  ('P2', 0, 15, 1.25, 1, 1, .5, 'a ball pressed into a round disc'),
  ('P2', 16, 34, 1.25, 1, 1, .5, 'the round rim pinched up'),
  ('P2', 44, 72, 1.5, 1, 1, .5, 'sesame on the raw nests'),
  ('P2', 73, 85, 1.1, 1, 1, .5, 'the raw nests'),
  ('P2', 96, 117, 1.15, 1, 1, .5, 'baked: the hand lifts one off the paper; then frame one again, the loop'),
]
run = lambda c: subprocess.run(c, check=True)
ENC = ['-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
def seg(k, src, a, b, sp, z0, z1, cy):
    n = round((b - a + 1) / sp)
    if z0 == 1 and z1 == 1:
        geo = 'scale=1080:1920:flags=lanczos'
    else:
        geo = (f"scale=2160:3840:flags=lanczos,zoompan=z='{z0}+({z1}-{z0})*(1-pow(1-on/{max(1, n - 1)},2))':d=1:x='iw/2-iw/zoom/2'"
               f":y='max(0,min(ih-ih/zoom,ih*{cy}-ih/zoom/2))':s=1080x1920:fps=24")
    vf = f"trim=start_frame={a}:end_frame={b + 1},setpts=(PTS-STARTPTS)/{sp},fps=24,{geo},setsar=1,trim=end_frame={n}"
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
    src, a, b, sp, z0, z1, cy, _ = item
    n = seg(k, src, a, b, sp, z0, z1, cy); files.append(f'seg{k:02d}.mp4'); frames += n; bounds.append(frames); k += 1
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-sseof', '-0.1', '-i', files[wi - 1], '-update', '1', '-frames:v', '1', 'wA.png'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', files[wi + 1], '-frames:v', '1', 'wB.png'])
A, B = Image.open('wA.png').convert('RGB'), Image.open('wB.png').convert('RGB')
for i, (img, s, cy) in enumerate([(A, 1.25, .5), (A, 1.7, .5), (B, 1.7, .55), (B, 1.25, .55)]):
    radial(img, s, .5, cy).save(f'wf{i}.png')
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-framerate', '24', '-i', 'wf%d.png', '-f', 'lavfi', '-i', 'anoisesrc=color=pink:amplitude=0.35:duration=0.1667:sample_rate=48000',
     '-filter_complex', '[0:v]scale=1080:1920,setsar=1,format=yuv420p[v];[1:a]lowpass=f=2500,afade=t=in:d=0.07,afade=t=out:st=0.09:d=0.075,aformat=channel_layouts=stereo[a]',
     '-map', '[v]', '-map', '[a]', '-frames:v', '4', '-t', '0.1667'] + ENC + ['whoosh.mp4'])
N = len(files); total = frames / 24
# every input's audio set to one layout first: without it the concat filter refused the join (channel layout)
fc = ''.join(f'[{i}:a]aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo[a{i}];' for i in range(N)) + ''.join(f'[{i}:v][a{i}]' for i in range(N)) + f'concat=n={N}:v=1:a=1[cv][ca];[cv]setpts=N/(24*TB),trim=end_frame={frames}[vo];[ca]asetpts=N/SR/TB,loudnorm=I=-18:TP=-1.5:LRA=11,aresample=48000,aformat=channel_layouts=stereo[ao]'
run(['ffmpeg', '-nostdin', '-v', 'error', '-y'] + sum([['-i', x] for x in files], []) + ['-filter_complex', fc, '-map', '[vo]', '-map', '[ao]', '-t', f'{total:.4f}',
     '-c:v', 'libx264', '-crf', '14', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'falafel-nests-reel.mp4'])
print('frames', frames, 'total', round(total, 3), 'bounds', bounds)
