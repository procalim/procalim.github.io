# Chicken-Crust Grid Pizza N° 377, THE CRINKLE SYSTEM (2026-12-03). The take: job 49622891 (Seedance 2.5, 14.05 s,
# 720x1280, 24 fps), the oven shots with the crinkle's peaks (66-130) cut, as on 13 Nov (the owner: «كل اشي صح ما عدا
# الفرن»). The owner, 3 Dec: «نشتغل نفس كاميرا الكرينكل ونفس أول 3 ثواني بنفس صوت الكرينكل، صوت الخرخشة ... حافظ إنه كل
# أول 3 ثواني نفس الصوت ونفس السيستم»; «اسحب الصوت الأصلي من تاع الكرينكل».
# The signature: 3.0 s of the original Crinkle Cake take (job 9529bac4, 1 Oct, the account's 537K reel) from the cut where
# his hand goes into the tray (frame 29, 1.208 s), as the reel on the page began, under every reel's first 3 s.
# The system (system-30-days.md): the top-down press at frame one, the hook whole from frame one, the proof and the
# right way, the keyword card in the middle, nothing finished before the last quarter, the payoff (the cheese pull) is
# the end, the end card on it.
# Usage (Higgsfield sandbox, /home/user/pz with raw.mp4 = the take, crinkle.mp4 = 9529bac4): python3 edit_pizza_kitabi.py
import subprocess, re, wave, json, sys, numpy as np
FPS, SRC, SIG, SIG_LEN = 24, 'raw.mp4', 'crinkle.mp4', 3.0
TAKE_CUTS = [0, 66, 130, 170, 197, 203, 225, 269, 292, 337]
# (first, end, speed, label, zoom start, zoom end, hit or None, punch)
SEGS = [
    (0, 66, 66 / 72, 'the crust pressed, the crinkle camera', 1.00, 1.05, None, 0),   # 3.0 s exactly, the signature under it
    (130, 170, 1.0, 'the fingertip on the dry crust', 1.00, 1.05, 140, 0.03),
    (170, 197, 1.0, 'the passata pour', 1.00, 1.06, None, 0),
    (203, 225, 1.0, 'the spoon spreads it', 1.04, 1.00, None, 0),
    (225, 269, 1.0, 'one topping a square, the cheese', 1.00, 1.06, None, 0),
    (269, 292, 1.0, 'the oven glass, the cheese bubbling', 1.00, 1.08, None, 0),   # the last quarter begins
    (292, 337, 1.0, 'the knife, the cheese pull', 1.00, 1.05, 300, 0.03),          # the payoff is the end
]
def run(c): subprocess.run(c, check=True)
def vchain(n, z0, z1, k, punch):
    z = f"{z0}+({z1}-{z0})*(1-cos(PI*on/{max(n - 1, 1)}))/2"
    if k is not None and 0 <= k < n and punch: z += f"+{punch}*min(max(on-{k},0)/3,1)"
    return (f"scale=2160:3840:flags=lanczos,zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps={FPS},"
            "setsar=1")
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
CARDS = [
    ('hook', 0.0, L['the crust pressed, the crinkle camera'][1], 1300, True,
     [{'k': 'title', 't': 'الصلصة عالقاعدة النيّة'}, {'k': 'title', 't': 'هي الغلطة'}, {'k': 'italic', 't': 'sauce on a raw crust is the mistake'}]),
    ('proof', L['the fingertip on the dry crust'][0], L['the fingertip on the dry crust'][1], 1300, True,
     [{'k': 'line', 't': 'لسا ولا نقطة صلصة'}, {'k': 'italic', 't': 'still not a drop of sauce'}]),
    ('right', L['the passata pour'][0], L['the passata pour'][1], 1300, True,
     [{'k': 'line', 't': 'هون بتنزل… بعد الفرن'}, {'k': 'italic', 't': 'here it goes, after the bake'}]),
    ('keyword', L['the spoon spreads it'][0], L['one topping a square, the cheese'][1], 1300, True,
     [{'k': 'line', 't': 'اكتب «بيتزا»'}, {'k': 'line', 't': 'وببعتلك الوصفة'}, {'k': 'italic', 't': 'type “pizza” for the recipe'}]),
    # first render: at y 1300 the card covered the cheese pull, the payoff; the top of both last shots is dark (second:
    # at y 300 the rising square touched the gold line in the last 0.5 s)
    ('end', L['the oven glass, the cheese bubbling'][0], TOTAL, 200, True,
     [{'k': 'line', 't': 'بتحط الصلصة عالقاعدة النيّة؟'}, {'k': 'line', 't': 'احفظها وابعتها لرفيقتك بالجيم'},
      {'k': 'gold', 't': 'وصفة رقم ٣٧٧ من كتابي'}]),
]
GLOW = {'hook': (1435, 600, 240, 0.55), 'end': (320, 620, 240, 0.35)}
CPS = {k: max(26, int(np.ceil(sum(len(x['t']) for x in it) / (0.45 * (e - s))))) for k, s, e, y, sc, it in CARDS}
CPS['hook'] = 999   # whole from frame one
spec = {'fps': FPS, 'cards': [dict(key=k, frames=round((e - s) * FPS), y=y, scrim=sc, cps=CPS[k], items=it)
                              for k, s, e, y, sc, it in CARDS]}
