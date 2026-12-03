# THE 30-DAY SYSTEM, reel 1 (2026-12-03): Sweet Potato Steak Bites, N° 370. The production line
# (content-studio/system-30-days.md):
# 1. The face intro with his voice: gemini_omni_flash_1_2 job 541c9662, revoiced with his element (job 41ae59c9):
#    "Steak bites... Wow!", the bite pushed to the lens (intro.mp4, 1080x1920, 24 fps, 96 frames).
# 2. The body: our own take bad11c77 (Seedance 2.5, 14 Nov, 720x1280, 24 fps, 241 frames), hands only; prep sped up.
# 3. The end: the green sauce pour (the reveal), the book number, save and send.
# Hook (the owner: «غير فكرة عندك عزومة لأنها ما نجحت» ... «ركّب الغلطة»): the mistake shape (the hook bank: our
# skip 33.5%, sends 4.1 per 1K; a mistake people forward 11-22 per 1K; the Crinkle's shape), answered from the book's
# own step («Sear the steak in the oil in a very hot pan, 1-2 minutes a side»).
# Usage (Higgsfield sandbox, /home/user/rf with intro.mp4 and take.mp4): python3 edit_steak_kitabi.py [cards]
import subprocess, re, wave, json, sys, numpy as np
FPS, PRE = 24, 3
SRCS = {'intro': 'intro.mp4', 'take': 'take.mp4'}
TAKE_CUTS = [0, 38, 71, 91, 132, 150, 164, 179, 189, 207, 241]   # scdet on the take
# (source, first frame, end frame, speed, label, zoom start, zoom end, hit frame in the source or None, punch)
SEGS = [
    # second render: 3.0-4.0 s was silent (-49 dB) after "Wow!" (2.44-2.94 s); the intro ends 0.4 s after it
    ('intro', 0, 80, 1.0, 'the intro, his voice', 1.00, 1.00, None, 0),   # the take's own push-in; nothing added
    ('take', 0, 38, 1.6, 'the potato squeezed', 1.00, 1.05, 5, 0.03),
    ('take', 38, 71, 1.6, 'flour, cheese', 1.04, 1.00, 43, 0.03),
    ('take', 71, 91, 1.6, 'mash, butter', 1.00, 1.05, 77, 0.03),
    ('take', 91, 132, 1.6, 'balls, the glass press', 1.00, 1.05, 100, 0.03),
    ('take', 132, 164, 1.3, 'the cups baked', 1.05, 1.00, 151, 0.03),
    ('take', 164, 189, 1.0, 'the steak, the tomatoes', 1.00, 1.06, 190, 0),
    ('take', 189, 207, 1.0, 'the toppings', 1.00, 1.04, 192, 0.03),
    ('take', 207, 241, 1.0, 'the green sauce pour', 1.00, 1.06, 229, 0.02),   # the reveal, the end
]


def run(c): subprocess.run(c, check=True)


def vchain(n, z0, z1, k, punch):
    z = f"{z0}+({z1}-{z0})*(1-cos(PI*on/{max(n - 1, 1)}))/2"
    if k is not None and 0 <= k < n and punch:
        z += f"+{punch}*min(max(on-{k},0)/3,1)"
    return (f"scale=2160:3840:flags=lanczos,zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps={FPS},"
            "setsar=1")


def tempo(sp):
    if sp == 1.0: return ''
    if sp > 2.0: return f',atempo=2.0,atempo={sp / 2.0:.4f}'
    return f',atempo={sp}'


