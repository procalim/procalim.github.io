# «من كتابي», public post (2026-12-02): the potato salad, on the lines of recipe N° 132 (Smashed Potato Salad).
# The take: the owner's Magi 2 job d4c13960 (2 Dec, 10 s, 1080x1920, 25 fps, 25 credits), his hands and kitchen over
# a reference video (media b1b85acc). The owner: «الفيديو مرة نار زي ما هو، بس نضيف عليه كم من حركات، تايتل وعنوان وهوك
# على الشاشة بنفس الفكرة ... خلينا ننزله للعام».
# Same idea as the patties: a hook for the buyer (a host), the keyword card in the middle, the hidden thing (the
# dressing, built only in the last shot, the loop back to frame one) and save, send and the book number at the end.
# The topping is sausages wrapped in bacon: the book's own line is «بيكون بقري» (beef bacon), so the screen says
# «بقري حلال» while the sausages are on it.
# The cut is untouched (speed 1.0, every frame); only moves are added: an eased push or pull per shot and a punch-in
# on its hit, no shake. The sound is the take's own (flat, 6.5 dB of range) at -20 LUFS, plus the typing clicks.
# Usage (Higgsfield sandbox, /home/user/mg with take.mp4): python3 edit_salad_kitabi.py [cards]
import subprocess, re, wave, json, sys, numpy as np
FPS, SRC = 25, 'take.mp4'
# shots from scdet (2.16, 2.56, 2.96, 3.28, 3.76, 4.24, 5.28, 5.84, 6.32, 6.72, 7.68 s): (first, end, label, z0, z1, hit, punch)
SEGS = [
    (0, 54, 'the dressing, the add-ins', 1.00, 1.06, 13, 0.04),
    (54, 64, 'the potatoes in', 1.08, 1.02, 60, 0.03),
    (64, 74, 'the hot potatoes', 1.00, 1.05, None, 0),
    (74, 82, 'mixed', 1.02, 1.06, 79, 0.03),
    (82, 94, 'the scoop', 1.06, 1.00, 84, 0.03),
    (94, 106, 'the eggs in his hands', 1.00, 1.05, None, 0),
    (106, 132, 'plated', 1.00, 1.08, None, 0),
    (132, 146, 'the top', 1.02, 1.06, 136, 0.03),
    (146, 158, 'the sausages, close', 1.06, 1.00, None, 0),
    (158, 168, 'the platter', 1.00, 1.04, None, 0),
    (168, 192, 'served', 1.00, 1.05, None, 0),
    # the hidden thing: the last shot, the loop to frame one (second render: a push to 1.08 brought the yellow under the
    # end card's gold line, so a gentler push)
    (192, 250, 'the dressing built', 1.00, 1.03, 217, 0.02),
]


def run(c): subprocess.run(c, check=True)


def vchain(n, z0, z1, k, punch):
    z = f"{z0}+({z1}-{z0})*(1-cos(PI*on/{max(n - 1, 1)}))/2"
    if k is not None and punch:
        z += f"+{punch}*min(max(on-{k},0)/3,1)"
    return (f"scale=2160:3840:flags=lanczos,zoompan=z='{z}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps={FPS},"
            "setsar=1")


def meas(f):
    e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = e[e.rindex('Summary'):]
    return float(re.search(r'I:\s+(-?[\d.]+)', s).group(1)), float(re.search(r'Peak:\s+(-?[\d.]+)', s).group(1))


def wr(f, a, sr):
    w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()


L = {lab: (f0 / FPS, f1 / FPS) for f0, f1, lab, *_ in SEGS}
TOTAL = SEGS[-1][1] / FPS

