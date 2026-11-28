# Accordion Sweet Potatoes, THE LOCK version (28 Nov). The owner: «شوف نوع هوك تاكست من البنك ... او بالعالم كله بمسك
# المشاهد من اول ثانية للثانية الاخيرة ... فيديو 7.5 ثواني لازم نسبة الاكمال تكون فيه من 60 ل 70%».
# The same picture and sound as flat.sh (the audio copied from accordion-flat.mp4); only the cards change. One loop opened
# in the first second and closed only by the last: the crunch. Every card after it points at the same end.
#   0.00-1.92  «لما خالتك تسمع القرمشة بالآخر 😳🔊» / "Wait till your aunt hears the crunch 😳🔊"   (the proven
#              person's shape, now carrying the loop: a named payoff, "at the end")
#   1.92-3.79  «السر كله بعودين صيني 🥢»   (value on the chopsticks; the loop stays open)
#   3.79-6.37  «ارفع الصوت… ٣ 🔊» → «٢» → «١» (0.86 s each, a countdown to the knife: leaving at 2 is hard)
#   6.38-7.54  the crunch, «احفظها وابعتها للي بيحب البطاطا 🍠» at y 300; the last frame loops to the first
# Media 9594060e-1c74-4405-9599-9654fb1207d0.
set -e
cd /home/user/acc
B=/home/user/mc1/biline.mjs
node $B hL.png "لما خالتك تسمع القرمشة بالآخر 😳🔊" "Wait till your aunt hears the crunch 😳🔊" 960 54 44
node $B c3.png "ارفع الصوت… ٣ 🔊" "Volume up… 3 🔊"
node $B c2.png "ارفع الصوت… ٢ 🔊" "Volume up… 2 🔊"
node $B c1.png "ارفع الصوت… ١ 🔊" "Volume up… 1 🔊"
ffmpeg -v error -y -i g.mp4 -i hL.png -i r1.png -i c3.png -i c2.png -i c1.png -i sv.png -i accordion-flat.mp4 -filter_complex \
"[0:v]split=4[a][b][c][d];[a]trim=start_frame=20:end_frame=50,setpts=PTS-STARTPTS[s1];[b]trim=start_frame=84:end_frame=126,setpts=PTS-STARTPTS[s2];[c]trim=start_frame=134:end_frame=215,setpts=PTS-STARTPTS[s3];[d]trim=start_frame=261:end_frame=289,setpts=PTS-STARTPTS[s4];[s1][s2][s3][s4]concat=n=4:v=1:a=0[cv];\
[cv][1:v]overlay=0:0:enable='lt(n,46)'[o1];[o1][2:v]overlay=0:0:enable='between(n,46,90)'[o2];[o2][3:v]overlay=0:0:enable='between(n,91,111)'[o3];[o3][4:v]overlay=0:0:enable='between(n,112,131)'[o4];[o4][5:v]overlay=0:0:enable='between(n,132,152)'[o5];[o5][6:v]overlay=0:0:enable='gte(n,153)',format=yuv420p[v]" \
-map "[v]" -map 7:a -c:v libx264 -crf 16 -preset slow -profile:v high -r 24 -c:a copy -movflags +faststart accordion-loop.mp4
