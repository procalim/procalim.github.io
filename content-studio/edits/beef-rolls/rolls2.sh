# v2 (28 Nov): THE PROMISE. The owner: «لازم يكون تطابق بالهوك وتكملة ... يكون في وعد بالهوك، هوك غلط بدون ما يبين انه غلط». The first card promises one hidden mistake, paid at 25.4 s (seam up); the middle cards are secrets; a reminder at 23.1 s; the end card save + the book. Media cfe61748-3bf2-4a2e-97d1-c4434da66239. v1 (the doctor hook) below kept as it was.
# sound). The owner: «بلش بالفيديو تاع الساندويش اللي مدة 29 ثانية، بنفس التطابق، نفس الفيديو، بدون ما تقصقص منه، بس طبق
# عليه كل 2-3 ثواني ... من الأفكار اللي أخذتها من الكتاب الغلطة والعلم». No cut, no speed change. Twelve cards, each
# changing on one of the video's own cuts (frames at 25 fps), the first card THE FORBIDDEN (the coach hook's build,
# 27,000 views against 5,000), the rest mistakes and science from research_notes/علم الطبخ من ماكغي وكينجي/:
#   0-75     the plate, the pull                  «لما الدكتور يقلك «ممنوع المقلي» 😏»
#   76-134   the cheese pull                      «سر المطّة: موزاريلا طازة مش معتّقة 🧀»
#   135-205  the dip, his taste                   «والصوص؟ سرّه جاي بعد شوي 🤫»  (paid at 395)
#   206-265  butter, oil, onions                  «الغلطة ١: مقلاة مش سخنة 🔥»
#   266-337  the meat, the tomato paste, spices   «الغلطة ٢: معجون بندورة مش محمّص 🍅»
#   338-394  the filling thickens                 «الغلطة ٣: لحمة فيها مي = رول بيطري 💧»
#   395-467  mayo, ketchup, pickles               «الصوص: مايونيز وكاتشب ومخلل مفروم 🤫»
#   468-506  the sauce mixed                      «حلو وحامض… التوازن هو السر ⚖️»
#   507-577  the tortilla, the meat               «سخّن الخبزة ثواني… ما بتنشقّ وإنت بتلف 🔥»
#   578-635  cheese, folding                      «اطوي الأطراف ولفّها مشدودة 🌯»
#   636-701  rolled, into the pan                 «على وجه السكّرة أول… ما بتفتح بالقلي 👇»
#   702-729  flipped golden                       «احفظها وابعتها لحدا جوعان 😋» at y 300
# Sound: +12 dB into the house limiter: -14.6 LUFS, peak -0.9 dBFS. Higgsfield sandbox /home/user/next4 (v2.mp4 = the
# job's result). Media c03d295d-72e9-4dc7-8b21-14737648ea06.
set -e
cd /home/user/next4
B=/home/user/mc1/biline.mjs
node $B n01.png "في غلطة وحدة بتفتّح الرول بالمقلاة… بالآخر 👀" "One mistake bursts your roll open. At the end 👀" 960 46 38
node $B n02.png "سر المطّة: موزاريلا طازة مش معتّقة 🧀" "The stretch: fresh mozzarella, not aged 🧀"
node $B n03.png "والصوص؟ سرّه جاي بعد شوي 🤫" "And the sauce? Its secret is coming 🤫"
node $B n04.png "سر ١: مقلاة سخنة قبل اللحمة 🔥" "Secret 1: a hot pan before the meat 🔥"
node $B n05.png "سر ٢: حمّص معجون البندورة بالدهن 🍅" "Secret 2: fry the tomato paste 🍅"
node $B n06.png "سر ٣: نشّف مي اللحمة قبل اللف 💧" "Secret 3: cook off the liquid first 💧"
node $B n07.png "الصوص: مايونيز وكاتشب ومخلل مفروم 🤫" "The sauce: mayo, ketchup, chopped pickles 🤫" 960 48 40
node $B n08.png "حلو وحامض… التوازن هو السر ⚖️" "Sweet + sour: balance is the secret ⚖️"
node $B n09.png "سخّن الخبزة ثواني… ما بتنشقّ وإنت بتلف 🔥" "Warm the tortilla so it won't crack 🔥" 960 48 42
node $B n10.png "والغلطة؟ ثواني وبتشوفها 👀" "And the mistake? Seconds away 👀"
node $B n11.png "الغلطة: السكّرة لفوق ❌ حطها لتحت أول 👇" "The mistake: seam up ❌ Seam down first 👇" 960 48 40
node $B n12.png "احفظها 📌 والوصفات كاملة بالكتاب 📖" "Save it 📌 Full recipes in the book 📖" 300
E=(0 75 76 134 135 205 206 265 266 337 338 394 395 467 468 506 507 577 578 635 636 701 702 999)
FC="[0:v]null[c0]"; prev=c0
for i in $(seq 1 12); do s=${E[$(( (i-1)*2 ))]}; e=${E[$(( (i-1)*2+1 ))]}; FC="$FC;[$prev][$i:v]overlay=0:0:enable='between(n,$s,$e)'[c$i]"; prev=c$i; done
FC="$FC;[$prev]format=yuv420p[v]"
IN=""; for i in $(seq -w 1 12); do IN="$IN -i n$i.png"; done
ffmpeg -v error -y -i v2.mp4 $IN -filter_complex "$FC" -map "[v]" -map 0:a -c:v libx264 -crf 16 -preset slow -profile:v high -c:a pcm_s16le rpre2.mov
ffmpeg -v error -y -i rpre2.mov -c:v copy -af "volume=12dB,aresample=192000,alimiter=limit=0.80:attack=1:release=60:level=disabled,aresample=48000,aformat=channel_layouts=stereo" -c:a aac -b:a 192k -movflags +faststart beef-rolls-29s-v2.mp4
