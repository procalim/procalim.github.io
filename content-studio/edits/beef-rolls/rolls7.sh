# WITHDRAWN 29 Nov: the one curve turned the blacks grey (5 -> 45); the sweet potato, our best, is darker (mean 60). Do not post v7; keep the house look.
# v7, THE LIGHT (29 Nov): v4 exactly (hook, twelve cards n01-n12 from rolls3.sh, the eating shot, the sound), only the light,
# lifted shot by shot to the viral original's level by light.py. Tasting shot 52 -> 109 (the original 111). The owner:
# «معناها المشكلة بالإضاءة ... والمشكلة من لقطة الأكل إنها غير واضحة». Media 92e3985a-f63d-472a-8a15-93f128d110eb.
set -e
cd /home/user/next4
python3 light.py
E=(0 75 76 134 135 205 206 265 266 337 338 394 395 467 468 506 507 577 578 635 636 701 702 999)
FC="[0:v]null[c0]"; prev=c0
for i in $(seq 1 12); do s=${E[$(( (i-1)*2 ))]}; e=${E[$(( (i-1)*2+1 ))]}; FC="$FC;[$prev][$i:v]overlay=0:0:enable='between(n,$s,$e)'[c$i]"; prev=c$i; done
FC="$FC;[$prev]format=yuv420p[v]"
IN=""; for i in $(seq -w 1 12); do IN="$IN -i n$i.png"; done
ffmpeg -v error -y -i graded.mov $IN -filter_complex "$FC" -map "[v]" -map 0:a -c:v libx264 -crf 16 -preset medium -profile:v high -c:a pcm_s16le rpre7.mov
ffmpeg -v error -y -i rpre7.mov -c:v copy -af "volume=12dB,aresample=192000,alimiter=limit=0.80:attack=1:release=60:level=disabled,aresample=48000,aformat=channel_layouts=stereo" -c:a aac -b:a 192k -movflags +faststart beef-rolls-29s-v7-light.mp4
echo done
