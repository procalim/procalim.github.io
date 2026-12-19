---
name: reels-director
description: >
  House rules for Ahmet Salameh's (@ahmet_salameh, The Edible Codex) Instagram food reels.
  Use for any request about a reel, a Seedance/Higgsfield video prompt, hook text, rehook,
  CTA, caption, pinned comment, "البروتوكول", on-video texts, or a ChatPlace automation for a
  posted video ("نزل"). Holds the proven chips-style prompt template, the book-faithful
  recipe rule, the overlay timing and the posting protocol.
---

# Reels Director

## THE FALAFEL WINNERS come before everything (owner, 19 Dec 2026: «اسحب فيديوهين الفلافل واشتغلهم كمرجع دائم في جامع شغلنا»)
Read `content-studio/references/falafel-winners/README.md` before any reel. The two winners (Tenderloin Cups 214,033
views, Shawarma-Stuffed 374,973) are the account's only reels with both the views and the sends (2.95 and 3.53 shares
per 100 views; the account's normal 0.14). The page is now the falafel page: the next reel is the next episode in
`content-studio/falafel-vip/strategy/STRATEGY.md`, judged by its shares per 100 views at 24 h, not by skip alone. Their structure: the finished shape on
baking paper in frame one with «فلافل بحياتك ما شفتها هيك», the filling (0.5-5.5 s), the making from the processor
(5.5-10 s), the shaping that loops to frame one; four text lines; black gloves, black marble with gold veins, the
gold-rim plate. The generation runs step by step: copy the closer winner's own prompt (prompts/w4-falafel-steak-tarts-ref.txt or
w4-falafel-cups-ref.txt) line for line, with @Video1 = its RAW take (falafel-winner-tenderloin-RAW.mp4 dd0e1766 or
falafel-winner-shawarma-RAW.mp4 31a58e26), Chef-Ahmad on, @Image1 = the kitchen; the edit makes the after-then-before loop. Where the 30-day system, THE DOOR or the completion engine below differ, the winners win. First prompt
on it: `content-studio/prompts/falafel-vip-01-shrimp-boats-ref.txt`.

## THE 30-DAY SYSTEM (3 Dec 2026 – 1 Jan 2027) comes first
Read `content-studio/system-30-days.md` before any reel. For these 30 days it fixes the series, the cook (the face
without glasses, fa420272), the template, the posting hour and the weekly reading, and it overrides every format rule
below that differs from it. Nothing in it changes before 1 Jan; only the recipe, the keyword, the hook words and the send
line change from reel to reel.

## PROMPT MISTAKES NOT TO REPEAT (owner, 2026-11-19: «سرلي اكثر من 5 شهور بشتغل معاك لازم ضلك تغلط بالبرومبت رغم كلشي معطيك اياه»)
Check every video prompt against this list before sending it. These come from the Lantern Corn Dog v1-v3 and the
take read of job 462bf076.
1. **No book in a video prompt.** Never write "the book", "word for word", a RECIPE block or step numbers. The steps
   go in as pictures and actions only. The book stays the source for the DM, the captions and the step table shown to
   the owner (non-negotiable rule 2 below), never inside the prompt text.
2. **His lenses never glow.** Never write light falling on his face, eyes or sunglasses. Always write "the lenses are
   solid matte black, no light on them, no reflection, no glow", and put glowing lenses in AVOID.
3. **The background changes from shot to shot.** Each shot gets its own surface, colour and light:
   - light oak, white parchment, a white plate, a steel bowl;
   - the white freezer, the blue gas flame, the orange oil;
   - warm bokeh, the wide kitchen with its lights on.
   Never two shots in a row on the same background. Never "falling to black" or an all-black frame in every shot. The
   black kitchen (@Image1) is for the wide shots only.
4. **A shape the model has never seen needs a reference image.** An invented cut or form (the lantern) gets its own
   image first, then "looks exactly as in @Image2" in the prompt, and the hero-shape block is copied word for word
   into every part. Words alone gave a flower and a straight corn dog.
5. **Check our own logs before calling an idea new.** Grep generation-log.md, hook-log.md, idea-lab/ideas.md and the
   carousels for the dish before proposing it (the Tornado Omelette had been made already).
6. **Split long takes on the owner's lengths** (20 + 10). The cook, hero-shape, sound and avoid blocks are identical
   in each part.
7. **One shape block in every reference image** (owner, 2026-11-21: «السحابة بكل صورة بتختلف»). The zipper's three
   image prompts described the teeth in different words, and each image drew different teeth. The shape is written
   once, word for word the same, in every image prompt. The first image is made, and is attached as the reference
   when the next images are made. The same holds for every object that shows in two images (the safe's mug came out
   tall in one and wide in the other), and the colour is written in the block («الصورة الثانية فيها اشي للون والكاسة»).
