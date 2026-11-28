# Accordion Sweet Potatoes, THE COACH version (28 Nov). The accordion LOCK read: 6,973 views, reach 4,493, skip 41.2%, average watch 6.15 s of 7.54 (82%), 7 likes, 7 saves, 6 shares: the hook lost them, the ones who stayed watched almost all of it. The sweet potato: the coach hook 26.1% skip and 28,049 views; the gym-buddy hook 39.2% and 5,493. So: the coach's build («لما الكوتش يقلك «ممنوع البطاطا» 😏»), no prep after the tear (chopsticks at 0.88 s), a slow 1.00-1.12 zoom-in over the first 1.96 s, «ارفع الصوت… ٥ ٤ ٣ ٢ ١» from 1.71 s to the knife, the crunch at 4.79 and 5.21 s, «احفظها 📌 والوصفة بالكتاب 📖» on the payoff. 5.83 s, -15.5 LUFS. Media 7ac36b90-21da-4e9c-9210-75a26f354faa. Higgsfield sandbox /home/user/acc (g.mp4, stems/, fx/ as flat.sh).
set -e
cd /home/user/acc
B=/home/user/mc1/biline.mjs
node $B kH.png "لما الكوتش يقلك «ممنوع البطاطا» 😏" "When your coach says “no potatoes” 😏"
node $B c5.png "ارفع الصوت… ٥ 🔊" "Volume up… 5 🔊"
node $B c4.png "ارفع الصوت… ٤ 🔊" "Volume up… 4 🔊"
node $B kE.png "احفظها 📌 والوصفة بالكتاب 📖" "Save it 📌 The recipe’s in the book 📖" 300
# c3.png, c2.png, c1.png as loop.sh. The picture: orig 20-40, 100-125, 138-173, 186-214, 261-288; the zoom on the first 47
# frames; the cards 0-40 kH, 41-54 c5, 55-68 c4, 69-82 c3, 83-96 c2, 97-111 c1, 112-139 kE. The sound: the stems cut with
# the picture (8 ms fades), the music from 5.963 s, the snap at 0.315 s, the toast crunch at 4.772 s (-10 dB) and 5.188 s
# (-4 dB); +16 dB into the house limiter at 0.80. The full filter graph: /home/user/acc/coach.sh in the sandbox.

# THE DIET version, 7.17 s (28 Nov). The owner: «الخوارزميات ما بتدعم فيديو مدته 5 ثواني» and «هاي كذبة. مين كوتش بيحكي
# للشخص ممنوع تاكل بطاطا؟ ... اعطيني هوك زي العالم». The coach card never went out. The first card now a true situation in
# the winner's frame (the diet, a craving, 😏): «لما تكون عالدايت ونفسك بشي مقرمش 😏» / "On a diet, craving something
# crispy 😏" (0-2.6 s); the squaring (a knife move) back in for length, still no peeling and no raw potato. Picture: orig
# 20-40, 84-125, 134-214, 261-288 (172 frames); zoom on the first 47; cards: the hook 0-62, «ارفع الصوت… ٥ ٤ ٣ ٢ ١» 63-143,
# «احفظها 📌 والوصفة بالكتاب 📖» 144-171. Sound: stems in [0.8333,1.7083] [3.5,5.25] [5.5833,8.9583] [10.875,end], the music
# from 4.629 s, the crunch at 6.105 s and 6.522 s. -14.9 LUFS. Sandbox /home/user/acc/coach7.sh. Media
# dceda4a7-fb02-4d26-8cd8-6201c0ab9ae4.
node $B kH.png "لما تكون عالدايت ونفسك بشي مقرمش 😏" "On a diet, craving something crispy 😏" 960 50 44