CARDS = [
    # first render: at y 1320 the hook's last lines sat on the white crock (2.2-2.6 s); the top is dark marble and rim
    ('hook', 0.12, 2.9, 240, True,
     [{'k': 'title', 't': 'عندك عزيمة؟'}, {'k': 'title', 't': 'هاي السلطة'}, {'k': 'title', 't': 'بتخلص أول وحدة'},
      {'k': 'caps', 't': 'guests coming? this goes first'}]),
    # the owner: the keyword card in the middle
    ('keyword', L['the eggs in his hands'][0], L['the top'][1], 1300, True,
     [{'k': 'line', 't': 'اكتب «سلطة»'}, {'k': 'line', 't': 'وببعتلك الوصفة'}, {'k': 'italic', 't': 'type “salad” for the recipe'}]),
    ('halal', L['the sausages, close'][0], L['the platter'][1], 1300, True,
     [{'k': 'line', 't': 'البيكون والنقانق بقري حلال'}, {'k': 'italic', 't': 'beef bacon, beef sausages: halal'}]),
    ('secret', L['served'][0], L['served'][1], 1300, True,
     [{'k': 'line', 't': 'والسر… بالصلصة'}, {'k': 'italic', 't': 'the secret is the dressing'}]),
    # the owner: the call, the save and the send at the end
    # first render: the long gold line shrank and vanished into the yellow dressing; shorter, and on the dark rim
    # third render: in the take's last second the dressing fills the bowl to the rim, so the bottom turns yellow; the
    # top (dark marble, the rim) stays dark, as for the hook
    ('end', L['the dressing built'][0], TOTAL, 240, True,
     [{'k': 'gold', 't': 'على طريقة وصفة ١٣٢ بكتابي'}, {'k': 'line', 't': 'احفظها وابعتها'},
      {'k': 'line', 't': 'للي بتعزم كل جمعة'}]),
]
CPS = {k: max(26, int(np.ceil(sum(len(x['t']) for x in it) / (0.45 * (e - s))))) for k, s, e, y, sc, it in CARDS}
spec = {'fps': FPS, 'cards': [dict(key=k, frames=round((e - s) * FPS), y=y, scrim=sc, cps=CPS[k], items=it)
                              for k, s, e, y, sc, it in CARDS]}
json.dump(spec, open('typ.json', 'w'), ensure_ascii=False)
run(['node', '/home/user/ov/typed.mjs', 'typ.json', 'typ'])
if 'cards' in sys.argv:
    print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS]); sys.exit()

for i, (f0, f1, lab, z0, z1, hit, punch) in enumerate(SEGS):
    n = f1 - f0
    k = None if hit is None else hit - f0
    run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vf',
         f'trim=start_frame={f0}:end_frame={f1},setpts=PTS-STARTPTS,' + vchain(n, z0, z1, k, punch),
         '-an', '-c:v', 'libx264', '-qp', '0', '-preset', 'ultrafast', '-pix_fmt', 'yuv420p', '-frames:v', str(n), f'seg{i:02d}.mkv'])
open('vlist.txt', 'w').write(''.join(f"file 'seg{i:02d}.mkv'\n" for i in range(len(SEGS))))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-i', 'vlist.txt', '-c', 'copy', 'cut.mkv'])

SR = 48000
run(['ffmpeg', '-v', 'error', '-y', '-i', SRC, '-vn', '-af', f'aresample={SR},aformat=channel_layouts=mono,apad,atrim=end={TOTAL:.4f}',
     '-c:a', 'pcm_s16le', 'mix2.wav'])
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
OUT = 'potato-salad-132-kitabi.mp4'
run(['ffmpeg', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '[ao]',
     '-frames:v', str(round(TOTAL * FPS)), '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high',
     '-pix_fmt', 'yuv420p', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
     '-r', str(FPS), '-c:a', 'aac', '-b:a', '256k', '-movflags', '+faststart', OUT])
print('cards', [(c[0], round(c[1], 2), round(c[2], 2), CPS[c[0]]) for c in CARDS])
print('total', round(TOTAL, 3), 'mix', I, P, 'final', meas(OUT))
