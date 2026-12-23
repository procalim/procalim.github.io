# «بوكس الفلافل» v2 (run in the Higgsfield sandbox ~/box with end.mp4 = job 644b263d, take.mp4 = job 9a453662 and
# card1-5.png from cards.mjs of edits/falafel-vip-01-boats with this episode's lines). Punch-in crops from the 4K source.
import subprocess
# (source, start, end, speed, zoom from, zoom to, centre x, centre y, what)
SEGS = [
  ('end.mp4', 0.00, 0.50, 1.25, 1.45, 1.60, .50, .40, 'frame one: the baked giant in its tin, close, pushing in'),
  ('end.mp4', 0.50, 0.95, 1.25, 1.25, 1.30, .50, .33, 'the ring lifting'),
  ('end.mp4', 0.95, 1.75, 1.25, 1.00, 1.08, .50, .45, 'the cut crust, the wedge rising'),
  ('end.mp4', 1.75, 2.33, 1.25, 1.40, 1.48, .45, .50, 'punch-in: the cheese stretching'),
  ('end.mp4', 2.375, 2.95, 1.25, 1.15, 1.20, .50, .62, 'the tahini zig-zag'),
  ('end.mp4', 2.95, 3.75, 1.25, 1.40, 1.48, .50, .68, 'punch-in: the parsley falling'),
  ('end.mp4', 4.04, 5.04, 1.25, 1.00, 1.12, .50, .55, 'into the cut face'),
  ('take.mp4', 0.00, 3.04, 1.3, 1, 1, .5, .5, 'the processor'),
  ('take.mp4', 3.04, 3.50, 1.0, 1, 1, .5, .5, 'the mix into the bowl'),
  ('take.mp4', 3.50, 4.46, 1.0, 1, 1, .5, .5, 'tahini and spices'),
  ('take.mp4', 4.46, 5.04, 1.0, 1, 1, .5, .5, 'kneading'),
  ('take.mp4', 5.04, 5.875, 1.2, 1, 1, .5, .5, 'the shawarma in the pan'),
  ('take.mp4', 5.875, 6.58, 1.0, 1, 1, .5, .5, 'the case pressed into the tin'),
  ('take.mp4', 6.58, 7.54, 1.0, 1, 1, .5, .5, 'the shawarma and the cheese into the case'),
  ('take.mp4', 7.54, 8.04, 1.0, 1, 1, .5, .5, 'the lid pinched shut'),
  ('take.mp4', 8.04, 8.45, 1.0, 1, 1, .5, .5, 'sesame and oil: back to frame one'),
]
run = lambda c: subprocess.run(c, check=True)
lst, after_end = [], 0.0
for k, (src, a, b, sp, z0, z1, cx, cy, _) in enumerate(SEGS):
    n = max(1, round((b - a) / sp * 24))
    if z0 == 1 and z1 == 1:
        geo = 'scale=1080:1920:flags=lanczos'
    else:
        z = f"({z0}+({z1}-{z0})*on/{n})"
        geo = (f"scale=2160:3840,zoompan=z='{z}':d=1:x='max(0,min(iw-iw/zoom,iw*{cx}-iw/zoom/2))'"
               f":y='max(0,min(ih-ih/zoom,ih*{cy}-ih/zoom/2))':s=1080x1920:fps=24")
    vf = f'setpts=PTS/{sp},fps=24,{geo},setsar=1'
    af = (f'atempo={sp},' if sp != 1.0 else '') + 'aresample=48000'
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', f'{a}', '-t', f'{b - a:.3f}', '-i', src, '-vf', vf, '-af', af,
         '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', f'v2seg{k:02d}.mp4'])
    lst.append(f"file 'v2seg{k:02d}.mp4'")
    if src == 'end.mp4':
        after_end += (b - a) / sp
open('list2.txt', 'w').write('\n'.join(lst) + '\n')
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'list2.txt', '-c', 'copy', 'joined2.mp4'])
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', 'joined2.mp4'], capture_output=True, text=True).stdout)
c = [(0.0, 1.2), (1.2, 2.4), (2.4, after_end), (after_end, after_end + 3.0), (after_end + 3.0, dur + 1)]
fc, last = [], '0:v'
for j, (x, y) in enumerate(c):
    fc.append(f"[{last}][{j+1}:v]overlay=0:0:enable='between(t,{x:.3f},{y - 0.001:.3f})'[o{j}]"); last = f'o{j}'
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'joined2.mp4'] + sum([['-loop', '1', '-i', f'card{n}.png'] for n in range(1, 6)], []) + [
    '-filter_complex', ';'.join(fc), '-map', f'[{last}]', '-map', '0:a', '-t', f'{dur:.3f}', '-c:v', 'libx264', '-crf', '17', '-preset', 'medium',
    '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart', 'falafel-box-v2.mp4'])
print('dur', round(dur, 3), 'after', round(after_end, 3), 'cards', [(round(x, 2), round(y, 2)) for x, y in c])
