# Buldak Honey-Glazed Chicken Tenders, on the lines of N° 76 (the crispy tenders) with a buldak glaze; THE CRINKLE SYSTEM
# (2026-12-05). The take: the owner's Magi 2 job affbc8a0 (29 Nov, 15.12 s, 1080x1920, 25 fps; his gloved hands and kitchen
# over a reference), never posted; retimed to 24 fps (raw24.mp4, frames dropped, time kept). The owner, 5 Dec: «في فيديو
# تشيكن تندر. جربوا واعملوا».
# The take opens on the finished plate (0-5 s); THE SYSTEM ends on it: the flour pressed on (frame one: the crinkle camera,
# the shaggy white coat, not raw pink meat), the fry, the golden lift, the glaze, a tender through it, then the pull-apart
# and the dip as the end.
# Usage (Higgsfield sandbox, /home/user/ct with raw24.mp4 and crinkle.mp4 = 9529bac4): python3 edit_tenders_kitabi.py
import subprocess, re, wave, json, sys, numpy as np
FPS, SRC, SIG, SIG_LEN = 24, 'raw24.mp4', 'crinkle.mp4', 3.0
TAKE_CUTS = [0, 66, 130, 170, 197, 203, 225, 269, 292, 337]
# (first, end, speed, label, zoom start, zoom end, hit or None, punch)
SEGS = [
    (148, 223, 75 / 72, 'the flour pressed on, the fry, the golden lift', 1.00, 1.05, None, 0),   # 3.0 s, the signature
    (229, 293, 1.1, 'the glaze: butter, honey, buldak', 1.00, 1.05, None, 0),
    (294, 312, 1.0, 'a tender through the glaze', 1.04, 1.00, None, 0),
    (24, 86, 1.0, 'the pull-apart', 1.00, 1.06, None, 0),          # the inside opens at about 8.2 s: the reveal, last quarter
    (86, 120, 1.0, 'the dip', 1.00, 1.04, None, 0),                # the end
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
    ('hook', 0.0, L['the flour pressed on, the fry, the golden lift'][1], 1300, True,
     [{'k': 'title', 't': 'التغليف الخفيف'}, {'k': 'title', 't': 'هو الغلطة'}, {'k': 'italic', 't': 'a thin coat is the mistake'}]),
    ('right', L['the glaze: butter, honey, buldak'][0], L['the glaze: butter, honey, buldak'][1], 1300, True,
     [{'k': 'line', 't': 'زبدة وعسل وصلصة بولداك'}, {'k': 'italic', 't': 'butter, honey and buldak sauce'}]),
    ('keyword', L['a tender through the glaze'][0], L['the pull-apart'][0] + 1.0, 1300, True,
     [{'k': 'line', 't': 'اكتب «تندر»'}, {'k': 'line', 't': 'وببعتلك الوصفة'}, {'k': 'italic', 't': 'type “tenders” for the recipe'}]),
    ('end', L['the pull-apart'][0] + 1.0, TOTAL, 200, True,
     [{'k': 'line', 't': 'بتغلّفها خفيف؟'}, {'k': 'line', 't': 'احفظها وابعتها لأكتر واحد بحب المقرمش'},
      {'k': 'gold', 't': 'على طريقة وصفة ٧٦ من كتابي'}]),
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
# the sound: the take's own for every shot after the first (a 50-105 Hz hum under the whole take, cut at 120 Hz); the
# crinkle signature for 0-3.0 s
pieces = []
for i, (f0, f1, sp, lab, *_) in enumerate(SEGS):
    if i == 0: continue
    d = round((f1 - f0) / sp) / FPS
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vn', '-af',
         f'atrim={f0 / FPS:.5f}:{f1 / FPS:.5f},asetpts=PTS-STARTPTS,highpass=f=120,aresample={SR},aformat=channel_layouts=mono,apad,atrim=end={d:.5f}',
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
# The tray hit (1.506 s into the signature) lands on the cut to the golden tenders on the spider (take frame 192); the
# hand sound runs under the flour and the fry before it, and again after the hit's tail to the end of the gate.
HIT_SIG, XF = 1.506, 0.025
HIT_OUT = round((192 - SEGS[0][0]) / SEGS[0][2]) / FPS
sig = np.zeros(int((SIG_LEN + 0.12) * SR), np.float32)
tail_end = HIT_OUT - 0.20 + 1.15
# first render: the first piece ran to 1.575 s of the signature and carried the crinkle's own tray hit at 1.506 s (heard
# 0.25 s before the golden cut); the hand sound is only the signature's first 1.20 s, so it is repeated from 0.12 s
for a, b, at in [(0.0, 1.20, 0.0), (0.12, 0.12 + HIT_OUT - 0.20 - 1.18 + XF, 1.18),
                 (HIT_SIG - 0.20, HIT_SIG + 0.95, HIT_OUT - 0.20),
                 (0.15, 0.15 + SIG_LEN + 0.12 - tail_end + XF, tail_end - XF)]:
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
OUT = 'buldak-tenders-76-kitabi.mp4'
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[ao]',
     '-frames:v', str(round(TOTAL * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
     '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
     '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT])
for s, e, lab in labels: print(f'{s:6.2f}-{e:6.2f}  {lab}')
print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
print('hit out', HIT_OUT)
print('total', round(TOTAL, 3), 'mix', I, P, 'final', meas(OUT))