def meas(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = e[e.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+)', s).group(1))


def rd(f):
    w = wave.open(f); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close(); return a


def wr(f, a, sr):
    w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()


def shot_start(f): return max(s for s in TAKE_CUTS if s <= f)


labels, t = [], 0.0
for src, f0, f1, sp, lab, *_ in SEGS:
    d = round((f1 - f0) / sp) / FPS; labels.append((t, t + d, lab)); t += d
TOTAL = t
L = {lab: (s, e) for s, e, lab in labels}

CARDS = [
    ('hook', 0.12, L['the intro, his voice'][1] - 0.2, 1420, True,
     [{'k': 'title', 't': 'ليش الستيك عندك'}, {'k': 'title', 't': 'بيطلع قاسي؟'}, {'k': 'caps', 't': 'why is your steak always tough?'}]),
    # the owner: the keyword card in the middle
    ('keyword', L['the potato squeezed'][0], L['balls, the glass press'][1], 1250, True,
     [{'k': 'line', 't': 'اكتب «ستيك»'}, {'k': 'line', 't': 'وببعتلك الوصفة'}, {'k': 'italic', 't': 'type “steak” for the recipe'}]),
    # the answer, the book's own step, over the cups and the steak going in
    ('answer', L['the cups baked'][0], L['the steak, the tomatoes'][1], 1250, True,
     [{'k': 'line', 't': 'السر: مقلاية حامية كتير'}, {'k': 'line', 't': 'دقيقة لدقيقتين كل جهة بس'},
      {'k': 'italic', 't': 'a very hot pan, 1-2 minutes a side'}]),
    # the owner: the call, the save and the send at the end
    # first render: the gold line sat on the orange cups (gold on orange) and the last line on the green sauce; a
    # deeper soft glow under this card only (GLOW), still no box and no edge
    ('end', L['the toppings'][0], TOTAL, 1300, True,
     [{'k': 'gold', 't': 'وصفة رقم ٣٧٠ من كتابي'}, {'k': 'line', 't': 'احفظها وابعتها'},
      {'k': 'line', 't': 'لصاحبك اللي ستيكه بيطلع قاسي'}]),
]
GLOW = {'end': (1415, 600, 230, 0.55)}   # card: (centre y, half width, half height, peak darkness)
CPS = {k: max(26, int(np.ceil(sum(len(x['t']) for x in it) / (0.45 * (e - s))))) for k, s, e, y, sc, it in CARDS}
spec = {'fps': FPS, 'cards': [dict(key=k, frames=round((e - s) * FPS), y=y, scrim=sc, cps=CPS[k], items=it)
                              for k, s, e, y, sc, it in CARDS]}
json.dump(spec, open('typ.json', 'w'), ensure_ascii=False)
run(['node', '/home/user/ov/typed.mjs', 'typ.json', 'typ'])
if 'cards' in sys.argv:
    for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
    sys.exit()

SR = 48000
pieces, t = [], 0.0
for i, (src, f0, f1, sp, lab, z0, z1, hit, punch) in enumerate(SEGS):
    n = round((f1 - f0) / sp); d = n / FPS
    k = None if hit is None else round((hit - f0) / sp)
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRCS[src], '-vf',
         f'trim=start_frame={f0}:end_frame={f1},setpts=(PTS-STARTPTS)/{sp},fps={FPS},trim=end_frame={n},setpts=PTS-STARTPTS,'
         + vchain(n, z0, z1, k, punch),
         '-an', '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-frames:v', str(n), f'seg{i:02d}.mkv'])
    # an L-cut lead-in across the take's real cuts; the intro and the first take shot meet with a short crossfade
    prev = SEGS[i - 1] if i else None
    cut = prev is not None and prev[0] == src and f0 != prev[2]
    pre = PRE if src == 'take' and cut and f0 - PRE * sp >= shot_start(f0) else 0
    a0 = (f0 - pre * sp) / FPS
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRCS[src], '-vn', '-af',
         f'atrim={a0:.5f}:{f1 / FPS:.5f},asetpts=PTS-STARTPTS{tempo(sp)},aresample={SR},aformat=channel_layouts=mono,'
         f'apad,atrim=end={d + pre / FPS:.5f}', '-c:a', 'pcm_s16le', f'seg{i:02d}.wav'])
    pieces.append((t - pre / FPS, pre, rd(f'seg{i:02d}.wav'))); t += d
mix = np.zeros(int(TOTAL * SR) + SR, np.float32)
for j, (off, pre, a) in enumerate(pieces):
    a = a.copy(); fi = max(int(pre / FPS * SR), int(0.005 * SR)); a[:fi] *= np.linspace(0, 1, fi)
    nxt = pieces[j + 1][1] if j + 1 < len(pieces) else 0
    fo = max(int(nxt / FPS * SR), int(0.005 * SR)); a[-fo:] *= np.linspace(1, 0, fo)
    s = max(int(round(off * SR)), 0); mix[s:s + len(a)] += a[:len(mix) - s]
