# Selfie 03 voice (the reverse-hook script, 17.2 s): repair the clipped peaks, light clean, -14 LUFS, TP -1.5. No cuts, no speed change.
import subprocess, json
run = lambda c: subprocess.run(c, check=True)
pre = ("aresample=48000,adeclip=window=55:overlap=75:threshold=8,highpass=f=80,afftdn=nr=6:nf=-45:tn=1,"
       "equalizer=f=250:t=o:w=1:g=-1.5,equalizer=f=3500:t=o:w=1.2:g=1.5,deesser=i=0.3")
run(['ffmpeg','-nostdin','-v','error','-y','-i','v3raw.wav','-af',pre,'-c:a','pcm_s16le','v3_pre.wav'])
m = subprocess.run(['ffmpeg','-nostdin','-hide_banner','-i','v3_pre.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=8:print_format=json','-f','null','-'],capture_output=True,text=True).stderr
j = json.loads(m[m.rindex('{'):m.rindex('}')+1])
ln = (f"loudnorm=I=-14:TP=-1.5:LRA=8:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true")
run(['ffmpeg','-nostdin','-v','error','-y','-i','v3_pre.wav','-af',ln+',aresample=48000','-ac','2','-c:a','pcm_s16le','voice-03-clean.wav'])
run(['ffmpeg','-nostdin','-v','error','-y','-i','voice-03-clean.wav','-c:a','libmp3lame','-b:a','320k','voice-03-clean.mp3'])
