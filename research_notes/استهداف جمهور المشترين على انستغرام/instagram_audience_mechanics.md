# Instagram Reel Audience Selection (2025-2026): who sees a small account's reel, and what a creator controls organically

Research date: 2 Dec 2026. Method note for the report writer: this session's network blocked direct page fetches of transparency.meta.com, about.instagram.com, creators.instagram.com, about.fb.com, techcrunch.com and socialmediatoday.com, so every finding below was confirmed through web-search result text (snippets/summaries of those pages), not a full read of the page. Official wording is quoted only where the search result gave it. Treat exact numbers from search summaries as "seen in snippet, not read in full". Pre-2025 items are marked **[older]**. "Official" = Meta/Instagram/Mosseri; "practitioner" = agencies, tool vendors, blogs.

## 1. How Instagram classifies a reel's topic and picks its first test audience (OCR, captions, audio, hashtags, cover, title, alt text, audio track, location, posting history)

### Takeaway
Officially, Instagram says a new reel from a small account goes to followers and, among non-followers, first to "a small audience of people we think will enjoy it"; candidates are retrieved by similarity between a reel's content features and a viewer's engagement history (two-tower embeddings, item collaborative filtering), not by declared demographics. Instagram has never published a list saying "we read on-screen text / captions / transcripts to set topic"; the official content-side signals named are the audio track, the visuals, popularity, length, and "similarity to other reels". Hashtags are officially a labelling aid with "little impact on reach".

