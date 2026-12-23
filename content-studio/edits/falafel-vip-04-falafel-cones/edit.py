# Falafel cones (N° 13): frame one = the baked cone in his hand at the lens (take 8.10 s), the snap hook zoom, the after,
# a radial zoom-blur whoosh, the making, back to frame one. TAKE = job 5ce61b55 (1080x1920, 24 fps), rendered at 1080.
# Cards: the boats/shawarma font (Tajawal 800, Roboto Condensed 700, white, black outline, x 160-920, y=1270).
import subprocess, numpy as np
from PIL import Image
SEGS = [  # (source, start, end, speed, zoom from, zoom to, ease, centre x, centre y, what)
  ('take.mp4', 8.10, 8.30, 0.8, 1.00, 1.04, 'lin', .50, .40, 'frame one: the baked cone in his hand, its open end at the lens'),
  ('take.mp4', 8.30, 8.50, 0.5, 1.12, 1.55, 'out', .50, .40, 'the hook zoom: a snap ease-out into the hollow cone'),
  # 8.50-9.25 cut (the owner): the salad in the white bowl; the skip rose at the same moment in the tarts (the tawook on the fire)
  ('take.mp4', 9.25, 9.92, 1.15, 1, 1, 'lin', .5, .5, 'the lettuce tucked in'),
  ('take.mp4', 9.92, 10.75, 1.2, 1, 1, 'lin', .5, .5, 'the salad spooned in'),
  ('take.mp4', 10.75, 11.50, 1.15, 1, 1, 'lin', .5, .5, 'the whole shrimp laid by tongs'),
  ('take.mp4', 11.50, 12.125, 1.15, 1, 1, 'lin', .5, .5, 'the 4 filled cones in the stand'),
  ('take.mp4', 12.125, 13.00, 1.15, 1, 1, 'lin', .5, .5, 'a filled cone held up'),
  'WHOOSH',
  ('take.mp4', 0.00, 1.46, 1.3, 1, 1, 'lin', .5, .5, 'the processor, the chickpeas pouring'),
  ('take.mp4', 2.00, 3.20, 1.2, 1, 1, 'lin', .5, .5, 'the onion, the garlic, the herbs'),
  ('take.mp4', 3.20, 4.00, 1.1, 1, 1, 'lin', .5, .5, 'the mix into the bowl, the tahini'),
  ('take.mp4', 4.00, 4.92, 1.1, 1, 1, 'lin', .5, .5, 'the chickpea flour, the spices'),
  ('take.mp4', 4.92, 5.33, 1.0, 1, 1, 'lin', .5, .5, 'mixing'),
  # 5.375-5.83 cut: the mix in a round steel ring reads as a cup, not a cone
  ('take.mp4', 5.83, 6.375, 1.0, 1, 1, 'lin', .5, .5, 'the cones on their moulds'),
  ('take.mp4', 6.375, 7.00, 1.0, 1, 1, 'lin', .5, .5, 'the sesame'),
  ('take.mp4', 7.00, 7.875, 1.1, 1, 1, 'lin', .5, .5, 'baked, the mould twisted out: back to frame one'),
]
run = lambda c: subprocess.run(c, check=True)
ENC = ['-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
def seg(k, src, a, b, sp, z0, z1, ease, cx, cy):
    n = max(1, round((b - a) / sp * 24))
    if z0 == 1 and z1 == 1:
        geo = 'scale=1080:1920:flags=lanczos'
    else:
        p = f"(on/{n})" if ease == 'lin' else f"(1-pow(1-on/{n},2))"
        geo = (f"scale=2160:3840:flags=lanczos,zoompan=z='{z0}+({z1}-{z0})*{p}':d=1:x='max(0,min(iw-iw/zoom,iw*{cx}-iw/zoom/2))'"
               f":y='max(0,min(ih-ih/zoom,ih*{cy}-ih/zoom/2))':s=1080x1920:fps=24")
    af = (f'atempo={sp},' if sp != 1.0 else '') + 'aresample=48000'
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{a}', '-t', f'{b - a:.3f}', '-i', src, '-vf', f'setpts=PTS/{sp},fps=24,{geo},setsar=1', '-af', af] + ENC + [f'cseg{k:02d}.mp4'])
def radial(img, smax, cx, cy, copies=10):
    w, h = img.size; acc = np.zeros((h, w, 3), np.float32)
    for s in np.linspace(1.0, smax, copies):
        cw, ch = w / s, h / s; x0 = min(max(0, w * cx - cw / 2), w - cw); y0 = min(max(0, h * cy - ch / 2), h - ch)
        acc += np.asarray(img.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((w, h), Image.BILINEAR), np.float32)
    return Image.fromarray((acc / copies).clip(0, 255).astype(np.uint8))
lst, after_end, k, before = [], 0.0, 0, True
for item in SEGS:
    if item == 'WHOOSH':
        whoosh_at = len(lst); lst.append(None); k += 1; before = False; continue
    src, a, b, sp, z0, z1, ease, cx, cy, _ = item
    seg(k, src, a, b, sp, z0, z1, ease, cx, cy); lst.append(f"file 'cseg{k:02d}.mp4'")
    if before: after_end += (b - a) / sp
    k += 1
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-sseof', '-0.12', '-i', f'cseg{whoosh_at-1:02d}.mp4', '-frames:v', '1', 'wA.png'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'cseg{whoosh_at+1:02d}.mp4', '-frames:v', '1', 'wB.png'])
A, B = Image.open('wA.png').convert('RGB'), Image.open('wB.png').convert('RGB')
for i, (img, s, cy) in enumerate([(A, 1.25, .60), (A, 1.7, .60), (B, 1.7, .55), (B, 1.25, .55)]):
    radial(img, s, .5, cy).save(f'wf{i}.png')
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-framerate', '24', '-i', 'wf%d.png', '-f', 'lavfi', '-i', 'anoisesrc=color=pink:amplitude=0.35:duration=0.1667:sample_rate=48000',
     '-filter_complex', '[0:v]scale=1080:1920,setsar=1,format=yuv420p[v];[1:a]lowpass=f=2500,afade=t=in:d=0.07,afade=t=out:st=0.09:d=0.075,aformat=channel_layouts=stereo[a]',
     '-map', '[v]', '-map', '[a]', '-t', '0.1667'] + ENC + ['cwhoosh.mp4'])
lst[whoosh_at] = "file 'cwhoosh.mp4'"
open('clist.txt', 'w').write('\n'.join(lst) + '\n')
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'clist.txt', '-c', 'copy', 'cjoined.mp4'])
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'cjoined.mp4'], capture_output=True, text=True).stdout)
c = [(0.0, 1.2), (1.2, 2.4), (2.4, after_end), (after_end, after_end + 3.0), (after_end + 3.0, dur + 1)]
fc, last = [], '0:v'
for j, (x, y) in enumerate(c):
    fc.append(f"[{last}][{j+1}:v]overlay=0:0:enable='between(t,{x:.3f},{y - 0.001:.3f})'[o{j}]"); last = f'o{j}'
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'cjoined.mp4'] + sum([['-loop', '1', '-i', f'card{n}.png'] for n in range(1, 6)], []) + [
    '-filter_complex', ';'.join(fc), '-map', f'[{last}]', '-map', '0:a', '-t', f'{dur:.3f}', '-c:v', 'libx264', '-crf', '13', '-preset', 'medium',
    '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'falafel-cones.mp4'])
print('dur', round(dur, 3), 'after', round(after_end, 3), 'cards', [(round(x, 2), round(y, 2)) for x, y in c])
