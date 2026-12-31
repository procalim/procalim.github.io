export type Lang = "ar" | "en";

/** Every visible string on the site, in both languages. */
export const dictionary = {
  /* ── Navigation & shell ── */
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.shop": { ar: "المتجر", en: "Shop" },
  "nav.about": { ar: "عن الشيف", en: "About" },
  "nav.gallery": { ar: "المعرض", en: "Gallery" },
  "nav.recipes": { ar: "الوصفات", en: "Recipes" },
  "nav.faq": { ar: "الأسئلة الشائعة", en: "FAQ" },
  "nav.contact": { ar: "تواصل", en: "Contact" },
  "nav.menu": { ar: "القائمة", en: "Menu" },
  "nav.close": { ar: "إغلاق", en: "Close" },
  "nav.skip": { ar: "تخطَّ إلى المحتوى", en: "Skip to content" },
  "reviews.swipe": { ar: "اسحب لرؤية المزيد", en: "Swipe for more" },
  "legal.eyebrow": { ar: "السياسات", en: "Policies" },
  "footer.share": { ar: "شارك", en: "Share" },

  /* ── Home · the chips film (scroll-scrubbed) ── */
  "film.eyebrow": { ar: "من مطبخ الشيف · فيلم", en: "From the Chef's Kitchen · Film" },
  "film.alt": { ar: "الشيف يقلي ورق الأرز فينتفخ شيبساً مقرمشاً", en: "The chef frying rice paper as it puffs into crisp chips" },
  "film.1.line1": { ar: "ورقة أرز", en: "One Sheet of" },
  "film.1.line2": { ar: "عادية جداً", en: "Rice Paper" },
  "film.1.body": {
    ar: "تبدأ بورقة رخيصة من أي متجر. مقصّ واحد، ومثلّثات بحجم اللقمة.",
    en: "It starts with a cheap sheet from any shop. One pair of scissors, bite-sized triangles.",
  },
  "film.2.line1": { ar: "ثانية واحدة", en: "One Second" },
  "film.2.line2": { ar: "في الزيت", en: "In Hot Oil" },
  "film.2.body": {
    ar: "تلمس الزيت الحار… وتنتفخ أمامك كالسحاب. لا عجين، لا فرن، لا انتظار.",
    en: "It touches the hot oil and blooms like a cloud in front of you. No dough, no oven, no waiting.",
  },
  "film.3.line1": { ar: "شيبس مطاعم", en: "Restaurant Chips" },
  "film.3.line2": { ar: "بلا أي مجهود", en: "With Zero Effort" },
  "film.3.body": {
    ar: "رشّة بابريكا، ورشّة أعشاب — وطبق مقرمش يختفي قبل أن تجلس. هذه واحدة فقط من حيل الكتاب.",
    en: "A dust of paprika, a pinch of herbs, and a crisp plate that's gone before you sit down. Just one of the book's tricks.",
  },
  "film.cta": { ar: "شاهد الطريقة كاملة", en: "Watch the full technique" },

  /* ── Home · the 3D book ── */
  "flip.eyebrow": { ar: "قلّب الكتاب بنفسك", en: "Turn the Pages Yourself" },
  "flip.hint": { ar: "انزل لتفتح الكتاب وتقلّب صفحاته", en: "Scroll to open the book and turn its pages" },
  "flip.counter": { ar: "وصفة من داخل الكتاب", en: "recipes from inside the book" },
  "flip.serves": { ar: "لـ", en: "Serves" },
  "flip.end.title": { ar: "وصفة أخرى بانتظارك في الكتاب", en: "more recipes waiting inside the book" },
  "flip.falafel.eyebrow": { ar: "فلافل VIP · هدية مع الكتاب", en: "Falafel VIP · free with the book" },
  "flip.falafel.intro": { ar: "28 وصفة فلافل صحية بالفرن", en: "28 healthy baked falafel recipes" },
  "flip.falafel.inBook": { ar: "من كتاب فلافل VIP", en: "From Falafel VIP" },
  "flip.falafel.kcal": { ar: "سعرة", en: "kcal" },
  "flip.falafel.protein": { ar: "غ بروتين", en: "g protein" },
  "flip.falafel.perServing": { ar: "للحصة الواحدة", en: "per serving" },
  "flip.falafel.end": { ar: "وصفة فلافل صحية بالفرن", en: "healthy baked falafel recipes" },
  "flip.end.body": {
    ar: "هذه ٢٨ وصفة فقط. الكتاب كاملاً: ٣٩٥ وصفة و٢٧ صفحة من علم المطبخ، في أكثر من ٤٤٠ صفحة، بتحميل فوري.",
    en: "That was just 28. The full book: 395 recipes and 27 pages of kitchen science, over 440 pages, instant download.",
  },
  "nav.cart": { ar: "السلة", en: "Cart" },
  "nav.search": { ar: "بحث", en: "Search" },
  "nav.language": { ar: "English", en: "العربية" },

  "announce.1": { ar: "تحميل فوري بعد الشراء · يعمل على كل الأجهزة", en: "Instant download · Works on every device" },
  "announce.2": { ar: "هدية مع ذا إديبل كودكس: ١٠٠ من أشهر وصفات الإنترنت", en: "Bonus with The Edible Codex: 100 of the internet's most-cooked dishes" },
  "announce.3": { ar: "ضمان استرداد خلال ٣٠ يوماً", en: "30-day money-back guarantee" },

  /* ── Home · hero ── */
  "hero.eyebrow": { ar: "مطبخ المؤلف · إصدار رقمي", en: "Author's Kitchen · Digital Edition" },
  "hero.title.line1": {
    ar: "اطبخ كأنك",
    en: "Cook Like",
  },
  "hero.title.line2": {
    ar: "شيف مطعم",
    en: "A Fine-Dining Chef",
  },
  "hero.subtitle": {
    ar: "٣٩٥ وصفة تحوّل مطبخ بيتك إلى مطبخ مطعم — نفس المقادير، نفس الخطوات، ونفس الطبق الذي تراه في الصورة.",
    en: "395 recipes that turn your home kitchen into a restaurant pass — the same measurements, the same steps, the same plate you see in the photo.",
  },
  "hero.cta.primary": { ar: "احصل على النسخة", en: "Get the Codex" },
  "hero.cta.secondary": { ar: "تصفّح المتجر", en: "Browse the Shop" },
  "hero.stat.recipes": { ar: "وصفة مصوّرة", en: "Photographed recipes" },
  "hero.stat.science": { ar: "صفحة من علم المطبخ", en: "Pages of kitchen science" },
  "hero.stat.readers": { ar: "قارئ حول العالم", en: "Readers worldwide" },
  "hero.portrait.line": {
    ar: "كتبتُ ٣٩٥ وصفة كما أطبخها فعلاً — لا كما تُكتب في الكتب.",
    en: "I wrote 395 recipes the way I actually cook them — not the way books write them.",
  },
  "hero.portrait.brand": { ar: "مؤسّس ذا إديبل كودكس · عمّان", en: "Founder of The Edible Codex · Amman" },
  "hero.scroll": { ar: "تابع النزول", en: "Scroll" },

  /* ── Home · the plate story (scroll-driven hero scenes) ── */
  "story.2.eyebrow": { ar: "الفصل الثاني · الصلصات", en: "Chapter Two · The Sauces" },
  "story.2.line1": {
    ar: "سرّ المطاعم",
    en: "The Secret",
  },
  "story.2.line2": {
    ar: "في ملعقة صلصة",
    en: "Is in the Sauce",
  },
  "story.2.body": {
    ar: "خطّ واحد من الصلصة، ويمسك ضيوفك الجوال قبل الشوكة. نعلّمك كيف ترسمه — بالجرام، وبالصور.",
    en: "One stroke of sauce and your guests reach for their phone before their fork. We show you how to draw it — to the gram, in pictures.",
  },
  "story.3.eyebrow": { ar: "الفصل الثالث · الطبق الرئيسي", en: "Chapter Three · The Main" },
  "story.3.line1": {
    ar: "لن يصدّقوا",
    en: "They Won't Believe",
  },
  "story.3.line2": {
    ar: "أنك طبخته",
    en: "You Made This",
  },
  "story.3.body": {
    ar: "تندرلوين، بطّ، روبيان… مكتوبة كما يطبخها الشيف فعلاً. بلا تخمين، بلا طبق فاشل، بلا إحراج أمام الضيوف.",
    en: "Tenderloin, duck, shrimp — written the way the chef actually cooks them. No guessing, no failed plates, no apologising to guests.",
  },

  /* ── Home · scrolling band ── */
  "band.1": {
    ar: "٣٩٥ وصفة",
    en: "395 recipes",
  },
  "band.2": {
    ar: "١٠٠ وصفة اجتاحت الإنترنت",
    en: "100 viral recipes",
  },
  "band.3": {
    ar: "صلصات بالجرام",
    en: "Sauces to the gram",
  },
  "band.4": {
    ar: "تحميل فوري",
    en: "Instant download",
  },
  "band.5": {
    ar: "بسعر وجبة واحدة",
    en: "The price of one meal",
  },

  /* ── Home · the book reveal ── */
  // The line over the 3D book. While the Falafel VIP offer is on it is the
  // offer's hook (two books for one price); when the offer ends it goes back
  // to the book alone, "in your pocket". "PDF" is shown in gold.
  // سطر العنوان فوق الكتاب: خطاف العرض (كتابين بسعر واحد) والعرض قائم، وبعد
  // انتهائه يرجع إلى الكتاب وحده «في جيبك».
  "reveal.line1": {
    ar: "كتابين PDF بسعر واحد",
    en: "Two PDF books, one price",
  },
  "reveal.line2": {
    ar: "395 وصفة + 28 فلافل\u00a0VIP",
    en: "395 recipes + 28 Falafel\u00a0VIP",
  },
  // The home headline: the owner's pick, the outcome rather than the
  // object. What the book is follows under it. العنوان الرئيسي: النتيجة لا المنتج.
  "reveal.line1.after": {
    ar: "خلّي العيلة تسألك:",
    en: "Get your family asking:",
  },
  "reveal.line2.after": {
    ar: "من وين هالوصفة؟",
    en: "“Where's this recipe from?”",
  },
  // While the two-book offer runs, most visitors come from a falafel reel:
  // the headline is the line of the reel that brought them, the boats.
  // طول عرض الكتابين: جملة ريل القوارب نفسها، لأن أغلب الزوار جايين منه.
  "reveal.line1.bundle": {
    ar: "بطّل تقلي الفلافل",
    en: "Stop frying falafel.",
  },
  "reveal.line2.bundle": {
    ar: "واعملها قوارب",
    en: "Bake it into boats.",
  },
  // Under the headline when no offer is running: what the book is. ما هو الكتاب، حين لا عرض.
  "reveal.sub": {
    ar: "كتاب طبخ PDF بـ395 وصفة مصوّرة",
    en: "A 395-recipe PDF cookbook",
  },
  "reveal.body": {
    ar: "٣٩٥ وصفة في أكثر من ٤٤٠ صفحة — لكل طبق صورته ومقاديره وملاحظة الشيف، و٢٧ صفحة من علم المطبخ تشرح لماذا ينجح. افتحه على جوالك وأنت أمام الموقد، وابدأ الليلة.",
    en: "395 recipes over 440 pages — every plate with its own photograph, measurements and chef's note, plus 27 pages of kitchen science on why it works. Open it on your phone at the stove and start tonight.",
  },
  "reveal.page.cover": { ar: "الغلاف", en: "The cover" },
  "reveal.page.contents": { ar: "الفهرس", en: "Contents" },
  "reveal.page.recipe": { ar: "صفحة وصفة", en: "A recipe page" },
  "reveal.page.screen": { ar: "على كل شاشة", en: "On every screen" },
  "reveal.page.chef": { ar: "الشيف", en: "The chef" },

  /* ── Home · the chef ── */
  "chef.eyebrow": { ar: "الشيف", en: "The Chef" },
  "chef.cta": { ar: "قصة الشيف", en: "The chef's story" },

  /* ── Home · the recipe reel (one plate from the book per scroll) ── */
  "reel.eyebrow": { ar: "من داخل الكتاب", en: "Inside the Book" },
  "reel.cta": { ar: "افتح الوصفة مجاناً", en: "Open the recipe — free" },
  "reel.1.hook1": { ar: "القرمشة التي", en: "The Crunch That" },
  "reel.1.hook2": { ar: "كسرت الإنترنت", en: "Broke the Internet" },
  "reel.1.body": {
    ar: "روبيان مقرمش بصلصة كريمية حارّة. جرّبها مرة واحدة… وستُطلب منك في كل عزومة.",
    en: "Crisp shrimp in a creamy, fiery sauce. Make it once — and you'll be asked for it at every dinner.",
  },
  "reel.2.hook1": { ar: "الجبنة التي", en: "The Cheese Pull" },
  "reel.2.hook2": { ar: "لا تنتهي", en: "That Never Ends" },
  "reel.2.body": {
    ar: "بصل مكرمل ببطء، جبنة تذوب وتمتد، خبز ذهبي يطقطق. أشهى عشر دقائق في يومك.",
    en: "Slow-caramelised onion, cheese that melts and stretches, bread that crackles gold. The best ten minutes of your day.",
  },
  "reel.3.hook1": { ar: "التاكو الذي", en: "The Taco" },
  "reel.3.hook2": { ar: "يُغمَّس", en: "You Dunk" },
  "reel.3.body": {
    ar: "لحم مطهو لساعات حتى يتفتّت، تورتيلا مقرمشة، ومرق غني تغمس فيه كل لقمة. لن تعود للتاكو العادي.",
    en: "Meat braised for hours until it falls apart, a crisp tortilla, and a rich broth for every bite. Ordinary tacos are over.",
  },
  "reel.4.hook1": { ar: "بطاطا عادية؟", en: "Plain Potatoes?" },
  "reel.4.hook2": { ar: "ليس بعد اليوم", en: "Not Anymore" },
  "reel.4.body": {
    ar: "اسحقها، حمّرها حتى تتكسّر أطرافها، وشاهدها تختفي من الصحن قبل أن تجلس.",
    en: "Smash them, roast them until the edges shatter, and watch the plate empty before you sit down.",
  },
  "reel.5.hook1": { ar: "الحلو والمالح", en: "Sweet, Salty," },
  "reel.5.hook2": { ar: "في غمسة واحدة", en: "Gone in Minutes" },
  "reel.5.body": {
    ar: "فيتا مخفوقة كالحرير مع عسل حار. المقبّلات التي سيسألك الجميع عن وصفتها.",
    en: "Feta whipped silk-smooth under hot honey. The starter everyone will ask you the recipe for.",
  },
  "reel.6.hook1": { ar: "ثلاثة مكوّنات", en: "Three Ingredients." },
  "reel.6.hook2": { ar: "حيّرت العالم", en: "One Viral Cloud" },
  "reel.6.body": {
    ar: "قهوة مخفوقة كالسحاب فوق حليب بارد — دقيقتان، ومقهى كامل في كوبك.",
    en: "Coffee whipped into a cloud over cold milk — two minutes, and a whole café in your glass.",
  },

  /* ── Value props ── */
  "value.title": { ar: "لماذا هذا الإصدار مختلف", en: "Why This Edition Is Different" },
  "value.subtitle": {
    ar: "كل تفصيلة صُمِّمت لتنقل معايير المطبخ الاحترافي إلى منزلك دون تعقيد.",
    en: "Every detail is built to carry professional kitchen standards into your home — without the complexity.",
  },
  "value.1.title": { ar: "تنسيق احترافي", en: "Professional Plating" },
  "value.1.body": {
    ar: "دروس تصوير وتنسيق الأطباق بنفس أسلوب مطاعم النجوم، بخطوات واضحة.",
    en: "Plating and food-styling lessons in fine-dining language, reduced to clear steps.",
  },
  "value.2.title": { ar: "مقادير مضبوطة", en: "Tested Ratios" },
  "value.2.body": {
    ar: "كل وصفة اختُبرت في مطبخ حقيقي بمقادير بالجرام والكوب معاً.",
    en: "Every recipe tested in a working kitchen, with grams and cups side by side.",
  },
  "value.3.title": { ar: "صلصات وأساسات", en: "Sauces & Bases" },
  "value.3.body": {
    ar: "مكتبة صلصات ملوّنة كاملة: البنجر، الكركم، الأعشاب، الفلفل المشوي والبلسمك.",
    en: "A full colour-sauce library: beetroot, turmeric, herb, roasted pepper and balsamic.",
  },
  "value.4.title": { ar: "تحميل فوري", en: "Instant Download" },
  "value.4.body": {
    ar: "ملف يصلك فوراً بعد الدفع، تحفظه على جهازك، ويعمل على الجوال واللوح والحاسوب.",
    en: "A file in your hands the moment you pay, yours to save, readable on phone, tablet and desktop.",
  },

  /* ── Featured product ── */
  "featured.eyebrow": { ar: "الإصدار الرئيسي", en: "The Flagship" },
  "featured.title": { ar: "ذا إديبل كودكس", en: "The Edible Codex" },
  "featured.body": {
    ar: "٣٩٥ وصفة في كتاب PDF واحد: ٢٦١ من المطبخ المحترف — مقبلات، خبز، سلطات، أطباق رئيسية، باستا وحلويات — و١٠٠ من أشهر وصفات الإنترنت هدية، و٣٤ طبقاً جديداً من فيديوهات المطبخ، ثم ٢٧ صفحة من علم المطبخ.",
    en: "395 recipes in one PDF cookbook: 261 from a professional kitchen — starters, breads, salads, mains, pasta and desserts — plus 100 of the internet's most-cooked dishes as a gift, 34 new dishes from the kitchen videos, and 27 pages of kitchen science.",
  },
  "featured.bullet.1": { ar: "٣٩٥ وصفة، لكل واحدة صورتها الخاصة", en: "395 recipes, each with its own photograph" },
  "featured.bullet.2": { ar: "فصل كامل عن الصلصات الملوّنة", en: "A full chapter on signature colour sauces" },
  "featured.bullet.3": { ar: "قوائم تسوّق جاهزة للطباعة", en: "Printable shopping lists" },
  "featured.bullet.4": { ar: "هدية: ١٠٠ من أشهر وصفات الإنترنت", en: "Bonus: 100 of the internet's most-cooked dishes" },

  /* ── Product grid ── */
  "shop.eyebrow": { ar: "المتجر", en: "The Shop" },
  "shop.title": { ar: "إصداراتنا", en: "Our Editions" },
  "shop.subtitle": {
    ar: "إصدارات رقمية قابلة للتحميل فوراً، صُمِّمت لتُقرأ وتُطبَّق في نفس اليوم.",
    en: "Digital editions, downloadable the moment you order, designed to be read and cooked the same day.",
  },
  "shop.viewAll": { ar: "عرض كل الإصدارات", en: "View all editions" },
  "shop.results": { ar: "نتيجة", en: "results" },
  "shop.result": { ar: "نتيجة واحدة", en: "result" },
  "shop.searchPlaceholder": { ar: "ابحث عن إصدار…", en: "Search editions…" },
  "shop.filters": { ar: "التصنيفات", en: "Filters" },
  "shop.sort": { ar: "الترتيب", en: "Sort by" },
  "shop.sort.featured": { ar: "المميّز", en: "Featured" },
  "shop.sort.priceAsc": { ar: "السعر: من الأقل", en: "Price: low to high" },
  "shop.sort.priceDesc": { ar: "السعر: من الأعلى", en: "Price: high to low" },
  "shop.empty": { ar: "لا توجد نتائج مطابقة.", en: "No editions match your filters." },
  "shop.clear": { ar: "مسح الفلاتر", en: "Clear filters" },
  "shop.all": { ar: "الكل", en: "All" },

  /* ── Product card / detail ── */
  "product.addToCart": { ar: "أضف إلى السلة", en: "Add to cart" },
  "product.buyNow": { ar: "اشترِ الآن", en: "Buy now" },
  "product.free": { ar: "مجاناً", en: "Free" },
  "product.getFree": { ar: "احصل عليه مجاناً", en: "Get it free" },
  "product.freeBadge": { ar: "هديّة مجانية", en: "Free gift" },
  "product.added": { ar: "أُضيف إلى السلة", en: "Added to cart" },
  "product.instant": { ar: "تحميل فوري", en: "Instant download" },
  "product.bestseller": { ar: "الأكثر مبيعاً", en: "Bestseller" },
  "product.bundle": { ar: "باقة موفّرة", en: "Bundle & save" },
  "product.new": { ar: "جديد", en: "New" },
  "product.bestValue": { ar: "الأكثر قيمة", en: "Best value" },
  // {amount} is the saving, formatted. المبلغ الموفَّر.
  "product.saveVs": { ar: "وفّر {amount} عن شراء الكتابين منفصلين", en: "Save {amount} on buying the two separately" },
  "product.bundleUpsell": { ar: "أو خذ الكتابين معاً بـ {price} ووفّر {amount}", en: "Or get both books for {price} and save {amount}" },
  "product.bundleParts": { ar: "تعرّف على كل كتاب", en: "Meet each book" },
  "bundle.yearEnd": { ar: "عرض لآخر السنة", en: "Year-end offer" },
  // The home page's strip under the headline: what the two books are, then
  // the price. {price} and {was} are prices. سطر العرض تحت العنوان: ما هما الكتابان ثم السعر.
  "bundle.what": { ar: "كتابين PDF: 395 وصفة + 28 فلافل\u00a0VIP", en: "Two PDF books: 395 recipes + 28 Falafel\u00a0VIP" },
  "bundle.strip": { ar: "بـ {price} بدل {was}", en: "for {price} instead of {was}" },
  "bundle.buy": { ar: "اشترِ الكتابين", en: "Get both books" },
  "bundle.ended.title": { ar: "انتهى عرض الكتابين", en: "The two-book offer has ended" },
  "bundle.ended.body": {
    ar: "كان العرض لآخر سنة ٢٠٢٦. كل كتاب لسا متوفر لحاله تحت.",
    en: "The offer ran until the end of 2026. Each book is still available on its own below.",
  },
  "product.save": { ar: "وفّر", en: "Save" },
  "product.includes": { ar: "ماذا يتضمّن", en: "What's included" },
  "product.details": { ar: "تفاصيل الإصدار", en: "Edition details" },
  "product.format": { ar: "الصيغة", en: "Format" },
  // The file that actually ships is an English PDF in two editions — the full
  // one and a lighter one for a phone. Promising EPUB and Arabic was a refund
  // waiting to happen. ما يُسلَّم فعلاً: PDF بنسختين، كاملة وخفيفة.
  "product.formatValue": {
    ar: "PDF · نسخة كاملة + نسخة خفيفة للهاتف",
    en: "PDF · full edition + a light one for your phone",
  },
  "product.delivery": { ar: "التسليم", en: "Delivery" },
  "product.deliveryValue": { ar: "رابط تحميل فوري بعد الدفع", en: "Instant download link after payment" },
  "product.guarantee": { ar: "الضمان", en: "Guarantee" },
  "product.guaranteeValue": { ar: "استرداد كامل خلال ٣٠ يوماً", en: "Full refund within 30 days" },
  "product.quantity": { ar: "الكمية", en: "Quantity" },
  "product.related": { ar: "قد يعجبك أيضاً", en: "You may also like" },
  "product.notFound": { ar: "هذا الإصدار غير موجود.", en: "That edition could not be found." },
  "product.backToShop": { ar: "العودة إلى المتجر", en: "Back to the shop" },
  "product.secure": { ar: "دفع آمن ومشفّر", en: "Secure encrypted checkout" },

  /* ── Recipes ── */
  "recipes.eyebrow": { ar: "من الكتاب", en: "From the Book" },
  "recipes.title": { ar: "وصفات مجانية", en: "Free Recipes" },
  "recipes.subtitle": {
    ar: "وصفات كاملة من ذا إديبل كودكس — بالمقادير والخطوات ونصيحة الشيف، مجاناً وبلا تسجيل.",
    en: "Complete recipes from The Edible Codex — ingredients, steps and the chef's note, free and with no sign-up.",
  },
  "recipes.searchPlaceholder": { ar: "ابحث بالاسم أو بالمكوّن…", en: "Search by name or ingredient…" },
  "recipes.one": { ar: "وصفة واحدة", en: "recipe" },
  "recipes.many": { ar: "وصفة", en: "recipes" },
  "recipes.empty": { ar: "لا توجد وصفة مطابقة.", en: "No recipe matches that." },
  "recipes.read": { ar: "اقرأ", en: "Read" },
  "recipes.ingredients": { ar: "المكوّنات", en: "Ingredients" },
  "recipes.method": { ar: "الطريقة", en: "Method" },
  "recipes.tip": { ar: "نصيحة الشيف", en: "Chef's note" },
  // Visitors' star ratings on a recipe. تقييم الزوار للوصفة.
  "rating.count": { ar: "تقييم", en: "ratings" },
  "rating.one": { ar: "تقييم واحد", en: "1 rating" },
  "rating.first": { ar: "كن أول من يقيّم هذه الوصفة", en: "Be the first to rate this recipe" },
  "rating.title": { ar: "طبختها؟ قيّم الوصفة", en: "Made it? Rate this recipe" },
  "rating.prompt": { ar: "اضغط على عدد النجوم — يكفي نقرة واحدة.", en: "Tap the stars — one tap is all it takes." },
  "rating.confirm": { ar: "اضغط على النجوم لتأكيد تقييمك", en: "Tap the stars to confirm your rating" },
  "rating.thanks": { ar: "شكراً! تقييمك يساعد غيرك يختار وصفته.", en: "Thank you! Your rating helps others choose." },
  "rating.yours": { ar: "تقييمك", en: "Your rating" },
  "rating.change": { ar: "يمكنك تغييره بالضغط على نجمة أخرى.", en: "Tap another star to change it." },
  "rating.error": { ar: "لم يُحفظ التقييم، حاول مرة أخرى.", en: "Your rating wasn't saved. Please try again." },
  "rating.of": { ar: "من ٥", en: "out of 5" },
  // Readers' reviews of a book. آراء القرّاء في الكتاب.
  "reviews.bookTitle": { ar: "آراء القرّاء", en: "Reader reviews" },
  "reviews.first": { ar: "كن أول من يقيّم الكتاب", en: "Be the first to rate this book" },
  "reviews.formTitle": { ar: "قيّم الكتاب واكتب رأيك", en: "Rate the book and share your thoughts" },
  "reviews.name": { ar: "اسمك (مطلوب إذا كتبت رأياً)", en: "Your name (needed for a written review)" },
  "reviews.text": { ar: "رأيك (اختياري)", en: "Your review (optional)" },
  "reviews.submit": { ar: "أرسل تقييمي", en: "Send my rating" },
  "reviews.done": { ar: "شكراً! تقييمك انحسب.", en: "Thank you! Your rating counts." },
  "reviews.pending": { ar: "شكراً! تقييمك انحسب، ورأيك المكتوب يظهر بعد المراجعة.", en: "Thank you! Your rating counts, and your review appears once it's checked." },
  "reviews.already": { ar: "كتبت رأيك من قبل — حدّثنا نجومك فقط.", en: "You've already written a review — we updated your stars only." },
  "reviews.needName": { ar: "اكتب اسمك حتى ننشر رأيك.", en: "Add your name so we can publish your review." },
  "recipes.more": { ar: "وصفات أخرى", en: "More recipes" },
  "recipes.backToAll": { ar: "كل الوصفات", en: "All recipes" },
  "recipes.notFound": { ar: "هذه الوصفة غير موجودة.", en: "That recipe could not be found." },
  "recipes.fromBook": { ar: "من هذا الإصدار", en: "From this edition" },
  "recipes.codexChapter": { ar: "الكوديكس", en: "The Codex" },
  "recipes.sauceChapter": { ar: "الصلصات", en: "Sauces" },
  "recipes.homeTitle": { ar: "جرّب قبل أن تشتري", en: "Taste Before You Buy" },
  "recipes.homeBody": {
    ar: "وصفات كاملة من الكتاب، منشورة مجاناً — اطبخها الليلة وقرّر بنفسك.",
    en: "Complete recipes from the book, published free — cook one tonight and judge for yourself.",
  },
  "recipes.homeCta": { ar: "تصفّح الوصفات المجانية", en: "Browse the free recipes" },

  /* ── Gallery ── */
  "gallery.eyebrow": { ar: "من المطبخ", en: "From the Pass" },
  "gallery.title": { ar: "أطباق من الكتاب", en: "Plates From the Book" },
  "gallery.subtitle": {
    ar: "صور حقيقية من جلسات التصوير — نفس الأطباق التي ستتعلّم تنفيذها.",
    en: "Real frames from the shoot — the same plates you will learn to build.",
  },
  "gallery.1.title": { ar: "روبيان بصلصات الطيف", en: "Shrimp, Spectrum Sauces" },
  "gallery.1.body": { ar: "ستّ صلصات ملوّنة على طبق واحد", en: "Six colour sauces on a single plate" },
  "gallery.2.title": { ar: "صدر بطّ بالكرز", en: "Duck Breast & Cherry" },
  "gallery.2.body": { ar: "رشّ حرّ وتوزيع متدرّج", en: "Free splatter, graded placement" },
  "gallery.3.title": { ar: "تندرلوين مع هريس الجزر", en: "Tenderloin, Carrot Purée" },
  "gallery.3.body": { ar: "خطوط بلسمك متساوية", en: "Evenly drawn balsamic lines" },

  /* ── Testimonials ── */
  "reviews.eyebrow": { ar: "آراء القرّاء", en: "Reader Reviews" },
  "reviews.homeTitle": { ar: "ماذا يقول القرّاء عن الكتاب", en: "What Readers Say About the Book" },
  "reviews.write": { ar: "اكتب رأيك في الكتاب", en: "Write your review" },
  "reviews.count": { ar: "تقييم", en: "reviews" },

  /* ── Offer strip ── */
  "offer.eyebrow": {
    ar: "عرض الإطلاق · ١٤٫٩٩$ بدل ٢٩٫٩٩$",
    en: "Launch offer · $14.99, was $29.99",
  },
  "offer.title": {
    ar: "الليلة، اطبخ طبقاً يتذكّرونه",
    en: "Tonight, Cook a Plate They'll Remember",
  },
  "offer.body": {
    ar: "بأقل من سعر وجبة واحدة في مطعم، تحصل على ٣٩٥ وصفة تطبخها العمر كله. وإن لم تعجبك، نعيد لك مالك كاملاً خلال ٣٠ يوماً — بلا أسئلة.",
    en: "For less than one restaurant meal, you get 395 recipes to cook for the rest of your life. And if it's not for you, we refund every cent within 30 days — no questions.",
  },
  "offer.cta": {
    ar: "ابدأ الآن",
    en: "Start now",
  },

  /* ── Newsletter ── */
  "news.title": { ar: "انضم إلى قائمة المطبخ", en: "Join the Kitchen List" },
  "news.body": {
    ar: "وصفة جديدة كل أسبوع، ونصائح تنسيق، وعروض خاصة للمشتركين فقط.",
    en: "A new recipe each week, plating notes, and subscriber-only offers.",
  },
  "news.placeholder": { ar: "بريدك الإلكتروني", en: "Your email address" },
  "news.cta": { ar: "اشترك", en: "Subscribe" },
  "news.sending": { ar: "لحظة…", en: "One moment…" },
  "news.sent": {
    ar: "أرسلنا رسالة تأكيد إلى {email}. افتحها واضغط «أكّد اشتراكي». لم تصلك؟ تفقّد مجلد الرسائل غير المرغوب فيها (Spam).",
    en: "We sent a confirmation email to {email}. Open it and tap “Confirm my email”. Not there? Check your spam folder.",
  },
  "news.already": { ar: "أنت مشترك معنا من قبل ✅", en: "You're already on the list ✅" },
  "news.invalid": { ar: "الإيميل غير مكتوب بشكل صحيح. تأكّد منه وحاول مرة أخرى.", en: "That email doesn't look right. Check it and try again." },
  "news.nomail": { ar: "هذا الإيميل لا يستقبل رسائل. تأكّد من الجزء بعد @.", en: "That address can't receive email. Check the part after the @." },
  "news.typo": { ar: "هل تقصد {email}؟", en: "Did you mean {email}?" },
  "news.typo.fix": { ar: "نعم، صحّحه", en: "Yes, fix it" },
  "news.typo.keep": { ar: "لا، إيميلي صحيح", en: "No, mine is right" },
  "news.limit": { ar: "محاولات كثيرة. حاول بعد قليل.", en: "Too many tries. Please try again in a while." },
  "news.failed": { ar: "حدث خطأ، حاول مرة أخرى.", en: "Something went wrong. Please try again." },

  /* ── Sign-up confirmation page ── */
  "sub.title": { ar: "تأكيد الاشتراك", en: "Confirm your sign-up" },
  "sub.checking": { ar: "نؤكّد اشتراكك…", en: "Confirming your sign-up…" },
  "sub.done.title": { ar: "✅ تم تأكيد اشتراكك", en: "✅ You're on the Kitchen List" },
  "sub.done.body": {
    ar: "أهلاً بك في قائمة المطبخ! ستصلك الوصفات الجديدة والعروض الخاصة بالمشتركين على {email}.",
    en: "Welcome to the Kitchen List! New recipes and subscriber-only offers will reach you at {email}.",
  },
  "sub.expired.title": { ar: "انتهت صلاحية الرابط", en: "This link has expired" },
  "sub.expired.body": {
    ar: "الرابط قديم أو ناقص. اشترك من جديد من الخانة أسفل الصفحة وسنرسل لك رابطاً جديداً.",
    en: "The link is old or incomplete. Sign up again in the box at the bottom of the page and we'll send a new one.",
  },
  "sub.failed.title": { ar: "تعذّر التأكيد الآن", en: "We couldn't confirm just now" },
  "sub.failed.body": { ar: "أعد فتح الرابط من الإيميل بعد قليل.", en: "Open the link from the email again in a moment." },
  "sub.shop": { ar: "تصفّح المتجر", en: "Browse the shop" },
  "news.privacy": { ar: "لن نشارك بريدك مع أي جهة. إلغاء الاشتراك بنقرة.", en: "We never share your email. Unsubscribe in one click." },

  /* ── About ── */
  "about.eyebrow": { ar: "عن الشيف", en: "About the Chef" },
  "about.title": { ar: "القصة خلف الكوديكس", en: "The Story Behind the Codex" },
  "about.lead": {
    ar: "بدأ المشروع من دفتر ملاحظات في مطبخ مزدحم: كل صلصة نجحت، كل نسبة ضُبطت، كل طبق استحقّ أن يُصوَّر.",
    en: "It started as a notebook in a busy kitchen: every sauce that worked, every ratio that landed, every plate worth photographing.",
  },
  "about.p1": {
    ar: "بعد سنوات بين خطّ الإنتاج ومطبخ التطوير، تحوّل الدفتر إلى نظام كامل: طريقة تفكير في الطبق قبل أن يبدأ الطهي — اللون، الملمس، الحرارة، ثم الطعم.",
    en: "After years between the line and the development kitchen, that notebook became a system: a way of thinking about the plate before the cooking starts — colour, texture, temperature, then taste.",
  },
  "about.p2": {
    ar: "ذا إديبل كودكس هو ذلك النظام، مكتوباً بلغة يفهمها من يطبخ في المنزل، ومصوّراً بنفس معايير المطاعم التي خرج منها.",
    en: "The Edible Codex is that system, written in language a home cook understands and photographed to the standard of the restaurants it came from.",
  },
  "about.p3": {
    ar: "لا نبيع وصفات فقط — نبيع الثقة بأن الطبق الذي تخرجه من مطبخك يستحق أن يُقدَّم.",
    en: "We are not selling recipes alone — we are selling the confidence that what leaves your kitchen deserves to be served.",
  },
  "about.values.title": { ar: "ما نلتزم به", en: "What We Stand For" },
  "about.v1.title": { ar: "دقّة", en: "Precision" },
  "about.v1.body": { ar: "لا وصفة تُنشر قبل أن تُختبر ثلاث مرات على الأقل.", en: "No recipe is published before it is tested at least three times." },
  "about.v2.title": { ar: "وضوح", en: "Clarity" },
  "about.v2.body": { ar: "خطوات قصيرة، بلا مصطلحات غامضة، وبصورة لكل مرحلة حرجة.", en: "Short steps, no fog of jargon, and a photo at every critical stage." },
  "about.v3.title": { ar: "جمال", en: "Beauty" },
  "about.v3.body": { ar: "الطبق يُؤكل بالعين أولاً — ولذلك التنسيق جزء من الوصفة لا إضافة عليها.", en: "We eat with the eyes first — so plating is part of the recipe, not an afterthought." },
  "about.cta": { ar: "ابدأ من الإصدار الرئيسي", en: "Start with the flagship edition" },
  "about.numbers.years": { ar: "سنة في المطبخ", en: "Years in kitchens" },
  "about.numbers.recipes": { ar: "وصفة في الكتاب", en: "Recipes in the book" },
  "about.numbers.countries": { ar: "دولة وصلها الكتاب", en: "Countries reached" },

  /* ── Contact ── */
  "contact.eyebrow": { ar: "تواصل", en: "Get in Touch" },
  "contact.title": { ar: "نحن نقرأ كل رسالة", en: "We Read Every Message" },
  "contact.subtitle": {
    ar: "أسئلة عن الطلب، تعاون تجاري، أو طلب خاص — اكتب لنا وسنردّ خلال يوم عمل.",
    en: "Order questions, partnerships, or a custom request — write to us and we reply within one business day.",
  },
  "contact.form.name": { ar: "الاسم", en: "Name" },
  "contact.form.email": { ar: "البريد الإلكتروني", en: "Email" },
  "contact.form.subject": { ar: "الموضوع", en: "Subject" },
  "contact.form.message": { ar: "رسالتك", en: "Your message" },
  "contact.form.send": { ar: "إرسال الرسالة", en: "Send message" },
  "contact.form.sending": { ar: "جارٍ الإرسال…", en: "Sending…" },
  "contact.form.success": { ar: "وصلتنا رسالتك، شكراً لك.", en: "Your message reached us. Thank you." },
  "contact.whatsapp": { ar: "راسلنا على واتساب", en: "Message us on WhatsApp" },
  "contact.email": { ar: "البريد", en: "Email" },
  "contact.phone": { ar: "الهاتف", en: "Phone" },
  "contact.location": { ar: "الموقع", en: "Location" },
  "contact.hours": { ar: "أوقات العمل", en: "Hours" },

  /* ── FAQ ── */
  "faq.eyebrow": { ar: "الأسئلة الشائعة", en: "FAQ" },
  "faq.title": { ar: "أسئلة قبل الشراء", en: "Questions Before You Buy" },
  "faq.subtitle": { ar: "لم تجد إجابتك؟ راسلنا مباشرة.", en: "Didn't find your answer? Write to us directly." },


  "product.whop": { ar: "الدفع الآمن عبر Whop", en: "Secure payment via Whop" },
  "product.whopNote": {
    ar: "الدفع يتم داخل هذه الصفحة — لن تغادر الموقع.",
    en: "Payment happens right here — you never leave the site.",
  },
  "product.whopBy": { ar: "بتشفير ومعالجة من منصّة Whop", en: "Encrypted and processed by Whop" },
  "product.methods": { ar: "طرق الدفع المقبولة", en: "Accepted payment methods" },
  "product.whopTrust": {
    ar: "دفع مشفّر · تسليم فوري · استرداد خلال ٣٠ يوماً",
    en: "Encrypted payment · instant delivery · 30-day refund",
  },
  "product.viaWhop": { ar: "الدفع الآمن عبر Whop", en: "Secure checkout by Whop" },
  "checkout.loading": { ar: "جارٍ تحميل صفحة الدفع الآمنة…", en: "Loading the secure checkout…" },
  "checkout.embedFailed": {
    ar: "تعذّر فتح الدفع داخل الصفحة. اضغط الزر أدناه لإتمام الشراء بأمان على Whop.",
    en: "The in-page checkout could not open. Use the button below to complete your purchase securely on Whop.",
  },
  "checkout.openHosted": { ar: "متابعة الدفع على Whop", en: "Continue to Whop checkout" },
  "checkout.moreMethods": {
    ar: "طرق دفع أخرى (تحويل بنكي · ACH · عملات رقمية)",
    en: "Other payment methods (bank wire · ACH · crypto)",
  },

  /* ── After checkout · بعد الدفع ── */
  "done.title": { ar: "حالة الدفع", en: "Payment status" },
  "done.succeeded.title": { ar: "🎉 مبروك! مطبخ الشيف صار بين يديك", en: "🎉 You're in! The chef's kitchen is yours" },
  "done.succeeded.body": {
    ar: "تمّ الدفع بنجاح ✅ دقيقتان فقط وتكون أول وصفة على شاشتك — اتبع الخطوات بالأسفل 👇",
    en: "Payment received ✅ Two minutes from now your first recipe is on your screen — follow the steps below 👇",
  },
  "done.failed.title": { ar: "لم يكتمل الدفع", en: "The payment didn't go through" },
  "done.failed.body": {
    ar: "لم يُخصم أي مبلغ. يمكنك المحاولة مجدداً، أو اختيار طريقة دفع أخرى.",
    en: "You haven't been charged. You can try again, or choose another payment method.",
  },
  "done.canceled.title": { ar: "أُلغي الدفع", en: "The payment was canceled" },
  "done.processing.title": { ar: "جارٍ تأكيد الدفع", en: "Confirming your payment" },
  "done.processing.body": {
    ar: "قد يستغرق ذلك دقائق. ستصلك رسالة من Whop فور تأكيده — لا حاجة لإعادة الدفع.",
    en: "This can take a few minutes. Whop will email you as soon as it's confirmed — no need to pay again.",
  },
  "done.reference": { ar: "رقم العملية", en: "Payment reference" },
  "done.access.title": { ar: "🔓 منتجك جاهز وينتظرك على Whop", en: "🔓 Your purchase is ready and waiting on Whop" },
  "done.access.body": {
    ar: "اضغط الزر لفتح منتجك الآن، وسجّل الدخول بنفس البريد الذي دفعت به.",
    en: "Tap the button to open it now — sign in with the same email you paid with.",
  },
  "done.access.cta": { ar: "افتح منتجي الآن", en: "Open my purchase now" },
  // What the buyer does on Whop, step by step. خطوات استلام المنتج على Whop.
  "done.steps.title": { ar: "🧭 كيف تستلم منتجك — خطوة بخطوة", en: "🧭 How to get your purchase — step by step" },
  "done.steps.1": {
    ar: "👆 اضغط الزر الذهبي «افتح منتجي الآن» في الأعلى.",
    en: "👆 Tap the gold “Open my purchase now” button above.",
  },
  "done.steps.2": {
    ar: "📧 في Whop اضغط «Sign in» (تسجيل الدخول)، واكتب نفس البريد الإلكتروني الذي دفعت به.",
    en: "📧 On Whop, tap “Sign in” and enter the same email you paid with.",
  },
  "done.steps.3": {
    ar: "🔑 يرسل لك Whop رمز أو رابط دخول على بريدك. افتحه أو اكتب الرمز — لا تحتاج كلمة سر.",
    en: "🔑 Whop emails you a sign-in code or link. Open it or type the code — no password needed.",
  },
  "done.steps.4": {
    ar: "📥 بعد الدخول تظهر صفحة منتجك. اضغط على الملف لتحميل الـ PDF واحفظه على جوالك أو حاسوبك.",
    en: "📥 Once signed in, your product page opens. Tap the file to download the PDF and save it on your phone or computer.",
  },
  "done.steps.5": {
    ar: "📬 وصلتك أيضاً رسالة من Whop فيها الإيصال ورابط منتجك. لم تجدها؟ افحص مجلد الرسائل غير المرغوبة (Spam).",
    en: "📬 Whop has also emailed your receipt and a link to your purchase. Can't find it? Check your spam folder.",
  },
  "done.help": { ar: "💬 واجهتك مشكلة؟ راسلنا على واتساب", en: "💬 Stuck? Message us on WhatsApp" },
  "done.retry": { ar: "العودة إلى المتجر", en: "Back to the shop" },
  "done.home": { ar: "الصفحة الرئيسية", en: "Home" },
  // The book downloads straight from the site after paying. تحميل الكتاب مباشرة بعد الدفع.
  "done.dl.title": { ar: "📥 كتابك جاهز للتحميل", en: "📥 Your book is ready to download" },
  "done.dl.waiting": { ar: "⏳ نجهّز روابط التحميل… ثوانٍ فقط", en: "⏳ Getting your download links ready… just a few seconds" },
  "done.dl.body": {
    ar: "اختر النسخة والتحميل يبدأ فوراً. نفس الروابط وصلتك على بريدك أيضاً.",
    en: "Pick an edition and the download starts at once. The same links are in your email too.",
  },
  "done.dl.ar": { ar: "حمّل الكتاب بالعربي", en: "Download the Arabic edition" },
  "done.dl.en": { ar: "حمّل النسخة الإنجليزية", en: "Download in English" },
  // Falafel VIP's files, when the order has them. ملفات فلافل VIP إن كانت ضمن الطلب.
  "done.dl.title.both": { ar: "📥 كتبك جاهزة للتحميل", en: "📥 Your books are ready to download" },
  "done.dl.falafel.title": { ar: "🧆 Falafel VIP: ٢٨ وصفة فلافل صحية", en: "🧆 Falafel VIP: 28 healthy falafel recipes" },
  "done.dl.falafel-ar": { ar: "تحميل فلافل VIP بالعربي", en: "Download Falafel VIP (Arabic)" },
  "done.dl.falafel-en": { ar: "تحميل فلافل VIP بالإنجليزي", en: "Download Falafel VIP (English)" },
  "done.dl.email": {
    ar: "📧 أرسلنا روابط التحميل إلى بريدك الإلكتروني، بالعربي والإنجليزي. لم تجدها؟ افحص مجلد الرسائل غير المرغوبة (Spam).",
    en: "📧 Your download links, Arabic and English, are in your email. Can't find it? Check your spam folder.",
  },
  "done.dl.steps.title": { ar: "🧭 كيف تحمّل كتابك", en: "🧭 How to download your book" },
  "done.dl.steps.1": {
    ar: "👆 اضغط زر النسخة التي تريدها: العربية أو الإنجليزية، أو الاثنتين.",
    en: "👆 Tap the edition you want: Arabic, English, or both.",
  },
  "done.dl.steps.2": {
    ar: "📱 على الآيفون: اضغط «تنزيل»، وتجد الكتاب في تطبيق «الملفات» ← التنزيلات. افتحه واضغط مشاركة ← «الكتب» ليبقى معك دائماً.",
    en: "📱 On iPhone: tap “Download” and find the book in the Files app → Downloads. Open it and tap Share → “Books” to keep it close.",
  },
  "done.dl.steps.3": {
    ar: "💻 على أندرويد والحاسوب: يُحفظ الملف في مجلد التنزيلات مباشرة.",
    en: "💻 On Android and computers: the file goes straight to your Downloads folder.",
  },
  "done.dl.steps.4": {
    ar: "🔐 الروابط شخصية لك: تعمل ٣٠ يوماً ولعشر تحميلات لكل نسخة. احفظ الملف على جهازك، فهو لك مدى الحياة.",
    en: "🔐 These links are yours: they work for 30 days and 10 downloads per edition. Keep the file on your device — it's yours for life.",
  },

  /* ── Falafel VIP offer · عرض فلافل VIP ── */
  "falafel.endsIn": { ar: "العرض بينتهي خلال", en: "Offer ends in" },
  "falafel.days": { ar: "يوم", en: "days" },
  "falafel.hours": { ar: "ساعة", en: "hrs" },
  "falafel.minutes": { ar: "دقيقة", en: "min" },
  "falafel.seconds": { ar: "ثانية", en: "sec" },

  /* ── Technique videos · مقاطع التقنيات ── */
  "videos.eyebrow": { ar: "من المطبخ", en: "From the kitchen" },
  "videos.title": { ar: "تقنيات في أقل من دقيقة", en: "Techniques in Under a Minute" },
  "videos.nav": { ar: "المقاطع", en: "Videos" },
  "videos.why": { ar: "لماذا تعمل هذه الطريقة", en: "Why this works" },
  "videos.more": { ar: "مقاطع أخرى", en: "More techniques" },
  "videos.all": { ar: "كل المقاطع", en: "All techniques" },
  "videos.notFound": { ar: "المقطع غير موجود", en: "Video not found" },
  "videos.bookPitch": {
    ar: "هذه واحدة من مئات التفاصيل التي يشرحها الكتاب — القاعدة أولاً، ثم الوصفة، ثم صورة الطبق النهائي.",
    en: "This is one of hundreds of details the book explains — the rule first, then the recipe, then a photo of the finished plate.",
  },
  "seo.videos.title": { ar: "تقنيات مطبخ مصوّرة", en: "Kitchen Techniques on Camera" },
  "seo.videos.desc": {
    ar: "مقاطع قصيرة من مطبخ محترف: لماذا تتسرّب الجبنة المقلية، متى ينفصل الهولنديز، وكيف يُضغط الأرز المقرمش. قاعدة واحدة في كل مقطع.",
    en: "Short clips from a professional kitchen: why fried cheese leaks, when hollandaise splits, and how crispy rice is pressed. One rule per clip.",
  },
  "videos.subtitle": {
    ar: "أربع تقنيات مطاعم مصوّرة في المطبخ، بالطريقة نفسها التي يشرحها بها الكتاب: القاعدة أولاً، ثم الطبق.",
    en: "Four restaurant techniques filmed in the kitchen, explained the way the book explains them: the rule first, then the plate.",
  },

  /* ── Search results · عناوين وأوصاف نتائج البحث ──
     Written for the search listing rather than the page: each one leads with
     what a searcher is looking for and closes with the reason to click —
     price, delivery, refund. Kept short enough to survive Google's truncation.
     عناوين مكتوبة لنتيجة البحث لا للصفحة نفسها. */
  "seo.home.title": { ar: "📖 كتاب وصفات PDF: ٣٩٥ وصفة تجعلك تطبخ كالمطاعم 👨‍🍳", en: "👨‍🍳 Recipe Book PDF: 395 Recipes to Cook Like a Chef 📖" },
  "seo.home.desc": {
    ar: "🍽️ تخيّل عائلتك تسكت من أول لقمة… ثم تسألك: «من وين تعلّمتها؟» كتاب وصفات PDF بالعربي والإنجليزي: ٣٩٥ وصفة مصوّرة خطوة بخطوة وعلم المطبخ. ✨ تحميل فوري.",
    en: "🍽️ The table goes quiet at the first bite, then: “Where did you learn this?” A recipe book PDF in English & Arabic: 395 photographed recipes + the science. ✨",
  },
  "seo.shop.title": { ar: "المتجر: كتاب الطبخ الكامل، ٣٩٥ وصفة", en: "Shop: The Complete Cookbook, 395 Recipes" },
  "seo.shop.desc": {
    ar: "كتاب ذا إديبل كودكس: ٣٩٥ وصفة مصوّرة بـ ١٤٫٩٩ دولاراً، وفلافل VIP: ٢٨ وصفة فلافل صحية بالفرن بـ ١٩٫٩٩ دولاراً. تحميل فوري، واسترداد خلال ٣٠ يوماً.",
    en: "The Edible Codex, 395 photographed recipes, $14.99, and Falafel VIP, 28 healthy baked falafel recipes, $19.99. Instant download, 30-day refund.",
  },
  "seo.recipes.title": { ar: "٥٨ وصفة مجانية مصوّرة", en: "58 Free Recipes, Photographed" },
  "seo.recipes.desc": {
    ar: "وصفات مجانية من الكتاب — المقلوبة، الكبة، الفتوش، الكوكيز، اللازانيا، دجاج ماري مي وباستا الفيتا وغيرها. مقادير دقيقة، خطوات واضحة، وصورة للطبق النهائي.",
    en: "Free recipes from the book — maqluba, kibbeh, lasagna, pad thai, banana bread, chocolate chip cookies, Marry Me Chicken and more. Exact quantities, clear steps, and a photo of the finished plate.",
  },
  "seo.guides.title": { ar: "أدلة الطبخ — وصفات الترند وأفكار العشاء", en: "Cooking Guides — Viral Recipes & Dinner Ideas" },
  "seo.guides.desc": {
    ar: "أدلة من الشيف أحمد سلامة: طبخات سهلة، أفكار غداء، سلطات، شوربات، سحور وإفطار رمضان، أكلات عزايم، طبخات لحمة ودجاج، أكلات عربية، خبز بيتي، حلويات سهلة، فطور ووصفات الترند.",
    en: "Guides from Chef Ahmet Salameh: breakfast ideas, lunch ideas, salads, soups, beef and chicken recipes, Ramadan suhoor and iftar, dinner party menus, Arabic food, homemade bread, easy desserts and viral recipes.",
  },
  "guides.nav": { ar: "أدلة الطبخ", en: "Guides" },
  "guides.eyebrow": { ar: "من الشيف", en: "From the Chef" },
  "guides.title": { ar: "أدلة الطبخ", en: "Cooking Guides" },
  "guides.subtitle": {
    ar: "ماذا تطبخ الليلة؟ أدلة مختصرة تجمع أفضل الوصفات حسب ما تبحث عنه — كلها مجرّبة في مطبخ محترف.",
    en: "What to cook tonight? Short guides that gather the best recipes by what you're looking for — all tested in a professional kitchen.",
  },
  "guides.read": { ar: "اقرأ الدليل", en: "Read the guide" },
  "guides.picks": { ar: "الوصفات", en: "The Recipes" },
  "guides.tips": { ar: "نصائح الشيف", en: "Chef's Notes" },
  "guides.faq": { ar: "أسئلة شائعة", en: "Questions" },
  "guides.recipe": { ar: "الوصفة كاملة", en: "Full recipe" },
  "guides.more": { ar: "أدلة أخرى", en: "More guides" },
  "guides.cta.book.title": { ar: "تريد ٣٩٥ وصفة مثل هذه؟", en: "Want 395 recipes like these?" },
  "guides.cta.book.body": {
    ar: "كتاب ذا إديبل كودكس: ٢٦١ وصفة من مطبخ المطعم، و١٠٠ من أشهر وصفات الإنترنت، و٣٤ من فيديوهات المطبخ، مصوّرة ومضبوطة بالجرام، بتحميل فوري واسترداد خلال ٣٠ يوماً.",
    en: "The Edible Codex: 261 restaurant-kitchen recipes, 100 of the internet's most famous and 34 from the kitchen videos, photographed and measured in grams — instant download, 30-day refund.",
  },
  "guides.cta.book.button": { ar: "احصل على الكتاب", en: "Get the book" },
  "seo.faq.title": { ar: "الأسئلة الشائعة — الشراء والتحميل", en: "FAQ — Buying and Downloading" },
  "seo.faq.desc": {
    ar: "كل ما تحتاج معرفته قبل الشراء: صيغ الملفات، طريقة التحميل، اللغات، طرق الدفع، وسياسة الاسترداد خلال ٣٠ يوماً.",
    en: "Everything you need before buying: file formats, how delivery works, languages, payment methods, and the 30-day refund policy.",
  },
  "seo.about.title": { ar: "الشيف أحمد سلامة", en: "Chef Ahmet Salameh" },
  "seo.about.desc": {
    ar: "قصة المطبخ الذي وُلد منه ذا إديبل كودكس — من الخدمة اليومية إلى كتاب من ٣٩٥ وصفة مصوّرة.",
    en: "The story of the kitchen behind The Edible Codex — from daily service to a book of 395 photographed recipes.",
  },
  "seo.contact.title": { ar: "تواصل معنا", en: "Contact Us" },
  "seo.contact.desc": {
    ar: "أسئلة عن الكتاب أو عن طلبك؟ راسلنا على واتساب ونردّ خلال ساعات.",
    en: "Questions about the book or your order? Message us on WhatsApp and we reply within hours.",
  },
  "seo.productSuffix": {
    ar: "تحميل فوري · استرداد خلال ٣٠ يوماً",
    en: "Instant download · 30-day refund",
  },
  "seo.recipeSuffix": {
    ar: "وصفة مجانية مصوّرة خطوة بخطوة من ذا إديبل كودكس",
    en: "A free step-by-step recipe, photographed, from The Edible Codex",
  },

  /* ── Trust strip ── */
  "trust.instant": { ar: "تحميل فوري", en: "Instant delivery" },
  "trust.secure": { ar: "دفع آمن", en: "Secure payment" },
  "trust.refund": { ar: "استرداد ٣٠ يوماً", en: "30-day refund" },
  "trust.support": { ar: "دعم مباشر", en: "Direct support" },

  /* ── Footer ── */
  "footer.about": {
    ar: "إصدارات طهي رقمية من مطبخ محترف — وصفات مُختبرة، تنسيق احترافي، ولغة واضحة.",
    en: "Digital culinary editions from a professional kitchen — tested recipes, serious plating, plain language.",
  },
  "footer.explore": { ar: "تصفّح", en: "Explore" },
  "footer.help": { ar: "المساعدة", en: "Help" },
  "footer.legal": { ar: "القانوني", en: "Legal" },
  "footer.follow": { ar: "تابعنا", en: "Follow" },
  "footer.rights": { ar: "جميع الحقوق محفوظة.", en: "All rights reserved." },
  "footer.payments": { ar: "طرق الدفع المقبولة", en: "Accepted payment methods" },

  "legal.privacy": { ar: "سياسة الخصوصية", en: "Privacy Policy" },
  "legal.terms": { ar: "الشروط والأحكام", en: "Terms of Service" },
  "legal.refund": { ar: "سياسة الاسترداد", en: "Refund Policy" },
  "legal.updated": { ar: "آخر تحديث", en: "Last updated" },

  /* ── 404 ── */
  "nf.title": { ar: "الصفحة غير موجودة", en: "Page not found" },
  "nf.body": { ar: "الرابط الذي فتحته لم يعد متاحاً.", en: "The link you opened is no longer available." },
  "nf.cta": { ar: "العودة للرئيسية", en: "Back home" },
} as const;

export type DictKey = keyof typeof dictionary;
