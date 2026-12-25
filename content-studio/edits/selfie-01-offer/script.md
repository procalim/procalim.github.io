# Selfie 01: the year-end offer, an emotional sales story, 30 s (24 Dec 2026)
The owner: «بدي اعمل هسه فيديو سيلفي تعطيني سكريبت بياع تسويق عاطفي ... مدته 30 ثانية ... كل اشي راح يكون حكي بصوتي
وحقيقي ... وبعد ما نعمله نعمل ترجمة للناس الأجانب». He films the selfie; Higgsfield Genjutsu changes only the light and
the background; English subtitles are made from his own words after the take (faster-whisper, then translated).
Facts only (STRATEGY.md rule 7): both books $24.99 until 31 Dec (instead of $34.98); The Edible Codex 395 halal recipes,
Arabic and English; Falafel VIP 28 baked shapes; orders from Spain and the US (the owner, Dec).

| s | Line |
|---|---|
| 0-3 | بتحب الفلافل، بس بتحس بالذنب كل ما تقليها؟ اعطيني 30 ثانية. |
| 3-9 | الفلافل أكلة بيوتنا: فطور الجمعة واللمّة. بس الزيت تقيل، علينا وعلى ولادنا. |
| 9-16 | فأخدت الفلافل للفرن. عملت منها 28 شكل: قوارب، كاسات، كورنيه… ولا نقطة زيت، وبروتين بكل حصة. |
| 16-22 | جمعتهم بكتاب Falafel VIP، ومعه كتابي The Edible Codex: 395 وصفة حلال، عربي وإنجليزي. |
| 22-27 | لحد 31 ديسمبر، الكتابين مع بعض بأقل من 25 دولار، بدل 35. وصلتنا طلبات من إسبانيا لأمريكا. |
| 27-30 | الرابط بالبايو. رجّع فلافل الجمعة لبيتك… بدون زيت. |

Alternative hook: «إذا الزيت مخوّفك من الفلافل، اسمعني 30 ثانية.»

## The take (24 Dec): cleaned, not re-shot
Raw: 47.7 s, 720x1280, 30 fps, -26.5 LUFS, room sounds at -54 dB between lines (Higgsfield upload 3c1d77c7).
cut.py: the 11 long pauses cut to ~0.13 s (jump cuts), 1.15x (pitch kept), high-pass 80 Hz, light denoise, -2 dB at
250 Hz, +2.5 dB at 3.5 kHz, de-esser, compressor 3:1, a soft gate on the breaths between words, loudness -14 LUFS
(peak -1.5 dB); video 1080x1920 lanczos, light denoise and sharpen, crf 15. Result 37.8 s: Higgsfield upload
**4d033b06-8b9c-43e9-9e48-2bd40e236e01** (selfie-01-clean.mp4), for Genjutsu (light and background only).
Checked by large-v3: «لحد 31 ديسمبر الكتابين مع بعض بأقل من 25 دولار بدل 35», «28 شكل», «395 وصفة» all said right.
The source is 720p: the upscale does not add detail. After Genjutsu, lay this clean audio back if its audio changes,
then the English subtitles from his own words.

## Script v2 (24 Dec; the owner: «لازم اعيد المقطع يكون 29-30 ثانية ... خفف لي السكريبت ... بشكل مختلف ... اشي يحسس العميل انه فعليا فايت يشتري، ما تجمع نقطة الفلافل بس»)
About 55 spoken words (his pace in take 1: about 2 words a second). The new-year angle, both books, the deadline.
```
كل سنة بنقول: السنة الجاية رح ناكل صحي… وبنرجع لنفس الأكل.
السنة هاي خليني أسهّلها عليك.
كتابين: The Edible Codex، 395 وصفة حلال، عربي وإنجليزي، وFalafel VIP، فلافل بالفرن بـ28 شكل.
بتفتحهم من تلفونك وبتطبخ.
الكتابين مع بعض بأقل من 25 دولار، بس لآخر يوم بالسنة.
الرابط بالبايو. ابدأ سنتك من مطبخك.
```
Alternative hook: «بدك تبلش السنة الجديدة صح؟ ابلش من مطبخك.»
Recording: voice louder, phone 30-40 cm, a quiet furnished room (no AC or fan), 2 s of silence before speaking;
front camera at 1080p or 4K 30 fps in the phone's own camera app, a lamp or window in front of the face, lens wiped,
exposure locked on the face, no zoom.

