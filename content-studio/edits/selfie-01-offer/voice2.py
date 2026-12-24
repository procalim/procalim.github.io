# Selfie 02 voice for Intone: pauses over 0.3 s cut to 0.2 s (no speed change), louder and clearer, -14 LUFS.
import subprocess, json
SIL = [(7.49829, 7.84044), (10.0748, 10.8538)]
START, END = 0.18, 30.24
segs, t = [], START
for s, e in SIL:
    segs.append((t, s + 0.10)); t = e - 0.10
segs.append((t, END))
fc = []
for i, (a, b) in enumerate(segs):
    fc.append(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={b-a-0.015:.3f}:d=0.015[a{i}]")
fc.append(''.join(f'[a{i}]' for i in range(len(segs))) + f'concat=n={len(segs)}:v=0:a=1[ac]')
fc.append("[ac]aresample=48000,highpass=f=80,afftdn=nr=10:nf=-55:tn=1,equalizer=f=120:t=o:w=1:g=1.5,equalizer=f=250:t=o:w=1:g=-2,"
          "equalizer=f=3500:t=o:w=1.2:g=3,deesser=i=0.4,acompressor=threshold=-22dB:ratio=3:attack=8:release=120:makeup=2,"
          "agate=threshold=0.0125:ratio=2:range=0.3:attack=5:release=250[a]")
run = lambda c: subprocess.run(c, check=True)
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'v2raw.wav', '-filter_complex', ';'.join(fc), '-map', '[a]', '-c:a', 'pcm_s16le', 'v2_pre.wav'])
m = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', 'v2_pre.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=8:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=8:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'v2_pre.wav', '-af', ln + ',aresample=48000', '-ac', '2', '-c:a', 'pcm_s16le', 'voice-02-clean.wav'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', 'voice-02-clean.wav', '-c:a', 'libmp3lame', '-b:a', '320k', 'voice-02-clean.mp3'])
print('segments', [(round(a, 2), round(b, 2)) for a, b in segs])
