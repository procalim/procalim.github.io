# Accordion Sweet Potatoes, THE MOM version (28 Nov). The owner picked hook 1 and: «طابق الهوك بالوعد، غير طريقة الري هوك ... خلي الفيديو بطوله المعتاد ... 9 ثواني أو 10 ثواني ... انستغرام بحسب على الواتش تايم. المهم نمسك المشاهد من الأول للآخر». Every card answers mum's line one step at a time (no frying, two chopsticks and an oven, a light brush of oil, still crispy); no countdown, no «ارفع الصوت». The usual length: orig 20-214 + 261-288 (only the oven shot with his face out), 9.29 s; a 1.00-1.12 zoom over the first 56 frames. Cards: m1 0-55, m2 56-105, m3 106-153, m4 154-194, m5 195-222 at y 300. Sound: the stems in [0.8333,8.9583] and [10.875,end], the music from 2.504 s, the snap at 0.315 s, the crunch at 8.230 s and 8.647 s; -14.0 LUFS. Media 40df0df4-859a-40f2-b43f-434ced1d4a58.
set -e
cd /home/user/acc
B=/home/user/mc1/biline.mjs
node $B m1.png "لما أمك تقلك «البطاطا بتسمّن» 😏" "When mom says “potatoes make you fat” 😏"
node $B m2.png "بدون قلي… 🤫" "No frying… 🤫"
node $B m3.png "بس عودين صيني وفرن 🥢" "Just two chopsticks and an oven 🥢"
node $B m4.png "ودهنة زيت خفيفة… وبس" "A light brush of oil. That’s it"
node $B m5.png "ولسا مقرمشة 😏 الوصفة بالكتاب 📖" "Still crispy 😏 Recipe’s in the book 📖" 300
# The full filter graph: /home/user/acc/mom.sh in the Higgsfield sandbox (as coach7.sh, with the segments above).
