---
name: reels-director
description: >
  House rules for Ahmet Salameh's Instagram reels (@chef_ahmet_salameh, The Edible Codex): the falafel page.
  Use for any request about a reel, a Seedance/Higgsfield video prompt, the on-screen lines, the caption,
  "البروتوكول", or a ChatPlace automation for a posted video ("نزل"). Holds the falafel content strategy, the
  winners' method (the generation step by step, the edit after-then-before), the 24 h read and the posting protocol.
---

# Reels Director: the falafel page

Rewritten 19 Dec 2026. The owner: «خلينا على نفس الأفكار، بس امحي القواعد القديمة اللي كنا ماشيين عليها ونمشي كونتنت
استراتيجي بالفلافل». Every content rule from before that date is retired and is not followed: the 30-day system, THE
DOOR, the completion engine, the retention engine, the Kevin, cookcut and crinkle templates, the hook banks and hook
scores, the card styles, the sound and LUFS rules, the outside-account way, the pass marks on skip, the SEO titles and
the full package. The old file is in git history (commit 9646196) for reference only.

## Standing rules (these stay)
- Never generate on Higgsfield without «ولد». Never send messages or emails without «أرسل». Credits are the owner's:
  the price comes first.
- Halal only: halal meat; pork and alcohol in every AVOID line.
- Recipes word for word from the books: the 395-recipe book, and Falafel VIP (`content-studio/falafel-vip/recipes.py`).
- The profile name and bio stay as they are (the owner, 19 Dec: «خلي الاسم والبايو زي ما هم لأنهم ما راح يأثروا»; the two
  winners brought 3,000+ follows with them).
- Every step gets a row in the step log of `content-studio/playbook.md`.
- No AI lip-sync of his Arabic voice (24 Dec, selfie 02, 592 credits lost; the owner: «الفيديو كله غلط والكلام كله غلط»,
  then «ما هو عاجبني وما هو غير مطابق صح»). Intone re-voices the recording (not his voice, garbled words); Sync Lipsync 3
  keeps his voice but the mouth misses under the moustache (closed on «دولار», open on «بعض»). His voice goes over
  footage (voice-over), or over a real video of him (rear camera); never a talking face made from a photo.

## 1. The strategy
`content-studio/falafel-vip/strategy/STRATEGY.md` is the one source. In short:
- Every reel is a falafel episode, in the book's order, 1 to 28. Another dish only when the owner asks for one.
- One falafel reel a day. A new shape every episode; the base never changes.
- The measure: shares per 100 views at 24 h. 1.5 or more keeps the shape; read every 7 episodes.
- Why: the two winners were sent 20-25 times more than the account's normal reel (2.95 and 3.53 shares per 100 views
  against 0.14), with a normal skip and watch time (`content-studio/research/swipe-own-account-2026-12-19.md`).

## 2. The prompt (the winners' method: `content-studio/references/falafel-winners/README.md`)
1. Start from the closer winner's own prompt and keep every line, every timing and every setting; change only the shape
   and the filling.
   - Tenderloin, `content-studio/prompts/w4-falafel-steak-tarts-ref.txt`: an open, flat or long shape.
   - Shawarma, `content-studio/prompts/w4-falafel-cups-ref.txt`: a deep shape.
2. Settings: Seedance 2.6 (the winners were 2.5), Omni reference, 14 s, 9:16, 720p, bitrate High, audio On,
   Chef-Ahmad element on.
3. References, all in the owner's Higgsfield uploads:
   - @Video1 = that winner's RAW take: falafel-winner-tenderloin-RAW.mp4 (dd0e1766) or falafel-winner-shawarma-RAW.mp4
     (31a58e26);
   - @Image1 = the kitchen (66c2248f, `content-studio/brand/kitchen.jpg`);
   - @Image2 = the recipe's photo from `content-studio/falafel-vip/images/`, uploaded, named in the FOOD block only.
4. The making follows the base recipe (the processor: chickpeas, onion, garlic, herbs; the bowl: tahini, chickpea flour,
   spices; the shaping); the filling follows the recipe's last step, in its order.
