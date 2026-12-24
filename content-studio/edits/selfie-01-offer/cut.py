# Selfie 01: trim the long pauses to ~0.13 s, speed 1.15x (pitch kept), clean the voice, loudness -14 LUFS, 1080x1920.
import subprocess, json, sys
F = sys.argv[1]; SP = float(sys.argv[2]) if len(sys.argv) > 2 else 1.15
raw = [tuple(map(float, l.split())) for l in open('sil.txt') if l.strip()]
sil = [raw[0]]
for s_, e_ in raw[1:]:  # merge silences split by a click or breath shorter than 0.1 s
    if s_ - sil[-1][1] < 0.1: sil[-1] = (sil[-1][0], e_)
    else: sil.append((s_, e_))
segs, t = [], sil[0][1] - 0.06
for s, e in sil[1:]:
    if e - s < 0.2: continue
    segs.append((t, s + 0.07)); t = e - 0.06
segs[-1] = (segs[-1][0], sil[-1][0] + 0.10) if segs[-1][1] < sil[-1][0] else segs[-1]
if segs[-1][1] < sil[-1][0]: segs.append((t, sil[-1][0] + 0.10))
fc, n = [], len(segs)
for i, (a, b) in enumerate(segs):
    fc.append(f"[0:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS[v{i}]")
    fc.append(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.012,afade=t=out:st={b-a-0.012:.3f}:d=0.012[a{i}]")
fc.append(''.join(f'[v{i}][a{i}]' for i in range(n)) + f'concat=n={n}:v=1:a=1[vc][ac]')
fc.append(f"[vc]setpts=PTS/{SP},fps=30,scale=1080:1920:flags=lanczos,hqdn3d=1.2:1.2:4:4,unsharp=5:5:0.55:5:5:0.0,setsar=1[v]")
voice = (f"atempo={SP},aresample=48000,highpass=f=80,afftdn=nr=10:nf=-50:tn=1,equalizer=f=250:t=o:w=1:g=-2,"
         "equalizer=f=3500:t=o:w=1.2:g=2.5,deesser=i=0.4,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=2,"
         "agate=threshold=0.0125:ratio=2:range=0.3:attack=5:release=250")  # breaths and room sounds in the gaps down ~10 dB
fc.append(f"[ac]{voice}[a]")
run = lambda c: subprocess.run(c, check=True)
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', F, '-filter_complex', ';'.join(fc), '-map', '[v]', '-c:v', 'libx264', '-crf', '15',
     '-preset', 'slow', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-an', 'v.mp4', '-map', '[a]', '-c:a', 'pcm_s16le', 'a_pre.wav'])
m = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', 'a_pre.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=8:print_format=json', '-f', 'null', '-'],
                   capture_output=True, text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=8:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'a_pre.wav', '-af', ln + ',aresample=48000', '-c:a', 'pcm_s16le', 'a.wav'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'v.mp4', '-i', 'a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k',
     '-ar', '48000', '-shortest', '-movflags', '+faststart', 'selfie-01.mp4'])
print('segments', n, [(round(a, 2), round(b, 2)) for a, b in segs])