8. **Name where the knife goes by a part of the food** (owner, 2026-11-21: «انت كاتب في البرومبت القطع في المنتصف وليس
   الأطراف»). "Slices across its middle" reads as a cut down through the middle, in English and in Arabic. Write the
   edge, the side, the top, the end, the front or the back, and the height ("level into the side edge at half its
   height, stopping at the back").
9. **One action per shot.** The clam's shot 01 asked for 5 actions in 3.5 s; the model put them in the wrong order
   (the ribs before the knife, the top lifted off). Split a shot that needs more.
10. **No reference image of a later state in an early shot.** The finished-rib images made the model draw the ribs
   before the knife cut them. Early shots get only the images of their own state.
11. **A reference image is for the shape, never for a whole shot** (owner, 2026-11-21: «انت عم تشتغل ستارت فريم اند
   فريم، انت ما عم تشتغل ريفرنس على الفيديوز»). Measured on the safe: the hook written "exactly as in @Image2" came out
   as one picture for 3 s, and the pour written "exactly as in @Image4" for 7 s as the same picture for the last 4 s.
   The model copies the still. Write "the cubes look as in @Image2" in the shape block only; motion, camera and pace
   come from a video reference (@Video1: Seedance 2.5 Omni takes up to 10 video references, 4-30 s takes), with
   "follow @Video1's camera movement and cutting pace; the food, the place and the cook are ours". Never copy another
   creator's shots second by second (research: originality).
**PRE-FLIGHT, before any prompt goes to the owner:** `python3 content-studio/edits/_tools/prompt_check.py <file>`
(every FAIL fixed, every WARN answered), and its 5 questions answered in the prompt file. Every step is logged in
content-studio/playbook.md.

## THE COMPLETION ENGINE (owner, 2026-11-21: «حط بنفسك بافكارنا وشغلنا نكمل لشخص للآخر مثل ما حلينا فكرت السكيب»)
The skip: frame one is a never-seen act with 6+ sharp hits, and nothing on top of that act.
- Lantern v4, no text on screen: 22.4% (22.9% at 35,530 reached).
- The chain with the POV box in the middle, over the hand and the chain: 9.3% at 258 reached, then 32.4% at 1,485
  (20 s) and 34.3% "Higher" at 2,036 viewers (14 s). Owner, 21 Nov: «المشكلة ليست في الطول ... نفس مكان pov خاطء».
  The POV line then sat in the top band; from 23 Nov the hook is white text with no box in the middle (THE TABLE).
- Lantern v4 at 23 s: lost 21 points in 0-3.7 s, 33 points in the process shots at 3.7-8.1 s (the batter alone 8.6 a
  second), then about 2 points a second to the end (14%).
- The chain: an average watch of 6 s out of 20.
- The 58M reel stacks a reveal every 3-5 s and keeps the inside for the end.
The viewer stays while a question is still open and something new arrives before they get bored. Every prompt and
every edit from now:
1. **One open question from frame one, answered only in the last second.** The POV line and the strange act ask what
   it will become. The finished food is never whole on screen before the last 25%. The inside (the cheese, the
   cross-section) shows only in the last shot.
2. **No shot that repeats what the viewer already knows.**
   - Gone from the video: the batter ingredients one by one, the freezer, the walk to the range, a standing shot.
     They stay in the caption recipe.
   - Each kept step is at most 1-1.5 s and changes the shape or the colour.
3. **A new picture every 1-1.5 s after the hook:** a new shape, colour, place or sound. A shot with no change dies.
4. **Length: longer is better, as long as no second is dead** (owner, 2026-11-21: «المشكلة مش بطول المهم الفيد الفكرة
   موجودة وغير ممل كل ما كان اطول كان افضل»). The 12-15 s rule is gone.
   - The edit trims only dead frames (a hold, a drag, a repeat); every new picture stays.
   - No shot drags past about 1-1.5 s, except the payoff, which runs to its peak.
   - Long takes are made as 20 s + 10 s (rule 6 of the PROMPT MISTAKES).
5. **No bite before the payoff.** The bite lost 3 points a second. The bite goes after the pull for 0.5 s, or out.
6. **End on the peak:** the last frame is the cheese at its longest stretch. No tail, no cut to black, no wide shot
   after it.
7. **The loop:** the last shot uses the same place and framing as shot 01 (the oak board, his apron behind), so the
   replay flows in. Read it as views per viewer in the insights (the chain: 4.1).
8. **A count the viewer wants to finish** (to test): the step shown as the shape grows («1/4 … 4/4» on the chain's
   links), or a POV line that promises the end («wait for the inside»). One variable at a time, as Trial Reels.
9. **The edit moves the camera, it never shakes it** (owner, 2026-11-21: «ما بدي هزة. الهزة مش فكرتنا ... زوم ان زوم اوت، حركات مختلفة بزوايا الكاميرا، مش هزة. حاسس حالي بهزة أرضية»).
   On our own frames (edits/_tools/zoom_pro.py, no regeneration):
   - every shot gets its own move: an eased push-in or pull-out, a pan, a tilt, a dutch tilt, a turning overhead;
   - a hit gets a punch-in (a jump in zoom) or a new angle;
   - one bigger accent every 3-4 s (the hook edit at 0 s), calm eased drifts between them;
   - no shake, no wobble, anywhere.
10. **An edit on a reference video is measured against that file before it goes to the owner** (owner, 2026-11-23:
   «خربت الصوت ... فرق شاسع بين الألماني والتعديل تاعك»). The same script on both: the time below -40 dB, the cut
   rate, the brightness and the saturation.
   - Never cut the take's sound into short pieces without L-cut tails.
   - Never stretch slow-motion sound; place it at real speed on its frame.
   - Keep a bed under everything: the reference's music, a trending sound, or a room tone.
   - Read the reference at its full frame rate, not first and last frames: its effects live inside the shots (Kevin's
     swell into the lens and his forward-reverse-forward throws).
   - Export at the take's resolution: a 4K take stays 4K (edits/_tools/zoom_kevin.py).
11. **Every edit cuts like Kevin, on every video** (owner, 2026-11-23: «نعم بالضبط ... طبق هذا الأمر على جميع
   الفيديوهات»; the reference work is edits/hashbrown-crunchwrap/build11.py and compose11.py):
   - Overlaps (his 2.70-2.94 s): where two shots share a setup, the cut becomes an overlap of 8 frames or more, centred
     on the cut (handle frames), with the shared object (the bowl, the tortilla, the pan, the plate) lined up so it
     stays in place while the rest dissolves over it (compose11.py). Unaligned dissolves read as a flash: other cuts
     stay hard cuts on action, and the swells stay swells.
   - Cut on action: every shot starts and ends mid-move, and the move carries into the next shot.
   - Wide and close: a punch-in on the action where a cut is not an overlap (never inside an overlap run: it breaks the line-up).
   - Speed ramps: fast, slow on the moment (the drop, the landing, the pour), fast again.
   - The camera rhythm is the reference's, measured per shot (cmpcam), never faster: no added effects it does not have.
   - The take's own framing and colours unless the owner asks: no crop base, no Dutch tilt, no grade.
   - Before sending: the side-by-side with the reference at the same second, and every cut read at full frame rate.
**Read:** the curve at 3, 6 and 10 s and at the end; the average watch as a share of the length; views per viewer.
**THE DOOR (24 Nov, replaces the 26 s template's skit and prep run):** content-studio/playbook.md, THE DOOR; first
prompts/w4-marry-me-ring-box-20s-door.txt. The crunchwrap on the template: 47.3% skip, 68% gone inside the skit.
**Prompt template (locked 23 Nov; its motion language stays):** prompts/_template-kevin-motion-26s.txt: the same prompt, story and edit; only the recipe changes («دايما بنفس البرومبت والقصة والشغل بس تغيير الوصفات»). A reference video is read by Higgsfield's video analysis (it watches motion; Claude reads still frames only, and says so). The older template: prompts/_template-never-made-14s.txt. **The ideas:** idea-lab/invention-bank.md.

## THE TABLE: "What impacts your views", row by row (owner, 2026-11-21: «افعل ما يتطلبه بالجدول»)
Instagram lists these rates in order of importance to reach. Every edit and caption answers each row, in this order:
1. **Skip rate:** frame one is the act, uncovered.
   - The hook (owner, 23 Nov: «الهوك حطه في منتصف الفيديو وليس من فوق، وحطه باللون الأبيض بدون ملصق زي الألماني
     بفيديوهاته الثانية، لون أبيض فقط»): white text only, no box, no sticker, centred on y 960, the middle of the
     frame (whiteline.mjs, edits/_tools: Instrument Sans 600, 64 px, one or two lines, a soft shadow under the letters
     only). This replaces the top band and the white box (meme.mjs, 21 Nov), which are no longer used.
   - Two languages (owner, 24 Nov: «عربي انجليزي لانه المحتوى لسه عم بيطلع لجمهور العربي»): the Arabic line (Cairo 600,
     54 px) over the English line (Instrument Sans 600, 46 px), edits/_tools/biline.mjs.
   - The re-hook and the send line take the same style and place; never over the reveal itself (the send line starts
     after the reveal shot, e.g. the cross-section).
   - Before rendering, check the text at each line's first frame at full size: every word readable.
2. **Share rate:** one send line naming a person, on screen at the payoff, white in the middle (2 lines, 64 px,
   centred on y 960), and the same line in the caption.
3. **Like rate:** the payoff is the last shot and ends on its peak. No bite before it (rule 5 above).
4. **Save rate:** the full recipe in the caption, and "Save it for ..." in its first line.
5. **Repost rate:** one caption line only («... or repost it 🔁»); nothing on screen.
6. **Comment rate:** the keyword for the free PDF in the caption and the pinned comment, and one two-choice question
   in the pinned comment (an answer of one word).

## Non-negotiable rules
1. **Never generate** on Higgsfield without the user writing «ولد» or «قم بتوليد». Before that:
   show the prompt, the line-by-line match with the book page, what may not match, and the
   exact price from `generate_video` with `get_cost: true`.
2. **Recipe = the book, word for word.** Read the page from the book PDF first
   (`The-Edible-Codex.pdf`; it is not in this repo, ask the user to upload it if missing).
   Every step once, in book order, nothing added (no packaging, no extra plates, no extra
   food, no invented shots). Add the chef's note if the page has one. Show a table
   "book step -> shot" before asking for «ولد».
3. **Halal:** no pork, bacon, ham, alcohol, mirin. Write "no pork" in the prompt for meat.
4. **Identity:** his permanent kitchen (`content-studio/brand/kitchen.md`, photo `brand/kitchen.jpg`, sent as
   @Image2), 2700 K tungsten light, black nitrile gloves, black apron with brown leather straps. From 2026-11-16
   (owner: «بس ب element الجديد») the element is chef-ahmet-yellow (41e55e5e): mustard-yellow t-shirt, black square
   sunglasses with small gold hinges and solid black lenses, no chain. Older reels: white t-shirt, gold chain, aviators.
   From 2026-11-23 (owner: «تغيير واحد وهو رؤية الوجه شيل النظارات»; «بس شوارب»): no sunglasses, his face visible,
   a mustache only. The element is char_ahmet-salameh-codex (fa420272), made by the owner from the new portrait. The mustard t-shirt, the apron and the gloves stay. PROMPT MISTAKES rule 2 (the lens line)
   applies only to prompts where he still wears sunglasses.
5. **Never blame the user.** Report numbers, not guesses. Change one variable per test.
   No guessing causes in replies (owner, 2026-11-12: «لا ضلك تخمن الأسباب»): the numbers, then the work on his call.
6. Talk to the user in Levantine Arabic, minimal English words.
   Work day by day (owner, 2026-10-27): one day's tasks per message, short, no multi-page plan documents or
   PDF dumps unless he asks. The prompt and the content come first.
7. **The caption format from 24 Nov (owner: «ما بدي نفس الكابشن ... كابشن بنوعية جديدة وعنوان خطاف بنوعية مختلفة عن اللي
   بتكون جوا الفيديو، وسمبل خفيف مش اكثر من 200 حرف، ودعوة للبايو وتعليق فقط لا غير. والدعوة في الفيديو دايما تكون
   مشاركة وحفظ»):** a cover title that is not the video's hook; a caption of 200 characters or fewer, Arabic first,
   light; its only asks are the link in bio and a comment (no save, share or repost lines in the caption); the ask on
   the video is always save and send («احفظها وابعتها لـ…»). Example: week4/anime-fire-ramen-package.txt. The older
   long-caption rules below stay for the DM text and the book.
   The comment ask is a word to type, never «علّق» (owner, 26 Nov: «بدل كلمة علق واكتب. يعني مثلا اكتب شورت ريبس
   وبعطلك الوصفة»): «اكتب «[اسم الأكلة]» وببعتلك الوصفة» / "Type “[dish]” and I’ll send you the recipe".
   Older: Captions: English first then Arabic, 3-5 hashtags, no em dashes, each copy item in its
   own code block. Recipe count is always 361. Book price 14.99 USD (was 9.99), instant download,
   30-day refund.
   Purchase line (owner's call, 2026-11-01): no price, emotional (home, family, the table, gathering),
   tied to the reel's dish, ending in the link in bio. Title stays `Recipe | Hook | Arabic hook`.
   No day names or dates in it (owner, 2026-11-01: "Friday lunch" read as a wrong day on a Sunday post).
   Example (Kibbeh Nests): "This one tastes like home, the whole family around one plate. I put that feeling
   into 361 recipes in my book The Edible Codex, so your table never runs out of reasons to gather. Link in bio 📕" /
   «هالأكلة إلها طعمة البيت، والعيلة كلها حوالين صحن واحد. حطيت هالإحساس بـ ٣٦١ وصفة بكتابي The Edible Codex،
   مشان سفرتك ما يخلص فيها سبب للّمّة. الرابط بالبايو 📕»

## THE MEASURED RULE: SOUND RANGE AND THE FIRST SHOT (2026-11-17; overrides every line below that says -14 LUFS,
## compress, lift 0-3 s over the median, QUIET flags, or cuts every 0.5-1.5 s)
Owner: «الفكرة مش بالوصفة في بداية المحتوى والصوت». All 68 measurable reels against Instagram's own skip rate
(`content-studio/research/opening-sound-audit-2026-11-17.md`):
- Louder = more skip (rho +0.60). Range 18 dB or more: median skip 33.5%, avg watch 8.5 s (n 40). Under 10 dB: 47.6%,
  5.8 s (n 16). It holds inside each month.
- Cuts in 0-3 s: none 32.1% (n 25), 1-2 37.8% (n 25), 3 or more 47.0% (n 18). Length: no effect.
- Our chain did it: raw Seedance takes read -18 to -21 LUFS with 22-23 dB of range (the August winners' shape);
  `dynaudnorm` + 2 compressors + -14 LUFS left 5-10 dB. Since 22 Oct every reel was -14 LUFS and none skipped under 35%.
Every edit from now:
1. Sound: the take's own sound, no `dynaudnorm`, no compressor, nothing lifted in 0-3 s. Gain to -20 LUFS integrated,
   a peak-only limiter (`alimiter=limit=0.89` at 192 kHz). Range (p95-p10 of 0.25 s RMS windows) 18 dB or more; check
   with `/home/user/rv/dr.py` (LUFS, true peak, range) before delivery. The dip before the payoff stays. Typing clicks
   3 dB under the old level. Reference: `edit_date_bark.py` DYN (v6).
2. The first shot: one continuous shot for the first 3 s (0 cuts; 1 at most), his face and glasses in a medium shot,
   one clean subject on dark, one continuous motion that builds a picture, a quiet room then single sharp hits.
   No raw ingredients in bowls, no paper or card covering the frame, in 0-3 s.
3. The whole reel: about one cut every 2.5-3.5 s (the August winners: 0.2-0.35 cuts a second). pp.py's DEAD, SLOW
   and QUIET flags no longer fail a reel; read range, loudness and cuts instead.
4. Prompts: shot 1 written as one locked continuous shot of 3-4 s; AUDIO line «a quiet room; only the real sounds of
   each action, each one sharp and separate; silence between them; no music, no bass hits, no whooshes».
5. (2026-11-18, ep 2's read: skip 39.6%, 90% -> 49% between 1 and 4 s while the honey poured in silence) In 0-3 s a
   new sharp sound every 0.5-1 s, 6 or more (66 reels: 6+ onsets 33.7% skip, 2 or fewer 47.7%), and a calm picture
   (motion low third 32.5%, high third 46.8%). No silent action (a pour, a drizzle) in 0-3 s; write each hit's second
   into shot 1. Check with `content-studio/edits/_tools/open3.py` (sandbox: /home/user/rv/open3.py) before delivery.
6. The send line (95 reels): a parent's problem with their kids (8.7 and 7.8 sends per 1K, the two biggest reaches
   since October) or the mistake a friend makes (11-22 per 1K); everything else median 1.7; «the one on a diet who
   loves sweets» 0.95.
7. (owner, 2026-11-19: «بنك هووك ... ما يكون فراغات بالفيديو ... وفحص») The hook comes from
   `content-studio/research/hook-bank.md` (own skip by type: number rule 29.4%, question 35.0% Oct-Nov, mistake 33.5% /
   42.0%, plain name 47.4%; outside outliers: famous treat as a healthy swap 8.2x, benefit + surprising limit 8.3x and
   779x, routine 16.3x). After the hook, a short card on every shot: no stretch over 2.5 s without text. The edit
   script writes timeline.json (with META hook_formula and send_type); `content-studio/edits/_tools/hook_check.py`
   must score 8/10 or more before delivery.
8. RESULT FIRST (owner, 2026-11-19: «احنا أصلا عم بنبيع وصفات والصح يكون كل اشي باين في الأكل ... بنفس الهداوة
   لكن ب 60 frame rate والقوة بالأكل ... كل وصفة تكون النتيجة النهاية ... 3 ثواني على الأقل ببين الأكل»). Replaces
   item 2's "his face and glasses in a medium shot" for 0-3 s. Evidence: our highest-skip openings showed raw
   ingredients by 1-2 s (protein 61.1%, skewers 58.2%, steak bites 53.3%); eps 2-4 opened on raw curds and beans (ep 2
   39.6%); the top third of the 17 Nov swipe showed the finished food in the first second in 3 of 5, and ep 4's two
   outliers opened on the finished dough at the lens (8.3x, 6.1x).
   - (owner, same day: «الفيديو ... step by step الوصفة ... قبل الحمص حط المكونات كلها الدريسنغ بين المكونات ...
     القطة الأخيرة بتنحط بتعديل مش بتصدير») THE TAKE is the whole recipe step by step in the book's order: every
     ingredient seen going in, one by one (the dressing's too), every step once, the food big in every shot, hands in
     black gloves only; never ingredients already in the bowl, never a step skipped to make room.
   - The take's LAST shot is the finished dish, one locked continuous shot of 4-4.5 s, close, the food two thirds of
     the frame and sharp, one slow motion that shows its texture (a spoon pulls a scoop, a knife goes through, hands
     tear it open) with item 5's sharp sounds every 0.5 s; his face only in its last second, for the bite.
   - THE EDIT makes the result first: the last shot's first 3.5 s (no cut inside) go to 0-3.5 s under the hook, then
     the steps in order, then the last shot in full (the result again and the bite). The prompt never writes a
     separate result shot at the start.
   - Text: item 7 unchanged (the hook bank over the result, re-hooks, the answer and send cards at the end).
   - 60 fps: Seedance gives 24 fps; the edit interpolates the final cut with `minterpolate=fps=60:mi_mode=mci:
     mc_mode=aobmc:me_mode=bidir:vsbmc=1` (tested on ep 4's scoop and bite: clean in-between frames on calm slow
     motion). Read every in-between frame of a fast move before delivery. Whether Instagram plays 60 fps or serves
     30 is not settled (vendor guides disagree): read the posted file's frame rate through the API after the first one.
   Template: `content-studio/prompts/_template-result-first-20s.txt`.
The proof still owed: date bark v5 (flat) against v6 (same picture, dynamic) as two Trial Reels, same hour.

## BACK TO COOKCUT, 20 S (owner's call, 2026-11-15, after the two trial reads)
Owner: «احنا عم نلعب بنار الفيديو قصير كثير ونسبة إكمال لازم تكون ٪60 لينفجر ... الفيديوات مش لازم يكونو أقصر من 12 ...
جمهور Rima بختلف عن جمهوري بكثير ... منكتب prompt عن طريق كاوكت ومنركز بالفيديو على الصوت طول الفيديو وضربة عنف واكشن ...
وبتعمل edit زي المحترفين ... كل 3 ثواني hook».
- Every new reel: a cookcut prompt, 20 s, his identity and kitchen, a violent punch with its loud sound every 3 seconds
  (0, 3, 6, 9, 12, 15, 18 s), loud sound in every frame; the payoff last, nothing after it.
- The edit: 12 s or more (14-16 s from a 20 s take), a punch-in on each impact, the loudest sound on the money shot,
  pp.py flags 0, cards on the punches.
- The Rima way (her reel as @Video1) stops here: her audience is not ours. First: prompts/w4-beef-shawarma-20s.txt.
- First read (beef shawarma, 1 h 38 min, edit 15.75 s): skip 31.5%, avg 9.4 s (60%), 94 / 81 / 69% at 1-3 s, then -22
  points at 3-5 s (the toss and the raw tower), a steady slide to 26% at the end; 0 shares, 0 saves.
- v2 was tried (prompts/w4-beef-shawarma-20s-v2.txt: raw steps by 3.6 s, a punch about every 2 s, a card every 2 s with
  an animated entrance) and read worse at the same age: 91 / 67 / 52% at 1-3 s against v1's 94 / 81 / 69%, 17% at the end
  against 26%, half the reach. Its opening held the cleaver 0.71 s before the raw bowl (v1: 1.42 s, two strikes, his
  face) and replaced the hook card at 2.0 s (v1: 2.75 s). In both, the first steep fall sits where raw meat fills the frame.
- So the template is v1 (prompts/w4-beef-shawarma-20s.txt and edits/beef-shawarma/edit_shawarma.py): an action opening
  with his face held about 1.4 s, the hook card held about 2.75 s, a card about every 3 s on the punches, the end on the
  bite. Each new reel changes one thing against it. Rima's recipes are written into this template (her recipe, our
  cookcut film), never as @Video1.

## THE OWNER'S ADDED TOOLS (2026-11-15): what each adds, what we already had
Owner: «ضيفتلك بعض مهارات جديدة للبرومبت والتأثير ... مهارات جديدة لإنستقرام ... قارن بينهم». Read 2026-11-15.
- instagram-agent-skill (Jake Schincariol, 13 skills): ig-reel, ig-viral and ig-profile are the pack already in use (the 26
  hook formulas, hookscore, the outlier swipe); ig-story, ig-plan, ig-comment and ig-reply are already in the routine.
  New for us: ig-human (humanize.py and detect.py strip AI tells from a caption) and ig-caption (a caption linter).
- master-skills/virality: the same 26 formulas plus hard rules. Already ours: one comment keyword, 3-5 hashtags, no em
  dashes, a rehook mid-way, copy the formula. Not yet tested here: the hook leads with a concrete payoff (a number) on the
  first card; the caption's first line is the keyword ask; a 2-4 word cover.
- master-skills/edit: built for talking heads (dead-space cuts and word captions; our reels have no speech). Worth taking:
  a true peak of -1.5 dBTP; a music bed about 15 dB under the main sound, faded 1 s before the end; text that enters in
  4-8 frames with a strong ease-out instead of appearing flat; a still checked at every join.
- transcribe (yt-dlp + faster-whisper): instagram.com is blocked from this container but works from the Higgsfield
  sandbox: `HOME=/home/user python3 -m yt_dlp -o "%(id)s.%(ext)s" URL` saved fiteat.rima's DenPO3Gt74j at 1440x2560 with
  sound, no ScrapeCreators credits (2026-11-15). Reference reels come this way from now on; ScrapeCreators only for
  account lists and play counts.
- promptmaster: when a short owner message can be read two ways («نفس البطاطا»), restate it as one exact task in one
  line before doing it. The standing rules stay in CLAUDE.md and this skill.

## THE 1-2 S DROP (2026-11-17, the 24 h curves; owner: «مش عرف ليش الناس بتفل»; the guide's step 5, our winner next to our flops)
| Reel | 0-1 s on screen | 1 s | 2 s | 3 s | end |
|---|---|---|---|---|---|
| Crinkle Cake (142.7x) | an unfinished shape nobody has seen, nothing finished before 7.5 s | | | | 56% |
| Date bark v4 | the finished bar snapped (the answer), then raw dates at 0.96 s | ~90% | ~52% | ~43% | ~14% |
| Protein flatbread v9 | an empty pan and his face (no question) | ~75% | ~40% | ~35% | ~12% |
| Tacos | the plate | ~90% | ~60% | ~45% | ~18% |
All three flops lost 30-38 points between 1 and 2 s whatever the dish, the hook words, the card style or the sound.
The cut count is not it: the outside 8x reels also cut 0-4 times in 0-3.5 s (scdet, swipe-2026-11-17). Rule from now:
no payoff flash; frame one is an unfinished picture that asks a question only the end answers (the crinkle way), the
hook says what it will become («رح يصير سنيكرز»), nothing finished before the middle. Test: date bark v5 (media
254feefa) against v4's 52% at 2 s; the bar is 65% at 2 s.

## IDEA FIRST (owner, 2026-11-17: «مشكلتنا بالفكرة مش بالفيديو» ... «بلش»)
No prompt is written before the idea passes `.claude/skills/idea-lab/SKILL.md` (7 of 10 or more: the send sentence,
outside evidence as outlier multiples, the book, the 6-word hook, a number or identity, the sound, a series slot).
Log: content-studio/idea-lab/ideas.md. Evidence: content-studio/research/swipe-*.md.

## THE SHARE REEL (owner's call, 2026-11-16, second call: «هون اجى دورك بالهووك والدعوة الفيروسي غير طريقة كل شغلنا السابقة لأنها ما نجحة بالهووك والدعوة خليها مشاركة ... حتى العنوان أضف في home made وقصر الكابشن والعنوان اقوى هووك بحث او بس عنوان قوي وهاشتاغ وتعليق مثبت فيو التفاصيل حتى التصميم الكتابة اشتغل على مهارة المحترفين بالكتابة والانيميشين»)
Replaces the «في غلطة وحدة» formula of THE HOOK RULE below (its open-question test stays). First use: Protein from
the Book ep 1 (edits/protein-ep1-cottage-cheese-flatbread/), measured by sends per 1,000 reach (report, 2026-11-16).
- Hook, 0-3 s: 6 words at most, nothing else on screen in 0-3 s (no pill, no English) (owner, 2026-11-17: «اول ثلاث
  ثواني الهووك 6 كلمات بس ... نفس الاستراتيجية بس الكلام موزع ... والجواب بنهاية»). A paradox or a promise with a
  number, never a question and never the answer: «خبز [بلا طحين]» + «~37 غ بروتين» counting up. The picture keeps a
  question open (liquid -> bread? made of what?).
- The answer to the hook lands at the end, before the share card: «السر: [جبنة قريش وبيضتين]».
- Middle cards tell the story in 2-3 words each, a new one every 2-3 s: «لسّا سائل…», the time pill, «وصار خبز!»,
  a proof («بينلفّ وما بينكسر»).
- The call on the video is a share card for the last 1.5 s or more: «ابعتها للي دايماً بيقلّك:» / «ما بقدر أترك الخبز»
  with the paper plane, the English inside the card, the series pill above it. It names one person the viewer knows. No keyword card on the video.
- Caption, short: line 1 the search title with Homemade ("Homemade Cottage Cheese Flatbread (~37g Protein, No
  Flour)", the SERP's own shape), line 2 the same share line, one short paragraph (what it is, the episode, where the
  recipe is: the pinned comment, or the keyword for the recipe and the free PDF), the purchase line, then Arabic the
  same way, 3-5 hashtags.
- Pinned comment: the recipe from the book word for word in both languages, a halal line, the keyword for the PDF.
- Cards from 2026-11-17, second call (owner: «الكتابة بدون ملصق وبخط كتابة مرتب ويطلع صوت الكتابة هي وخفيف على
  الشاشة»): content-studio/anim-typed.mjs (sandbox /home/user/ov/typed.mjs). No boxes and no labels at all: white
  El Messiri (Arabic) and Playfair (English) with a soft shadow, typed letter by letter (26 letters a second), a light
  key click on each letter mixed after the shape at about -24 dBFS (edits/date-snickers-bark/edit_date_bark.py), a soft
  dark glow with no edge behind the lines only where the picture is bright, little text (one or two lines a card).
- The first editorial try (white labels), replaced the same day:
  Cards from 2026-11-17 (owner: «الكتابة والتصميم ... احلى من التصميم ابيضّ او اسود والهووك ميل ig viral، مش نفس
  تصميم الي قبل»): content-studio/anim-editorial.mjs (sandbox /home/user/ov/editorial.mjs), the look of the swipe
  file's top reels: the hook as a white serif title on the food with no box (El Messiri 104 px + Playfair caps), the
  series as a small line, statements and the share line on Instagram's own white label with black text; quiet motion
  (a soft rise and de-blur, the caps closing their spacing, a fade). Mockup: Higgsfield media 33d2fd9b.
- The earlier kinetic style (protein ep 1, kept for reference): content-studio/anim-kinetic.mjs (sandbox /home/user/ov/kinetic.mjs): words land one by one (rise, overshoot,
  de-blur, 2 frames apart), the key words get a gold marker block that sweeps in with a shine, numbers count up, the
  series pill has a pulsing gold dot, the English wipes in (bidi isolated), the share card's plane flies out and back
  with a ring pulse, every block fits x 230-850 and drifts up 10 px while it holds.

## THE HOOK RULE (owner's call, 2026-11-16: «انت أعطيت جواب للمتابع ... غلطة 1 بتخربلك الكروسون وكذالك على الوصفات الأخرى والجواب بنهاية الفيديو ... انت ضعيف بكتابة hook»)
(The formula below is retired by THE SHARE REEL above; the open-question test at its end stays.)
The hook never gives the answer. «الكرواسون المنفوخ هو الغلطة» told the viewer the answer in the first second, and the
middle card «تحت طنجرة تقيلة بيصير كراميل» told it again. Every reel from now on, this formula (the crinkle sales cover
already had it: «الغلطة اللي بتخرّب الكرنكل»):
- 0-2.75 s: «في غلطة وحدة» / «بتخرّبلك [الأكلة]» / "One mistake ruins your [dish]": the mistake is not named.
- Middle cards keep the loop open and never answer: «عرفت شو هي؟» / "Spotted it yet?", «ركّز عالصوت 🔊» / "Listen closely 🔊".
- The answer only at the end, over his bite after the payoff: «الغلطة: [the mistake]» / «[the fix]».
- The formula repeats on every reel by the owner's call; the rotation rule in hook-log.md does not apply to it.
- The caption's title line follows the same rule (no answer in the title).
- The test is the question left open, not the wording (owner, 2026-11-16: «بالكرنكل كان مكتوب الربطة بين الطبقات هي
  الغلطة والمشاهد كان يستنى وين الطبقات»). The crinkle named its mistake over a shape that showed no layers and no butter,
  so the viewer waited to see where the butter goes; the pour answered it at the end. The croissant named «المنفوخ»
  while the rolling pin flattened it at 0.2 s, so the question closed at once. Before every render: after the hook
  and the first 3 s, what is the viewer still waiting to see? If the picture answers it before the last 3 s, rewrite
  the hook or the cut.

## THE CARD STYLE (owner's call, 2026-11-16: «ليش ما تعمل الكلام effects animation باحترافية وغير الستايل الأبيض مش حلو»)
The flat white text with a black stroke is retired. Every card is an animated sticker in the brand's gold and black,
rendered frame by frame by `content-studio/anim-cards.mjs` (sandbox copy /home/user/ov/anim.mjs, checked by md5):
- line 1 on a gold gradient box (#F8D978 to #D99A26) in black Tajawal 900, tilted -2°, a white shine sweeping it once;
- line 2 on a black box with a gold border, gold text, tilted +1.6°; an optional small gold title pill above; the
  English line small and white on a dark pill, wrapped inside 520 px;
- each line pops in with an overshoot (0.4 to 1.0 over 7 frames, 3 frames apart) and fades out in the last 4 frames;
  any line wider than 600 px shrinks to fit, so every card stays inside x 240-840.
The edit overlays each card's PNG sequence at its start time (setpts offset, eof_action=pass). First use: the croissant
edit v4 (edits/flat-crispy-croissants/edit_croissants.py).

## THE SOUND FIRST (owner's call, 2026-11-16: «الكرينكل نجح من الصوت مش من الهووك»; every prompt and every edit)
The Crinkle Cake's loudest moment was a hard dry crackle at 0.3 s (crinkle-15s-v2-base.txt). Every reel: the first
impact (0.1-0.4 s) is the loudest sound of the reel, in the prompt's AUDIO line and in the edit's SHAPE (a lift after
the compressors on the first strike); the payoff is the second loudest, with its dip before it. Check with pp.py's
"loudest" list: the 0.0 s window first.
Measured 0-3 s, dB against each reel's own median, 0.25 s windows (2026-11-16; owner: «قلت لك من قبل ركز على الصوت وهاذا
بين بأول ثلاث ثواني بالكرنكل وفطيرة المعكرونة»):
| Reel | 0-0.5 s | 0-3 s mean | Loudest moments of the reel | End |
|---|---|---|---|---|
| Crinkle Cake | +5, +8 | +2.2 | 2.5 s (+12), 1.5 s (+11), 0.25 s (+8): all three in 0-3 s | 56% |
| Honeycomb pasta pie | +5, +4 | +0.2 | the end | 36-39% |
| Shawarma v1 | -2, +1 | -1.0 | the end (14 s) | 26% |
| Skewers A | -2, +3 | -1.1 | the end (10.25 s) | 17% |
So every edit: 0-0.5 s at least +5 dB over the median, two or three hits in 0-3 s, no 0.25 s window in 0-3 s under
the median; checked with the same 0.25 s profile before delivery.

## THE RETENTION ENGINE (2026-11-15): read content-studio/research/retention-engine.md before every prompt and edit
What grabs attention and holds it to the end, split into MEASURED (our reads) and CRAFT (sound and editing practice not
yet measured here): the sound rules (a transient in the first 0.3 s, a rising energy curve, a dip before the payoff,
sound leading picture by 3-4 frames), the picture rules (looming motion, his face first and last, a visible change in
every shot, a mid-point surprise, a loop seam), the open loop (promise in 3 s, payoff only in the last 3 s), the edit
techniques and the prompt blocks to paste.

## COMPLETION FIRST (owner's call, 2026-11-15: «المهم والي لازم ينعمل انو نخلي المشاهد يكمل»)
Watched to the end, on this account (first reads):
| Reel | Length | End | Last shot |
|---|---|---|---|
| Crinkle Cake | about 12.8 s | 56% | the pour, the question card |
| Dubai pistachios | 11.1 s | about 38-45% (avg watch 120%) | the snap |
| Tostadas trial (no break) | 7.6 s | 39% | his bite |
| Pasta pie | 11.9 s | 36-39% | the slice crunch |
| Tuna egg v4 | 7.8 s | 32% | the yolk cut |
| Shawarma v1 | 15.75 s | 26% | the cut, his bite |
| Shawarma v2 | 14.5 s | 17% | the cut, his bite |
| Tortilla skewers A (trial) | 12.0 s | 17% | the tear, his bite (86 / 65 / 46% at 1-3 s; -16.5 on the oven-glass bake) |
| Tortilla skewers B (regular, 10 reached) | 12.0 s | 12% | the tear, his bite |
| Tuna egg trial (raw steps after the yolk) | 8.25 s | 13% | raw ingredients |
- Never anything after the payoff (the tuna trial: -15 points in the second the raw steps began).
- Raw food never fills the frame for more than about 0.6 s at a time (the first steep fall in every reel sits there).
- The ends near 40% are 7.6-12 s; the owner's floor is 12 s. The first test: the shawarma completion cut (12.38 s, the
  v1 take and cards, only the pace changed; edits/beef-shawarma/mk_completion.py).

## THE PASS MARK (owner's call, 2026-11-15; every reel, first read)
Owner: «السكيب لازم تكون نسبة من 20 إلى 35 % والإكمال ل 40% الحد الادنى هيك الفيديو بكون فاشل ... ما بدي اضلني عالق ب ألف
مشاهدة وخمس آلاف». A reel passes only with skip 20-35% AND 40% or more watched to the end; anything else failed, whatever
the views; 60% to the end is the owner's breakout target. Every edit is built to this mark before delivery, and every
read reports both numbers first.
Our own reels against the mark (the "Go Viral" guide's step 5, winners next to flops; on screen in 0-2 s):
| Skip | Reels | On screen in 0-2 s |
|---|---|---|
| 25.8-35.0% | chips 25.8, mac & cheese balls 28.5, chickpea bark 28.9 (API), pasta pie 31.0, Dubai 31.9, Big Mac tacos 33.1, arancini 35.0 | an action or a shape in motion (a smash, the shape pressed, his face already working) with a loud sound; no raw ingredients |
| 42.3-62.0% | tostadas 42.3, steak 44.0, sweet potato 44.5, tuna egg v4 44.7, kibbeh 47.1, potato nests 47.7, honey 48.8, fettuccine 56.9, pasta 60.7, pan chocolate 62.0 | raw ingredients in 0-3 s (bowl, potatoes, flour, eggs, onions), or a calm finished dish |
Completion: the crinkle 56%, Dubai about 38-45%, the pasta pie 36-39%: none of the Rima-way reels has reached 40% yet.
First tests (2026-11-15, app reads at about 1 h; use the app's skip, the API's differed by 16 points):
- Tuna egg trial, shape first and the raw steps after the yolk: +5 to +11 points at 1-4 s against the posted one, then -15
  points in the second the raw steps start; the end 13% against 32%. Rule: nothing after the payoff; the reel ends on it.
- Tostadas v4 as a trial (no break hook): 93 / 81 / 70% at 1-3 s, skip 8.1%, end 39% (95 viewers). The same edit with the
  break in front: 82 / 56 / 37%. Its 0-2.5 s: the knife in the red tuna, the marinade, the sesame press, the sizzling sear.
- So the falafel posts as v3 (media 8fafa202): the shape first, the end on his bite, 6.12 s.

## THE CRINKLE WAY (owner's call, 2026-11-12; every reel; overrides every format and template below)
Owner: «احسن فيديو موجود الكرنكل وما في حل غير هيك: وصفة نفس شغل الكرنكل». Every new reel copies the Crinkle Cake reel's
work beat for beat, with a new book recipe. Sources: `content-studio/prompts/crinkle-15s-v2-base.txt` (the surviving
prompt text, verbatim), `content-studio/research/crinkle-posted-frames.jpg` (the posted file at 0.4, 2.2, 4.6, 6.6,
8.6 and 12.8 s). Record: 142.7x the median (~500K views), avg watch 10.2 s, 2.8 shares and 3.5 saves per 1K reach,
about 56% to the end at first. Nothing else on this account came close.

What the crinkle reel was (measured, not guessed):
| Part | The crinkle |
|---|---|
| Length | 15 s generation, 10 shots, Seedance 2.5 omni_reference, 9:16, 1080p, bitrate high, audio on |
| The 1.0 s gate | shot 1 a closed top-down of a shape nobody has seen (scrunched phyllo standing packed in a black tray, his hand pressing it); the hook card from 0.2 s; a hard dry crackle at 0.3 s, the loudest sound of the reel |
| The story | the recipe's one counterintuitive step: the hook names the mistake («الزبدة بين الطبقات هي الغلطة» / "The butter between the layers is the mistake"), the middle proves it on the dry baked shape («لسا ما نزلت ولا نقطة زبدة» / "Still not a drop of butter"), then the right way («هون بتنزل. بعد الخبز مش قبله» / "Here it goes. After the bake, not before."), then the pours |
| Order | the book's steps in order: shape, oven, the dry crisp macro (a finger touching the spikes), butter pour, custard whisked, the custard and syrup pour over the hot shape with steam |
| The payoff | nothing finished, golden or syruped before 7.5 s; no payoff flash at the start; the last pour is the end |
| The end | a question card («بتدهن كل طبقة زبدة؟» / "Do you butter every layer?") |
| Cards | small white text, no box, the middle of the frame, Arabic and English lines; the recipe title line «كعكة التجاعيد (مواكاشا)» / "Crinkle Cake (Muakacha)" with the hook at frame one |
| Shots | every cut changes both angle and height; a physical event every 3-5 s; the sound changes on every cut |
| Look | black-on-black kitchen, one warm 2700 K pendant pool raking from camera left, everything else black; deep blacks, golden highlights, film grain; locked tripod or a slider of 12 cm at most, no handheld; 35 mm wides, 50 mm mediums, 100 mm macro |
| Cook | his bare clean hands, a matte black chef jacket with rolled sleeves; no face in the shots on record |
| Sound | real close-mic sound; the posted reel also carried music (its API media_url is missing because of it) |

Every new reel, the crinkle way:
1. Recipe: from the book, word for word, with (a) a shaping step that makes a shape nobody has seen, (b) one step that
   goes against habit and can be called the mistake (a chef's note or a step that surprises), (c) a pour or a sound
   at the end. Book recipes in this family: Honeycomb Pasta Pie N° 094 p241 (tubes standing packed like the crinkle,
   sauce pushed down, the honeycomb slice), Flat Crispy Croissants N° 103 p252 (flattened, pressed, the candy crack),
   Upside-down Puff Pastry Tarts N° 043 p190 (filling first, the flip; chef's note: flip while hot).
2. Prompt: start from `crinkle-15s-v2-base.txt` (look, light, camera, grade), then 10 shots in 15 s in the table's
   order: the shape at frame one, the mistake card at 0.2 s, the loudest sound at 0.3 s, the proof in the middle, the
   right way, the payoff at the end only.
3. Cards: the crinkle's four beats only (title + mistake hook, proof, the right way, a closing question), small, no
   box, middle of the frame; the keyword CTA moves to the caption and the pinned comment.
4. Edit: no flash, no reorder. Owner on the pasta pie (2026-11-12): speed every slow shot (1.2-2x; a push-in on a still
   opening), make the crunch or crackle the loudest sound (gain and a lift at 3.5 kHz), and his face may stay in a shot.
   Length about 12 s (owner on v2 at 9.2 s: «الفيديو صار قصير كثير»): keep speeds near 1.0-1.3 and give calm shots a slow
   push-in instead of more speed. Arabic spelling (owner): «موزريلا».
   Then the checks below (pre-publish, opening, phone check).
5. Generation: the owner's unlimited on higgsfield.ai renders 720p only; anything higher costs credits. Keep 720p and
   upscale to 1080x1920 in the edit, unless he asks for credits. No AI upscale on top (owner, 2026-11-13: «لا خلاص انت
   بترفع 1080 خليه ما هو»; the upscale tool gives no price before it runs). The unlimited runs to the 24th of the month;
   after it he goes back to generating with credits.
Proven (2026-11-13, 2 h): the Honeycomb Pasta Pie in the crinkle way had skip 31.0% and avg watch 8.84 s (74%), about
84% still watching at 2 s and 39% at the end, against 59-62% skip for the three reels before it. Owner: «لقينا الخطة».
Shares were 0: the next lever, inside the crinkle way.
One-angle variant (owner, 2026-11-13, short ribs): «نفس أول زاوية الكرنكل ضل ثابتة لنهاية الفيديو». Measured: "copy ONLY its
first shot" of @Video1 did not hold the angle (take f4319e52 came back at 45 degrees with the lamp in frame); a FIRST FRAME
did (takes 37deab2c, b8ae3a58). The first frame: an image edit of the crinkle's own first frame
(content-studio/research/crinkle-first-angle-9x16.jpg) with the new food in the same tray, angle, light and hand, set as the
start frame (@Image1). Every new reel gets this image prompt (owner: «كل فيديو بنعملو بتعطيني prompt جديد لصورة»).
Second read of the pasta pie (2026-11-13, screenshot 7:11): skip 34.8%, avg 8 s; retention 94% at 1 s, 72% at 3 s, 57% at
5 s, 36% at the end. Steepest: 1.5-3.0 s (-17 points; the piping shot with his face, the hook card still on), then 3.0-5.5 s
(-17 more; the card changes to the proof at 2.96 s and the sound is the reel's quietest at 3.0-4.0 s, 62-63 dB against a
median of 71). Owner: «موت شوي بثواني بعد الثلاث وهي الريهووك صوت». From now: the sound levelled with no quiet second
(the short ribs build: QUIET 0).
One-angle step-by-step (owner, 2026-11-13, an idea on top of the crinkle way): «ثبات بزاوية الكاميرا الاولى الكرنكل من فوق،
والستيب باي ستب بروح وباجي، الكاميرا ثابت من فوق، والصوت مضخم طول الفيديو». One locked top-down shot from a first frame
(the crinkle's own first frame, or an edit of it with the new food); the steps come and go in front of the camera (hands in
and out, the tray out of frame and back baked in the same place); a loud sound in every frame, levelled in the edit.
First: prompts/w4-spinach-lentil-crinkle-oneangle.txt.
Oven leak (four pizza takes, 2026-11-13): with the crinkle reel as @Video1, its oven shots (2, 3) bring its phyllo peaks
whatever the prompt says; the edit cuts them (as on the chickpea bark). Naming the food in every shot fixed the other shots.
Open (owner to decide): the cook's look. The crinkle had bare hands and a black chef jacket; rule 4 above says black
gloves, white t-shirt and apron. Ask once; until he answers, rule 4 stands.

## THE OUTSIDE-ACCOUNT WAY (owner's call, 2026-11-13: «منطبق استراتيجية مضمونة من برة حساب قوي»)
Full read: `content-studio/research/rima-reverse-engineer-2026-11-13.md`.

Data source: ScrapeCreators through Composio (connected 2026-11-13; the free plan has 100 credits, so pull lists once and
save them to /mnt/files/ on the workbench).

What it proved:
- **The edit is not what decides it.** Our Garlic Chicken Pasta copied fiteat.rima's 11.1M pasta shot for shot:
  - 45 cuts against her 39;
  - louder (-14.5 LUFS against her -19.6).
  It made 1,822 views.
- **The concept decides it.**
  - Our one copy of her sweet potato family made 36,392 views and 221 shares, 12-24x our usual.
  - She made that family 7 times in 6 weeks; its median is 6.1M against her 1.0M.
  - We never made it a second time.

How to pick the next reel:
1. Pull the outlier reels of the reference accounts: plays far above the account's own median, in the last 90 days.
2. Prefer a family that already worked on our account.
3. Make the top concept with halal food, in his kitchen. The reference reel is @Video1, and every shot names our food.
4. Edit to the reference's own shot timeline, second by second. Its frame 0, no payoff flash in front of it.
5. Text, the v4 way (owner, 2026-11-14, after the steak read: 90% at 1 s, 55% at 3 s, the drop on the raw steps;
   «عدل جميع الفيديوهات ... خلي النص بنص ... text hook viral»):
   - the hook, from the tested bank, centred at y 860 from frame 0 to the end of the raw steps;
   - a rehook with another formula over the shaping and the bake;
   - the keyword («اكتب «X» 👇» / "Comment X 👇") over the payoff to the last frame;
   - the raw steps in the 1-3 s window run faster (1.5-2.0x) than the rest;
   - check before upload: pp.py DEAD 0, SLOW 0, QUIET 0 over the whole reel, the last held shot included (speed it up
     or cut its still tail); every card inside x 230-850 (`convert -alpha extract -threshold 8% -format %@`);
   - the hook and rehook formulas never repeat the reel before or after, and the worn-out list in hook-log.md holds
     («دقيقة كل جهة» counts as «٣ / ٤ دقايق كل جهة»);
   - tools: `content-studio/edits/_tools/hook_patch.py` (re-cut a built edit) and `mk_16th.py` (build a new one).
   - no fake hooks (owner, 2026-11-14, after the tostadas read: «خربناه بكسرة الصحن ... خلينا على شغلنا ريما وتنويع
     بالهووك تاكست»): no break, no near-fall, no staged mistake in front of the reel. The variety is in the text hook.
6. Run the family as a series (one a day while the unlimited runs).
7. Read each reel at 24 h against the sweet potato: 23K at 21.5 h, 8.7 shares per 1K reach.

Comments are her engine: 25-35K on her top reels, because each comment keyword gets something free (the recipe, a PDF).
Owner, 2026-11-13: ours now sends the reel's recipe free plus the book link (see "The comment keyword" below).
First reel: `content-studio/prompts/w4-sweet-potato-steak-bites-ref.txt` (her 16.4M Steak Bites).

Cadence (owner's call, 2026-11-13; until 24 Nov):
- Two reels a day at 3 pm and 10 pm Amman time (12:00 and 19:00 UTC), on the unlimited.
- Calendar and pipeline: `content-studio/plan-2026-11-14-to-24.md`.
- I write each prompt the evening before, with her reel uploaded as @Video1.
- Her signature shape is the glass-pressed cup; never two cup reels back to back.
- Pasta and tray formats stay out until a read says otherwise.

## THE WORKFLOW, STEP BY STEP (owner's call, 2026-11-10; read this first, every request)
The owner's words: every recipe from the first step to the last, everything shown, professional, cookcut, the same
strategy every time; no boring second or fraction of a second, never too little movement; we sell recipes, so the
food is always visible. Every request below runs through all the skills, guides and checks we have, step by step,
at the standard of an editor and director with 30 years in production.

1. **Last results first.** Read the last reel's numbers and analysis (generation-log.md results, hook-log.md, the
   owner's 24 h and 7-day insights). Write the "fix from the last results" table at the top of the new prompt
   file. Example: Dubai pistachios (owner, 2026-11-10): views good, engagement weak (0.6 shares and 1.7 saves per
   1K at 18 h), so the next reel needs a reason to save and send: every step readable, the recipe promise kept.
2. **Case study.** Read `content-studio/research/chef-transitions.md` (how cooking creators make a recipe flow) and
   pick 4-6 match pairs for this recipe's own tools.
3. **Prompt.** cookcut + the pistachio shot grammar + the permanent kitchen (@Image2) + his face (@Image1); every
   recipe step from first to last on screen, in order, his gloved hands doing it; smooth gimbal moves with hard
   impacts; something new every second, no still or empty fraction of a second; settings listed in the file
   (bitrate_mode high). Then the pre-generation check (below) and the exact price.
4. **Generate only on «ولد».** Then the re-read frame by frame (After every generation); errors reported first.
5. **Professional edit** (Higgsfield sandbox, 0 credits), like top food creators: cut on motion peaks and match
   frames, on-screen hits laid on the cuts, punch-in zooms on the beats, speed ramps only on calm stretches, text
   that pops in and never covers the food, a gold label or ring on the hero food where it helps, the money shot the
   loudest at -14 LUFS. Export 1080x1920. prepublish.py must print no DEAD and no SLOW anywhere (the owner's "no
   boring fraction of a second"), then the 390 px phone check. Render each segment to its own file, then join
   them: a cold open taken from the end of the take froze a one-pass render for 14 s (Pan Chocolate Cake). Check
   the last frame of every segment for a stray frame of the next shot (input seek lands about 2 frames late).
   Export at the source's quality, never below it (owner, 2026-11-12: «الفيديو مش بنفس الجودة»): a 4K 10-bit take
   stays 2160x3840 and is encoded once to HEVC Main 10 with BT.709 tags (hvc1); a 1080p take stays 1080x1920.
   Compare the export's resolution, bit depth, bitrate and colour tags with the source's before delivery.
6. **The package.** Hook text and on-video cards (hook-log rules, hookscore), SEO caption, pinned comment with the
   keyword, the engagement round and posting time, and 4-5 story frames (owner, 2026-11-11): images generated for
   the stories, not necessarily cut from the reel, in the ig-story shape (open with his face, 2 middle frames, the
   ask sticker at frame 4, the close with a countdown, then share the reel with one line). Text rendered with
   overlay.mjs inside y 250-1600; stickers added in the app. Unlimited image generations work only on higgsfield.ai,
   not through the MCP: generating here costs credits (Nano Banana Pro 2 a frame), on the site the prompts are
   free. Example: content-studio/week3/honey-cake-stories.md.
7. **Results back.** The owner sends the numbers at 24 h and 7 days; log them; compare at the same age; the
   analysis feeds step 1 of the next recipe.

On request, the same standard: hook text or a video hook; a viral content strategy for the next 30 days (the
"Go Viral With Claude" guide below); an analysis of results; a prompt with fewer errors; a professional edit and
export; the check. One step at a time, each step shown before the next.

What a prompt can and cannot promise (say it plainly, never promise zero errors): the checks prove the TEXT is right
(every step, order, food lock, identity, settings). The model's drawing is not guaranteed: every generation in
generation-log.md had at least one error, and Seedance follows a shot map only roughly. The protection is the
frame-by-frame read before any edit, a 60-credit draft when the owner wants to see the take before 320, and the
edit, which can re-cut, re-time and re-sound but cannot fix a wrong food.

### The "Go Viral With Claude" guide (Maverick AI, October 2026; the owner's PDF), in our terms
1. Strategist brief: niche, audience, why people follow, formats, tone, filming limits; ask up to 5 questions.
2. Decode the niche: 5-10 real winners (outliers against the creator's usual numbers), with hooks and transcripts;
   say when a link or video cannot be read.
3. Export the Instagram data (Meta Business Suite, one row per video); audit it before ranking.
4. Rank by follows and by follows per 1,000 views (follows / views x 1000); compare posts at the same age.
5. Study our winners next to our flops.
6. Voice: write in his voice (this skill and the hook log).
7. 30 days of scripts with a posting schedule; film a batch; log script, pattern, URL, dates, views, follows.
8. Review each batch: 3 patterns to continue, up to 3 to adapt, 1 new experiment; never drop a topic for one weak
   video: check the opening, the demo and the timing first. "A great hook, then nothing": make the demo deliver
   what the opening promised.
Bonus prompts: 50 hooks by type, one video into ten posts, trend-jack in our voice, 5 repeatable series, rewrite a
stiff script. Missing follows per video: analyse views, reach, saves, shares and watch time, never estimate follows.

## What the data proved (keep using)
- Virality Predictor (Higgsfield) does not rank this account's reels: Crinkle Cake 142.7x scored 44, sweet potato 9.8x
  42, kibbeh nests 0.3x 43 (`content-studio/research/virality-predictor-test.md`). Never use its score to judge or pick a reel.
- The best reel (rice paper chips, 73% avg watch) used the chips-style prompt below:
  face in motion, violent actions, cuts every 0.5-1.5 s, loop back to the start.
- Every reel with a **text box in the first 2-3 s** had a cliff at second 1-2. The same
  chips footage with a big hook box raised skip rate from 25.8% to 37.5%.
- Raw-ingredient openings and calm top-down AI footage dropped viewers at second 1-2.
- One single 18 s generation cannot follow a 37-cut reference; do not promise a 1:1 match.
- Mala (slow macro opening) 53.1% skip; feta (wide raw-ingredient opening, Wan footage)
  51.4% skip. Both lost half the viewers by second 2. Frame one must already be action.
- Big Mac tacos (Katana, 5 clips, 608 credits, 10.75 s, action from frame one): 33.1% skip,
  7.34 s avg watch (68%), about 28% to the end, 1 share and 2 saves on 2.4K views after 3.5 h,
  91% from the Reels tab. No cliff at second 1-2 any more; the loss is a steady slide in the
  middle. Next test: arancini, one locked-camera Seedance clip, one top hook only.
- Dubai Chocolate (10 s): 7.1K views, 8.86 s avg, ~45% to the end, 0 shares 4 saves. Good
  completion alone did not spread it. Maqluba (19 s, static finished-dish first frame): 5.3K
  views, 11.23 s avg, ~30% to the end, 15 shares 17 saves (2.8 shares per 1K views, the best
  rate, above crinkle cake's 2.0). A reel needs both completion and shares. Next test: Maqluba
  again in the 12 s chicken-parm format, flip as the payoff (topic fixed, format changed).
- Mac & cheese balls (Seedance 2.5 with a competitor reel as video_references for motion only,
  book recipe p329, 9.5 s, short on-screen cards of 6 words or fewer, each line scored 85+ with
  hookscore): 28.5% skip, 7 s avg watch (74%), ~35% to the end, 1.9K views in 80 min (faster than
  the typical reel). AI rendered the inside as plain cheese with no macaroni: always ask for the
  filling to be visible ("many macaroni tubes visible in both halves") and QA the break shot.
- Completion to the end is the owner's target metric (45-60%; most reels sit at 20-35%, Crinkle
  Cake started at 56%). Hold the payoff (result, break, jiggle, cut) for the last 1.5 s and never
  show the finished food earlier: mac & cheese v3 moved the break shot to 1.2 s and ended at ~35%.
  Use a loop ending. No text on the payoff, and the share ask stays off the video.
- Recipe numbers on the site (`N° 056`) are the book's recipe numbers (cornflake tenders N° 076 =
  «رقم 076», Arabic PDF page 219 of 380), not page numbers. Find the page by that number.
- Gochujang chicken (Genjutsu Lite, motion from a reference video, 2 x 10 s): the chicken changed
  shape in almost every shot (big piece, breasts, strips, cubes, balls, flat patties) because the
  prompt said "chunks" once while the reference showed long strips. With a motion reference, pick
  the food shape the reference already has, give exact size and count, repeat it in every shot,
  and list the wrong shapes in AVOID (balls, cubes, patties, breasts, bones, empty plate).
- Fettuccine (Genjutsu Lite, 11.4 s, opened on the finished creamy pasta, hook card in the middle
  of the frame over the cream sauce): retention read off the graph ~90% at 1 s, ~60% at 2 s, ~45% at
  3 s, ~35% at 4 s, ~20% at the end; 83.9% of views from the Reels tab. The cliff is in seconds 1-3:
  a calm top-down shot of the finished dish (the payoff shown first, nothing new for 2.7 s) and white
  text on a light cream background that is hard to read at feed size. Next test, one variable: open on
  the loudest action shot and keep the finished dish for the end.
- Several variables changed per post taught nothing. One change per post, log the numbers.
- Stuffed sweet potato patties (27 Oct; Genjutsu Lite motion from a competitor reel, recipe from that reel, 11.58 s,
  1 s cheese-pull flash at the start then the reference order, 3-line hook for mothers «الطريقة الوحيدة ولادك ما
  بيحسّوا بالسبانخ», CTA «الوصفة بأول تعليق. احفظها», daily engagement round running): 23K views in 21.5 h (7x the
  median), 99.4% non-followers, skip 44%, 7.56 s average (65%), ~31% to the end, shares 8.7 and saves 13.9 per 1,000
  reach (4x the medians). Retention ~90% at 1 s, ~70% at 2.5 s, ~57% at 3.5 s: right after the flash the reference
  goes to calm raw steps (potato on a tray, fork, oil). Owner's call (2026-10-28): keep this reel's strategy as it
  is, including the engagement round; only the hook and the video get better. Next improvements: hook in 2 lines and
  6 words or fewer; after the flash, no calm raw step (cut or speed the reference's slow opening 1.5-2x) so something
  new lands every second through 0-5 s.
- Multi-clip generations (Katana plates, re-rolls) forget the food between clips: the taco
  beef was thin in plates A/B and a thick burger patty in the lid-off and topping clips.
  Every clip after the first gets a frame of the previous clip's food as an extra image
  reference, the prompt states the food's exact shape ("thin smashed beef covering the whole
  tortilla, not a patty"), and QA compares the food shape across clips before delivery.

- No Secrets ad film (v3, posted as a trial to non-followers, 2026-11-12): retention about 90% at 1 s, 22% at 1.9 s,
  11% from 5 s to the end (19 s); comment rate 2.6% ("higher"), reposts 0; Reels tab 90%. The cliff is exactly the
  tablet close-up with the book cover and «٣٦١ وصفة؟!» (0.7-1.7 s): the product in second 1 reads as an ad and
  three viewers in four leave; the crinkle cake first showed at 8.7 s. The 11% who stayed watched to the end and
  commented. Rule: in an organic reel the book or any product never shows before the food; open on the food or the
  reaction, the cover only at the end.
- Account ranking (85 reels, read 2026-11-01, median 3,636 views; `content-studio/plan-week-2026-11-02.md`): hooks that
  state a food-science rule or "X is the mistake" with a number (Hollandaise Splits Above 65°C, Macarons Bake at 150°C
  Not 180°C, The Butter Between the Layers Is the Mistake) = 28 reels, median 1.6x and 8.7 s, against 0.9x and 7.8 s.
  Question hooks since October sit at 0.3-0.8x (only a real controversy worked: shawarma 3.3x). hookscore rates the
  winning lines 40-65: on this account the evidence outranks the scorer. Carousels reach followers only (116-271).
  Owner's call (2026-11-01): plan week by week on tested evidence only.

## The template (fill the [brackets] for any recipe; 12 s; Seedance 2.5, 1080p, 9:16)
```
A hyper-dynamic cinematic cooking video for [RECIPE NAME], exactly 12 seconds, cut like a trailer. Every shot is 0.5 to 1.5 seconds long, hard cuts on the beat, no shot lingers, relentless forward momentum. A high-impact PUNCH moment lands at 0s, 3s, 6s and 9s, each one as strong as the opening.

CHARACTER: the man in the reference image (@Image1) is the chef, exactly his face: Middle Eastern man, early 30s, thick mustache no beard, brown aviator glasses, thin gold chain, white t-shirt under a black apron with brown leather suspenders, black nitrile gloves. His face only ever appears in motion, never in a still shot.

RECIPE (follow exactly, every step once, in this order, nothing added):
[PASTE THE BOOK PAGE VERBATIM: title, INGREDIENTS, METHOD, CHEF'S NOTE. Do not write "from the book".]

0.0-1.0s PUNCH 1: [most violent first action of the recipe: slam / smash / drop / crack]. The camera holds steady on impact.
1.0-3.0s: [next 1-2 recipe steps, fast cuts]
3.0-4.0s PUNCH 2: Extreme macro. [biggest visual transformation: oil explosion / bubbling / melt / puff], debris or oil flying toward the lens.
4.0-6.0s: [next recipe steps, fast cuts], the chef's face sharp behind the motion.
6.0-7.0s PUNCH 3: [key move: flip / toss / pour / reveal], whip-pan into it.
7.0-9.0s: [final assembly steps, fast cuts]
9.0-10.0s PUNCH 4: Extreme close-up near the lens: [loudest texture moment: crunch / snap / tear / cheese pull].
10.0-11.2s: The chef takes one big real bite, the food clearly missing a bite.
11.2-12.0s: The chef grabs [the first ingredient of PUNCH 1] again and lifts it high, ready to slam, the motion continuing into the opening shot so the video loops. No cut to black.

VISUAL STYLE: high contrast, dark black kitchen falling to pure black, hard warm tungsten key light 2700 K raking from camera left, deep shadows, macro on textures, heavy motion blur on every fast movement, handheld shake on every impact, natural colours.

SOUND: heavy bass hit on every PUNCH, real cooking sounds on every action, one loud crisp crunch as the loudest moment. No music, no voice.

AVOID: cut to black, fade out, ending on a still, slow pacing, shots longer than 1.5 seconds, a still shot of the face, gentle placing, pork, bacon, alcohol, packaging, logos, text, extra fingers, deformed hands, distorted face.
```
Attach the user's face photo as Image 1. Price (live quote 2026-10-15): 12 s 1080p = 192 credits, 12 s 720p = 84 (confirm with get_cost).
Ready prompts live in `content-studio/prompts/` (Big Mac smash tacos, baked feta pasta).

## On-video texts (added in editing, after seeing the real footage)
**No box anywhere and no recipe-name label** (the user saw a skip spike when the name
appeared twice). Big white Arabic line with a dark outline and soft shadow, one key word in
gold (`<b>`), a small English line under it, slightly below centre. The recipe name may
appear once at most (in the hook), never as a separate label.

Structure: Hook -> Question/Delay 1 -> Rehook -> Question/Delay 2 -> Answer. The hook asks
a question that only the last shot answers; a new text lands every 3 s on a PUNCH.

| time | beat | text | length |
|---|---|---|---|
| 0.3-2.8 s | Hook | a question the ending answers (e.g. «برغر ولا تاكو؟») | 3 words |
| 3.0-5.8 s | Question/Delay 1 | keep it open (e.g. «لسا ما خلصنا 👀») | 2-3 words |
| 6.0-8.8 s | Rehook | the key move (e.g. «هون السر») | 2-3 words |
| 9.0-10.4 s | Question/Delay 2 | e.g. «اسمع الصوت 🔊» | 2-3 words |
| 10.5-12 s | Answer + CTA | the answer, small line «اكتب «…»» | 2-4 words |

From 2026-11-16 the share ask is also on the video, as the share card of THE SHARE REEL.
Generation stays on Seedance 2.5 with the template above (Wan and Genjutsu did not match it).

Text size and position (updated 2026-11-01, second read): the winners' own captions lead (format A above): one small
line, ~42-48 px, white, thin dark stroke, no box, on the cook's black apron in the middle of the frame. The rules
below (safe box, darkest band, overlay box check, phone check) still apply as checks; the 58 px top position came
from the kibbeh reel (0.3x) and is not tested.
Earlier rule, kept for hands-only shots: decided by the skills and a measurement, never by taste (owner, 2026-11-01).
- From ig-reel: every card inside the safe box (nothing above y 230 or below y 1440 of 1080x1920, the right 230 px
  clear), the hook up at frame 1, never where the caption sits (the bottom), 6 words or fewer per card.
- Position: the top of the safe box, card block starting at y 300 (y 230-270 is still covered on some phones),
  centred on x 540 so every line stays inside x 230-850. Kibbeh Nests measurement (luma under the text, lower is
  darker and easier to read): top y 300-480 = 47, middle y 640-850 = 89, bottom y 1060-1240 = 100 (10 of 21 half
  seconds over 100); the middle and the bottom covered the food and the reveal, the bottom also sat on the like and
  comment buttons. Food is shot in the middle and lower half, so the top is the free, dark band.
- Size: Arabic Tajawal 800 at 58 px, 10 px black stroke, dark glow (0 0 22px #000e, 0 0 44px #000d, 0 6px 18px #000e),
  line height 1.15, the key word in gold; English line 30 px, 6 px stroke. 58 px is the largest size at which a
  6-word card on 2 lines fits the 620 px safe width (Kibbeh Nests: «نفس الوصفة… / بس مش نفس الشكل» = 612 px);
  on a phone it reads at about 21 px, above the 32 px-at-1080 minimum of ig-carousel, and the block is about 200 px,
  10% of the frame. Never above 58 (it covers the food), never under 50; if a card is wider than x 230-850, shorten
  it, do not shrink it. Spec: `content-studio/edits/kibbeh-nests-cards.json`.
- Every reel: measure the three bands with prepublish.py (`--band 300 480`, `640 850`, `1060 1240`) on the no-text
  cut. Keep the top unless its luma is over 100 or a card there covers the action; then use the darkest band that
  leaves the action visible, never below y 1240. Check each overlay's box (`convert ov.png -alpha extract
  -threshold 8% -format %@ info:`) stays inside x 230-850, y 230-1440, and every card on a 390 px phone frame over
  its real background; if it is not readable at a glance, it is not done.
Time every text to the generated shots, never to the prompt timecodes. Cut any shot that
breaks the book recipe, shows logos or misspelt packaging, or invents food.
Renderer: `content-studio/overlay.mjs`. ffmpeg: `python3 -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`.
Loudness about -14 to -16 LUFS.

## Pre-publish check (every video, no exceptions)
The owner loses posts and days when a flaw is found after posting. Nothing is delivered until all
three parts pass, and the delivery message shows the result table.
1. **Prompt** (before generation): the reels-director template or the reference-video format;
   recipe pasted (book page, or the reference recipe the owner approved); exact food shape, size and
   count written into every shot; AVOID lists the wrong shapes; an escalation map with something new
   every second; the payoff only as a flash of 1.5 s or less at the start, the full payoff at the end.
2. **Text**: read `content-studio/hook-log.md` first. Hook and rehook use different formulas, neither
   used in the last 3 reels, and no card phrase or pattern from the last 5 reels (the owner finds the
   same hook every time boring). Then the ig-reel loop (3 hooks, 3 formulas, hookscore, classifier); every card 6 words or fewer
   and 85+; size and position by "Text size and position" above (58 px, top of the safe box from y 300,
   the three-band measurement, the overlay box check, the 390 px phone check); the food must stay uncovered.
3. **Video**: run `python3 content-studio/prepublish.py final.mp4 --source notext.mp4 --band y0 y1`.
   It flags, per half second, DEAD (no cut, little motion), LONG (shot over 2 s), QUIET (audio 10 dB
   under the median), SLOW and EARLY. Fix every flag in the whole reel, not only the first 3 s
   (speed a soft stretch up 1.25-1.6x, trim a dead tail, swap in sound from the same shot, lift a quiet
   generation with compression and a brick-wall limiter until it reads -14 LUFS), then
   re-run until it prints none. Re-check every card against its shot after any speed change: a card
   must sit on the moment it talks about (the pancake hook had to stay up until the float ended). Also: loudness -14 to -16 LUFS, loop seam checked frame by frame, no wrong food
   or bare hands in any frame.
Lesson (giant pancake): the generated clip was silent in its last 0.8 s; moving that second to the
start made the molten reveal silent at 0.5-1.0 s. The check caught it; the fix was the knife sound
from the same shot.

## The fixed strategy: the sweet potato motion (owner's call, 2026-10-28; every reel, every recipe)
Every coming video uses this same strategy, with no change between videos (owner, 2026-11-01): the sweet potato
motion, a new shape, zero errors against the book, cards by "Text size and position", the SEO caption and the
emotional purchase line below, the pre-generation and pre-publish checks.
One clear strategy that does not change from video to video (the point Raghad made). The reel that did 23K in 21.5 h
was read frame by frame; every new recipe takes only its MOTION, written step by step on Seedance 2.5 (no motion
reference), in a new shape, then the full pre-generation check. Never copy its techniques (plastic wrap, fork, tray):
each recipe keeps the book's own steps.
The motion, in order:
1. Flash, about 1 s: the pull-apart or reveal, moved from the end in the edit; the hook card sits on it.
2. Base prep: hands working in a mostly locked top-down or close 45° frame on a black surface or a white plate.
3. Base to paste, dough or batter in 0.5-1 s beats, a new action on every cut.
4. Filling or the recipe's key move in 0.5-1 s beats; the rehook sits here.
5. Exactly 3 pieces into the pan or oil, one turn each, one on the board, a knife cut, the pull-apart; the CTA sits
   here and the end runs into the flash.
Motion adjustments that raise watching and cut the skip rate (from the retention graph and the account data):
- Frame one already moving; the reveal flash is 1 s or less.
- 0.5-3.5 s is where the sweet potato lost viewers (90% -> 57%) on calm raw steps: put the most violent version of
  the base step there (a slam, an oil spit, a pour), never a still or calm raw shot.
- A new action on every cut, 0.5-1 s each; speed-ramp any action that takes longer.
- Hands always moving in frame; a short push-in on each reveal, a punch-in or a new angle on each impact; never
  a shake (owner, 2026-11-21).
- Loud close-mic ASMR on every action; the loudest sound is the reveal (a crackle, a crunch, a tear).
- The end runs straight into the flash so the reel loops.
Generate 15 s with shots of 0.7-1.1 s (Seedance merges anything faster), then speed soft stretches 1.25-1.6x in the
edit to about 11-12 s. Cards: hook (2 lines, 6 words or fewer, a question the reveal answers), delay, rehook on the key
move, CTA «الوصفة بأول تعليق. / احفظها» (owner's call: same as the sweet potato). First one:
`content-studio/prompts/w1-kibbeh-nests-sp.txt`.

## The comment keyword: the reel's recipe free, plus the book link (owner's call, 2026-11-13; every reel; replaces "No free recipes" of 2026-11-05)
Owner: «ابعت الوصفة ببلاش مع رابط الكتاب». The reason, measured: fiteat.rima's keyword sends her recipe free, and her top
reels get 25-35K comments; ours sent the book link only and got 0-1 (research/rima-reverse-engineer-2026-11-13.md).

The keyword gets two DMs:
1. **This reel's recipe, free.** The quantities and the steps, under 1,000 characters (Instagram's DM limit). Only this reel's recipe, never other recipes from the book.
2. **The free PDF, then the book link** (owner, 2026-11-14: «أعملها كلها pdf»; her funnel's second step):
   - the free PDF of the new recipes first (8 high-protein halal recipes, this reel's included):
     https://d2ol7oe51mr4n9.cloudfront.net/user_2x0tp0odsOo92J2AkNG46XQD8Gw/c8a9452a-3f71-46c3-bdf7-5e87fc6fdb81.pdf
     (built by `content-studio/book-additions/pdf/`; re-upload and replace this link when recipes are added);
   - then the book (https://ediblecodex.com/shop/the-edible-codex), one line on what is inside (361 halal recipes,
     Arabic and English, instant download, 30-day refund);
   - one question they can answer in four words;
   - no price.

Language: the English keyword gets the English pair, the Arabic keyword («ستيك») the Arabic pair.

Every promise matches what is sent: the card says only the keyword («اكتب «ستيك» 👇»); the caption and the pinned comment
say "I'll send you the full recipe, plus a free PDF of 8 high-protein halal recipes" (the caption adds "and the link to
my book of 361"). From 2026-11-16 (THE SHARE REEL) the pinned comment carries the recipe
word for word and the keyword offers the PDF. The bio carries the same PDF as a second link ("Free PDF: 8 recipes").

Example: `content-studio/week4/sweet-potato-steak-bites-dm-reply.txt`.

Delivery (owner, 2026-11-13: ChatPlace subscription ended, «في كمية كبيرة من الرسائل بعيد اشتراكي»):
- The owner sends the DMs by hand until the volume justifies ChatPlace again.
- So every package gives the four DM texts (EN pair, AR pair) ready to paste.
- Suggest saving each pair as Instagram saved replies with a short shortcut.
- Count the keyword comments in each 24 h read; that count is his renewal signal.

## Engagement round before posting (owner's call, 2026-11-01; every reel)
The problem was the audience, not the content. Same as the sweet potato: the round runs BEFORE the post, never
only after it. 20 minutes right before posting (owner, 2026-11-03, ig-plan's 20-minute round), on each target
account's newest reel: like, save, one specific
comment of 4+ words about their dish (no "nice", no emoji-only, no links, never the book). Target accounts are
medium food accounts in the countries we want to reach; current list: `content-studio/engage-qatar-uae.md`
(5 Qatar, 5 UAE). After 24 h log the Audience tab countries (Qatar and UAE %) next to the other numbers, so the
effect of the round is measured, not assumed.
ig-plan, the rest of the routine:
- Every day, posting or not: 20 minutes of engagement and 3-5 story frames.
- The list shape: 5 reach, 3 peers and 2 buyers (people who could buy the book; comment for weeks, never pitch).
- Comments follow the ig-comment types.
- On reel days, a story teaser with a countdown sticker before the post.
- Right after the post: the pinned comment with the keyword.
- In the first hour, reply to every comment by ig-reply buckets: the keyword gets the recipe by hand; a question
  many people have becomes a video reply.
- At 24 h: the numbers. At 48 h: the plan's decision rule.
- Once a fortnight: an Offer in stories (the book, said plainly).

## Caption and title SEO (claude-seo skill, owner's call 2026-11-01; every reel)
Rules taken from the claude-seo pack (seo-page, seo-content, seo-sxo, seo-geo), applied to the caption:
1. Keyword from real search, not a guess: the Google Trends picks (`content-studio/search-picks.md`) and one SERP
   check per language (seo-sxo), e.g. "fried kibbeh balls" / «طريقة عمل الكبة المقلية».
2. Title = the caption's first line: primary keyword first, 50-60 characters (seo-page title rule), then the new
   shape as the hook, e.g. "Fried Kibbeh Balls Recipe, shaped like crispy nests 👀" (53). The share ask is line 2.
   The Arabic block opens the same way with the Arabic keyword. `Recipe | Hook | Arabic hook` stays as the file label.
3. Answer-first, entity-clear body (seo-content, seo-geo): one sentence that says what the dish is and what it is
   made of in the book's words, then the one new move, then the keyword line ("Comment STEAK and I'll send you the
   full recipe, plus the link to my book of 361 halal recipes"; owner's call 2026-11-13).
4. Primary keyword in the first 100 words of each language, 2-3 natural variations (kibbeh balls, fried kibbeh;
   كبة مقلية), density about 3% or less, no stuffing; hashtags 3-5 = the keyword and its variants in both languages
   plus #halalrecipes.
5. The caption never restates the title and never closes on a stock CTA (seo-page): it closes on the emotional
   purchase line (rule 7: no price; home, family, the table), then the hashtags. No em dashes.
6. Every fact matches the book (Kibbeh Nests: "lamb or beef", not "lamb").
Example: `content-studio/week1/kibbeh-nests-caption.txt`.

## The loop for the next 30 days (owner's call, 2026-11-06; every reel, unchanged between reels)
One strategy, the same every time (Raghad's point, and the "Go Viral With Claude" guide). Only the seconds get better.
1. Prompt: the pistachio strategy (next section) plus the "seconds improved" table from the last reel's drop.
2. Generate only on «ولد», then the full check frame by frame (generation-log checks), errors reported first.
3. Professional edit on Higgsfield's sandbox, sounds and animation:
   - Sounds: the clip's own sounds cleaned and layered; the opening and the money shot lifted, the money shot the
     loudest; a beat of near silence before it; -14 to -16 LUFS, peak about -1 dBFS; no music.
   - Animation: the text pops in (scale and fade, about 0.15 s), punch-in zooms on the beats, speed ramps on the
     calm stretches.
   - Then prepublish.py until it prints none (or only the money shot, with the reason), the measured dark bands,
     and the 390 px phone check.
   - Delivery: an uploaded Higgsfield link, plus the story frames from the same clip.
4. Post with the routine:
   - 20 minutes of engagement, the story teaser with a countdown;
   - post at 22:30;
   - the pinned keyword comment, replies in the first hour, the DM with the book link.
5. The owner sends the insights at 24 h, and at 7 days: overview, "what impacts your views", the retention graph,
   sources, audience. Read the drop second by second against the edit's timeline (which shot was on screen at each
   fall), log it in generation-log.md, and write the "seconds improved" table for the next reel.
6. Weekly review (the guide's prompt 8):
   - rank by follows and by follows per 1,000 views, next to shares and saves per 1K;
   - compare every post at the same age;
   - pick 3 patterns to continue, up to 3 to adapt, and 1 new experiment.

## The pistachio strategy, what carries over (owner's correction, 2026-11-06)
- Carried over: the shot grammar of the Dubai pistachio prompt and its sections:
  - his face in a medium shot at frame one, already working, with a fast push-in;
  - a 45° close, true 90° top-downs, a low angle;
  - an extreme close-up macro in slow motion as the money shot, written as the loudest sound;
  - his face with the result brought toward the lens at the end.
- Improved every reel: the seconds, from the last reel's retention curve and prepublish flags. Example: loud motion
  and sound in 0-1 s, a short punchy shot in the 2-5 s drop zone, 2-3 actions per top-down, a 0.3 s beat before the
  money shot, a moving ending. The prompt header carries the "seconds improved" table.
- NOT carried over: the tools and the method. Every recipe keeps its own method, tools and shot count (an oven
  dish stays in the oven); never force a skillet, a mold or a snap onto a recipe that doesn't have one.
- Example: `content-studio/prompts/w3-honey-cake-fettuccine-20s.txt`.

## Length and topics (owner's call, 2026-11-06; updates the next section)
- Length: every reel is 20 seconds now (cookcut, one clip). Template: `content-studio/prompts/w3-smashed-broccoli-20s.txt`.
- Settings on every Seedance generation (owner, 2026-11-10): bitrate_mode high (same price as standard on the
  2026-11-10 quote), and the prompt file lists every setting sent. Every recipe step on screen in order, smooth
  camera moves and action; prompts are written on the system, not around the last video's errors.
- Each reel's improvement:
  - the prompt checks (generation-log 1-14);
  - the Higgsfield edit: flags fixed, money-shot sound, animated pop-in text, measured cards.
- Topics:
  - the book first;
  - then recipes of our own invention in the sweet potato family (a familiar food with a smart twist people keep
    and send);
  - each invented recipe is saved to `content-studio/book-additions/` and the owner approves it before the prompt.
- Measuring (the "Go Viral With Claude" guide): follows per 1,000 views next to shares and saves per 1K, every
  post compared at the same age (24 h and 7 days); a weekly review picks 3 patterns to continue, up to 3 to adapt,
  1 new experiment.
- Week plan: `content-studio/plan-week-2026-11-07.md`.

## Every video: cookcut, 30 seconds, action (owner's call, 2026-11-02; replaces format A's length and pacing)
This is settled. Every reel is written with the cookcut skill as one 30 s Seedance 2.5 action commercial:
- 16-20 shots, omni_reference, @Image1 = his face.
- The recipe word for word from the book.
- His identity and his dark walnut kitchen.
- The shape is the only change.
Template: `content-studio/prompts/w2-dubai-pistachios-30s.txt`, with the same section order every time and the book
step -> shot table and the pre-generation check in the header.
Kept from the winners' files, inside the cookcut pace:
- His face in a medium shot at frame one, already doing the first step, and again every 8-10 s.
- The money shot as a slow-motion macro, the loudest sound.
- The cook with the result at the end: his eyes on the food, no host presenting.
- Small apron captions, added in the edit.
Price (get_cost, 2026-11-02):
- 1080p: 480 credits.
- 720p: 210 credits.
- 480p draft: 90 credits; it can be finalized at 1080p within 7 days.
Prompt length: under about 10,000 characters. The first 30 s draft was 13,294 and was cut to 9,589 with no rule dropped;
Kibbeh Nests ran at 6,950.
Untested on this account: the 30 s length and the cookcut pace. The Dubai reel's 48 h read measures them against the
decision rule in the week plan.
Format B (Genjutsu motion transfer) is only for tests with a viral reference (the pasta, 2026-11-02).
Owner's decision (2026-11-12, replaces "copy the formula, never the video" for this plan): reels from @fiteat.rima's
outliers, her reel as the motion reference, the footage always new (his face, his kitchen, our plate), our recipe
wording, our hook and cover. Rules and inputs: `content-studio/plan-reference-account.md`.
Hooks (owner, 2026-11-03): every reel gets a new hook formula, by the hook-log rules. It comes only from tested
evidence:
- the account's own winners (the Crinkle Cake mistake shape, the mistake/science-rule family);
- a documented viral reel of the same dish;
- reels the owner sends from strong accounts, ranked by the ig-viral outlier multiple (3x or more).
Instagram and YouTube are closed to this session, so fresh reels from other accounts come from the owner as links or
screenshots. Cards, title and caption for each reel are saved with it, e.g.
`content-studio/prompts/w2-dubai-pistachios-cards.txt` and `content-studio/week2/dubai-pistachios-caption.txt`.

## Hooks: only tested formulas; cards in the middle (owner's call, 2026-11-11; every reel from now on)
Every hook comes from this bank of the account's own winners (read 2026-11-01, x the account median). Same strategy,
only a formula that already worked here, written for the new dish with the book's own number or note:
| Formula | Tested on this account | Shape for a new dish |
|---|---|---|
| X is the mistake | Crinkle Cake 142.7x "The Butter Between the Layers Is the Mistake"; Dubai rehook «الغلطة: كنافة فاتحة» | «الغلطة: …» with the book's step |
| Science rule with a number | Eggs Benedict 6.4x "Hollandaise Splits Above 65°C"; Macarons 4.5x "Bake at 150°C Not 180°C"; Chicken 4.2x "Turns to Rubber Past 74°C" | the dish + what happens past the book's number |
| Cause of a failure | Potato Rolls 4.5x "Rolls Crack Because the Dough Was Hot" | «… بتتكسر لأن …» |
| Superlative for the family cook | Sweet Potato 9.8x "The Only Way Your Kids Never Notice Spinach" | «الطريقة الوحيدة …» |
| Real controversy (rare) | Shawarma 3.3x «شاورما على سيخ؟ حرام ولا عبقرية» | only with a real debate |
Never: questions (0.3-0.8x since October), «ما حدا» lines (worn out), a hook that calls the viewer wrong (Honey Cake
v5). The rehook takes a second formula from the bank. hookscore is a floor check only.
Card position (owner, 2026-11-11): the text sits in the middle of the frame, centred on y 960 (band about y 860-1060),
on the apron or the calm middle, never over the hero food; this replaces the top band (y 300). Keep the safe width
x 230-850 and the 390 px phone check.
The hook, the re-hook and the send line (owner, 2026-11-23): white text with no box in the middle, as THE TABLE
above (the 21 Nov top band is no longer used).
Next week (owner): re-cut the honey cake reel with a tested hook and the cards in the middle, then post it as the test.

## Honey Cake v5 read (2026-11-11, 1 h 17 min) and the owner's read of the hook
- 996 views, skip 48.8%, avg 7.90 s of 17.0 s, 0 shares, 0 saves; retention 82% at 1 s, 55% at 2 s, 32% at 5 s, then
  it held to 17% at the end: the cliff is the opening, the edit held.
- The hook «عينك غلطانة: ٠٪ باستا» scored 77.8 on hookscore and still sat on the cliff. Owner's read: telling a food
  viewer they are wrong makes them skip. Rule: no accusatory hooks; hookscore is a floor check, never the judge.
- Also on screen in 0-2 s: a calm medium shot holding an egg, then raw ingredients (same pattern as feta and mala).
  Next opening: a payoff flash of 1 s or less showing what the hook talks about, then the most violent first step.
- 13 h read (2026-11-12): 1,762 views (9th of the last 10, about half the 3,636 median), 1,212 viewers, skip 52.8%,
  avg 8.2 s, 0 shares, 2 saves, 1 repost, 1 follow, 96.1% non-followers, 81.8% Reels tab; retention about 83% at 1 s,
  57% at 2 s, 36% at 5 s, 20% at the end.
- Not the hook text alone. The edit broke three rules already in this skill: a text box in the first 2-3 s (the chips
  test: +11.7 points of skip); raw ingredients on screen for 0-5 s (eggs, yolks, whisking, flour), the opening that
  gave mala 53.1% and feta 51.4% skip with no accusing hook, the same as this reel's 52.8%; and a card about something
  not on screen («٠٪ باستا» over raw eggs, the pasta look first seen at 8.7 s). No payoff flash at the start either.
  One reel cannot split the share of each; the no-text Pan Chocolate Cake reel tests the text.
- Opening check before delivery (every reel): look at 0-3 s frame by frame. What the card or the flash promises is on
  screen; raw ingredients never hold more than about 1 s before 3 s (compress them or let the flash cover them).
- Pasta, 2026-11-12, about 1 h (the opening check was not run on this edit): a 0.67 s fork flash, then raw onions,
  spice and the toss from 0.67 to about 3.6 s. 266 views, 100 viewers, skip 61.9%, avg 5 s of 12.3 s, about 43% left at
  2 s and 35% at 3 s (honey 57% at 2 s, kibbeh 65% at 2.3 s), 0 shares, 0 saves; views 100% from Feed, none from the Reels
  tab (honey 79%, kibbeh 75% at the same hour). A 0.67 s flash does not cover 3 s of raw food. Run the check, every reel.

## Tested video formats (read from the winners' own files, 2026-11-01; this outranks every untested style)
Measured on the reels themselves (src/assets/videos/*.mp4 and the API files): cuts per second, shot length, frames.
A. CHEF FORMAT, 6 of the top 8 (Eggs Benedict 6.4x, Sushi Taco 4.0x, Chicken 4.2x, Macarons 4.5x, Sushi Burger 2.9x,
   One-second Chips 73% average watch): 0.24-0.4 cuts per second, shots 2-4 s, 13-15 s long, 4-7 shots.
   - Frame one: the cook in a medium shot facing the camera, face and aviators visible, already doing the hero
     technique (painting sauce on a white plate, pressing, slicing). No hands-only opening.
   - Then a top-down or close step, then the money shot as a slow-motion macro (the sauce pour, the puff in the oil,
     the pull), then the cook presents the finished food to the camera (or one bite).
   - Dark background, dark walnut wood counter or board, warm key light from one side.
   - Text: one small line, about 42-48 px at 1080 wide, white, no box, sitting on the black apron in the middle of the
     frame (hollandaise y ~1150, chips y ~700-780), EN or EN / AR; 2-3 lines in the whole reel (hook rule, the number,
     the end ask).
B. MOTION TRANSFER, 1 of the top 8 (sweet potato 9.8x): the motion of a competitor reel that already went viral
   (Genjutsu), fast cuts copied from it. Use only when the owner has such a reference reel.
Not tested or failed: Seedance fast-cut hands-only ASMR written from scratch (kibbeh 0.3x, 1.8 cuts/s), very fast
montage (sushi speed run 0.4x, 5.4 cuts/s), one long static shot (book promo 0.5x, nashville 0.5x).
Superseded on 2026-11-02 by the cookcut 30 s rule above. Format A's face-first opening, slow-motion money shot and
apron captions live on inside it.

## Action-movie grammar (owner's call 2026-11-01; untested, so only inside format A's pacing)
Superseded on 2026-11-02: the full cookcut skill at 30 s (see "Every video: cookcut, 30 seconds, action").
Superseded on pacing by the tested format A (4-7 shots of 2-4 s, not 0.7-1.1 s cuts). Still used for: one readable
camera path per shot, physical realism, diegetic sound, one slow-motion accent on the money shot. Taken from the cookcut skill (action commercial director), cut down to 15 s:
- One readable camera path per shot, written as start -> path -> end -> action revealed (low object-level slam, overhead
  drop with a pour, whip-pan to the hero, worksurface skim, short arc, fast push-in, reverse pull-back). 2-3 big moves
  per reel, never the same one twice.
- Every cut changes at least two of: scale, height or angle, camera move, speed. Scale rhythm across the 15 shots:
  2 true 90° top-downs, 2 ultra-macros, 2 low object-level shots, 2 medium hero shots (face only in motion), the rest close.
- Speed contrast: real-time impacts, speed ramps on pours and drops, compressed time for melting, toasting, setting,
  exactly one slow-motion accent: the reveal.
- 3-4 spectacle peaks with breaths between them; the last is the reveal. No vessel in more than 2 shots in a row.
- Sound is only real sound from what is on screen (no music, no whooshes, no booms, no risers). Near silence for a
  beat before the reveal, then the reveal is the loudest sound of the video, described exactly (e.g. "a sharp, dry,
  high crack of a thick chocolate shell right at the microphone, then the crisp crackle of toasted kataifi").
- Guardrails for zero errors: one camera move and at most 2 actions per shot, the food lock and colours unchanged,
  no move that needs the model to invent geometry (no passing through objects), hands always gloved.
Test: the Dubai reel changes only this (the engagement round before posting stays as it is), so its numbers measure
the action grammar against the sweet potato and kibbeh results.

## New shapes (owner's call, 2026-10-27)
Every recipe gets a shape nobody has made, the way the Crinkle Cake (153x) looked like nothing else, with its dry
crackling sound as the loudest moment. Keep the book's ingredients and the other steps; change only the shaping
step, say so in the prompt header, and show the changed step in the pinned recipe so the owner can add it to the
book. The new shape must be physically makeable and pass the physics check.
Zero errors (owner, 2026-11-01): everything on screen matches the book's description, every ingredient, colour,
texture, step and count; the ONLY thing that differs is the shape, and it is there to win attention at the reveal at
the end. In the prompt, write the colour and texture of every component in every shot it appears in (generation-log
check 12). A generation that changes a colour or turns one food into another (Kibbeh Nests: cream dough shell,
kataifi-like strands) fails the video check; it is reported to the owner before any edit, never edited around silently. First one: Kibbeh Nests
(`content-studio/prompts/w1-kibbeh-nests.txt`).

## Before every generation (owner's rule, 2026-10-27; also when the owner generates himself)
Nothing is generated, and no prompt is handed over for generation, until this check is done and its table is
shown to the owner:
1. Read `content-studio/generation-log.md` and `content-studio/hook-log.md` first. Every check line in the
   generation log applies to the new prompt.
2. Re-read the book page; table "book step -> shot"; every step once, in order, nothing added.
3. Food lock: shape, size, count, colour and texture in every shot; AVOID lists the wrong shapes and the foods it
   could turn into (e.g. kataifi, dough, noodles); counts match between the lock and the shots; fillings stay where
   the book puts them; only the shaping step differs from the book.
4. Physics a viewer would call out (hot trays, leaking fillings, impossible moves), at most ~2 actions per
   second of a shot, the loop seam shows the same state as frame one.
5. Halal, including extracts and sauces; identity block; no text, logos or packaging in the prompt.
6. Instagram skills: ig-reel shape (motion in frame one, hook done by 3 s, no beat over 4 s, payoff in the last
   3 s, the last card echoes a word of the hook), hook loop with hookscore 85+ on every card, hook-log rules.
7. Exact price from `generate_video` with `get_cost: true` for the model, duration and resolution the owner chose.

## After every generation (success or errors)
Add a row to `content-studio/generation-log.md`: what came out right, every error with its time and frame, the
cause, and the prompt change that prevents it; a new kind of error also becomes a new check line there. After
24 h add the numbers (skip, average watch, watched to the end, shares and saves per 1,000 reach) against the
test thresholds in `content-studio/plan-30-days.md`.

Re-read the generated video before any edit (owner's call, 2026-11-08, from the Honey Cake Fettuccine on). Use the
Higgsfield sandbox: frames every 0.25 s for the first 4 s, then every 0.5 s.
1. First 3-4 s (the Kevin skit format):
   - the place is the warm golden living room, not a white or empty background;
   - his face and the black-lens sunglasses are visible;
   - the beats come in order: sink, bolt upright, the jar thrust into the lens;
   - no apron or gloves on the sofa.
2. The cut into his identity at about 3.6 s:
   - the kitchen is dark: black background, walnut, warm key light;
   - apron and gloves in every kitchen shot;
   - the same t-shirt and sunglasses as the element (mustard-yellow and black square from 2026-11-16).
   - If the video stays bright or white after the cut, that is a defect: report it before any edit.
3. Checks 1-14 of generation-log.md frame by frame: shapes, colours by object, count, order, physics, halal, and
   silence in the last second.
4. Sound: measure the loudest moment; it must be the money shot.
5. Write every weak point in generation-log.md with its time and frame, then tell the owner the errors first.
Then the professional edit on the Higgsfield sandbox, built with the Shorts Studio composition engine (no credits):
- Kevin's rhythm (`content-studio/research/veganer-wandel-format.md`): cut to 0.5-0.8 cuts per second, with speed
  ramps on the calm stretches.
- Motion graphics, never in the Seedance prompt:
  - the skit line in a white box at the top for 0-3.6 s;
  - text that pops in;
  - punch-in zooms on the beats;
  - a gold ring or label on the hero food where it helps.
- Sound: the clip's own sounds layered, the money shot the loudest, -14 LUFS.
- Then prepublish.py and the 390 px phone check.
- Virality Predictor is not a check (it does not rank this account's reels).

## Account audit (2026-10-27, Instagram Insights via Composio)
Last 29 days: 450K reach, +438 follows (43 unfollows), 5,613 profile views, 43 link clicks: about 1 follow per
1,000 reached, 7.8% of profile visitors follow, 0.8% tap the link. That is a profile problem, not a hook problem.
Last 40 reels: top 10 skip 32% / 9.2 s, bottom 10 skip 52% / 5.9 s. Views halved from September to late October
while posting daily, so volume is not the lever. Arab dishes and trend desserts are the outliers (Crinkle 153x,
Mansaf 15x, Shawarma 3.6x; tanghulu best sends). The 30-day plan built on this is in content-studio/plan-30-days.md.

## Target audience (owner's call, 2026-10-21)
The buyer is the home cook, mostly women. Composio insights (this_month, 2026-10-21): reached
audience 76% women of known gender (F 176,976 / M 54,387), engaged 79% women, ages 25-34 then
18-24, top countries SA then JO, IQ, EG, AE. This month is dominated by the Crinkle Cake reach,
so still ask for each reel's Audience tab (gender, non-followers) after 24 h and log the women %.
Per-reach shares and saves of normal reels match or beat the Crinkle Cake (e.g. Apple Tart 0.81%
shares/reach vs 0.28%); the gap is distribution, and outliers had skip rate at or under ~33%.
Owner's call (2026-10-27): the book is international, not an Arab book, and the model is a competitor who sells
his own cookbook (Jalal Sam: one promise, the recipe count, "cookbook out now"). About half of the Arab audience
is fluent in English and the buyers come from that half. Profile and name field in English, international
positioning; Arab dishes stay in the mix because they performed, not as the identity. Cards: a big Arabic line
with a small English line under it; captions English first.

## Every delivered video comes with the full package
Download link, then in this order: SEO title, 3-5 hashtags, pinned comment (the keyword and the book link
promise), ready replies for the first hour,
posting time, and the exact numbers to send back after 24 h (skip rate, average watch, shares,
saves, follows, Audience tab gender and non-follower %).

## Protocol after the edit («البروتوكول»)
Title `Recipe | Hook | Arabic hook`, English caption, Arabic caption with 3-5 hashtags, pinned
comment that asks for a mention or the keyword. Share line is also the first caption line.

## When the user says «نزل»
1. `automations_triggers_list_instagram_media` (bot `01a076fc-08cc-7020-ab74-a85f8bee06a6`),
   take the newest post.
2. `automations_quick_setup` template `checkSubscription`, trigger `commentContains`,
   unique keywords (no case duplicates), the book page in the DM, book button
   `https://ediblecodex.com/shop/the-edible-codex`, extra message after 1 day, autoAnswers.
3. Fix quick-setup quirks: remove `<code>` from the extra message with
   `automations_messages_update`, add «شوف الكتاب 📕» on it and
   «الصلصات مجاناً 🎁» `https://whop.com/the-edible-codex-five-sauces` on the recipe message.
4. Tell the user to test with a comment from another account.
