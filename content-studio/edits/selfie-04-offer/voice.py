# Selfie 04 (his own take of script v6, 25 Dec): a strong voice fix before Genjutsu, the picture untouched.
# Measured on the raw take: -39.3 LUFS, speech RMS -40 to -50 dB over a -58 to -61 dB rooftop floor (10-15 dB), the voice
# dull (2-4 kHz only 10 dB over the noise, nothing above 4 kHz), the last line about 12 dB louder than the rest.
# Chain: 85 Hz high-pass and 9 kHz low-pass; spectral noise reduction learnt from the silent start (0.10-0.55 s);
# mud cut at 250 Hz, presence at 2.5 kHz, air shelf at 4 kHz; de-esser; dynamic leveling (the loud last line evened
# with the rest); compressor; a soft gate between words; -14 LUFS, true peak -1.5 dB. Video stream copied as it is.
# Then +1.4 dB (alimiter at -1.5 dBFS) for -14 LUFS: the gate had left it at -15.4.
# Final (v3): media 1f479991 (selfie-04-voice-fixed-v3.mp4), -14.0 LUFS, peak -3.1 dB, speech-to-gaps 33 dB (raw 16, v1 39
# with lost consonants, v2 22). large-v3 hears every line, as on the raw take («لا تشتري», «عن جد», «بالفرن» now right).
# Usage: python3 voice.py <raw.mp4> <workdir>
import subprocess, json, sys, wave
import numpy as np, noisereduce as nr
src, wd = sys.argv[1], sys.argv[2]
run = lambda c: subprocess.run(c, check=True)
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', src, '-vn', '-ac', '1', '-ar', '48000', '-af', 'highpass=f=85,lowpass=f=9000', '-c:a', 'pcm_s16le', f'{wd}/a_hp.wav'])
w = wave.open(f'{wd}/a_hp.wav'); sr = w.getframerate()
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
noise = x[int(0.10 * sr):int(0.55 * sr)]
# v3: one stationary pass at 0.85; leveling capped at 16 dB (m=6: v2's m=20 lifted the gaps to -36 dB); gate fast
# (1 ms) so the consonants pass, 14 dB deep. v2: one stationary pass at 0.8 (v1's 0.9 plus a second pass ate the soft «ف» and «ك»: large-v3 heard «خلافل», «تايبي»)
y = nr.reduce_noise(y=x, sr=sr, y_noise=noise, stationary=True, prop_decrease=0.85, n_fft=2048, freq_mask_smooth_hz=200, time_mask_smooth_ms=40)
y = (np.clip(y, -1, 1) * 32767).astype(np.int16)
o = wave.open(f'{wd}/a_nr.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes(y.tobytes()); o.close()
chain = ("equalizer=f=250:t=o:w=1:g=-3,equalizer=f=2500:t=o:w=1.5:g=5,highshelf=f=4000:g=6,deesser=i=0.35,"
         "dynaudnorm=f=150:g=9:p=0.9:m=6:s=12,acompressor=threshold=-20dB:ratio=3:attack=6:release=120:makeup=1,"
         "agate=threshold=0.015:ratio=2:range=0.2:attack=1:release=220")
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{wd}/a_nr.wav', '-af', chain, '-c:a', 'pcm_s16le', f'{wd}/a_pre.wav'])
m = subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-i', f'{wd}/a_pre.wav', '-af', 'loudnorm=I=-14:TP=-1.5:LRA=7:print_format=json', '-f', 'null', '-'], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}') + 1])
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=7:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{wd}/a_pre.wav', '-af', ln + ',aresample=48000', '-ac', '2', '-c:a', 'pcm_s16le', f'{wd}/voice-clean-v3.wav'])
run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', src, '-i', f'{wd}/voice-clean-v3.wav', '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy',
     '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', f'{wd}/selfie-04-voice-fixed-v3.mp4'])
print('done')
