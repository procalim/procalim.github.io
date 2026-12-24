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
