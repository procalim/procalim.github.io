# Selfie 03 cut (24 Dec 2026)

The owner, after seeing the Seedance video: «هنالك بعض الأخطاء الخفيفة. الأرقام حاول أنك تشيلها، ما تذكر الأرقام بالوصفات والسعر».

Why: Seedance said the numbers wrong in its own sound (large-v3 heard «355» for 395, «20» for 28, «5 دولار» for 25),
so the lips on the numbers line did not match his voice. Match of its sound to his voice was 0.148 (it re-voices,
like Intone), so its sound is dropped and his clean voice (8c2b9830) goes on.

Cut (his voice, cut points snapped to the quietest 10 ms):
- kept: «لا تشتري كتبي. عن جد.» + 0.30 s pause + «لأنك ... شو نطبخ اليوم؟»
- out: «395 وصفة حلال، و28 وصفة فلافل بالفرن، عربي وإنجليزي» (the whole line; «عربي وإنجليزي» went with it)
- kept: «الكتابين»; out: «بأقل من 25 دولار»; kept: «لآخر يوم بالسنة بس. ولا تفتح الرابط اللي بالبايو.»

Picture: each phrase of the Seedance video retimed to the same phrase of his voice (model word starts vs his word
starts, both from large-v3): 0-2.08 -> 0-1.96, 2.08-4.10 -> 1.96-3.74, 4.10-5.66 -> 3.74-5.18, 5.66-7.46 -> 5.18-7.55
(0.76x), 12.42-13.20 «الكتابين» -> 7.55-8.26 (1.10 punch-in hides the jump), 14.38-15.64 -> 8.26-9.42,
15.64-17.30 -> 9.42-11.12, 17.30-18.04 tail (the wink). 1080x1920, crf 14, light unsharp. 11.86 s.
Check: large-v3 on the result reads every kept word right; no number left; lips closed/open checked at 12 moments.
English subtitles: cues_selfie03_nonumbers.json, subs.mjs (Roboto Condensed 700, white, black outline).
Out: 11e82640 (with English subtitles), 70a3ff04 (no subtitles). Upscale not done yet (priced on request).
