# «من كتابي» day 2 (v2, 2026-12-02): Viral Cottage Cheese Ice Cream N° 083 (p230), the ep 2 take f6c85c84 re-cut with
# words for the buyer (the owner: «ناخد الجمهور اللي احنا بدنا اياه بالكلام اللي بيكون على الشاشة»; hook C, the owner:
# «اختار جي الثالث»). What changes against v1 (c452f560, skip 39.6%, 90% -> 49% between 1 and 4 s while the honey poured
# in silence):
# - shot 01 stays one continuous shot (no cut in 0-3 s) but ramps: the drop at real speed, the honey and the vanilla at
#   2.5x, the lid at real speed, so the processor starts at 2.3 s instead of 4.4 s;
# - every shot gets its own push or pull and a punch-in on its hit, no shake (reels-director, COMPLETION ENGINE 9);
# - no static end card (the date bark curve: 25% -> 15% on the darkened still): the book line and the follow ask ride
#   over the bite, the last moving shot;
# - the send line names a parent's problem with the kids (THE MEASURED RULE 6), not «عامل دايت» (0.95 sends per 1K).
# Usage (Higgsfield sandbox, /home/user/ice2 with take.mp4): python3 edit_ice_cream_v2.py [cards]
import subprocess, re, wave, json, sys, os, numpy as np
FPS, RAW, SRC, PRE = 24, 'take.mp4', 'take_clean.mp4', 3
SHOTS = [0, 106, 169, 236, 290, 313, 360, 405, 481]
# (first frame, end frame, speed, label, zoom at the start, zoom at the end, hit frame in the source or None, punch)
# The zoom runs on across segments of one shot, so a ramp inside a shot shows no jump.
SEGS = [
    (14, 30, 1.0, 'the drop', 1.00, 1.03, 23, 0.04),          # the tub turned over, the curds block drops (f23, the first hit)
    (30, 90, 2.5, 'honey and vanilla', 1.07, 1.09, None, 0),  # silent pours, 1 s instead of 2.5 s
    (90, 106, 1.0, 'the lid', 1.09, 1.10, 94, 0.03),          # the lid clicks on (f94)
    (106, 168, 1.6, 'the blend', 1.00, 1.06, 110, 0.03),      # top-down, the motor starts (f110), lumps to smooth
    (172, 232, 1.6, 'the pour', 1.08, 1.00, None, 0),         # back into its own tub, his face above: a pull-out
    (236, 262, 1.0, 'the strawberries', 1.00, 1.04, 243, 0.04),
    (276, 313, 1.5, 'the fold', 1.02, 1.06, None, 0),         # pink streaks
    (313, 360, 1.2, 'the freezer', 1.00, 1.04, 351, 0.05),    # the drawer slam (f351), the mist
    (360, 405, 1.0, 'out, frozen', 1.00, 1.06, 380, 0.03),    # the lid pops off (f380): frozen, strawberries inside
    (405, 440, 1.0, 'the scoop', 1.00, 1.03, 408, 0.03),      # the scoop scrapes (f408) and rises to the lens
    (440, 481, 1.0, 'the bite', 1.03, 1.06, None, 0),         # the bite, then his face and the tub
]
BASE = (295, 1175, 135, 52, 0, 106)   # v1's blur of the made-up print: the processor base and the honey label
LABEL_KEYS = [(32, 190, 455), (36, 185, 450), (42, 200, 460), (48, 180, 430), (54, 150, 415), (60, 140, 415), (67, 175, 405)]
LABEL_WH = (230, 160)
STAND = (0, 625, 105, 180, 66, 95)


def run(c): subprocess.run(c, check=True)


def lerp(i):
    k = LABEL_KEYS; e = str(k[-1][i])
    for (f0, *a), (f1, *b) in reversed(list(zip(k, k[1:]))):
        e = f"if(lt(n,{f1}),{a[i - 1]}+({b[i - 1]}-{a[i - 1]})*(n-{f0})/{f1 - f0},{e})"
    return e


def feather(f=14): return f"format=yuva444p,geq=lum='lum(X,Y)':cb='cb(X,Y)':cr='cr(X,Y)':a='255*clip(min(min(X,W-1-X),min(Y,H-1-Y))/{f},0,1)'"


