---
name: idea-lab
description: The gate every reel idea passes before a prompt is written for The Edible Codex (@ahmet_salameh). Scores the idea out of 10 on the send sentence, outside evidence (outlier multiples from ScrapeCreators), the book match, the 6-word hook, a number or identity, the sound and a series slot; only 7 or more gets a prompt. Logs each idea's score and, after posting, its sends per 1,000 reach, so the rubric learns from the account. Use for «فكرة», «افكار», «شو نعمل», «الريل الجاي», «ضرب افكار», idea lists, or before any reels-director prompt.
---

# idea-lab

Owner, 2026-11-17: «مشكلتنا بالفكرة مش بالفيديو». The research report (reports/ريلز الطبخ الفيروسية لحسابك.md) found
that distribution is decided when the idea is chosen: 16 of 17 reels stayed at 1.5-4.5K views whatever the skip, and
the two breakouts were the ones people sent (sweet potato patties 221 sends, 8.7 per 1,000 reach). So no prompt is
written for an idea that has not passed this gate. reels-director takes over after the gate.

## 00. The falafel page comes first (the owner, 19 Dec 2026: «صفحتنا ... صارت فلافل»)
The next reel is the next falafel episode in `content-studio/falafel-vip/strategy/STRATEGY.md`, not a new idea. This
gate scores only a new falafel shape (a new episode beyond the 28) or a dish the owner asks for. For falafel the base
never changes and the shape changes every episode, never two of one family in a row; the «3 episodes of one base»
rule below does not apply to it. The measure after posting is shares per 100 views at 24 h: 1.5 or more keeps the
shape (the winners: 2.95 and 3.53; the account's normal: 0.14).

## 0. Start from the invention bank (owner, 2026-11-21: «حطو منارة لترجع الها»)
`content-studio/idea-lab/invention-bank.md`: our own inventions on book recipes, in families of 3-4 tricks, each with
its frame one, its open question, its last second, its silhouette and its Instagram check terms. Take the next row
from its order, unless the owner names one. New inventions are added there first.

The idea mixer (owner, 24 Nov: «اعطيني اداة ناخد منها ... اشياء ما بتخطر على البال»): `idea-lab/mixer.py` joins a
book recipe (book-index.tsv, 227, halal notes), an object the model draws right and a send sentence, at random. On
«ضرب افكار» run `python3 mixer.py 12`, keep the 2-3 that make sense as food, and score them here. Add every new
invention's pair to its USED list.

Never more than 3 episodes of one base in a row (owner, 2026-11-21: «غير أصلا فكرة النقانق هاي الحلقة الرابعة»: the
lantern, the chain, the braid, then the zipper).

## 0b. Google first (the owner, 24 Nov: «ابحث عن طريق جوجل عن الوصفات، ومن جوجل الوصفات احنا بنصير نخترع الشكل والافكار»)
Instagram cannot be searched from here and ScrapeCreators is at 0 credits; Google can. In the Higgsfield sandbox,
`python3 google_ideas.py --terms --deep > terms.json` (Google's and YouTube's autocomplete for «وصفة ترند», "viral
recipe" and the rest: what Arabs and others type right now); here, `python3 idea-lab/google_ideas.py --from terms.json`
matches each term to the book per food word. Keep the terms file in research/google-trends-DATE.json. Then an object
from mixer.py on top of the matched recipe (the trend is the dish, the invention is the shape), and the score below.
A dish in Google's autocomplete counts 1 evidence point (live demand) until reel multiples are measured.

## 1. Write the idea in one row
`dish (book N°) | the send sentence | hook ≤6 words | the answer at the end | the sound in 0-0.5 s | series slot`
The send sentence is «ابعتها لـ___ لأنو ___», a real person the viewer knows and a reason (craving, diet, kids'
lunch box, the family group, Ramadan). If it cannot be filled in specifically, stop here.

## 2. Look for outside evidence (ig-viral's rule: the outlier multiple, never raw views)
- The owner's ScrapeCreators connection (Composio, toolkit scrapecreators): SCRAPECREATORS_SEARCH_INSTAGRAM_REELS with
  the dish in English and in Arabic, date_posted last-year (1 credit a page); then for the 4-6 biggest results one
  page of SCRAPECREATORS_LIST_INSTAGRAM_USER_REELS by user_id (1 credit each) and the median of play_count.
- Multiple = plays / that account's median. Over 3x is a signal, under 1.5x is that account's normal day.
- Credits are the owner's: at most 8 per idea, never a loop, never in the background; say the credits left.
- Read the first 3 s of the top 2-3 (frames in the Higgsfield sandbox, speech with faster-whisper): the opening shot,
  the on-screen words, speech or none, the length.
- Write every row with its account and link into content-studio/research/swipe-YYYY-MM-DD.md (creators' handles
  only, never commenters').
- ScrapeCreators at 0 credits: YouTube Shorts is the free second corpus (ig-viral step 2): edits/_tools/ytm.py in the
  Higgsfield sandbox (YouTube is blocked from this container) gives the multiple per channel; read each top row's
  upload date, since YouTube's search favours old hits.

## 2b. Never call an idea new from the web alone (owner, 2026-11-21)
The Cheese-Heart Spring Potato was "not found" in 5 web searches. The owner found it all over reels: «الفكرة قديمة ومليان
منها والAi مش عم يعملها صح». The web does not index reels.
- **Before the images or a prompt:** check the reels themselves. Use the ScrapeCreators reel search, or give the owner
  2-3 search terms for his own Instagram search, and wait for his word.
- **The AI test:** the shape is one silhouette the model already knows (a paper lantern), shown in one reference image.
  The potato's cuts and core did not render right.

## 3. Score it (10 points)
| Points | Test |
|---|---|
| 0-2 | Send sentence: 2 = a named person + a concrete reason; 1 = a vague one («لصاحبك»); 0 = none |
| 0-3 | Evidence: 3 = two or more reels of the same dish at 5x+ on different accounts in the last 12 months; 2 = two at 3x+; 1 = one at 3x+; 0 = none found or not looked |
| 0-1 | The book: the recipe is in the book (N° and page) and can be shown word for word, halal as written or with a stated halal swap (alcohol-free vanilla, halal-certified cheese, no gelatin) |
| 0-1 | Hook: 6 words or fewer, not a question, does not give the answer, readable over the opening shot |
| 0-1 | A number or an identity: grams of protein, ingredient count, minutes; or dates, Levantine, Ramadan, the family |
| 0-1 | Sound: a hit the camera can show in 0-0.5 s (a snap, a crack, a slam, a sizzle) |
| 0-1 | Series: it is the next episode of a named series, or it opens one with 4+ episodes in the book |
7 or more: write the prompt (reels-director). 5-6: look for more evidence or change the angle. Under 5: drop it.
Halal and the book are gates: a recipe not in the book goes to book-additions for the owner's approval first.

## 4. After posting: close the loop
At the 24 h read add the numbers to the idea's row in content-studio/idea-lab/ideas.md: sends per 1,000 reach (the
bar is 8.7), follows per 1,000 reach, skip, the end, keyword comments. Every 10 posted ideas, compare the scores with
the sends: if the evidence points do not predict sends on this account, change the weights here and say why.

## Output to the owner
The scored table (idea, score, the evidence in one line with the multiple, the hook), the top 2 to make next, and the
credits used. Short Levantine Arabic, numbers first.
