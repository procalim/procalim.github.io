# «من كتابي», the strong reels re-posted as Trials: Stuffed Sweet Potato Patties, N° 381 (2026-12-02).
# The take: Genjutsu job aec0e5e9 (25 Oct, 15 s, 1080x1920), posted 27 Oct: 25,615 reach, saves 17.0 and sends 8.7
# per 1,000, the account's best kitchen reel. The owner, 2 Dec: «الفيديوهات القوية اللي كانت بالحساب بدنا نرجع ننزلها
# بس بطريقة مختلفة. راح تنزل تريلر ... نحط أشياء جوا الفيديو تكون مخفية، ونحط كلام يمسك المشاهد لآخر النهاية»; and
# «خلي الدعوة والحفظ والمشاركة بنهاية الفيديو، وخلي كرت الكتابة بنص الفيديو. اكتب سبانخ بنص الفيديو».
# The hidden thing: the spinach. Frame one is the patties frying (their outside shows no green); the filling step is
# left out of the cut (it stays in the DM), so the spinach is seen only when the patty is pulled open; the keyword
# card «اكتب «سبانخ»» sits in the middle, over the ball being wrapped; save, send and the book number at the end.
# Hook: the 27 Oct winner, «الطريقة الوحيدة ولادك ما بيحسّوا بالسبانخ» (hook-log: #26 Superlative, 9.8x).
# Usage (Higgsfield sandbox, /home/user/pat with take.mp4): python3 edit_patties_kitabi.py [cards]
import subprocess, re, wave, json, sys, numpy as np
FPS, SRC, PRE = 24, 'take.mp4', 3
# (first frame, end frame, speed, label, zoom at the start, zoom at the end, hit frame in the source or None, punch)
SEGS = [
    (220, 248, 1.0, 'the pan', 1.00, 1.05, 222, 0.04),          # the flip and the sizzle: the outside only
    (46, 72, 1.2, 'baked, peeled', 1.02, 1.07, 48, 0.03),
    (72, 96, 1.2, 'the mash', 1.00, 1.05, 74, 0.03),
    (96, 128, 1.5, 'cheese, flour, pepper', 1.02, 1.06, 97, 0.03),
    (128, 144, 1.2, 'the knead', 1.00, 1.04, 142, 0.03),
    (144, 158, 1.0, 'on the wrap', 1.04, 1.00, None, 0),          # a pull-out; the filling (f158-185) is left out
    (186, 218, 1.3, 'wrapped, pressed', 1.00, 1.05, 198, 0.04),
    (250, 272, 1.0, 'the cut', 1.00, 1.05, 258, 0.03),
    (272, 300, 1.0, 'the reveal', 1.00, 1.08, None, 0),          # pulled open: the spinach, a slow push
    (300, 340, 1.0, 'the dip', 1.00, 1.05, 306, 0.03),           # the sauce, the cheese pull
    (340, 360, 1.0, 'the bite', 1.02, 1.05, None, 0),
]


def run(c): subprocess.run(c, check=True)


def vchain(n, z0, z1, k, punch):
    """An eased push (or pull) from z0 to z1, plus a punch-in that steps up over 3 frames at output frame k. No shake."""
    z = f"{z0}+({z1}-{z0})*(1-cos(PI*on/{max(n - 1, 1)}))/2"
    if k is not None and punch:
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


labels, t = [], 0.0
for f0, f1, sp, lab, *_ in SEGS:
    d = round((f1 - f0) / sp) / FPS; labels.append((t, t + d, lab)); t += d
TOTAL = t
L = {lab: (s, e) for s, e, lab in labels}
OPEN = L['the reveal'][0] + (280 - 272) / FPS     # the halves apart, the green in sight (f280)