if not os.path.exists(SRC):
    w, h = LABEL_WH; X, Y = lerp(1), lerp(2); b = BASE; s = STAND
    fc = (f"[0:v]split=4[m][a][b][c];"
          f"[a]crop={b[2]}:{b[3]}:{b[0]}:{b[1]},boxblur=10:2,{feather(10)}[ka];"
          f"[b]crop={w}:{h}:'{X}-{w // 2}':'{Y}-{h // 2}',boxblur=12:2,{feather()}[kb];"
          f"[c]crop={s[2]}:{s[3]}:{s[0]}:{s[1]},boxblur=12:2,{feather()}[kc];"
          f"[m][ka]overlay={b[0]}:{b[1]}:enable='between(n,{b[4]},{b[5]})'[m1];"
          f"[m1][kb]overlay='{X}-{w // 2}':'{Y}-{h // 2}':enable='between(n,{LABEL_KEYS[0][0]},{LABEL_KEYS[-1][0]})'[m2];"
          f"[m2][kc]overlay={s[0]}:{s[1]}:enable='between(n,{s[4]},{s[5]})',format=yuv420p[v]")
    run(['ffmpeg', '-v', 'error', '-y', '-i', RAW, '-filter_complex', fc, '-map', '[v]', '-map', '0:a', '-c:v', 'libx264',
         '-qp', '0', '-preset', 'ultrafast', '-c:a', 'copy', SRC])


def shot_start(f): return max(s for s in SHOTS if s <= f)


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
REVEAL_END = L['out, frozen'][0] + (386 - 360) / FPS   # the lid is off and the pink scoop-able top shows (f386)
BITE = L['the bite'][0]

# ---- typed cards, no boxes; y is the card's top on the 1080x1920 frame, chosen per shot after the frame check
CARDS = [
    ('hook', 0.12, 2.9, 1300, True,       # hook C, approved by the owner: over the processor's black base
     [{'k': 'title', 't': 'بوظة بلا ماكينة'}, {'k': 'title', 't': 'من ٣ مكونات'}, {'k': 'caps', 't': 'ice cream, no machine, 3 things'}]),
    ('secret', L['the pour'][0], L['the pour'][1], 1180, True,   # the book's chef's note, on the smooth pour
     [{'k': 'line', 't': 'السر: جبنة قريش كاملة الدسم'}, {'k': 'italic', 't': 'full-fat, or it turns icy'}]),
    ('mix', L['the strawberries'][0], L['the fold'][1], 1250, True,   # book step 04, the mix-ins
     [{'k': 'line', 't': 'وزيد اللي بتحبه'}, {'k': 'italic', 't': 'add any mix-in you like'}]),
    ('freezer', L['the freezer'][0], L['the freezer'][1], 820, True,   # book step 05, on his black apron
     # «٣-٤» drew as «٤-٣» in the right-to-left line (first render), so the range is written out
     [{'k': 'line', 't': '٣ لـ ٤ ساعات بالفريزر'}, {'k': 'italic', 't': '3-4 hours in the freezer'}]),
    # nothing over the lid coming off (the reveal); the send line starts once the top shows
    ('send', REVEAL_END, BITE, 300, True,
     [{'k': 'line', 't': 'ابعتها للي ولاده'}, {'k': 'line', 't': 'بدهم بوظة كل يوم'}, {'k': 'italic', 't': 'send it to a parent of ice cream fans'}]),
    ('end', BITE, TOTAL, 230, True,       # the book and the follow ask over the bite: no static end card (y 300 touched his sunglasses)
     # «٠٨٣ •» read as two dots side by side: the number without its leading zero, no bullet
     [{'k': 'gold', 't': 'وصفة رقم ٨٣ من كتابي'}, {'k': 'line', 't': 'تابعني لوصفة بكرة'}]),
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
    # an L-cut tail only across a real cut; inside a ramped shot the sound runs on with no overlap
    cut = i and f0 != SEGS[i - 1][1]
    pre = PRE if cut and f0 - PRE * sp >= shot_start(f0) else 0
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
    s = int(round(off * SR)); mix[s:s + len(a)] += a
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
OUT = 'cottage-cheese-ice-cream-v2.mp4'
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[ao]',
     '-frames:v', str(round(TOTAL * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
     '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
     '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT])
for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
print('total', round(TOTAL, 3), 'mix', I, P, 'final', meas(OUT))
