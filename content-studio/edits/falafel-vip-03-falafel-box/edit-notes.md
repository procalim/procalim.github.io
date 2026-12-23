# Falafel VIP episode 3, «بوكس الفلافل» (N° 2): v5 = the final, 4K (23 Dec 2026)

The owner: «ارجع اشتغل على اول 4-5 ثواني واعمل الزوم الخطاف، هذا مش الزوم، هذا المقرف» and «اعمل هوك بنفس فكرة الهوك، بطل تقلي
الفلافل بس بطريقة مختلفة» and «تحافظ على جودة الفيديو، لأنه في بعض من جودة الفيديو 4K».
The hook zoom, read from the shawarma winner frame by frame: 0-0.25 s the 4 cups from above, then a cut at 0.33 s to one
cup with a fast zoom-in (0.33-0.58 s); and at the end of the after a radial zoom-blur whoosh, 2 frames, into the processor.
v5: take 3 (cdafee79) 0-0.40 at 1.3x (1.0 to 1.08) = frame one, 0.40-1.00 at 1.3x as a snap zoom 1.15 to 1.75 with
ease-out on the wedge and the cheese (centre .50/.60), the rest as v3; a radial zoom-blur whoosh, 4 frames, 10 scaled
copies averaged (Pillow/numpy), with a pink-noise whoosh; take 1 from 0.20 s. Card 1: «ارمي زيت القلي / Throw out the
frying oil». Rendered at 2160x3840 (take 1 is 4K; take 3 is 1080 upscaled with lanczos; cards at deviceScaleFactor 2),
crf 12 segments, crf 15 final, 37 Mbit/s, 54 MB, 11.43 s. Final: media 2e4eaf7d-09cc-4004-b742-68e7507bf898
(falafel-vip-03-falafel-box-reel-v5-4k.mp4). Sandbox ~/box: cards5.mjs, edit5.py.

v3 and before, replaced:

# Falafel VIP episode 3, «بوكس الفلافل» (N° 2): the edit, v3 = the final (23 Dec 2026)

v3 (the owner: «هيك الفيديو جاهز، بتقدر تسرعه ... بدل ما هو هسه 5 يصير 3 3.5»): take 3 = job cdafee79 (5.06 s, 1080x1920,
prompts/falafel-vip-03-falafel-box-end5s-v2.txt: from above at 45 degrees, a still camera) sped to 3.41 s, then take 1
0-8.45 s as below. No zoom but frame one's push-in (1.0 to 1.15). Final: media 14ca69b0-57c5-466d-9204-6a10a0d9cb02
(falafel-vip-03-falafel-box-reel-v3.mp4), 11.37 s. Built in the sandbox with ~/box/edit3.py (edit2.py with these SEGS).

| Take 3 (s) | Speed | Shot |
|---|---|---|
| 0.00-1.00 | 1.3x, push-in 1.0-1.15 | from above: the giant cut in 6 wedges, gloved hands pull one out, the cheese stretching: frame one |
| 1.00-2.40 | 1.6x | the tahini zig-zag over the wedges |
| 2.40-3.33 | 1.6x | the parsley falling |
| 3.33-4.16 | 1.5x | the pink turnip laid by tongs |
| 4.16-5.04 | 1.4x | the wedge lifted |
Then take 1 0-8.45 s (the processor to the sesame). Lines: 0-1.2, 1.2-2.4, 2.4-3.41, 3.41-6.41, 6.41-end; the caption,
pinned comment and poll below stay.

v2 and v1, replaced:

# Falafel VIP episode 3, «بوكس الفلافل» = book N° 2, Giant Falafel Stuffed with Chicken Shawarma: the edit (23 Dec 2026)

Take 1: job 9a453662 (14.04 s, prompts/falafel-vip-03-falafel-box.txt v2): the making right, the end wrong (neon-green
wedge, a wide kitchen shot 12-14 s). The owner: «بس هم آخر 5 ثواني غلط ... بدي العين تكون على الأكل».
Take 2: job 644b263d (5.04 s, prompts/falafel-vip-03-falafel-box-end5s.txt, @Image3 = take 1's frame at 9 s): the tin,
the ring lifted, the wedge with the cheese pull, the tahini zig-zag, parsley, the cut face; every shot close.
Final: media 659b9f01-d2e7-4aa7-8d6d-5343a7f2652e (falafel-vip-03-falafel-box-reel.mp4), 11.73 s, 1080x1920. Built in
the Higgsfield sandbox (~/box: cards.mjs, edit2.py below); v1 (edit.py, no punch-ins) had the tin too far in frame one.

## The cut (punch-in crops from the 4K source, so up to 2x costs nothing)
| Source (s) | Speed | Zoom | Shot |
|---|---|---|---|
| take 2 0.00-0.50 | 1.25x | 1.45 to 1.60 | the baked giant's sesame crust in its tin: frame one, pushing in |
| take 2 0.50-0.95 | 1.25x | 1.25 | the ring lifting |
| take 2 0.95-1.75 | 1.25x | 1.0 | the cut crust, the wedge rising |
| take 2 1.75-2.33 | 1.25x | 1.40 | the cheese stretching |
| take 2 2.375-2.95 | 1.25x | 1.15 | the tahini zig-zag |
| take 2 2.95-3.75 | 1.25x | 1.40 | the parsley falling |
| take 2 4.04-5.04 | 1.25x | 1.0 to 1.12 | into the cut face |
| take 1 0.00-3.04 | 1.3x | | the processor |
| take 1 3.04-5.04 | 1.0x | | the mix into the bowl, tahini and spices, kneading |
| take 1 5.04-5.875 | 1.2x | | the shawarma in the pan |
| take 1 5.875-8.45 | 1.0x | | the case pressed, the filling, the lid, sesame and oil: back to frame one |
Edit points in the first 3 s: 0.40, 0.76, 1.40, 1.86, 2.32, 2.96 (6). The after ends at 3.76.

## The lines (bold white, black outline, x 160-920, y=1270)
0-1.2 بطّل تقلي الفلافل / Stop frying your falafel · 1.2-2.4 فلافل بحياتك ما شفتها هيك / Falafel like you've never
seen · 2.4-3.76 بوكس الفلافل بالشاورما / The falafel shawarma box · 3.76-6.76 Shawarma box? The box is falafel. / بوكس
شاورما؟ البوكس نفسه فلافل. · 6.76-end Ever seen shawarma locked inside falafel like this? / عمرك شفت شاورما مسكّرة جوّا فلافل هيك؟

## Caption (200 characters)
حضّر معي بوكس الفلافل بالشاورما! 🧆🌯
Make the Falafel Shawarma Box with me! 🧆🌯
#asmrmukbang #foodie #mukbang #eatwithme #asmreating
الوصفة بكتاب Falafel VIP، والكتابين بعرض آخر السنة، الرابط بالبايو 📖🔗

## Pinned comment
بالفرن مش مقلية 🔥 فلافلة وحدة بحجم كيكة محشية شاورما وجبنة، 485 سعرة و43 غ بروتين بالشقفة
الوصفة كاملة بالغرامات بكتاب Falafel VIP 🧆 والكتابين بعرض آخر السنة لحد 31 ديسمبر، الرابط بالبايو 📖
Baked, not fried. 485 kcal and 43 g protein a wedge. The full recipe is in Falafel VIP, link in bio.
شو الشكل الجاي؟ 👇

## Poll
شقفة ولا البوكس كله؟ 🧆 / One wedge or the whole box?  →  🍰 شقفة | 📦 البوكس كله
