# Selfie 04: puts the animated English subtitles and pop-ins (assets/ from make_assets.py) on the Genjutsu video.
# The picture: upscaled to 1080x1920 (lanczos + light sharpen) with zoom punches; the voice untouched, the SFX under it.
# Usage: python3 render.py <genjutsu.mp4> <assets dir> <out.mp4> [first_frame last_frame for a test]
import json, math, subprocess, sys
from PIL import Image

src, AD, out = sys.argv[1], sys.argv[2], sys.argv[3]
T = json.load(open(f'{AD}/timeline.json')); FPS, W, H = T['fps'], T['w'], T['h']
f_a = int(sys.argv[4]) if len(sys.argv) > 5 else 0
f_b = int(sys.argv[5]) if len(sys.argv) > 5 else None
img = {}
def load(p):
    if p not in img: img[p] = Image.open(f'{AD}/{p}').convert('RGBA')
    return img[p]

def out_back(p, k=1.70158): p -= 1; return 1 + (k + 1) * p ** 3 + k * p ** 2
def in_back(p, k=1.70158): return (k + 1) * p ** 3 - k * p ** 2

def zoom_at(t):
    z = 1.0
    for t0, v in T['zoom']:
        if t >= t0: z = v
    return z

def place(frame, im, cx, cy, s=1.0, rot=0.0, alpha=1.0, crop_w=1.0):
    if s <= 0.02 or alpha <= 0.01: return
    if crop_w < 1.0:
        keep = max(1, int(im.width * crop_w)); m = Image.new('RGBA', im.size, (0, 0, 0, 0)); m.paste(im.crop((0, 0, keep, im.height)), (0, 0)); im = m
    if abs(s - 1) > 0.004: im = im.resize((max(1, round(im.width * s)), max(1, round(im.height * s))), Image.BICUBIC)
    if abs(rot) > 0.05: im = im.rotate(rot, resample=Image.BICUBIC, expand=True)
    a = im.getchannel('A')
    if alpha < 0.999: a = a.point(lambda v: int(v * alpha))
    frame.paste(im, (round(cx - im.width / 2), round(cy - im.height / 2)), a)

def sticker(frame, e, t, i):
    if not (e['t0'] - 1e-6 <= t < e['t1'] + 4 / FPS): return
    f = round((t - e['t0']) * FPS); s, rot, x, y, alpha, cw = e.get('scale', 1.0), -e['rot'], e['x'], e['y'], 1.0, 1.0
    inn = e['inn']
    if inn == 'pop' and f < 7: p = f / 7; s *= max(0, out_back(p)); rot += -18 * (1 - p)
    elif inn == 'stamp' and f < 6: p = f / 6; s *= 1.9 - 0.9 * (1 - (1 - p) ** 3); alpha = min(1, 0.35 + f / 2)
    elif inn == 'wipe' and f < 5: cw = (f + 1) / 5
    elif inn == 'ripple':
        p = min(1, f / 12); s = 0.35 + 1.3 * p; alpha = 1 - p
    if inn == 'stamp' and 6 <= f < 10: x += 7 * math.sin(f * 2.4) * (10 - f) / 4
    if inn != 'ripple':  # float
        ph = (i * 1.7) % 6.28; dt = t - e['t0']
        y += 5 * math.sin(2 * math.pi * 0.7 * dt + ph); rot += 1.2 * math.sin(2 * math.pi * 0.5 * dt + ph)
    if 'shake' in e and 0 <= t - e['shake'] < 10 / FPS:
        k = round((t - e['shake']) * FPS); rot += 9 * math.sin(k * 1.7) * (1 - k / 10); s *= 1 + 0.06 * (1 - k / 10)
    if 'pulse' in e and t >= e['pulse']: s *= 1 + 0.05 * max(0, math.sin(2 * math.pi * 1.6 * (t - e['pulse'])))
    if t >= e['t1']:  # exit: shrink and spin away over 4 frames
        p = min(1, (t - e['t1']) * FPS / 4); s *= max(0, 1 - in_back(p) * 1.0); rot += 20 * p
        if p >= 1: return
    place(frame, load(e['png']), x, y, s, rot, alpha, cw)

def caption(frame, t):
    cx, cy = T['cap_xy']; lead = 1 / FPS; cur = None
    for k, c in enumerate(T['caps']):
        if t >= c['t0'] - lead: cur = k
    if cur is None: return
    f = round((t - (T['caps'][cur]['t0'] - lead)) * FPS)
    s = 1.0 if (cur == 0 or f >= 6) else 0.62 + 0.38 * out_back(f / 6)
    place(frame, load(T['caps'][cur]['png']), cx, cy, s)

probe = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_packets', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', src], capture_output=True, text=True)
n_frames = int(probe.stdout.strip()); f_b = n_frames if f_b is None else f_b
rd = subprocess.Popen(['ffmpeg', '-nostdin', '-v', 'error', '-i', src, '-vf', f'scale={W}:{H}:flags=lanczos,unsharp=5:5:0.45:5:5:0', '-r', str(FPS),
                       '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], stdout=subprocess.PIPE)
test = len(sys.argv) > 5
enc_cmd = ['ffmpeg', '-nostdin', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-']
if test: enc_cmd += ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', out]
else:
    enc_cmd += ['-i', src, '-i', f'{AD}/sfx.wav', '-filter_complex',
                '[1:a]aresample=48000,aformat=channel_layouts=stereo[v];[2:a]aformat=channel_layouts=stereo[s];'
                '[v][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.9:level=false[a]',
                '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p',
                '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out]
enc = subprocess.Popen(enc_cmd, stdin=subprocess.PIPE)
ax, ay = T['zoom_anchor']; sz = W * H * 3
for i in range(n_frames):
    buf = rd.stdout.read(sz)
    if len(buf) < sz: break
    if i < f_a: continue
    if i >= f_b: break
    t = i / FPS; fr = Image.frombuffer('RGB', (W, H), buf, 'raw', 'RGB', 0, 1)
    z = zoom_at(t)
    if z > 1.001:
        cw, ch = W / z, H / z; x0 = min(max(ax * W - cw / 2, 0), W - cw); y0 = min(max(ay * H - ch / 2, 0), H - ch)
        fr = fr.resize((W, H), Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))
    else: fr = fr.copy()
    for k, e in enumerate(T['stickers']): sticker(fr, e, t, k)
    caption(fr, t)
    enc.stdin.write(fr.tobytes())
enc.stdin.close(); enc.wait(); rd.kill()
print('done', out)
