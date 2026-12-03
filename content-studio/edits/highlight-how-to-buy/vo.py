# The «كيف تشتري» highlight with the owner's voice (3 Dec 2026). The owner: «إذا بتقدر تسرعه تظبط الفويسينج».
# One take (46.7 s, phone video, nothing on screen) -> cleaned (high-pass, light denoise, less mud, more presence,
# gentle compression), 1.12x without a pitch change, -16 LUFS / -1.5 dBTP, cut into the six parts at the quietest point
# near each sentence end (word times from faster-whisper small), pauses over 0.32 s shortened to 0.2 s, each part laid
# on its story image with a slow push-in.
import subprocess, wave, numpy as np
SR, TEMPO = 48000, 1.12
# part starts in the raw take (whisper): 0 «كتير منكم», 1 «أول شي», 2 «انزل شوي», 3 «اكتب إيميلك», 4 «وأول ما تدفع», 5 «وإذا الكتاب»
STARTS = [0.0, 5.00, 10.56, 18.00, 26.72, 37.38]
END = 45.62
def run(c): subprocess.run(c, check=True)
def rd(f):
    w = wave.open(f); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768; w.close(); return a
def wr(f, a):
    w = wave.open(f, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
CLEAN = ('highpass=f=80,afftdn=nf=-45,equalizer=f=300:t=q:w=1:g=-2,equalizer=f=3200:t=q:w=1.2:g=2.5,'
         'acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=2,'
         f'atempo={TEMPO},loudnorm=I=-16:TP=-1.5:LRA=7,aresample={SR}')
run(['ffmpeg', '-v', 'error', '-y', '-i', 'vo.mp3', '-ac', '1', '-af', CLEAN, '-c:a', 'pcm_s16le', 'clean.wav'])
a = rd('clean.wav')
hop = int(0.02 * SR)
env = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) + 1e-9 for i in range(0, len(a) - hop, hop)])
db = 20 * np.log10(env)
def quietest(t, span=0.35):
    i0, i1 = max(0, int((t - span) / 0.02)), min(len(db) - 1, int((t + span) / 0.02))
    return (i0 + int(np.argmin(db[i0:i1]))) * 0.02
# first render: the ±0.35 s search took the «ب» closure of «بس» (4.26 s) for the gap; «بس» and «أول» run together,
# their real gap is the dip at 4.54 s (checked on the 40 ms profile)
OVERRIDE = {1: 4.54}
cuts = [0.0] + [OVERRIDE.get(k, quietest(s / TEMPO)) for k, s in enumerate(STARTS) if k] + [min(len(a) / SR, END / TEMPO + 0.25)]
floor = np.percentile(db, 10) + 9
parts = []
for k in range(6):
    seg = a[int(cuts[k] * SR):int(cuts[k + 1] * SR)]
    # shorten pauses: quiet runs over 0.32 s keep 0.2 s
    e = 20 * np.log10(np.array([np.sqrt(np.mean(seg[i:i + hop] ** 2)) + 1e-9 for i in range(0, len(seg) - hop, hop)]))
    q = e < floor; out = []; i = 0
    while i < len(q):
        j = i
        while j < len(q) and q[j] == q[i]: j += 1
        chunk = seg[i * hop:j * hop]
        if q[i]:
            lead = i == 0; tail = j == len(q)
            keep = 0.12 if lead else (0.0 if tail else (0.2 if (j - i) * 0.02 > 0.32 else len(chunk) / SR))
            chunk = chunk[:int(keep * SR)] if not lead else chunk[-int(keep * SR):]
        out.append(chunk); i = j
    seg = np.concatenate(out + [seg[len(q) * hop:]])
    f = int(0.02 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    seg = np.concatenate([seg, np.zeros(int(0.45 * SR), np.float32)])
    wr(f'part{k}.wav', seg); parts.append(len(seg) / SR)
print('cuts', [round(c, 2) for c in cuts]); print('parts', [round(p, 2) for p in parts], 'total', round(sum(parts), 2))
for k, d in enumerate(parts):
    n = int(round(d * 30))
    run(['ffmpeg', '-v', 'error', '-y', '-loop', '1', '-framerate', '30', '-i', f'/home/user/buy/story-h{k}.jpg', '-i', f'part{k}.wav',
         '-vf', f"scale=2160:3840,zoompan=z='1+0.03*on/{n}':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1080x1920:fps=30,format=yuv420p",
         '-frames:v', str(n), '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
         '-shortest', '-movflags', '+faststart', f'buy-story-{k}.mp4'])
open('list.txt', 'w').write(''.join(f"file 'buy-story-{k}.mp4'\n" for k in range(6)))
run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', 'list.txt', '-c', 'copy', 'buy-highlight-all.mp4'])