# ---- typed cards, no boxes; y is the card's top on the 1080x1920 frame (the black under the food in every shot)
CARDS = [
    # first render: «ولادك ما بيحسّوا بالسبانخ» on one line shrank to half the first line's size, so three lines
    ('hook', 0.12, 2.9, 1180, True,
     [{'k': 'title', 't': 'الطريقة الوحيدة'}, {'k': 'title', 't': 'ولادك ما بيحسّوا'}, {'k': 'title', 't': 'بالسبانخ'},
      {'k': 'caps', 't': "kids won't notice the spinach"}]),
    # the owner: the keyword card in the middle, over the ball closing round the hidden filling
    ('keyword', L['on the wrap'][0], L['wrapped, pressed'][1], 1250, True,
     [{'k': 'line', 't': 'اكتب «سبانخ»'}, {'k': 'line', 't': 'وببعتلك الوصفة'}, {'k': 'italic', 't': 'type “spinach” for the recipe'}]),
    ('where', L['the cut'][0], L['the cut'][1], 1250, True,
     [{'k': 'line', 't': 'وين السبانخ؟'}, {'k': 'italic', 't': "where's the spinach?"}]),
    ('found', OPEN, L['the dip'][0], 1150, True,
     [{'k': 'line', 't': 'لقيتها؟'}, {'k': 'italic', 't': 'found it?'}]),
    # the owner: the call, the save and the send at the end
    # first render: at y 1300 the gold line sat on the red sauce; at 1380 it is on the black under the patty and his
    # apron, and the English line goes (the DM carries the English)
    ('end', L['the dip'][0], TOTAL, 1380, True,
     [{'k': 'gold', 't': 'وصفة رقم ٣٨١ من كتابي'}, {'k': 'line', 't': 'احفظها وابعتها'},
      {'k': 'line', 't': 'لأم ولادها ما بياكلوا خضرا'}]),
]
CPS = {k: max(26, int(np.ceil(sum(len(x['t']) for x in it) / (0.45 * (e - s))))) for k, s, e, y, sc, it in CARDS}
spec = {'fps': FPS, 'cards': [dict(key=k, frames=round((e - s) * FPS), y=y, scrim=sc, cps=CPS[k], items=it)
                              for k, s, e, y, sc, it in CARDS]}
json.dump(spec, open('typ.json', 'w'), ensure_ascii=False)
run(['node', '/home/user/ov/typed.mjs', 'typ.json', 'typ'])
if 'cards' in sys.argv:
    for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
    print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
    sys.exit()

SR = 48000
pieces, t = [], 0.0
for i, (f0, f1, sp, lab, z0, z1, hit, punch) in enumerate(SEGS):
    n = round((f1 - f0) / sp); d = n / FPS
    k = None if hit is None else round((hit - f0) / sp)
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf',
         f'trim=start_frame={f0}:end_frame={f1},setpts=(PTS-STARTPTS)/{sp},fps={FPS},trim=end_frame={n},setpts=PTS-STARTPTS,'
         + vchain(n, z0, z1, k, punch),
         '-an', '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-frames:v', str(n), f'seg{i:02d}.mkv'])
    # an L-cut lead-in on every cut: the next shot's sound starts 3 frames early, under a crossfade
    cut = i and f0 != SEGS[i - 1][1]
    pre = PRE if cut and f0 - PRE * sp >= 0 else 0
    a0 = (f0 - pre * sp) / FPS
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vn', '-af',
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
# THE MEASURED RULE: the take's own dynamics, -20 LUFS gain, a peak-only limiter; nothing lifted in 0-3 s
I, P = meas('mix2.wav'); g = -20.0 - I
LIM = 'aresample=192000,alimiter=limit=0.89:attack=1:release=40:level=disabled,aresample=48000'
ins = ['-i', 'cut.mkv']; fc = ['[0:v]setsar=1,format=yuv420p[b0]']; last = 'b0'
for k, (key, s, e, y, sc, it) in enumerate(CARDS):
    ins += ['-framerate', str(FPS), '-i', f'typ/{key}/f%03d.png']
    fc.append(f"[{k + 1}:v]format=rgba,setpts=PTS-STARTPTS+{s:.4f}/TB[c{k}]")
    fc.append(f"[{last}][c{k}]overlay=0:0:eof_action=pass[o{k}]"); last = f'o{k}'
fc.append(f'[{last}]format=yuv420p[v]')
na = len(CARDS) + 1
fc.append(f'[{na}:a]volume={g:.2f}dB[sh]')
fc.append(f'[{na + 1}:a]volume={g - 3:.2f}dB[ck]')
fc.append('[sh][ck]amix=inputs=2:normalize=0:duration=first,' + LIM + ',pan=stereo|c0=c0|c1=c0[ao]')
ins += ['-i', 'mix2.wav', '-i', 'clicks.wav']
OUT = 'stuffed-sweet-potato-patties-kitabi.mp4'
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[ao]',
     '-frames:v', str(round(TOTAL * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
     '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
     '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT])
for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
print('total', round(TOTAL, 3), 'mix', I, P, 'final', meas(OUT))