wr('mix2.wav', np.clip(mix[:int(TOTAL * SR)], -1, 1), SR)

rng = np.random.default_rng(7)
clicks = np.zeros(int(TOTAL * SR) + SR, np.float32)
tt = np.arange(int(0.035 * SR)) / SR
for k, s, e, y, sc, it in CARDS:
    for fr in sorted(set(json.load(open(f'typ/{k}/events.json')))):
        n0 = rng.normal(0, 1, len(tt)).astype(np.float32)
        c = np.diff(n0, prepend=0) * np.exp(-tt / 0.0025) + np.sin(2 * np.pi * rng.uniform(900, 1300) * tt) * np.exp(-tt / 0.006) * 0.6
        c = c / np.abs(c).max() * 10 ** ((-24 + rng.uniform(-3, 3)) / 20)
        p = int((s + fr / FPS) * SR); clicks[p:p + len(c)] += c
wr('clicks.wav', clicks[:int(TOTAL * SR)], SR)

open('vlist.txt', 'w').write(''.join(f"file 'seg{i:02d}.mkv'\n" for i in range(len(SEGS))))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', 'vlist.txt', '-c', 'copy', 'cut.mkv'])
I, P = meas('mix2.wav'); g = -20.0 - I
LIM = 'aresample=192000,alimiter=limit=0.89:attack=1:release=40:level=disabled,aresample=48000'
ins = ['-i', 'cut.mkv']; fc = ['[0:v]setsar=1,format=yuv420p[b0]']; last = 'b0'
for k, (key, s, e, y, sc, it) in enumerate(CARDS):
    ins += ['-framerate', str(FPS), '-i', f'typ/{key}/f%03d.png']
    fc.append(f"[{k + 1}:v]format=rgba,setpts=PTS-STARTPTS+{s:.4f}/TB[c{k}]")
    if key in GLOW:
        from PIL import Image
        cy, rx, ry, a = GLOW[key]
        yy, xx = np.mgrid[0:1920, 0:1080]
        r2 = ((xx - 540) / rx) ** 2 + ((yy - cy) / ry) ** 2
        al = (a * np.clip(1 - r2, 0, 1) ** 1.5 * 255).astype(np.uint8)
        gl = np.zeros((1920, 1080, 4), np.uint8); gl[..., 3] = al
        Image.fromarray(gl, 'RGBA').save(f'glow_{key}.png')
        gi = len(CARDS) + 1 + len([x for x in ins if str(x).startswith('glow_')])
        ins += ['-loop', '1', '-framerate', str(FPS), '-t', f'{TOTAL:.4f}', '-i', f'glow_{key}.png']
        fc.append(f"[{gi}:v]format=rgba,fade=t=in:st={s:.4f}:d=0.25:alpha=1,fade=t=out:st={e - 0.25:.4f}:d=0.25:alpha=1[g{k}]")
        fc.append(f"[{last}][g{k}]overlay=0:0:eof_action=pass[q{k}]"); last = f'q{k}'
    fc.append(f"[{last}][c{k}]overlay=0:0:eof_action=pass[o{k}]"); last = f'o{k}'
fc.append(f'[{last}]format=yuv420p[v]')
na = len(CARDS) + 1 + len(GLOW)
fc.append(f'[{na}:a]volume={g:.2f}dB[sh]')
fc.append(f'[{na + 1}:a]volume={g - 3:.2f}dB[ck]')
fc.append('[sh][ck]amix=inputs=2:normalize=0:duration=first,' + LIM + ',pan=stereo|c0=c0|c1=c0[ao]')
ins += ['-i', 'mix2.wav', '-i', 'clicks.wav']
OUT = 'steak-bites-370-kitabi.mp4'
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[ao]',
     '-frames:v', str(round(TOTAL * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
     '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
     '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT])
for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
print('total', round(TOTAL, 3), 'mix', I, P, 'final', meas(OUT))