### Cited Findings
**Official: first audience for a small account**
- Instagram's creators blog post "Helping creators of all sizes break through" (26 Feb 2025) says the Reels ranking changes first announced in April 2024 are fully launched; posted reels are shown to both followers and non-followers, and among non-followers a reel is initially recommended to "a small audience" Instagram expects will enjoy it. Before this, Reels were ranked mainly by how an account's followers engaged, so big accounts got the most reach. — [Instagram Creators blog](https://creators.instagram.com/blog/helping-creators-of-all-sizes-break-through); background [TechCrunch, 30 Apr 2024, older](https://techcrunch.com/2024/04/30/instagram-is-updating-its-ranking-systems-to-surface-more-content-from-smaller-original-creators)
- Instagram's "Recommendations and originality" creator hub page ("Helping Creators Find New Audiences") is the standing official page on how non-follower distribution and originality eligibility work. — [creators.instagram.com/recommendations-and-originality](https://creators.instagram.com/recommendations-and-originality)

**Official: the retrieval mechanism (how candidates are matched to viewers)**
- Meta's Instagram Explore AI system card: retrieval fetches up to ~1,500 media, the top ~100 go to late-stage ranking; sources are "author-based" (media from accounts you've engaged with) and "media-based" (similar media); techniques include item collaborative filtering, personalized PageRank and "two tower sparse network sourcing", a two-tower network that "uses both media features and user features to calculate the similarity between them". — [Meta Transparency Center, IG Explore card](https://transparency.meta.com/features/explaining-ranking/ig-explore/)
- Meta's Instagram Reels card (per search snippet) says a lightweight model selects approximately 100 of the most relevant reels before heavier ranking, and predictions consider the reel's length, "similarity to other reels" and "how well the reel matches content you tend to interact with". — [Meta Transparency Center, IG Reels / Reels chaining card](https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/)
- Meta Engineering (Aug 2023) **[older]**: Explore uses two-tower retrieval (an extension of Word2Vec that takes arbitrary user and media features); item embeddings are generated daily offline and cached. — [Engineering at Meta, "Scaling the Instagram Explore recommendations system"](https://engineering.fb.com/2023/08/09/ml-applications/scaling-instagram-explore-recommendations-system/)
- Meta AI blog **[older, 2019]**: Explore retrieval starts from "seed" accounts a user has interacted with, uses account embeddings + nearest-neighbour search (FAISS) to find similar accounts, then pulls media those accounts posted or engaged with. — [Meta AI, "Powered by AI: Instagram's Explore recommender system"](https://ai.meta.com/blog/powered-by-ai-instagrams-explore-recommender-system/)
- Meta's system cards say signals are behavioural (e.g., "how many reels a viewer viewed over a period of 12 hours", who created the post, the type of content) and that "prediction models ... and their input signals are dynamic". — [Meta newsroom, "How AI influences what you see", Jun 2023, older](https://about.fb.com/news/2023/06/how-ai-ranks-content-on-facebook-and-instagram/); [Meta Transparency Center, Explaining ranking](https://transparency.meta.com/features/explaining-ranking)

**Official: content-side signals named for Reels**
- Mosseri's ranking explainers **[older, 2021/2023]** list for Reels: your activity (reels you liked, saved, reshared, commented on), your history with the poster, and information about the reel itself, "such as the audio track or visuals in the video, as well as popularity". — [Instagram, "Shedding more light on how Instagram works"](https://about.instagram.com/blog/announcements/shedding-more-light-on-how-instagram-works); [Social Media Today summary](https://www.socialmediatoday.com/news/instagram-shares-new-explainer-on-how-its-feed-reels-and-stories-algorithm/651705/)
- Hashtags: Mosseri (May 2025, reported) said hashtags "have little impact on reach", their value being subject labels; Later reports Instagram capped posts/Reels at five hashtags in Dec 2025, and that hashtags help Instagram "categorize your content accurately" but "don't drive reach independently". — [Hootsuite](https://blog.hootsuite.com/social-media-updates/instagram/hashtags-dont-affect-reach/); [Later](https://later.com/blog/instagram-hashtags/amp); [Social Media Today, hashtag limits](https://www.socialmediatoday.com/news/instagrams-implementing-new-limits-on-hashtag-use/808309/); [Storyboard18, Nov 2025](https://storyboard18.com/digital/explained-are-hashtags-really-irrelevant-83474.htm)
- Instagram tested an "Add topics" option in the Reels upload flow **[older, 2023 test]** — evidence that Instagram maintains a topic taxonomy for reels. — [Social Media Today](https://www.socialmediatoday.com/news/instagram-tests-new-add-topics-option-in-the-reels-upload-process/631189/)
- Location tag: Meta's Trial Reels announcement says a reel can surface "on a page showing reels with the same audio, location or filter" — i.e., the audio track and location tag create browsable surfaces (audio page, location page). — [Meta newsroom, Trial Reels, Dec 2024](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first/)

**Practitioner claims (not confirmed by Instagram)**
- Captions, on-screen/on-image text, subtitles and alt text are read by Instagram search and by Google (public professional-account posts indexed on Google since a July 2025 update; account must be public, Business/Creator, 18+). These are search-discoverability claims, not recommendation-ranking claims. — [Buffer, Instagram SEO](https://buffer.com/library/instagram-search/); [Metricool](https://metricool.com/instagram-indexing-on-google/); [Kapwing](https://www.kapwing.com/resources/instagram-posts-in-google-search-what-creators-need-to-know/)
- Practitioners describe an "audition" model: posts from small public accounts are tested on non-followers and pushed further if the early test goes well. — [Buffer 2026 guide](https://buffer.com/resources//instagram-algorithms/); [SocialPilot, Sep 2026](https://www.socialpilot.co/blog/instagram-reels-algorithm)

### Inferences
- The first non-follower audience is chosen by predicted engagement, computed from the reel's content embedding vs. viewers' engagement histories. There is no published lever that says "show to women 25-44". Topic is therefore steered through what the reel *is* (visuals, audio, subject, situation, people shown) and, more weakly, through text labels (caption, hashtags, on-screen text).
- Because retrieval is similarity-based ("media-based" sources = "similar media"), a dessert/candy reel is placed next to other dessert/candy reels and goes to the people who engage with those — whoever they are. If that cluster is young, the test audience is young.
- Text signals (caption keywords, on-screen text, Arabic dialect, hashtags) are cheap to add and almost certainly feed content understanding and search, but Instagram has not confirmed their weight in Reels recommendations; treat them as supporting, not primary, levers.
- The cover, the title field and alt text: no official statement found that they affect who is recommended the reel; they mainly affect grid/search display.

### Gaps
- No official 2025-2026 Meta statement found that Reels ranking uses OCR of on-screen text or speech transcripts for topic. (Meta has content-understanding research, but no Instagram document tying it to Reels distribution was found in this session.)
- The full current text of the IG Reels system card could not be read (domain blocked); the list of signals above is partial.
- No official statement on whether the account's posting history (e.g., "this account posts family meals") seeds the first test audience; it is plausible via author-based sourcing but unconfirmed for a reel's non-follower test.
- The Reels card snippet attribution (Reels vs. Reels chaining card) could not be checked in full.

## 2. Early engagement and the spread: do the first engagers decide who sees it next? Does a teen-engaged reel keep going to teens?

### Takeaway
Officially, distribution widens on performance (watch time, likes, sends, and their rates), and retrieval includes item collaborative filtering and "similar media" sourcing, which by design pushes a piece of content toward people who resemble those who already engaged with it. No official or independent study was found that directly proves "a reel first engaged by teens keeps going to teens", but the mechanism makes it the expected behaviour.

### Cited Findings
- Retrieval uses item collaborative filtering and personalized PageRank (graph-based), plus author-based sourcing from accounts you've engaged with. — [Meta Transparency Center, IG Explore card](https://transparency.meta.com/features/explaining-ranking/ig-explore/)
- Explore **[older]** finds accounts similar to a user's seed accounts and serves media those similar accounts posted or engaged with. — [Meta AI blog](https://ai.meta.com/blog/powered-by-ai-instagrams-explore-recommender-system/)
- Meta's Reels chaining card lists, in a comment prediction, "How much time has viewers from your country spent on this reel" — an aggregate of how a reel has done with a viewer's peer group (country) is fed back into predictions for the next viewer. — [Meta Transparency Center, IG Reels chaining card](https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/)
- Meta Engineering (14 Jan 2026), Facebook Reels: engagement-based heuristics achieved only 48.3% precision in identifying users' true interests; Meta added a "User True Interest Survey" layer (users rate 1-5 how well a video matches their interests), giving +5.4% high survey ratings, -6.84% low ratings, +5.2% engagement in A/B tests with 10M+ users. This is **Facebook**, not Instagram. — [Engineering at Meta](https://engineering.fb.com/2026/01/14/ml-applications/adapting-the-facebook-reels-recsys-ai-model-based-on-user-feedback/)
- Practitioner: distribution widens to more non-followers if the early test goes well. — [Buffer 2026](https://buffer.com/resources//instagram-algorithms/)

### Inferences
- Look-alike spread is the expected outcome of collaborative filtering: if the first ~hundreds of viewers who watched/liked/sent are 13-24 dessert fans, the next candidate pool is "people similar to them". The creator's 32% 13-17 + 27% 18-24 split is consistent with this.
- This also means the first audience is the cheapest moment to steer: once adult home cooks engage early, similarity sourcing should keep finding more of them.
- A non-trial reel shown first to the creator's own followers (if they are mostly adult cooks) would seed engagement from that cluster; a Trial Reel removes that seed (see Q3).
- Meta's move toward survey-based "true interest" (FB, 2026) suggests the system increasingly tries to match stated/inferred interests, not just raw engagement — favouring content whose topic is unambiguous.

### Gaps
- No published Instagram data on how sticky an age cohort is once it engages first; no study found on "teen-first reels keep going to teens".
- No confirmation that UTIS-style survey models run on Instagram Reels.
- How many viewers are in the "small audience" test, and for how long, is not published.

## 3. Trial Reels: who receives them, how many, what decides auto-share

### Takeaway
Trial Reels (launched 10 Dec 2024, opened in 2025 to all public professional accounts with 1,000+ followers) are shown only to non-followers, stay off the grid and Reels tab, show metrics after 24 hours, and can auto-share to followers if they perform well within 72 hours. Instagram does not publish the size of the trial audience or the auto-share threshold. Mosseri: trials "almost always" get less reach and should be compared to other trials.

### Cited Findings
- Official: turn on the "Trial" toggle before sharing; the reel goes to non-followers, not to followers' feeds; it is not shown on the profile grid or Reels tab unless later shared to everyone. — [Meta newsroom, Dec 2024](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first/); [Instagram Creators blog](https://creators.instagram.com/blog/instagram-trial-reels)
- Official: after 24 hours creators see views, likes, comments and shares, and can archive it or share to followers. — [TechCrunch, Dec 2024](https://techcrunch.com/2024/12/10/instagram-rolls-out-trial-reels-that-arent-shown-to-a-creators-followers); [MacRumors](https://www.macrumors.com/2024/12/10/instagram-trial-reels/)
- Official: optional auto-share to followers if it performs well "based on the views it receives within the first 72 hours"; the threshold is not given. — [Meta newsroom](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first/); practitioner wording "many views" — [Soundstripe](https://www.soundstripe.com/blogs/what-are-instagram-trial-reels)
- Official: followers may still see a trial via a DM share, or on audio, location or filter pages; trials "can take longer to gain views because Instagram is finding non-followers who will enjoy the content". — [Meta newsroom](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first/)
- Access: Mosseri confirmed Trial Reels available to all creators with at least 1,000 followers and a public account (2025). — [Social Media Today](https://socialmediatoday.com/news/instagram-expands-access-trial-reels/752895/); [BetaNews, 14 Jul 2025](https://betanews.com/2025/07/14/instagram-opens-up-trial-reels-feature-to-more-creators/)
- Mosseri: trials are "going to get less reach, almost always" because they don't go to followers; compare trial to trial, not trial to regular reel. — [Planoly](https://www.planoly.com/blog/do-trial-reels-hurt-your-reach); [Buffer](https://buffer.com/resources/instagram-trial-reels/)
- Practitioner (unverified): the algorithm measures watch time and completion before deciding whether to push the trial to followers. — [SocialPilot](https://www.socialpilot.co/blog/instagram-reels-algorithm)

### Inferences
- The creator's "100% non-followers" result is by design. With no follower seed, the trial audience is chosen purely by content similarity + predicted engagement, so it is the purest read of "who does Instagram think this content is for". For the dessert reel, that answer was "mostly under 25".
- That makes Trial Reels a useful diagnostic for audience fit: run two trials that differ in subject/situation (e.g., "dessert for the kids after iftar" vs. "candy close-up"), compare the age split in Insights.
- Because trials lack follower engagement, using trials to *reach* adult home cooks may be weaker than regular posts if the follower base is already adult; regular posts get the follower seed first.

### Gaps
- No official number for trial audience size, duration of the test, or the auto-share threshold.
- No official statement on whether trial viewers are chosen differently from regular non-follower recommendations (likely the same system, unconfirmed).
- Whether the 1,000-follower threshold changed in 2026: not found.

## 4. "Your Algorithm" / topic controls (2025-2026) and what they imply for topic matching

### Takeaway
"Your Algorithm" (announced 10 Dec 2025, US, Reels) shows each viewer a summary of the topics Instagram thinks they care about and lets them add/remove topics; by April 2026 it covered Feed, Reels and Explore globally in English, and reports place a main-Feed extension in June 2026. This confirms officially that Instagram models both viewers and content as topics, and that a reel reaches viewers whose topic profile matches what the reel is recognised as.

### Cited Findings
- Launch 10 Dec 2025: viewers see the topics shaping their Reels recommendations, can type topics to see more or less of, and can share their topics to Story; icon in top-right of Reels. — [Instagram blog, "Introducing a new way to see and control your algorithm"](https://about.instagram.com/blog/announcements/reels-algorithm-control); [TechCrunch](https://techcrunch.com/2025/12/10/instagrams-new-your-algorithm-tool-gives-you-more-control-over-the-reels-you-see); [Engadget](https://www.engadget.com/social-media/instagram-will-let-you-control-which-topics-its-algorithm-recommends-133002612.html)
- April 2026 update (Instagram blog): available across Feed, Reels and Explore "globally in English"; topic changes apply everywhere. — [Instagram blog](https://about.instagram.com/blog/announcements/reels-algorithm-control); [Search Engine Land](https://searchengineland.com/instagram-your-algorithm-465987)
- Extended to the main Feed (reported June 2026). — [Social Media Today](https://www.socialmediatoday.com/news/instagram-extends-your-algorithm-tool-to-the-main-feed/822576/)
- Framed as Instagram's answer to TikTok's "Manage Topics". — [TechCrunch](https://techcrunch.com/2025/12/10/instagrams-new-your-algorithm-tool-gives-you-more-control-over-the-reels-you-see)
- Coverage highlighted use for steering toward family-friendly / faith content. — [Deseret News](https://www.deseret.com/entertainment/2025/12/11/your-algorithm-feature-family-friendly-faith)
- Sep 2025: Instagram (3B MAU) said it would test features to help users control their feeds. — [TechCrunch](https://techcrunch.com/2025/09/24/instagram-now-has-3-billion-monthly-active-users-will-test-features-to-help-users-control-their-feeds)
- Practitioner claim (unverified): reels matched to a viewer's declared topics reach them more easily. — [SocialPilot](https://www.socialpilot.co/blog/instagram-reels-algorithm)

### Inferences
- Topic legibility matters: a reel that the classifier reads as "home cooking / family dinner / Arabic recipes" is matched to people whose topic profile contains those; a reel read as "candy / sweets / satisfying" is matched to that topic's audience (younger-skewing in this case).
- Since the tool is English-only globally (as of the April 2026 note), Arabic-only viewers may not be able to declare topics; their profile is still inferred from behaviour.
- Practical: the reel's subject + situation line + caption should all name the same adult home-cook topic ("family dinner", "عزومة", "غدا العيلة", "meal prep for the week") rather than a candy/treat topic.

### Gaps
- Instagram has not published its topic taxonomy or how a reel is assigned topics.
- Whether "Your Algorithm" is available in Arabic in Dec 2026: not found.

## 5. Language and country matching; Arabic; posting time and location tags

### Takeaway
No official statement says Reels are matched to viewers by language, but the Reels chaining card uses country-level viewing ("time viewers from your country spent on this reel"), and Meta's whole AI-translation push (Mosseri, 2025-2026) exists because untranslated reels mostly don't cross language lines. Arabic translation was announced as "coming soon" (Oct 2025, Facebook); Instagram Arabic availability is unconfirmed. No official evidence that posting time or location tags change country distribution.

### Cited Findings
- Reels chaining card: comment prediction uses "How much time has viewers from your country spent on this reel". — [Meta Transparency Center](https://transparency.meta.com/features/explaining-ranking/ig-reels-chaining/)
- Mosseri (Aug 2025 Instagram post, reported): many creators have potential audiences who don't speak the same language — the rationale for AI translations. — [TechCrunch, 9 Oct 2025](https://techcrunch.com/2025/10/09/meta-adds-hindi-and-portuguese-support-for-its-ai-translation-feature-for-reels)
- Meta AI translations (Oct 2025): Reels translated/dubbed between English, Spanish, Hindi and Portuguese; viewers can turn translation off; Meta said translations "will soon be expanding to Arabic, Bahasa Indonesian, French, Thai, and Vietnamese on Facebook". — [Meta newsroom](https://about.fb.com/news/2025/10/discover-reels-around-world-meta-ai-translation/); [TechCrunch](https://techcrunch.com/2025/10/09/meta-adds-hindi-and-portuguese-support-for-its-ai-translation-feature-for-reels)
- Later expansions: Japanese, Korean, French, German, Italian added; Bengali, Tamil, Telugu, Marathi, Kannada rolling out. — [Social Media Today](https://www.socialmediatoday.com/news/instagram-reels-adds-more-ai-translations/825258/); [Instagram Creators blog](https://creators.instagram.com/blog/meta-ai-translations)
- Practitioner report (Jul 2026): Arabic rolling out on **Facebook**; Mosseri said the tool supports 14 languages (list not given). — [Metricool](https://metricool.com/meta-ai-translations/)
- Nov 2025: Instagram announced "local voice translations and fonts" to help creators go global (details not read). — [Meta newsroom](https://about.fb.com/news/2025/11/instagram-empowers-creators-to-go-global-with-local-voice-translations-and-fonts/?noamp=mobile)
- Practitioner report of a Jul 2026 Mosseri Q&A (unverified): turn on translations, check audience by country in Insights, double down where foreign engagement appears; translation doesn't guarantee cultural resonance. — [Kontentino](https://www.kontentino.com/q-and-a/instagram-global-reach/)
- Location tag creates a location page surface where reels can be seen (official, in the Trial Reels context). — [Meta newsroom](https://about.fb.com/news/2024/12/trial-reels-try-content-non-followers-first/)
- No Mosseri statement found on posting time; practitioner advice only (test follower-active slots; scheduling doesn't hurt). — [Planoly](https://planoly.com/blog/debunking-common-instagram-myths); [Social Media Examiner](https://www.socialmediaexaminer.com/instagram-hashtags-in-2022-what-marketers-need-to-know/)

### Inferences
- Country signal: if early viewers are in Saudi/Jordan and they watch, the "viewers from your country" aggregate rises for Saudi/Jordan viewers, which should make the reel easier to recommend in those countries. Early audience geography therefore probably compounds, like age (Q2).
- Spoken Arabic + Arabic on-screen text + Arabic caption likely make the reel most "similar" to other Arabic food reels, which Arabic-speaking viewers engage with; bilingual text broadens but may dilute the Gulf match. Unconfirmed by Meta.
- Posting time could matter indirectly: a trial or regular reel's first test happens when Gulf viewers are awake vs. asleep, which would change the early country mix. This is a reasoned hypothesis, not a documented mechanism.
- A location tag (e.g., Riyadh, Amman) adds a browsable surface but no source says it targets distribution by country.

### Gaps
- No official Meta statement on content-language vs viewer-language matching in Reels ranking.
- Arabic AI translation on Instagram: not confirmed live as of Dec 2026.
- No data found on posting time or location tags changing country distribution.

## 6. Sends per reach, watch time, likes per reach (Mosseri 2025); originality rules; follower vs non-follower weighting

### Takeaway
Mosseri (Jan 2025): the top three ranking signals are watch time, likes and sends; rates (per reach) matter more than counts; likes per reach matter slightly more for follower (connected) reach, sends per reach more for non-follower (unconnected) reach; watch time matters most for both. Originality: aggregators are ineligible for recommendations (Reels 2024; photos/carousels added 30 Apr 2026), and 75% of US recommendations now come from original posts.

### Cited Findings
- Mosseri, Jan 2025 video: "The top three signals that matter most for ranking are watch time, likes and sends"; check average watch time, likes per reach and sends per reach in Insights. — [Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/)
- Likes matter slightly more for followers' content; sends matter more for recommended (unconnected) content; watch time most relevant for both. — [onlinemarketing.de](https://onlinemarketing.de/social-media-marketing/instagram-algorithmus-2025); [t3n](https://t3n.de/news/reels-instagram-bewerten-mosseri-1744320/)
- Mosseri (reported): rate is more important than count; sends per reach correlate more with overall reach "than anything else" in his experience. — [Influencer Marketing Hub](https://influencermarketinghub.com/instagram-sends-per-reach-playbook/); [Search Engine Journal](https://www.searchenginejournal.com/instagram-algorithm-shift-why-sends-matter-more-than-ever/521389/)
- Comments are not a named top signal; they are thought to show up through watch time (practitioner interpretation). — [Social Media Today](https://www.socialmediatoday.com/news/instagram-shares-algorithm-2025/738034/)
- Conflict: one source dates Mosseri's first "sends" emphasis to mid-2024; another claims "shares per impression" is now the single most important factor (undated, unverified). — [Social Media Today, 2024](https://www.socialmediatoday.com/news/instagram-chief-post-share-rates-key-driver-reach/716540/); [Uppbeat](https://uppbeat.io/blog/creator-news/whats-working-on-instagram-right-now-carousels-and-sends-says-adam-mosseri)
- Originality: Apr 2024 **[older]** — reposts replaced by originals in recommendations, repost labels, aggregators removed from recommendations. — [TechCrunch](https://techcrunch.com/2024/04/30/instagram-is-updating-its-ranking-systems-to-surface-more-content-from-smaller-original-creators); [Engadget](https://www.engadget.com/instagrams-algorithm-overhaul-will-reward-original-content-and-penalize-aggregators-130018977.html)
- 30 Apr 2026: originality rules extended to photos and carousels; aggregators that mostly re-upload others' work are not eligible for recommendations; 75% of US recommendations come from original posts; significantly changed content won't be replaced; reported 30-day path back to eligibility by posting mostly original content (secondary). — [TechCrunch](https://techcrunch.com/2026/04/30/instagram-restricts-reach-of-content-aggregators-in-new-crackdown/); [PetaPixel](https://petapixel.com/2026/04/30/new-instagram-policies-target-reposted-content/); [Tubefilter](https://tubefilter.com/2026/04/30/instagram-removes-algorithm-recommendations-repost-content-aggregator); [Instagram Creators, "Rewarding original creators"](https://creators.instagram.com/blog/rewarding-original-creators-on-instagram)
- Mosseri: "almost all of our growth has been driven by DMs, Reels, and recommendations" (reported). — [Buffer](https://buffer.com/resources//instagram-algorithms/)
- Practitioner/older: a Reel had to be under 90 seconds to be recommendable to non-followers (2024 claim; may be outdated). — [eMarketer](https://www.emarketer.com/content/instagram-courting-smaller-creators-us-tiktok-ban-looms-it-s-delicate-balance)

### Inferences
- For reach to non-followers, the controllable metric is sends per reach: content an adult home cook sends to a sister/spouse/friend ("let's make this for the weekend", "this is your mum's dish") both lifts reach and seeds the next audience with adults (the people receiving DMs are the sender's adult contacts). This is the most direct organic lever for shifting the age mix.
- Likes from teens on a candy reel still count as engagement; the system optimises for engagement, not buyer age, so the creator must make content whose *engagers* are adult.
- AI-generated video (Higgsfield) is original content, but no source covers how Instagram treats AI-generated reels in recommendations; flag for the writer.

### Gaps
- No official numeric weights for watch time vs likes vs sends.
- No official current statement on the max recommendable reel length in 2026 (the 90-second rule is 2024).
- No official data on how AI-generated reels are treated in recommendations (labels exist, ranking effect not found).

## 7. Does the subject (dessert/candy vs family meals) predictably skew viewer age? Food-topic age data; teen controls

### Takeaway
No dataset was found that breaks Instagram/TikTok food audiences by sub-topic (desserts vs family meals) and age. Surveys show millennials and parents are the most likely to follow food creators, Gen Z less so, while 18-24s are more inspired by TikTok/Instagram food content. Teen Accounts' PG-13 defaults (Oct 2025) do not filter food, so teens remain eligible viewers. The one hard organic lever for age is the professional account "Minimum age" setting, which can exclude under-18s (at the cost of that reach).

### Cited Findings
- Morning Consult: 43% of US adults follow food influencers; millennials and parents are most likely to follow food creators, Gen Z less interested; Gen Z nearly as likely as millennials to see and try influencers' recipes. — [Morning Consult](https://pro.morningconsult.com/analysis/food-influencer-recipe-research-parents)
- GWI: Gen Z is the generation most influenced by social platforms; among heavy food-content viewers, "simple recipes" lead what they want more of. — [GWI](https://gwi.com/blog/food-trends-on-social-media)
- HelloFresh UK research (reported): TikTok and Instagram inspire meals more for 18-24s than older adults. — [FoodNavigator-USA, 2023, older](https://www.foodnavigator-usa.com/Article/2023/03/27/how-the-gritty-honesty-of-tiktok-may-help-transform-food-and-beverage)
- UC Santa Cruz: many teens repeatedly make recipes found on TikTok; a 2026 study on TikTok food videos shaping young people's eating focuses on younger users. — [University of California](https://www.universityofcalifornia.edu/news/fresh-look-tiktok-short-food-videos-encourage-long-term-healthy-eating-habits-teens); [The National, Jan 2026](https://www.thenationalnews.com/lifestyle/food/2026/01/28/tiktok-food-videos-are-shaping-young-peoples-eating-habits-study-shows); [Euronews, Aug 2026](https://euronews.com/health/2026/08/20/i-wanna-try-it-so-bad-how-tiktok-shapes-what-teenagers-eat-and-the-role-parents-can-play)
- Google **[older]**: millennials (18-34) watched 30% more food content on YouTube than other demographics. — [Think with Google](https://thinkwithgoogle.com/consumer-insights/millennials-eat-up-youtube-food-videos)
- Teen Accounts, 14 Oct 2025: default "13+" (PG-13-style) setting filters strong language, drugs, alcohol, risky stunts; teens can't loosen it without a parent; accounts that regularly post age-inappropriate content can be blocked from teens; rolled out in US/UK/AU/CA by end of 2025, with an update note dated 29 Apr 2026. Food content is not in the filtered list. — [Meta newsroom](https://about.fb.com/news/2025/10/instagram-teen-accounts-pg-13-ratings/amp/); [TechCrunch](https://techcrunch.com/2025/10/14/instagram-defaults-to-pg-13-content-for-teens-adds-more-parental-controls); [Meta Family Center](https://familycenter.meta.com/resources/instagram-13-content-settings-for-teens/)
- Official: professional accounts can set a default or per-country minimum age for viewers of their content ("You can control the age of your Instagram content's viewers by setting up a minimum age for your account"); 2020 reports said it could apply to the whole profile or to specific posts **[older detail]**. — [Instagram Help Center](https://help.instagram.com/iphone-app/853772598370828); [Express Tribune, 2020](https://tribune.com.pk/story/2269322/you-can-now-set-up-an-age-limit-on-your-professional-instagram-account); [Adweek](https://www.adweek.com/digital/instagram-for-business-how-to-set-a-default-minimum-age-for-your-content/)
- No evidence found that Instagram uses viewer age or gender as an input to organic recommendations; the "age" signals in system cards refer to post age (e.g., impressions on media 14-21 days old). — [Meta Transparency Center, IG Feed Recommendations card](https://transparency.meta.com/features/explaining-ranking/ig-feed-recommendations)

### Inferences
- Dessert/candy close-ups are a near-universal "satisfying" format with heavy teen engagement; "family meal / hosting / weekly dinner / budget cooking" topics map to adult household roles. Given similarity-based retrieval, the subject is likely the strongest organic age lever available — but this is inference, not measured data.
- The situation line in frame one (a house rule in this repo's playbook) is a natural place to encode adult identity ("When your in-laws arrive in 20 minutes", "Feeding 6 on a Thursday") — this adds a topic/identity signal and filters who sends it.
- Minimum age 18 is the only hard organic filter. It would remove the 13-17 share outright but would also shrink the test pool and could reduce total reach; worth testing only if teen views are actively hurting (e.g., diluting sends per reach). Its effect on recommendation volume is undocumented.
- Since the cookbook buyers are adults, Insights' age split per reel is the right KPI to track alongside sends per 1,000 reach.

### Gaps
- No Instagram or TikTok data on age skew by food sub-topic (desserts vs savoury vs family meals); no Gulf/Arabic-region data found.
- No official statement on whether the minimum-age setting reduces recommendation reach to adults, or whether it applies to Trial Reels.
- No evidence on gender skew by food topic on Instagram.
