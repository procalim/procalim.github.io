# Falafel VIP on the storefront: the offer copy and the prompt for the site session

The owner, 19 Dec 2026: «ابني الكتاب وجهز لي العرض عشان نحطه بالواجهة قبل الفيديو». On 18 Dec: «نحط انه الكتاب بدل مطبخ
محترف في جيبك نحط كتاب PDF 395 وصفة مع VIP فلافل المختص بالهيلثي» and «نكتب ملف تسويقي احصل على 30 وصفة فلافل صحية VIP»
(28 since the 19th: no images for the salmon tarts and the kofta).

Files (on branch `claude/professional-website-visual-identity-66xerw`, folder `content-studio/falafel-vip/`):
- `book/Falafel-VIP-AR.pdf`, `book/Falafel-VIP-EN.pdf`: the buyers' books, 61 pages each, about 7.8 MB.
- `offer/offer-banner-ar.jpg`, `offer/offer-banner-en.jpg`: 1600x900.
- `offer/offer-square-ar.jpg`, `offer/offer-square-en.jpg`: 1080x1080.
- `offer/falafel-vip-cover-ar.jpg`, `offer/falafel-vip-cover-en.jpg`: 1240x1754.
- `images/<slug>.jpg`: the 28 recipe photos (1600 px); `offer/preview.json`: number, titles, kcal, protein and photo per recipe.

## The copy

| | Arabic | English |
|---|---|---|
| Badge | جديد · هدية مع الكتاب | New · free with the book |
| Headline | احصل على 28 وصفة فلافل صحية VIP | Get 28 healthy falafel recipes, VIP |
| Line | كتاب PDF بـ395 وصفة حلال، ومعه كتاب Falafel VIP هدية. | A 395-recipe halal PDF cookbook, with Falafel VIP free inside. |
| Point 1 | كلها بالفرن، ولا وصفة مقلية | All baked, not one recipe fried |
| Point 2 | كل حصة 600 سعرة أو أقل، و25 غ بروتين أو أكتر | 600 kcal or less and 25 g protein or more per serving |
| Point 3 | قوارب بالجمبري، تارت بالطاووق، سوشي بالسلمون، وصحون بتنأكل | Shrimp boats, shish tawook tarts, salmon sushi squares and edible bowls |
| Point 4 | عربي وإنجليزي · PDF · تحميل فوري | Arabic and English · PDF · instant download |
| Price | 14.99 دولار للكتابين | $14.99 for both books |
| Hero line (replaces «مطبخ محترف / في جيبك») | كتاب PDF بـ395 وصفة / + فلافل VIP الصحي | A 395-recipe PDF cookbook / + healthy Falafel VIP |
| Feature (product list) | كتاب Falafel VIP هدية: 28 وصفة فلافل صحية بالفرن، عربي وإنجليزي | Falafel VIP free: 28 healthy baked falafel recipes, Arabic and English |
| FAQ question | شو هو Falafel VIP؟ | What is Falafel VIP? |
| FAQ answer | كتاب PDF هدية مع The Edible Codex: 28 وصفة فلافل صحية بالفرن بأشكال جديدة (قوارب، كاسات، تارت، تاكو، صحون بتنأكل)، كل حصة 600 سعرة أو أقل و25 غ بروتين أو أكتر، بالعربي والإنجليزي. بيوصلك مع روابط تحميل الكتاب. | A free PDF with The Edible Codex: 28 healthy baked falafel recipes in new shapes (boats, cups, tarts, tacos, edible bowls), each serving 600 kcal or less with 25 g protein or more, in Arabic and English. It arrives with the book's download links. |
| Download buttons | تحميل فلافل VIP بالعربي / تحميل فلافل VIP بالإنجليزي | Download Falafel VIP (Arabic) / Download Falafel VIP (English) |

The numbers are calculated from each recipe's grams with USDA values: 28 recipes, 295 to 590 kcal and 30 to 52 g protein
per serving.

## The prompt for the site session