json.dump(spec, open('typ.json', 'w'), ensure_ascii=False)
run(['node', '/home/user/ov/typed.mjs', 'typ.json', 'typ'])
if 'cards' in sys.argv:
    for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
    sys.exit()
SR = 48000
for i, (f0, f1, sp, lab, z0, z1, hit, punch) in enumerate(SEGS):
    n = round((f1 - f0) / sp); k = None if hit is None else round((hit - f0) / sp)
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf',
         f'trim=start_frame={f0}:end_frame={f1},setpts=(PTS-STARTPTS)/{sp},fps={FPS},trim=end_frame={n},setpts=PTS-STARTPTS,'
         + vchain(n, z0, z1, k, punch), '-an', '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p',
         '-frames:v', str(n), f'seg{i:02d}.mkv'])
open('vlist.txt', 'w').write(''.join(f"file 'seg{i:02d}.mkv'\n" for i in range(len(SEGS))))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', 'vlist.txt', '-c', 'copy', 'cut.mkv'])
# the sound: the take's own for every shot after the first; the crinkle signature for 0-3.0 s
pieces = []
for i, (f0, f1, sp, lab, *_) in enumerate(SEGS):
    if i == 0: continue
    d = round((f1 - f0) / sp) / FPS
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vn', '-af',
         f'atrim={f0 / FPS:.5f}:{f1 / FPS:.5f},asetpts=PTS-STARTPTS,aresample={SR},aformat=channel_layouts=mono,apad,atrim=end={d:.5f}',
         '-c:a', 'pcm_s16le', f'seg{i:02d}.wav'])
    pieces.append((labels[i][0], rd(f'seg{i:02d}.wav')))
mix = np.zeros(int(TOTAL * SR) + SR, np.float32)
for off, a in pieces:
    a = a.copy(); f = int(0.006 * SR); a[:f] *= np.linspace(0, 1, f); a[-f:] *= np.linspace(1, 0, f)
    s = int(round(off * SR)); mix[s:s + len(a)] += a[:len(mix) - s]
# the owner on v2 and v3: «الصوت بأول نص ثانية مش مظبوط، في بطيء أو فيه هيك زي لسس», «يا رجل نفس المشكلة», then: «ابدأ
# بصوت الكرنكل الأصلي من بداية وضع اليد ... سيبك من الثواني الأولى، هاي ما نزلت أصلا على الفيديو الأصلي اللي بالصفحة».
# The take's first 1.2 s (his face, the sheet crumpled in his hands) was never on the page. The signature now starts at
# the cut to the hand in the tray (frame 29), and plays as it is: no lift, no EQ, no duck.
SIG_IN = 29 / FPS
run(['ffmpeg', '-v', 'error', '-y', '-i', SIG, '-vn', '-af', f'atrim={SIG_IN:.5f}:{SIG_IN + SIG_LEN + 0.12:.5f},asetpts=PTS-STARTPTS,'
     f'aresample={SR},aformat=channel_layouts=mono', '-c:a', 'pcm_s16le', 'sig.wav'])
sig_raw = rd('sig.wav')
# the owner on v4: «صوت صحيح، بس ضربة الصينية تسبق ضربة الصينية بالفيديو تاع البيتزا». The crinkle's tray hit (the tray
# onto the oven rack, 1.506 s into the signature) came 1.08 s before the pizza tray lands (output frame 62, 2.583 s).
# A re-cut of the same sound, nothing new: the hand in the phyllo 0-1.20 s, the same hand sound again (0.12-1.33) under
# the rest of the press, then the tray hit with its tail placed so its onset lands on frame 62. The oven door (2.63 s)
# drops out under the move.
HIT_SIG, HIT_OUT, XF = 1.506, 62 / FPS, 0.025
sig = np.zeros(int((SIG_LEN + 0.12) * SR), np.float32)
for a, b, at in [(0.0, 1.20, 0.0), (0.12, 1.33, 1.18), (HIT_SIG - 0.20, HIT_SIG + 0.92, HIT_OUT - 0.20)]:
    pc = sig_raw[int(a * SR):int(b * SR)].copy(); x = int(XF * SR)
    if at > 0: pc[:x] *= np.linspace(0, 1, x)
    pc[-x:] *= np.linspace(1, 0, x)
    s0 = int(round(at * SR)); n = min(len(pc), len(sig) - s0); sig[s0:s0 + n] += pc[:n]
