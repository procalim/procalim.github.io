# Falafel cones v2 (24 Dec): the first 4.5 s in the boats' rhythm and line system, cut frame-exact.
# The owner: «فيديو الكورنيه أعطيه وقته ... أول 3 ثواني، إنه يكون هيك نفس القوارب بالضبط» and «انت ليش بتعطي الجواب؟ يعني
# راح تمد ايدك تاخدها، كورنيه فلافل بسلطة الاعشاب بعدين الجمبري» and «ما بدي ولا غلطة بالفيديو».
# v1 cut by time (-ss/-t) and two frames of the white bowl (the shot the owner had cut) showed at 0.59-0.63 s; v2 cuts by
# frame number (take.mp4 = job 5ce61b55, 24 fps, 337 frames). Shot starts in the take (scene filter, checked frame by
# frame): 35, 77, 118, 129, 140, 153, 168 (baked cones on paper), 189 (the cone in his glove), 204 (white bowl: never
# used), 222 (lettuce), 238 and 248 (the salad spooned), 262 (tongs, the shrimp), 276 (the 4 in the stand), 291 (held up).
# v2b (the owner: «خلي الزوم بالثانية الثانية مش بالثانية الأولى عشان ما ينحول الشخص لما يشوف الفيديو»): frame one
# is still and the push-in is on the salad shot (1.29-2.46 s). Boats v3 opening for the rhythm: frame one 0.58 s pushing in to 1.3, the shots at native speed or close, lines at
# 0-1.2 / 1.2-2.5 / 2.5-4.5 / 4.5-7.6 / 7.6-end. Run in the Higgsfield sandbox in ~/cones/v2 (take at ../take.mp4).
import subprocess, numpy as np
from PIL import Image
TAKE = '../take.mp4'
SEGS = [  # (first frame, last frame, speed, zoom from, zoom to, centre y, what)
  (189, 203, 1.0, 1, 1, .45, 'frame one: the baked cone in his glove, open end at the lens, still (the zoom moved to second two)'),
  (222, 237, 1.0, 1, 1, .5, 'the lettuce tucked in'),
  (238, 261, 0.85, 1.00, 1.30, .45, 'the salad spooned in (two shots), the push-in, ease-out: the zoom in second two (1.29-2.46)'),
  (262, 275, 1.0, 1, 1, .5, 'tongs lay the whole shrimp'),
  (276, 290, 1.0, 1, 1, .5, 'the 4 filled cones in the stand'),
  (291, 312, 1.0, 1, 1, .5, 'a filled cone held up'),
  'WHOOSH',
  (0, 34, 1.3, 1, 1, .5, 'the processor, the chickpeas pouring'),
  (48, 76, 1.2, 1, 1, .5, 'the onion, the garlic, the herbs'),
  (77, 117, 1.1, 1, 1, .5, 'the mix into the bowl, the tahini, the flour, the spices'),
  (118, 128, 1.0, 1, 1, .5, 'mixing'),
  # 129-139 out: the mix in a round steel ring reads as a cup
  (140, 152, 1.0, 1, 1, .5, 'the cones on their moulds'),
  (153, 167, 1.0, 1, 1, .5, 'the sesame'),
  (168, 188, 1.1, 1, 1, .5, 'baked, the moulds twisted out: ends on frame 188, frame one is 189 (the loop)'),
]
run = lambda c: subprocess.run(c, check=True)
ENC = ['-c:v', 'libx264', '-crf', '12', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2']
def seg(k, a, b, sp, z0, z1, cy):
    n = round((b - a + 1) / sp)
    if z0 == 1 and z1 == 1:
        geo = 'scale=1080:1920:flags=lanczos'
    else:  # ease-out: most of the push-in early in the shot
        geo = (f"scale=2160:3840:flags=lanczos,zoompan=z='{z0}+({z1}-{z0})*(1-pow(1-on/{max(1, n - 1)},2))':d=1:x='iw/2-iw/zoom/2'"
               f":y='max(0,min(ih-ih/zoom,ih*{cy}-ih/zoom/2))':s=1080x1920:fps=24")
    vf = f"trim=start_frame={a}:end_frame={b + 1},setpts=(PTS-STARTPTS)/{sp},fps=24,{geo},setsar=1,trim=end_frame={n}"
    af = f"atrim=start={a / 24:.5f}:end={(b + 1) / 24:.5f},asetpts=PTS-STARTPTS" + (f',atempo={sp}' if sp != 1.0 else '') + f",aresample=48000,apad,atrim=end={n / 24:.5f}"
    run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', TAKE, '-vf', vf, '-af', af] + ENC + [f'seg{k:02d}.mp4'])
    return n
def radial(img, smax, cx, cy, copies=10):
    w, h = img.size; acc = np.zeros((h, w, 3), np.float32)
    for s in np.linspace(1.0, smax, copies):
        cw, ch = w / s, h / s; x0 = min(max(0, w * cx - cw / 2), w - cw); y0 = min(max(0, h * cy - ch / 2), h - ch)
        acc += np.asarray(img.crop((int(x0), int(y0), int(x0 + cw), int(y0 + ch))).resize((w, h), Image.BILINEAR), np.float32)
    return Image.fromarray((acc / copies).clip(0, 255).astype(np.uint8))
lst, frames, k, before, bounds, after_frames = [], 0, 0, True, [], 0
for item in SEGS:
    if item == 'WHOOSH':
        whoosh_at = len(lst); lst.append(None); k += 1; before = False; frames += 4; bounds.append(frames); continue
    a, b, sp, z0, z1, cy, _ = item
    n = seg(k, a, b, sp, z0, z1, cy); lst.append(f"file 'seg{k:02d}.mp4'"); frames += n; bounds.append(frames)
    if before: after_frames = frames
    k += 1
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-sseof', '-0.1', '-i', f'seg{whoosh_at - 1:02d}.mp4', '-update', '1', '-frames:v', '1', 'wA.png'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'seg{whoosh_at + 1:02d}.mp4', '-frames:v', '1', 'wB.png'])
A, B = Image.open('wA.png').convert('RGB'), Image.open('wB.png').convert('RGB')
for i, (img, s, cy) in enumerate([(A, 1.25, .60), (A, 1.7, .60), (B, 1.7, .55), (B, 1.25, .55)]):
    radial(img, s, .5, cy).save(f'wf{i}.png')
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-framerate', '24', '-i', 'wf%d.png', '-f', 'lavfi', '-i', 'anoisesrc=color=pink:amplitude=0.35:duration=0.1667:sample_rate=48000',
     '-filter_complex', '[0:v]scale=1080:1920,setsar=1,format=yuv420p[v];[1:a]lowpass=f=2500,afade=t=in:d=0.07,afade=t=out:st=0.09:d=0.075,aformat=channel_layouts=stereo[a]',
     '-map', '[v]', '-map', '[a]', '-frames:v', '4', '-t', '0.1667'] + ENC + ['whoosh.mp4'])