```
Add Falafel VIP to the ediblecodex.com shop before the first falafel reel goes up.
Falafel VIP is a free bonus book (PDF, an Arabic and an English edition) that every buyer of The Edible Codex gets with the book. The price stays $14.99; do not touch the checkout.

The files are on branch claude/professional-website-visual-identity-66xerw in this repository, folder content-studio/falafel-vip/ (fetch that branch and copy the files you need; do not merge it):
- book/Falafel-VIP-AR.pdf and book/Falafel-VIP-EN.pdf (61 pages each, about 7.8 MB)
- offer/offer-banner-ar.jpg and offer/offer-banner-en.jpg (1600x900), offer/offer-square-ar.jpg and offer/offer-square-en.jpg (1080x1080), offer/falafel-vip-cover-ar.jpg and offer/falafel-vip-cover-en.jpg (1240x1754)
- images/<slug>.jpg (the 28 recipe photos) and offer/preview.json (number, Arabic and English titles, kcal and protein per serving, photo path)
- offer/OFFER.md (all the copy below, in a table)

1. Delivery after payment: store the two PDFs the way the book itself is stored for the download worker (webhook/src/downloads.ts, the KV pieces under book:<product>:<lang>:...), as two more files for the same product, and return their signed links together with the book's (same 30 days and 10 downloads). On the thank-you page (src/components/BookDownloads.tsx) add two buttons under the book's: «تحميل فلافل VIP بالعربي» / "Download Falafel VIP (Arabic)" and «تحميل فلافل VIP بالإنجليزي» / "Download Falafel VIP (English)". Put the same two links in the purchase email.

2. The hero line: replace «مطبخ محترف» / «في جيبك» (dictionary keys reveal.line1 and reveal.line2, "A Pro Kitchen" / "In Your Pocket") and the shell title «مطبخ محترف في جيبك» in index.html with «كتاب PDF بـ395 وصفة» / «+ فلافل VIP الصحي» and "A 395-recipe PDF cookbook" / "+ healthy Falafel VIP".

3. An offer block on the home page (right after the book reveal) and on the book's product page, Arabic and English by the page language, built in HTML in the site's style or using the banner image, with this copy:
   Badge: «جديد · هدية مع الكتاب» / "New · free with the book"
   Headline: «احصل على 28 وصفة فلافل صحية VIP» / "Get 28 healthy falafel recipes, VIP"
   Line: «كتاب PDF بـ395 وصفة حلال، ومعه كتاب Falafel VIP هدية.» / "A 395-recipe halal PDF cookbook, with Falafel VIP free inside."
   Points: «كلها بالفرن، ولا وصفة مقلية» / "All baked, not one recipe fried"; «كل حصة 600 سعرة أو أقل، و25 غ بروتين أو أكتر» / "600 kcal or less and 25 g protein or more per serving"; «قوارب بالجمبري، تارت بالطاووق، سوشي بالسلمون، وصحون بتنأكل» / "Shrimp boats, shish tawook tarts, salmon sushi squares and edible bowls"; «عربي وإنجليزي · PDF · تحميل فوري» / "Arabic and English · PDF · instant download"
   Price line: «14.99 دولار للكتابين» / "$14.99 for both books", and the buy button the page already uses.
   Also put a clear "PDF" label next to the price on the product card and on the product page.

4. The 3D book (src/components/cinematic/BookFlip3D.tsx): after the main book's pages, add a short Falafel VIP chapter: its cover (offer/falafel-vip-cover-<lang>.jpg), then 4 spreads from preview.json (recipes 1, 6, 10 and 24: the shrimp boats, the Caesar cups, the poke bowl, the courgette boats), each a photo page and a card with N°, title, kcal and protein per serving and «هدية مع الكتاب» / "Free with the book".

5. src/data/products.ts: add the feature «كتاب Falafel VIP هدية: 28 وصفة فلافل صحية بالفرن، عربي وإنجليزي» / "Falafel VIP free: 28 healthy baked falafel recipes, Arabic and English", and a FAQ: «شو هو Falafel VIP؟» / "What is Falafel VIP?" with the answer «كتاب PDF هدية مع The Edible Codex: 28 وصفة فلافل صحية بالفرن بأشكال جديدة (قوارب، كاسات، تارت، تاكو، صحون بتنأكل)، كل حصة 600 سعرة أو أقل و25 غ بروتين أو أكتر، بالعربي والإنجليزي. بيوصلك مع روابط تحميل الكتاب.» / "A free PDF with The Edible Codex: 28 healthy baked falafel recipes in new shapes (boats, cups, tarts, tacos, edible bowls), each serving 600 kcal or less with 25 g protein or more, in Arabic and English. It arrives with the book's download links." Mention the bonus in the structured data and in public/llms.txt where the book's contents are described.

Keep the site's RTL and LTR handling and its image formats (convert to webp if that is the convention). Show me the change on a preview before it goes live.
```

## The two-book message, linking to the home page (20 Dec 2026)
The owner: «أعطيني رسالة ... للأوفر الاثنين الكتاب للصفحة الرئيسية بدي، مش الصفحة اللي فيها جميع البوكات». The home page
leads with the year-end bundle (BookFlip3D: the offer under the headline, the countdown, «اشترِ الكتابين»).
Facts from origin/main: the bundle $24.99 instead of $34.98 until 2026-12-31T21:00Z (midnight Amman); the free bonus
ended 2026-12-20T13:00Z.

```
عرض آخر السنة 🎁
كتابين PDF بسعر واحد:
📕 The Edible Codex: 395 وصفة حلال مصوّرة
🧆 Falafel VIP: 28 وصفة فلافل صحية بالفرن
بـ24.99$ بدل 34.98$، لحد ليلة رأس السنة بس
عربي وإنجليزي · تحميل فوري 👇
https://ediblecodex.com/
```

```
Year-end offer 🎁
Two PDF books, one price:
📕 The Edible Codex: 395 photographed halal recipes
🧆 Falafel VIP: 28 healthy baked falafel recipes
$24.99 instead of $34.98, until New Year's Eve only
Arabic & English · instant download 👇
https://ediblecodex.com/
```
