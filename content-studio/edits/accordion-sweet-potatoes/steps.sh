# Accordion Sweet Potatoes, THE 3 STEPS version (28 Nov). The owner: «جرب بطاطا اكوريدان ب3 خطوات», then «تمام» on the written cards. The MOM cut's picture and sound (mom.sh, 9.29 s); the cards a numbered promise: s1 0-55 «بطاطا مقرمشة بـ٣ خطوات بس 🥢», s2 56-105 «١. قصّها مستطيل وحطها بين عودين 🥢», s3 106-153 «٢. قطّع لتحت… العودين بيوقفوا السكينة 🔪», s4 154-194 «٣. دهنة زيت وع الفرن 🔥», s5 195-222 «والنتيجة 😏 الوصفة بالكتاب 📖» at y 300. -14.0 LUFS. Media 24f9128d-5ce7-44ea-ba3c-281329e04984.
set -e
cd /home/user/acc
B=/home/user/mc1/biline.mjs
node $B s1.png "بطاطا مقرمشة بـ٣ خطوات بس 🥢" "Crispy potatoes in just 3 steps 🥢"
node $B s2.png "١. قصّها مستطيل وحطها بين عودين 🥢" "1. Square it, set it between two chopsticks 🥢" 960 50 40
node $B s3.png "٢. قطّع لتحت… العودين بيوقفوا السكينة 🔪" "2. Slice down; the chopsticks stop the knife 🔪" 960 48 40
node $B s4.png "٣. دهنة زيت وع الفرن 🔥" "3. A brush of oil, into the oven 🔥"
node $B s5.png "والنتيجة 😏 الوصفة بالكتاب 📖" "The result 😏 Recipe’s in the book 📖" 300
# The filter graph: mom.sh with these cards (sandbox /home/user/acc/steps.sh).