lst[whoosh_at] = "file 'whoosh.mp4'"
# Joined with the concat filter and frame-numbered timestamps: the concat demuxer (-c copy) shifted the whole cut by one
# frame (a doubled first frame), which moved every cut one frame after its line change.
files = [s.split("'")[1] for s in lst]
f = lambda fr: fr / 24
t1, t2, t3 = f(bounds[1]), f(bounds[2]), f(after_frames)   # card 1 ends on the lettuce's last frame, card 2 on the salad's
total = f(frames)
c = [(0.0, t1), (t1, t2), (t2, t3), (t3, t3 + 3.0), (t3 + 3.0, total + 1)]
N = len(files)
fc = [''.join(f'[{i}:v][{i}:a]' for i in range(N)) + f'concat=n={N}:v=1:a=1[cv][ca]', '[cv]setpts=N/(24*TB)[c0]', '[ca]asetpts=N/SR/TB[ao]']
last = 'c0'
for j, (x, y) in enumerate(c):
    fc.append(f"[{last}][{N + j}:v]overlay=0:0:enable='between(t,{x:.4f},{y - 0.0005:.4f})'[o{j}]"); last = f'o{j}'
run(['ffmpeg', '-nostdin', '-v', 'error', '-y'] + sum([['-i', x] for x in files], []) + sum([['-loop', '1', '-framerate', '24', '-i', f'card{n}.png'] for n in range(1, 6)], []) + [
    '-filter_complex', ';'.join(fc) + f';[{last}]trim=end_frame={frames}[vo]', '-map', '[vo]', '-map', '[ao]', '-t', f'{total:.4f}', '-c:v', 'libx264', '-crf', '13', '-preset', 'medium',
    '-pix_fmt', 'yuv420p', '-r', '24', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'falafel-cones-v2.mp4'])
print('frames', frames, 'total', round(total, 3), 'after', round(t3, 3), 'bounds', bounds, 'cards', [(round(x, 3), round(y, 3)) for x, y in c])