5. As in the winners' prompts: exactly 4 shapes, the food named in every shot, no text, his gloves in every shot and his
   face only in the bite, AVOID with the wrong shapes, pork and alcohol.
6. Before it goes to the owner: the price for his settings (`generate_video` with `get_cost`), and one line on frame
   one of the edit.
7. **A shape the winner does not have** (21 Dec, the boats' take 1 came out as round tarts): @Video1 copies the shape
   too. Generate the shape shots (the shaping, the baked shape, the filling) WITHOUT @Video1, the shape's image named in
   every one of them; the making (the processor to the dough) can come from a take on @Video1 and is joined in the edit.
   A cup or tart shape can stay on its winner's @Video1.
8. **THE EYE: the first 3 seconds as strong as the shawarma and the boats** (the owner, 23 Dec: «العين تكون قوية زي
   الشاورما والقوارب، لأنه إحنا ماشيين على نظام، كل ما نزلنا نظام النظام بيقوى مش بيقل»; the tawook tarts were slow
   and the eye was not on the falafel: skip 42.2% against 33%).
   - The camera close on the falafel: the shape fills most of the frame (macro), no wide shot with an empty
     background, no shot without falafel in the first 3 s.
   - The pace: 6-7 cuts in the first 3 s and movement in every frame. Measured 23 Dec, first 3 s: cuts 6 (shawarma),
     7 (boats), 5 (tarts); motion 0.024, 0.023, 0.021.
   - In the prompt: the after shots written as macro close-ups with the falafel filling the frame. In the edit: crop in
     until the falafel fills the frame, speed the first 3 s, count the cuts before upload.
   - Every reel at least as strong as the last: the system only gets stronger.
9. **The look comes from the boats, the reference video is optional** (the owner, 23 Dec: «ما عندي مشكلة انك ما تحط
   فيديو مرجع، بس بدي تكون القوة البصرية زي ما عملنا الشاورما وزي ما عملنا القوارب»). Every prompt carries THE LOOK
   block from content-studio/references/falafel-winners/boats-visual-analysis.md (Higgsfield's analysis of the boats:
   macro, the food 80-90% of the frame, f/2.8, 45°, warm side light, specular highlights, high contrast, dark
   background, a cut about every second, movement in every frame), and each shot line says how much of the frame the
   food fills. The boats reference video (falafel-boats-REF-step-by-step.mp4, media c23ac353) is there for a boat
   shape; for any other shape the take is generated without @Video1 (rule 7).
10. **What made the giant falafel take ugly** (23 Dec, job 9a453662, the owner: «الفيديو اخريته مقرف ولا له دخل بالعين
   البصرية»): a big cut face of «bright herb-green» reads as green paste: write the inside as «coarse, speckled
   olive-green with visible chickpea crumbs and herb flecks», walls 1 cm, the filling the most of the cut; the
   chicken «golden-brown with crisp edges», never orange or red; cheese melted, never raw cubes; no crumpled paper in
   the tin; no wide shot of the kitchen (12-14 s went wide): keep THE LOOK block in the prompt and end on a macro
   shot; small shapes (boats, cups) survive macro better than a cake-sized cut.
11. **The eye and the motion of the winners** (23 Dec; the owner: «المشكلة مش بوكس الشاورما ... الحركة والعين مش زي
   الحركة والعين على الشاورما والقوارب، افهم»). Shawarma cups and boats, the after: the camera is high at 45 degrees,
   looking down INTO the food, locked off (15-18% of the frames nearly still); the food moves: one thing goes into it
   every second (a spoon of tahini, tongs of shawarma, almonds, parsley, salsa, shrimp, a drizzle from above), and a
   gloved hand lifts a piece toward the lens. The box v2 was shot low from the side (the side of a cake) and moved by
   my zoom punch-ins (2% still frames): the camera moved instead of the food. So every after shot says «a high
   45-degree angle looking down into it, static camera» and names the thing going in; zoom only frame one's push-in.
12. **The hook zoom and the quality** (23 Dec, the owner: «اعمل الزوم الخطاف، هذا مش الزوم، هذا المقرف»; «تحافظ على جودة
   الفيديو»): not a slow push-in. As the shawarma winner: frame one about 0.3 s, then a cut into a fast zoom on the
   hero (ease-out, about 1.15 to 1.75 in 0.45 s), and a radial zoom-blur whoosh (4 frames) from the after into the
   making. Render at the takes' own resolution (2160x3840 when a take is 4K), cards at deviceScaleFactor 2, crf 15.
   The hook line can change its words, never its idea: «ارمي زيت القلي / Throw out the frying oil» (episode 3).
13. **The after stays inside the shape, and the hook sells the bite** (23 Dec, the cones; the owner: «لحظة الصحن الأبيض
   وعم بمسك في المعلقة الغيها. هاي نسبة السكيب كانت فيها مرتفعة ... الشيش طوق على النار»; «هوك عينك هي عينك مسبة ...
   يعطي جمال، يحسس العميل انه بده يمسكها ويوكلها»). Frame one is the baked shape held at the lens. In the after,
   every shot puts something INTO the shape: no filling made in a bowl, no protein cooking on the fire (the skip rose
   there in the tarts). Cut any shot whose prop reads as another shape (a round steel ring reads as a cup), to the
   frame. The hook makes the viewer want to grab it and eat it, with the no-frying idea; never «عينك» (an insult).
14. **The boats are the standing reference** (the owner, 24 Dec: «خلص دايما لما تيجي اشتغل على نفس فيديو القوارب، لأنه
   الفيديو لحد الآن جايب 1,600,000»; «ما بدي زي اللقطة الأخيرة يكون في لقطة هادية ... نفس القوارب 100%»). Every episode
   starts from the boats reference (falafel-boats-REF-step-by-step.mp4, media c23ac353) mapped shot for shot on its own
   cuts (the nests, prompts/falafel-vip-05-falafel-nests.txt). The shape shots still follow rule 7: the nests' take on
   @Video1 came out oval from the shaping to the lift (5.7-10.5 s) and round in the filling, so the shape shots go in a
   part 2 without @Video1, exactly as the boats' own part 2 was made. No slow or still shot anywhere, the end included:
   every shot about a second with something moving, as the boats.
Prompts on this method: `content-studio/prompts/falafel-vip-01-shrimp-boats-ref.txt` (take 1) and
`content-studio/prompts/falafel-vip-01-shrimp-boats-part2.txt` (the boats).

## 3. After the generation
Read the take frame by frame in the Higgsfield sandbox (every 0.5 s) against the winner's raw take: the shape, the count,
the order, the filling, his gloves and the kitchen. Errors go to the owner first.

## 4. The edit (the owner edits; the plan comes from here)
- After, then before: from the baked empty shapes to the drizzle, then the making from the processor to the sesame,
  which loops into frame one. The bite stays out.
- Frame one: the baked empty shapes on baking paper.
- Four lines on screen; the first is always «فلافل بحياتك ما شفتها هيك», over the shape; the other three name the dish
  and its surprise.
- About 11-12 s, a cut every 0.4-1.2 s, the music added in Instagram.

## 5. The caption («البروتوكول»)
«حضّر معي X! 🧆🔥😍 / Make X with me! 🧆🔥😍 / #asmrmukbang #foodie #mukbang #eatwithme #asmreating / the Falafel VIP
line», Arabic first, 200 characters or fewer. The Falafel VIP line follows the offer on the site (STRATEGY.md rule 7);
until 31 Dec: «الوصفة بكتاب Falafel VIP، والكتابين بعرض آخر السنة، بالرابط بالبايو 📖🔗».

## 6. The read
At 24 h, from the Instagram API (Composio): views, shares, saves, follows, and shares per 100 views; a row in the step
log. Every 7 episodes, the read in STRATEGY.md rule 8.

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