## Plan B (24 Dec; the owner: «تلفوني قديم ... أسجل لك الصوت ونولد الفيديو بصورتي وهويتي»)
Higgsfield Intone (talking head from a photo and a voice recording, 2-30 s of voice, output up to 30 s, 1080p, 9:16):
character image = his studio portrait 24fe03ff (element char_ahmet-salameh-codex, no sunglasses, the eyes sell trust),
location image = the kitchen 66c2248f, audio = his own recording of script v2, cleaned here first (kept under 28 s).
Quoted 480 credits for a 28 s voice at 1080p, high bitrate (test audio f7cc2420 cut from take 1, for the price only).
Nothing generated without «ولد».

## Script v3 for plan C (24 Dec; the owner: «ارجع اعطيني السكريبت، خلينا اصوره على السريع»)
His own wording from the 24 Dec recording, with the two book lines merged so it fits under 29 s (Genjutsu takes 4-30 s):
كل سنة منقول: السنة الجاية رح ناكل صحي… ومنرجع لنفس الأكل.
السنة هاي خليني أسهّلها عليكم.
كتابين: The Edible Codex، 395 وصفة حلال، وFalafel VIP، 28 وصفة فلافل بالفرن، عربي وإنجليزي.
بتفتحهم من تلفونك وبتطبخ.
الكتابين مع بعض بأقل من 25 دولار، بس لآخر يوم بالسنة.
الرابط بالبايو، وابدأ سنتك من مطبخك اليوم.

## Script v4, warmer Levantine (24 Dec; the owner: «تعطيني سكريبت أحسن منها، شي هيك عاطفي يبين من اللغة الشامية زي لغتي»)
About 51 spoken words (his 24 Dec pace: about 54 words in 31 s raw). Facts only: he made both books.
كل سنة بنقول: السنة الجاية رح ناكل صحي… وبنرجع لنفس الأكل.
هالسنة خليني أسهّلها عليك.
كتابين عملتهم إلك، عربي وإنجليزي: 395 وصفة حلال، و28 وصفة فلافل بالفرن.
من تلفونك، طبّخ لأهلك أكل بيفرّحهم.
الكتابين بأقل من 25 دولار، لآخر يوم بالسنة بس.
الرابط بالبايو… وبلّش سنتك من مطبخك.
If the take runs 29-31 s: speed video and voice together (about 1.05-1.07x) so the lips stay his, never cut inside a word.

## Script v5, Jalal's reverse hook (24 Dec; the owner: «تتذكر المؤثر اللي بيقولك ما تشتري كتابي؟ اعطيني لهجة زي هيك»)
Jalal's longest-running ad opens «Do not buy this cookbook» (sales-plan/short-ribs-376-dm.txt, story 2 of 4 Dec).
About 48 spoken words, under 29 s at his pace.
لا تشتري كتبي. عن جد.
لأنك رح تطبخ منهم وصفتين، وأهلك رح يطلبوا التالتة،
وما رح ترجع تسأل «شو نطبخ اليوم؟»
395 وصفة حلال، و28 وصفة فلافل بالفرن، عربي وإنجليزي.
الكتابين بأقل من 25 دولار، لآخر يوم بالسنة بس.
ولا تفتح الرابط اللي بالبايو.

## Script v6: v5 with no numbers, for his own high-quality take (25 Dec; the owner: «ارجع اعطيني السكريبت بتاع الفيديو عشان هسه نصوره. لا تشتري كتابي»)
The 24 Dec rule: «الأرقام حاول أنك تشيلها، ما تذكر الأرقام بالوصفات والسعر». The numbers line comes back as words (the
Falafel VIP cover's own «بأشكال ما حدا عملها»); the price line becomes the deadline. About 45 words, 18-22 s at his pace.
لا تشتري كتبي. عن جد.
لأنك رح تطبخ منهم وصفتين، وأهلك رح يطلبوا التالتة،
وما رح ترجع تسأل «شو نطبخ اليوم؟»
كتاب مليان وصفات حلال، وكتاب فلافل بالفرن بأشكال ما حدا عملها، عربي وإنجليزي.
والعرض على الكتابين لآخر يوم بالسنة بس.
ولا تفتح الرابط اللي بالبايو.
After the take: cleaned here, Genjutsu Replace for the background (price first, «ولد»), English subtitles from his words.
