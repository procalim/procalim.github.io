# Accordion Sweet Potatoes, THE LOCK with a science promise (28 Nov). The owner: «طبق فكرة الأكوردان واعمل وعد للفيديو
# للهوك بالفيديو عشان الشخص يظل مكمل للآخر». The flat cut's picture and sound; the cards (research/hook-bank.md, SCIENCE
# HOOKS): the question on frame one, the answer only on the payoff.
#   0.00-1.92  «بالفرن أحلى من المايكرويف… ليش؟ 🍠» / "Why is it sweeter from the oven? 🍠"
#   1.92-3.79  «السر كله بعودين صيني 🥢»
#   3.79-6.37  «الجواب بعد… ٣» → «٢» → «١»
#   6.38-7.54  «الفرن البطيء = سكر أكثر 🍠 احفظها وابعتها» / "Slow oven = more sugar 🍠 Save & send" at y 300
# The fact: sweet potato's starch-to-sugar enzyme works in the warm range on the way up; a slow oven keeps it there
# longer, a microwave rushes past it. Media d101cfc0-634a-4133-9d31-b73622fbec62.
set -e
cd /home/user/acc
B=/home/user/mc1/biline.mjs
node $B sA.png "بالفرن أحلى من المايكرويف… ليش؟ 🍠" "Why is it sweeter from the oven? 🍠"
node $B j3.png "الجواب بعد… ٣" "The answer in… 3"
node $B j2.png "الجواب بعد… ٢" "The answer in… 2"
node $B j1.png "الجواب بعد… ١" "The answer in… 1"
node $B aS.png "الفرن البطيء = سكر أكثر 🍠 احفظها وابعتها" "Slow oven = more sugar 🍠 Save & send" 300 48 42
ffmpeg -v error -y -i g.mp4 -i sA.png -i r1.png -i j3.png -i j2.png -i j1.png -i aS.png -i accordion-flat.mp4 -filter_complex \
"[0:v]split=4[a][b][c][d];[a]trim=start_frame=20:end_frame=50,setpts=PTS-STARTPTS[s1];[b]trim=start_frame=84:end_frame=126,setpts=PTS-STARTPTS[s2];[c]trim=start_frame=134:end_frame=215,setpts=PTS-STARTPTS[s3];[d]trim=start_frame=261:end_frame=289,setpts=PTS-STARTPTS[s4];[s1][s2][s3][s4]concat=n=4:v=1:a=0[cv];\
[cv][1:v]overlay=0:0:enable='lt(n,46)'[o1];[o1][2:v]overlay=0:0:enable='between(n,46,90)'[o2];[o2][3:v]overlay=0:0:enable='between(n,91,111)'[o3];[o3][4:v]overlay=0:0:enable='between(n,112,131)'[o4];[o4][5:v]overlay=0:0:enable='between(n,132,152)'[o5];[o5][6:v]overlay=0:0:enable='gte(n,153)',format=yuv420p[v]" \
-map "[v]" -map 7:a -c:v libx264 -crf 16 -preset slow -profile:v high -r 24 -c:a copy -movflags +faststart accordion-science.mp4