body = mix[int(SIG_LEN * SR):int(TOTAL * SR)]
rms = lambda x: float(np.sqrt(np.mean(x ** 2)) + 1e-9)
sig = sig * (rms(body) / rms(sig[:int(SIG_LEN * SR)])) * 10 ** (2 / 20)   # the signature 2 dB over the body
fo = int(0.12 * SR); sig[-fo:] *= np.linspace(1, 0, fo)                     # crossfades into the fingertip shot
f0 = int(0.004 * SR); sig[:f0] *= np.linspace(0, 1, f0)   # no click on frame one
fi = int(0.12 * SR); mix[int(SIG_LEN * SR):int(SIG_LEN * SR) + fi] *= np.linspace(0, 1, fi)
mix[:len(sig)] += sig
wr('mix2.wav', np.clip(mix[:int(TOTAL * SR)], -1, 1), SR)
rng = np.random.default_rng(7)
clicks = np.zeros(int(TOTAL * SR) + SR, np.float32)
tt = np.arange(int(0.035 * SR)) / SR
for k, s, e, y, sc, it in CARDS:
    if k == 'hook': continue
    for fr in sorted(set(json.load(open(f'typ/{k}/events.json')))):
        n0 = rng.normal(0, 1, len(tt)).astype(np.float32)
        c = np.diff(n0, prepend=0) * np.exp(-tt / 0.0025) + np.sin(2 * np.pi * rng.uniform(900, 1300) * tt) * np.exp(-tt / 0.006) * 0.6
        c = c / np.abs(c).max() * 10 ** ((-24 + rng.uniform(-3, 3)) / 20)
        p = int((s + fr / FPS) * SR); clicks[p:p + len(c)] += c
wr('clicks.wav', clicks[:int(TOTAL * SR)], SR)
I, P = meas('mix2.wav'); g = -20.0 - I
LIM = 'aresample=192000,alimiter=limit=0.89:attack=1:release=40:level=disabled,aresample=48000'
ins = ['-i', 'cut.mkv']; fc = ['[0:v]setsar=1,format=yuv420p[b0]']; last = 'b0'
from PIL import Image
for k, (key, s, e, y, sc, it) in enumerate(CARDS):
    ci = ins.count('-i'); ins += ['-framerate', str(FPS), '-i', f'typ/{key}/f%03d.png']
    fc.append(f"[{ci}:v]format=rgba,setpts=PTS-STARTPTS+{s:.4f}/TB[c{k}]")
    if key in GLOW:
        cy, rx, ry, a = GLOW[key]
        yy, xx = np.mgrid[0:1920, 0:1080]
        al = (a * np.clip(1 - (((xx - 540) / rx) ** 2 + ((yy - cy) / ry) ** 2), 0, 1) ** 1.5 * 255).astype(np.uint8)
        gl = np.zeros((1920, 1080, 4), np.uint8); gl[..., 3] = al; Image.fromarray(gl, 'RGBA').save(f'glow_{key}.png')
        gi = ins.count('-i'); ins += ['-loop', '1', '-framerate', str(FPS), '-t', f'{TOTAL:.4f}', '-i', f'glow_{key}.png']
        fin = f"fade=t=in:st={s:.4f}:d=0.25:alpha=1," if s > 0 else ''
        fc.append(f"[{gi}:v]format=rgba,{fin}fade=t=out:st={e - 0.25:.4f}:d=0.25:alpha=1[g{k}]")
        fc.append(f"[{last}][g{k}]overlay=0:0:eof_action=pass[q{k}]"); last = f'q{k}'
    fc.append(f"[{last}][c{k}]overlay=0:0:eof_action=pass[o{k}]"); last = f'o{k}'
fc.append(f'[{last}]format=yuv420p[v]')
na = ins.count('-i')
fc.append(f'[{na}:a]volume={g:.2f}dB[sh]'); fc.append(f'[{na + 1}:a]volume={g - 3:.2f}dB[ck]')
fc.append('[sh][ck]amix=inputs=2:normalize=0:duration=first,' + LIM + ',pan=stereo|c0=c0|c1=c0[ao]')
ins += ['-i', 'mix2.wav', '-i', 'clicks.wav']
OUT = 'grid-pizza-377-kitabi.mp4'
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[ao]',
     '-frames:v', str(round(TOTAL * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
     '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
     '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT])
for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
print('total', round(TOTAL, 3), 'mix', I, P, 'final', meas(OUT))
