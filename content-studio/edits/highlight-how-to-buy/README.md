# The «كيف تشتري» highlight (3 Dec 2026)
The owner: «بلش بستوري الهايلايت كيف طريقة الشراء، ونعمل لها ايكون ... واكتب لي سكريبت تسجيل صوتي كيف الناس تروح على الكتاب»;
then «المنتج بطل على ويب. المنتج فقط صارت بوابة الدفع على ويب. بعد الشراء ... يتم تحميل الكتاب ... بالصفحة».
Cards are real captures of ediblecodex.com on an iPhone 13 (Arabic), Higgsfield sandbox /home/user/buy: the home hero
(a0), the book page (b1), the buy button (a1), the Whop payment dialog on the site (a2), the after-payment page with
«كتابك جاهز للتحميل» (a5, capture-download.js). The look is the highlight stories' (story/s-k*.html). hb.js renders them
and the icon.

| Story | Text | Media |
|---|---|---|
| 0 | كيف تشتري الكتاب؟ • ٤ خطوات بس | 449b5032-3bf5-4841-95b1-a607e8d84c91 |
| 1 | ١ اضغط الرابط بهالستوري • بيفتحلك صفحة الكتاب على موقعي (link sticker here) | eb869e16-30e6-477d-bed9-96dce21d3e91 |
| 2 | ٢ اضغط «اشترِ الآن» • الدفع جوّا نفس الصفحة، ما بتطلع من الموقع (gold ring on the button) | b62f1a96-ac8f-4d84-99f9-44b33cad3f2a |
| 3 | ٣ اكتب إيميلك وادفع • $14.99 مرة وحدة • بالبطاقة أو باللي بيطلعلك | ac900ec1-7368-4fc2-847f-f425c7b8b758 |
| 4 | ٤ حمّل الكتاب • صفحة التحميل بتفتح فوراً بعد الدفع • عربي وإنجليزي، والروابط بتوصلك عالإيميل كمان (ring on both buttons) | c92a3ff8-183e-4909-9a94-628db36f3e17 |
| 5 | وإذا ما عجبك؟ • بترجعلك مصاريك خلال ٣٠ يوم • وإذا علقت بأي خطوة، ابعتلي رسالة | c9282bf2-0763-4583-ab38-ca1d1be8c58b |
| icon | a gold line bag holding an open book, dark ground | a7471385-b231-4b84-9ba8-e935a4941ba2 |

Fixed on the way: step 4 first followed the old Whop flow (sign in on Whop); the owner: the book downloads on the site
after paying, Whop is the payment gateway only. The first download capture stopped at 664 px and cut the English button.
The link sticker: https://ediblecodex.com/shop/the-edible-codex/?utm_source=instagram&utm_medium=story&utm_campaign=howtobuy

## The voice script (one take, a 2-second pause between parts; ~45 s)
0. كتير منكم سألوني كيف بيشتروا الكتاب. هاي الطريقة، أربع خطوات بس.
1. أول شي، اضغط عالرابط اللي بهالستوري. بيفتحلك صفحة الكتاب على موقعي.
2. انزل شوي، واضغط الزر الدهبي «اشترِ الآن». الدفع بيصير جوّا نفس الصفحة، ما بتطلع من الموقع.
3. اكتب إيميلك، وادفع بالبطاقة أو بالطريقة اللي بتطلعلك. أربعطعشر دولار وتسعة وتسعين سنت، مرة وحدة بس.
4. وأول ما تدفع، بتفتحلك صفحة التحميل. اضغط «حمّل الكتاب بالعربي» أو بالإنجليزي، أو الاتنين. ونفس الروابط بتوصلك عالإيميل كمان.
5. وإذا الكتاب ما عجبك، بترجعلك مصاريك خلال تلاتين يوم. وإذا علقت بأي خطوة، ابعتلي رسالة وأنا بساعدك.

## With his voice (3 Dec)
The owner sent the take as a phone video with nothing on it (46.7 s): «إذا بتقدر تسرعه تظبط الفويسينج». vo.py (Higgsfield
sandbox /home/user/vo): high-pass 80 Hz, light denoise, -2 dB at 300 Hz, +2.5 dB at 3.2 kHz, gentle compression,
1.12x with no pitch change, -16 LUFS / -1.5 dBTP; split into the six parts at the sentence ends (faster-whisper small),
pauses over 0.32 s shortened to 0.2 s; each part on its story with a 3% push-in. 42.9 s in all (each part 4.7-9.8 s).
Checked: every part re-transcribed starts and ends on its own sentence (the first cut caught the «ب» of «بس»; «بس» and
«أول» run together, the real gap is the dip at 4.54 s).

| Story | Media |
|---|---|
| 0 | b338cc04-3190-40c2-b5aa-599170328202 |
| 1 | d115392b-645a-40f0-9492-ec7e8ecd306b |
| 2 | b22c2e3a-2e5f-4548-8616-a4a6151b3d18 |
| 3 | 62a0f9ee-5e71-48a8-a8d4-be234d0e6435 |
| 4 | ba6eb0db-c06e-4549-8c51-cdd10f72f820 |
| 5 | 491d1b88-5e40-487b-a915-4fda5d4af4a9 |
| all six in one (42.9 s) | 3aa4acc0-8439-47b8-9537-248d950d6246 |
The raw take: media 1e34c7ed (mp3).
