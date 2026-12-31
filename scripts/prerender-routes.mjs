/**
 * Writes a real index.html at every address the app serves.
 *
 * GitHub Pages has no SPA rewrite: for a path with no file behind it, it
 * serves 404.html — with an HTTP 404. A visitor saw the page render and
 * noticed nothing, but every crawler was told the page does not exist, and
 * Google refused to index anything but the home page. Giving each route its
 * own file turns that into a 200, and lets each one carry its own title,
 * description and canonical for crawlers that do not run JavaScript.
 *
 * صفحات جيت هب لا تعرف مسارات التطبيق، فكانت تُعيد 404 لكل صفحة داخلية —
 * يراها الزائر سليمة بينما يراها جوجل غير موجودة. هذا الملف يكتب صفحة
 * حقيقية لكل عنوان.
 */
import fs from "node:fs";
import path from "node:path";
import { createServer } from "vite";
import { alternates, enPath, origin, pageTitle, pageUrl, root, routes } from "./routes.mjs";

const dist = path.join(root, "dist");
/**
 * The app's stylesheet stops blocking the first paint. Every page opens on
 * a first screen styled inline, so nothing needs the 113 kB stylesheet
 * before the app itself is ready; it is preloaded instead, and the app
 * attaches it and waits for it before mounting (src/main.tsx), so no page is
 * ever shown unstyled. Where scripts do not run, <noscript> links it as usual.
 * ملف التنسيق لا يؤخّر ظهور الصفحة؛ يُحمَّل بالتوازي ويُطبَّق قبل ظهور الموقع.
 */
const unblockCss = (html) =>
  html.replace(
    /<link rel="stylesheet" crossorigin href="(\/assets\/[^"]+\.css)">/,
    (_, href) =>
      `<link rel="preload" as="style" crossorigin href="${href}" data-app-css>\n` +
      `    <noscript><link rel="stylesheet" crossorigin href="${href}"></noscript>`,
  );

const template = unblockCss(fs.readFileSync(path.join(dist, "index.html"), "utf8"));
fs.writeFileSync(path.join(dist, "index.html"), template);

/**
 * The picture a page should show when it is shared or listed in a result.
 *
 * Every pre-rendered page was shipping the home page's logo, written as the
 * relative "./brand/logo-square.jpg" — which on /recipes/<slug>/ resolves to
 * /recipes/<slug>/brand/... and 404s. With nothing usable declared, Google
 * picked whatever image it liked off the rendered page, which is why recipes
 * came up in search under a neighbouring recipe's photograph.
 * كل صفحة كانت تعلن صورة الشعار بمسار نسبي مكسور، فكان جوجل يختار صورة
 * عشوائية من الصفحة — ولهذا ظهرت وصفات بصور وصفات أخرى.
 */
const assets = fs.existsSync(path.join(dist, "assets")) ? fs.readdirSync(path.join(dist, "assets")) : [];

const hashed = (slug, ext = "jpg") => {
  const hit = assets.find((f) => new RegExp(`^${slug}-[A-Za-z0-9_-]+\\.${ext}$`).test(f));
  return hit ? `/assets/${hit}` : null;
};

const PRODUCT_IMAGE = {
  "the-edible-codex": "/brand/book/cover.jpg",
  "the-edible-codex-falafel-vip": "/brand/falafel/bundle.jpg",
  "falafel-vip": "/brand/falafel/product.jpg",
};

const imageFor = (route) => {
  const [, section, slug] = route.path.split("/");
  if (section === "recipes" && slug) return hashed(slug);
  if (section === "videos" && slug) return hashed(slug);
  if (section === "shop" && slug) return PRODUCT_IMAGE[slug] ?? null;
  if (section === "guides" && slug) return guideCover.get(slug) ?? null;
  return null;
};

/**
 * The catalogue, loaded through Vite so the aliases and `import.meta.glob`
 * in the data files resolve exactly as they do in the app — no second copy
 * of the recipes for the build step to drift away from.
 * تُحمَّل البيانات عبر Vite نفسه، فلا تتكرّر ولا تختلف عن التي يراها الموقع.
 */
const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const load = (file) => vite.ssrLoadModule(file);
const [{ recipes, recipeText }, { products }, { videos }, schema, { dictionary }, { policies }, { guides }, { recipeSeo }, bookGuide, { falafel, offerOpen, OFFER_ENDS, BUNDLE_ENDS, bundleOpen }, { home: homeCopy }] = await Promise.all([
  load("/src/data/recipe-library.ts"),
  load("/src/data/products.ts"),
  load("/src/data/videos.ts"),
  load("/src/lib/structured-data.ts"),
  load("/src/i18n/dictionary.ts"),
  load("/src/data/policies.ts"),
  load("/src/data/guides.ts"),
  load("/src/data/recipe-seo.ts"),
  load("/src/data/book-guide.ts"),
  load("/src/data/offer.ts"),
  load("/src/data/home.ts"),
]);
/**
 * Whether Falafel VIP, the bonus book, still comes with the book at build
 * time (src/data/offer.ts). Its mention in the pages Google reads goes with
 * it; scripts/check-reviews.mjs rebuilds within the hour after it ends.
 * هل عرض فلافل VIP قائم وقت البناء؟ ذكره في الصفحات يتبعه.
 */
const bonus = offerOpen();
/**
 * A time-limited product (the year-end bundle) whose end has passed at build
 * time: its page stays, says noindex and carries no product markup, and it
 * leaves every list. The hourly check rebuilds within the hour after the end.
 * عرض انتهى وقت البناء: صفحته باقية ومحجوبة عن الفهرسة، ويُحذف من القوائم.
 */
const ended = (product) => Boolean(product?.until) && Date.now() >= Date.parse(product.until);
const withBonus = (product, lang) =>
  bonus && product.offerBonus ? `${product.description[lang]} ${falafel.description[lang]}` : product.description[lang];
/**
 * Visitors' star ratings as they stand at build time, written into each
 * recipe's structured data so Google sees them without running the app. The
 * page itself loads the live figures. A build that cannot reach them (no
 * network, the Worker down) simply writes no rating — never a made-up one.
 * تقييمات الزوار وقت البناء؛ إن تعذّر جلبها لا يُكتب أي تقييم.
 */
const ratings = await fetch(`${origin}/api/ratings`, { signal: AbortSignal.timeout(8000) })
  .then((response) => (response.ok ? response.json() : {}))
  .then((data) =>
    Object.fromEntries(
      Object.entries(data && typeof data === "object" ? data : {}).filter(
        ([, r]) => Number.isInteger(r?.count) && r.count > 0 && r.average >= 1 && r.average <= 5,
      ),
    ),
  )
  .catch(() => ({}));
console.log(`prerender: ${Object.keys(ratings).length} recipes with ratings`);

/** The books' own ratings and approved reviews, the same way. تقييمات الكتب وقت البناء. */
const productReviews = Object.fromEntries(
  await Promise.all(
    products.map(async (product) => {
      const data = await fetch(`${origin}/api/reviews?product=${product.slug}`, { signal: AbortSignal.timeout(8000) })
        .then((response) => (response.ok ? response.json() : null))
        .catch(() => null);
      const rating = data?.rating && Number.isInteger(data.rating.count) && data.rating.count > 0 ? data.rating : null;
      const reviews = Array.isArray(data?.reviews)
        ? data.reviews.filter((r) => typeof r?.name === "string" && typeof r?.text === "string" && r.stars >= 1 && r.stars <= 5)
        : [];
      return [product.slug, { rating, reviews }];
    }),
  ),
);
/**
 * What this build saw of each book's reviews. The hourly check
 * (scripts/check-reviews.mjs) compares it with the live figures and starts a
 * new build as soon as a reader rates or a review is approved, so the page
 * Google reads carries every review within the hour.
 * ما رآه البناء من تقييمات كل كتاب؛ الفحص كل ساعة يعيد البناء عند أي تقييم جديد.
 */
const reviewStamp = (data) => ({
  count: data?.rating?.count ?? 0,
  average: data?.rating?.average ?? 0,
  reviews: data?.reviews?.length ?? 0,
});
fs.writeFileSync(
  path.join(dist, "reviews-stamp.json"),
  `${JSON.stringify(Object.fromEntries(products.filter((p) => p.price > 0).map((p) => [p.slug, reviewStamp(productReviews[p.slug])])))}\n`,
);

/**
 * When the Falafel VIP offer ends, and whether this build still showed it.
 * The hourly check rebuilds once the end has passed on a build that showed it.
 * موعد نهاية العرض وهل ظهر في هذا البناء؛ الفحص كل ساعة يعيد البناء بعد انتهائه.
 */
fs.writeFileSync(
  path.join(dist, "offer-stamp.json"),
  `${JSON.stringify({ ends: OFFER_ENDS, shown: bonus, bundle: { ends: BUNDLE_ENDS, shown: bundleOpen() } })}\n`,
);

// A guide's picture is its cover recipe's photograph. صورة الدليل صورة وصفته.
const guideCover = new Map(guides.map((g) => [g.slug, hashed(g.cover)]));
await vite.close();

/**
 * Every page is written twice: Arabic at its address, English at /en/….
 * The English copy carries its own title, description, body and structured
 * data, so Google can index it on its own and show it to English searchers.
 * كل صفحة تُكتب مرتين: عربية في عنوانها، وإنجليزية تحت /en بعنوانها
 * ووصفها ونصّها وبياناتها المنظَّمة.
 */
const LANGS = ["ar", "en"];
const say = (key, lang) => dictionary[key][lang];
const at = (p, lang) => (lang === "en" ? enPath(p) : p);

const structuredData = new Map();
const recipeBySlugEarly = new Map(recipes.map((r) => [r.slug, r]));
for (const lang of LANGS) {
  const home = { name: say("nav.home", lang), path: at("/", lang) };
  for (const recipe of recipes) {
    const text = recipeText(recipe, lang);
    structuredData.set(at(`/recipes/${recipe.slug}`, lang), schema.recipeGraph({
      trail: [
        home,
        { name: say("nav.recipes", lang), path: at("/recipes", lang) },
        { name: recipe.title[lang], path: at(`/recipes/${recipe.slug}`, lang) },
      ],
      name: recipe.title[lang],
      description: recipe.subtitle[lang],
      photo: recipe.photo ? hashed(recipe.slug) : null,
      lang,
      serves: recipe.serves,
      time: recipe.time,
      tags: recipe.tags,
      ingredients: text.ingredients,
      steps: text.steps,
      rating: ratings[recipe.slug] ?? null,
    }));
  }
  for (const product of products) {
    if (ended(product)) continue;
    structuredData.set(at(`/shop/${product.slug}`, lang), schema.productGraph({
      trail: [
        home,
        { name: say("nav.shop", lang), path: at("/shop", lang) },
        { name: (product.seo ?? product).title[lang], path: at(`/shop/${product.slug}`, lang) },
      ],
      name: (product.seo ?? product).title[lang],
      description: withBonus(product, lang),
      image: product.image,
      slug: product.slug,
      price: product.price,
      rating: productReviews[product.slug]?.rating ?? null,
      reviews: productReviews[product.slug]?.reviews ?? [],
    }));
  }
  for (const video of videos) {
    structuredData.set(at(`/videos/${video.slug}`, lang), schema.videoGraph({
      trail: [
        home,
        { name: say("videos.nav", lang), path: at("/videos", lang) },
        { name: video.title[lang], path: at(`/videos/${video.slug}`, lang) },
      ],
      name: video.title[lang],
      description: video.description[lang],
      thumbnail: hashed(video.slug) ?? "",
      clip: hashed(video.slug, "mp4") ?? "",
      duration: video.duration,
      lang,
    }));
  }
}

for (const lang of LANGS) {
  structuredData.set(at("/", lang), schema.homeGraph({ description: say("hero.subtitle", lang), lang, path: at("/", lang) }));
}

for (const lang of LANGS) {
  const home = { name: say("nav.home", lang), path: at("/", lang) };
  for (const guide of guides) {
    structuredData.set(at(`/guides/${guide.slug}`, lang), schema.guideGraph({
      trail: [
        home,
        { name: say("guides.nav", lang), path: at("/guides", lang) },
        { name: guide.title[lang], path: at(`/guides/${guide.slug}`, lang) },
      ],
      name: guide.title[lang],
      description: guide.description[lang],
      image: guideCover.get(guide.slug),
      lang,
      items: guide.picks.map((p) => ({ name: recipeBySlugEarly.get(p.recipe).title[lang], path: at(`/recipes/${p.recipe}`, lang) })),
      faq: guide.faq.map((f) => ({ q: f.q[lang], a: f.a[lang] })),
    }));
  }
}

const escape = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * This page's structured data, ready for the document — Google reads it
 * without running a line of the app.
 * البيانات المنظَّمة داخل الصفحة نفسها، يقرأها جوجل بلا جافاسكربت.
 */
const markup = (page) => {
  const data = structuredData.get(page.path);
  if (!data) return "";
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return `    <script type="application/ld+json" data-page="true">${json}</script>\n`;
};

/**
 * The page's own content, written into the static fallback.
 *
 * Every pre-rendered page was shipping the home page's fallback as its
 * body: thirty-four addresses with the same H1 and the same paragraph.
 * Anything that reads the HTML without running the app (Bing, link
 * previews, AI crawlers, Google's first pass) saw one page thirty-four
 * times. Each address now carries its own heading and its own text.
 * كل صفحة كانت تحمل محتوى الصفحة الرئيسية نفسه في الـ HTML، فكانت تبدو
 * لمحرّكات البحث ٣٤ نسخة من صفحة واحدة. الآن لكل صفحة عنوانها ونصّها.
 */
const H1 = "font-family:'Playfair Display',Amiri,Georgia,serif;font-size:32px;margin:0 0 12px";
const LIST = "max-width:620px;margin:0 auto 24px;text-align:start;line-height:1.8";
const recipeBySlug = new Map(recipes.map((r) => [r.slug, r]));
const productBySlug = new Map(products.map((p) => [p.slug, p]));
const videoBySlug = new Map(videos.map((v) => [v.slug, v]));
const policyBySlug = new Map(policies.map((p) => [p.slug, p]));
const guideBySlug = new Map(guides.map((g) => [g.slug, g]));
const GUIDE_WORDS = {
  ar: { picks: "الوصفات", tips: "نصائح الشيف", faq: "أسئلة شائعة" },
  en: { picks: "The recipes", tips: "Chef's notes", faq: "Questions" },
};

const WORDS = {
  ar: { people: "أشخاص", ingredients: "المكوّنات", method: "طريقة التحضير", tip: "نصيحة الشيف:",
        fromBook: "الوصفة من كتاب ذا إديبل كودكس · ٣٩٥ وصفة", free: "مجاناً · Free" },
  en: { people: "servings", ingredients: "Ingredients", method: "Method", tip: "Chef's tip:",
        fromBook: "From The Edible Codex · 395 recipes", free: "Free" },
};

const P = "max-width:620px;margin:0 auto 18px;line-height:1.8";
const LINK = "color:#C9A227";

/** The book explained several ways, as on its page (src/data/book-guide.ts). */
const bookGuideText = (lang) => {
  const { bookSections, bookSamples, bookFaqs, bookGuideText: words } = bookGuide;
  const H2 = "font-size:22px;margin:28px 0 10px";
  return (
    "\n" +
    bookSections
      .map((part) =>
        `<h2 style="${H2}">${escape(part.heading[lang])}</h2>\n<p style="${P}">${escape(part.body[lang])}</p>\n` +
        (part.points ? `<ul style="${LIST}">${part.points.map((point) => `<li>${escape(point[lang])}</li>`).join("")}</ul>\n` : ""),
      )
      .join("") +
    `<h2 style="${H2}">${escape(words.samplesHeading[lang])}</h2>\n` +
    `<ul style="${LIST}">${bookSamples.map((r) => `<li><a href="${at(`/recipes/${r.slug}/`, lang)}" style="${LINK}">${escape(r.title[lang])}</a></li>`).join("")}</ul>\n` +
    `<h2 style="${H2}">${escape(words.faqHeading[lang])}</h2>\n` +
    bookFaqs.map((faq) => `<h3 style="font-size:17px;margin:14px 0 4px">${escape(faq.q[lang])}</h3><p style="${P}">${escape(faq.a[lang])}</p>`).join("\n")
  );
};

/**
 * The home page's own text. The pinned, scroll-driven scenes say all this
 * in pictures; a reader that does not run the app (Bing, link previews, AI
 * crawlers, SEO checkers) gets it in words — what the book is, what is in
 * it, the chef — instead of a two-line summary.
 * نصّ الصفحة الرئيسية لمن لا يشغّل الجافاسكربت: الكتاب، محتواه، والشيف —
 * بدل سطرين فقط.
 */
const HOME = {
  ar: {
    h1: "ذا إديبل كودكس — اطبخ كأنك شيف مطعم",
    paras: [
      "ذا إديبل كودكس كتاب وصفات PDF بالعربي والإنجليزي من تأليف الشيف أحمد سلامة، فيه ٣٩٥ وصفة في أكثر من ٤٤٠ صفحة: ٢٦١ وصفة من المطبخ المحترف، و١٠٠ وصفة من أشهر الوصفات التي اجتاحت الإنترنت، و٣٤ طبقاً جديداً من فيديوهات المطبخ، ثم ٢٧ صفحة من علم المطبخ تشرح لماذا تنجح الوصفات والخرافات التي تفسدها. لكل وصفة صفحتها الخاصة، بصورتها، ومقاديرها المضبوطة، وخطواتها، وملاحظة الشيف — مكتوبة كما تُطبخ فعلاً في مطبخ مطعم، لا كما تُكتب في الكتب.",
      "فلافل VIP كتاب PDF ثانٍ للشيف أحمد سلامة: ٢٨ وصفة فلافل صحية بالفرن على شكل قوارب وتاكو وتارت وكاسات وبيتزا، كل حصة ٦٠٠ سعرة أو أقل و٣٠ غ بروتين أو أكثر، بالعربي والإنجليزي، وسعره ١٩٫٩٩ دولار.",
      "الصلصة هي الفرق بين طبق جيّد وطبق لا يُنسى. لذلك في الكتاب فصل كامل عن الصلصات الملوّنة: البنجر، الكركم، الأعشاب، الفلفل المشوي، والبلسمك المركّز، بنِسَب بالجرام وطريقة رسمها على الطبق.",
      "الكتاب ملف رقمي يُقرأ على الجوال واللوح والحاسوب، بتحميل فوري بعد الدفع، وسعره ١٤٫٩٩ دولار — أقل من سعر وجبة واحدة في مطعم — مع ضمان استرداد كامل خلال ٣٠ يوماً.",
      "على الموقع ٥٨ وصفة كاملة من الكتاب مجاناً، ومقاطع قصيرة لتقنيات المطبخ مثل شيبس ورق الأرز الذي ينتفخ في ثانية واحدة، وصوص الهولنديز، والأرز المقرمش.",
    ],
  },
  en: {
    h1: "The Edible Codex — Cook Like a Fine-Dining Chef",
    paras: [
      "The Edible Codex is a recipe book PDF, in English and Arabic, by Chef Ahmet Salameh: 395 recipes over 440 pages — 261 from a professional kitchen, 100 of the internet's most-cooked dishes and 34 new dishes from the kitchen videos, followed by 27 pages of kitchen science on why recipes work and the myths that ruin them. Every recipe has its own page, its own photograph, exact measurements, a step-by-step method and a chef's note, written the way a restaurant kitchen actually cooks it.",
      "Falafel VIP is Chef Ahmet Salameh's second PDF: 28 healthy baked falafel recipes shaped as boats, tacos, tarts, cups and pizza, each serving 600 kcal or less with 30 g protein or more, in Arabic and English, for $19.99.",
      "Sauce is the difference between a good plate and one people remember, so the book gives a whole chapter to colour sauces — beetroot, turmeric, herb, roasted pepper and reduced balsamic — with ratios in grams and how to draw each one on the plate.",
      "The book is a digital file that reads on phone, tablet and desktop, with instant download after payment. It costs $14.99 — less than one restaurant meal — with a full 30-day money-back guarantee.",
      "The site also publishes 58 complete recipes from the book for free, and short technique videos such as rice-paper chips that puff up in one second, hollandaise and crispy rice.",
    ],
  },
};

const SECTIONS = {
  ar: { explore: "تصفّح الموقع", guides: "أدلة الطبخ", recipes: "وصفات مجانية من الكتاب", videos: "تقنيات مصوّرة", share: "شارك الصفحة",
        nav: [["/", "الرئيسية"], ["/shop/", "المتجر"], ["/recipes/", "الوصفات"], ["/guides/", "أدلة الطبخ"], ["/videos/", "المقاطع"], ["/about/", "عن الشيف"], ["/faq/", "الأسئلة الشائعة"], ["/contact/", "تواصل"]] },
  en: { explore: "Explore the site", guides: "Cooking guides", recipes: "Free recipes from the book", videos: "Technique videos", share: "Share this page",
        nav: [["/", "Home"], ["/shop/", "Shop"], ["/recipes/", "Recipes"], ["/guides/", "Guides"], ["/videos/", "Videos"], ["/about/", "About the chef"], ["/faq/", "FAQ"], ["/contact/", "Contact"]] },
};

/**
 * Links every pre-rendered page carries beneath its own content: the site's
 * sections, both products, every free recipe and every video, and share
 * links for the page itself — so no page reads as a dead end to a crawler.
 * روابط في أسفل كل صفحة: أقسام الموقع، المنتجان، كل الوصفات والمقاطع،
 * وروابط المشاركة.
 */
const siteLinks = (route, lang) => {
  const t = SECTIONS[lang];
  const list = (items) =>
    `<ul style="${LIST};list-style:none;padding:0">${items.map(([href, label]) => `<li><a href="${href}" style="${LINK}">${escape(label)}</a></li>`).join("")}</ul>`;
  const url = pageUrl({ path: at(route.path, lang) });
  const u = encodeURIComponent(url);
  return (
    `<h2>${t.explore}</h2>\n` +
    list([
      ...t.nav.map(([p, label]) => [at(p, lang), label]),
      ...products.filter((p) => !ended(p)).map((p) => [at(`/shop/${p.slug}/`, lang), p.title[lang]]),
    ]) +
    `\n<h2>${t.guides}</h2>\n` +
    list(guides.map((g) => [at(`/guides/${g.slug}/`, lang), g.title[lang]])) +
    `\n<h2>${t.recipes}</h2>\n` +
    list(recipes.map((r) => [at(`/recipes/${r.slug}/`, lang), r.title[lang]])) +
    `\n<h2>${t.videos}</h2>\n` +
    list(videos.map((v) => [at(`/videos/${v.slug}/`, lang), v.title[lang]])) +
    `\n<p style="${P}">${t.share}: ` +
    `<a href="https://wa.me/?text=${u}" style="${LINK}">WhatsApp</a> · ` +
    `<a href="https://www.facebook.com/sharer/sharer.php?u=${u}" style="${LINK}">Facebook</a> · ` +
    `<a href="https://twitter.com/intent/tweet?url=${u}" style="${LINK}">X</a> · ` +
    `<a href="https://pinterest.com/pin/create/button/?url=${u}" style="${LINK}">Pinterest</a></p>`
  );
};

const fallbackBody = (route, lang) => {
  const own = ownBody(route, lang);
  return own === null ? null : `${own}\n${siteLinks(route, lang)}`;
};

const ownBody = (route, lang) => {
  const [, section, slug] = route.path.split("/");
  const w = WORDS[lang];
  const recipe = section === "recipes" && slug ? recipeBySlug.get(slug) : null;
  if (recipe) {
    const img = imageFor(route);
    const text = recipeText(recipe, lang);
    const heading = lang === "ar" ? `${recipe.title.ar} · ${recipe.title.en}` : recipe.title.en;
    return (
      `<h1 style="${H1}">${escape(heading)}</h1>\n` +
      `<p style="max-width:620px;margin:0 auto 20px;line-height:1.8">${escape(recipe.subtitle[lang])}</p>\n` +
      (img ? `<img src="${img}" alt="${escape(recipe.title[lang])}" width="600" style="max-width:100%;height:auto;margin:0 auto 20px;display:block" />\n` : "") +
      `<p>${escape(recipe.time)} · ${escape(recipe.serves)} ${w.people}</p>\n` +
      `<h2>${w.ingredients}</h2>\n<ul style="${LIST}">${text.ingredients.map((i) => `<li>${escape(i)}</li>`).join("")}</ul>\n` +
      `<h2>${w.method}</h2>\n<ol style="${LIST}">${text.steps.map((t, i) => `<li id="step-${i + 1}">${escape(t)}</li>`).join("")}</ol>\n` +
      (text.tip ? `<p style="${LIST}"><strong>${w.tip}</strong> ${escape(text.tip)}</p>\n` : "") +
      `<p><a href="${at("/shop/the-edible-codex/", lang)}" style="color:#C9A227">${w.fromBook}</a></p>`
    );
  }
  const product = section === "shop" && slug ? productBySlug.get(slug) : null;
  if (product) {
    const price = product.price ? `$${product.price}` : w.free;
    const title = (product.seo ?? product).title;
    const heading = lang === "ar" ? `${title.ar} · ${title.en}` : title.en;
    return (
      `<h1 style="${H1}">${escape(heading)}</h1>\n` +
      `<p style="max-width:620px;margin:0 auto 20px;line-height:1.8">${escape(withBonus(product, lang))}</p>\n` +
      `<p style="color:#C9A227;font-size:20px">${price}</p>\n` +
      `<p>${escape(say("seo.productSuffix", lang))}</p>` +
      (product.guide ? bookGuideText(lang) : "")
    );
  }
  const guide = section === "guides" && slug ? guideBySlug.get(slug) : null;
  if (guide) {
    const img = imageFor(route);
    const g = GUIDE_WORDS[lang];
    return (
      `<h1 style="${H1}">${escape(guide.title[lang])}</h1>\n` +
      (img ? `<img src="${img}" alt="${escape(guide.title[lang])}" width="600" style="max-width:100%;height:auto;margin:0 auto 20px;display:block" />\n` : "") +
      guide.intro.map((p) => `<p style="${P}">${escape(p[lang])}</p>`).join("\n") +
      `\n<h2>${g.picks}</h2>\n<ol style="${LIST}">` +
      guide.picks
        .map((p) => {
          const r = recipeBySlug.get(p.recipe);
          return `<li><h3 style="font-size:18px;margin:12px 0 4px"><a href="${at(`/recipes/${r.slug}/`, lang)}" style="${LINK}">${escape(r.title[lang])}</a></h3>${escape(p.why[lang])} · ${escape(r.time)}</li>`;
        })
        .join("") +
      `</ol>\n<h2>${g.tips}</h2>\n` +
      guide.tips.map((tip) => `<h3>${escape(tip.heading[lang])}</h3>\n<p style="${P}">${escape(tip.body[lang])}</p>`).join("\n") +
      `\n<h2>${g.faq}</h2>\n` +
      guide.faq.map((f) => `<h3>${escape(f.q[lang])}</h3>\n<p style="${P}">${escape(f.a[lang])}</p>`).join("\n") +
      `\n<p><a href="${at(`/shop/${guide.product}/`, lang)}" style="${LINK}">${escape(productBySlug.get(guide.product).title[lang])}</a></p>`
    );
  }
  if (route.path === "/guides") {
    const meta = lang === "en" ? englishMeta(route) : { title: route.title, description: route.description };
    return (
      `<h1 style="${H1}">${escape(meta.title)}</h1>\n<p style="${P}">${escape(meta.description)}</p>\n` +
      `<ul style="${LIST}">${guides.map((g) => `<li><h2 style="font-size:18px;margin:12px 0 4px"><a href="${at(`/guides/${g.slug}/`, lang)}" style="${LINK}">${escape(g.title[lang])}</a></h2>${escape(g.description[lang])}</li>`).join("")}</ul>`
    );
  }
  if (route.path === "/") {
    const home = HOME[lang];
    return `<h1 style="${H1}">${escape(home.h1)}</h1>\n` + home.paras.map((t) => `<p style="${P}">${escape(t)}</p>`).join("\n");
  }
  // Every other page: its own title and description, in its own language —
  // never the home page's text. لكل صفحة عنوانها ووصفها بلغتها.
  const meta = lang === "en" ? englishMeta(route) : { title: route.title, description: route.description };
  return `<h1 style="${H1}">${escape(meta.title)}</h1>\n<p style="${P}">${escape(meta.description)}</p>`;
};

/** The headline the first screen shows before the app arrives. */
const shellTitle = (route, lang) => {
  // Two lines, the second in gold, as the app sets them.
  if (route.path === "/") return `${homeCopy.hero.line1[lang]}\n${homeCopy.hero.line2[lang]}`;
  if (lang === "en") return englishMeta(route).title;
  return route.title;
};

/** Title and description of a route in English, from the same sources the app reads. */
const englishMeta = (route) => {
  const [, section, slug] = route.path.split("/");
  const fixed = { "": "home", guides: "guides", shop: "shop", recipes: "recipes", videos: "videos", about: "about", faq: "faq", contact: "contact" };
  if (!slug && section in fixed) {
    const key = fixed[section];
    return { title: say(`seo.${key}.title`, "en"), description: say(`seo.${key}.desc`, "en") };
  }
  if (section === "recipes") {
    const r = recipeBySlug.get(slug);
    return { title: r.title.en, description: `${r.subtitle.en} · ${r.time} · ${say("seo.recipeSuffix", "en")}` };
  }
  if (section === "shop") {
    const p = productBySlug.get(slug);
    if (p.seo) return { title: p.seo.title.en, description: p.seo.description.en };
    return { title: p.title.en, description: `${p.subtitle.en} · ${say("seo.productSuffix", "en")}` };
  }
  if (section === "videos") {
    const v = videoBySlug.get(slug);
    return { title: v.title.en, description: v.description.en };
  }
  if (section === "guides") {
    const g = guideBySlug.get(slug);
    return { title: g.title.en, description: g.description.en };
  }
  if (section === "policies") {
    const p = policyBySlug.get(slug);
    return { title: p.title.en, description: p.sections[0].body.en };
  }
  throw new Error(`No English title for ${route.path}`);
};

const withFallback = (html, route, lang) => {
  const body = fallbackBody(route, lang);
  if (!body) return html;
  return html.replace(
    /(<div id="static-fallback"[^>]*>)[\s\S]*?(<\/div>\s*<\/div>\s*(?:<script|<\/body>))/,
    (_, open, close) => `${open}\n${body}\n      ${close}`,
  );
};

/** Swaps in this route's own metadata, leaving the rest of the document alone. */
const render = (route, lang) => {
  const page = { path: at(route.path, lang) };
  const { ar, en } = alternates(route);
  const url = lang === "en" ? en : ar;
  const meta = lang === "en" ? englishMeta(route) : null;
  // A recipe's search-result title and description, written around the
  // words people type (recipe-seo.ts). عنوان ووصف نتيجة البحث للوصفة.
  const [, section, slug] = route.path.split("/");
  const seo = section === "recipes" && slug ? recipeSeo[slug] : null;
  const title = escape(
    seo
      ? `${seo.title[lang]} | ${lang === "en" ? "The Edible Codex" : "ذا إديبل كودكس"}`
      : meta ? `${meta.title} | The Edible Codex` : pageTitle(route),
  );
  const description = escape(seo ? seo.description[lang] : meta ? meta.description : route.description);
  const image = origin + (imageFor(route) ?? "/brand/logo-square.jpg");

  let html = withFallback(template, route, lang);
  // The first screen shows this page's own headline. الشاشة الأولى بعنوان الصفحة.
  html = html.replace(/(<p data-shell-title[^>]*>)[\s\S]*?(<\/p>)/, (_, open, close) => `${open}${escape(shellTitle(route, lang)).replace(/\n(.*)/, '<span style="display:block;color:#C9A227">$1</span>')}${close}`);
  // On the home page the first screen also shows the chef's photograph, loaded
  // straight from the HTML at high priority: it is the page's largest image,
  // and it no longer waits for the app's code to be asked for. The headline
  // sits above it where the app puts it (src/components/home/HomeHero.tsx),
  // so the first screen hands over without a jump.
  // الصفحة الرئيسية: صورة الشيف والعنوان في مكانهما من أول لحظة.
  if (route.path === "/") {
    const photo = homeCopy.hero.image.replace(/\.jpg$/, ".webp");
    html = html
      .replace(
        "<!--shell-image-->",
        `<img data-shell-photo src="${photo}" alt="" width="1120" height="1500" fetchpriority="high" />`,
      )
      .replace(/(<p )(style="[^"]*">)THE EDIBLE CODEX(<\/p>)/, (_, open, style, close) => `${open}data-shell-hook ${style}${escape(homeCopy.hero.hook[lang])}${close}`)
      .replace(
        "</head>",
        `  <style>#app-shell{background:#050505 !important}` +
          `#app-shell>div:last-child{padding:16px 0 0 !important}` +
          `[data-shell-hook]{font-size:13px !important;letter-spacing:0 !important;margin:0 0 6px !important;font-weight:600}` +
          `[data-shell-title]{font-size:clamp(34px,10.5vw,58px) !important;line-height:${lang === "ar" ? "1.25" : "1.02"} !important}` +
          `[data-shell-photo]{display:block;width:100%;max-width:620px;height:auto;aspect-ratio:4/5;margin:-36px auto 0;object-fit:cover;object-position:bottom;` +
          `-webkit-mask-image:linear-gradient(180deg,transparent,#000 12%);mask-image:linear-gradient(180deg,transparent,#000 12%)}` +
          `@media (max-height:760px){[data-shell-photo]{width:86%}}` +
          // On a wide screen the photograph stands beside the words, as in the app.
          `@media (min-width:1024px){[data-shell-photo]{position:absolute;top:110px;bottom:0;${lang === "ar" ? "left" : "right"}:0;width:50%;max-width:none;height:auto;aspect-ratio:auto;margin:0;object-position:50% 58%;` +
          `-webkit-mask-image:linear-gradient(${lang === "ar" ? "270deg" : "90deg"},transparent,#000 26%);mask-image:linear-gradient(${lang === "ar" ? "270deg" : "90deg"},transparent,#000 26%)}` +
          `#app-shell>div:last-child{padding-top:24vh !important;text-align:start !important;max-width:1320px;margin:0 auto}[data-shell-hook],[data-shell-title]{padding-inline:32px;margin-inline:0 !important}[data-shell-hook]{font-size:16px !important}[data-shell-title]{font-size:clamp(54px,5.6vw,90px) !important}}</style>\n` +
          `  </head>`,
      );
  }
  if (lang === "en") html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${description}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${description}" />`,
    )
    .replace(
      /<meta property="og:image" content="[^"]*" \/>/,
      `<meta property="og:image" content="${image}" />`,
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*" \/>/,
      `<meta name="twitter:image" content="${image}" />`,
    )
    .replace(
      "</head>",
      `  <link rel="canonical" href="${url}" />\n    <meta property="og:url" content="${url}" />\n` +
        `    <link rel="alternate" hreflang="ar" href="${ar}" />\n` +
        `    <link rel="alternate" hreflang="en" href="${en}" />\n` +
        `    <link rel="alternate" hreflang="x-default" href="${en}" />\n` +
        `${markup(page)}  </head>`,
    );
};

let written = 0;
for (const route of routes) {
  const [, section, slug] = route.path.split("/");
  const over = section === "shop" && ended(productBySlug.get(slug));
  for (const lang of LANGS) {
    const target = path.join(dist, at(route.path, lang), "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const html = render(route, lang);
    fs.writeFileSync(target, over ? html.replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`) : html);
    written += 1;
  }
}

/**
 * The page Whop returns buyers to after an off-site payment step. It must
 * answer 200 (GitHub Pages would otherwise serve it as a 404), but it is not
 * a page anyone should find in search, so it stays out of the sitemap and
 * says noindex.
 * صفحة العودة من الدفع: تُكتب لتُخدم بنجاح، لكنها خارج خريطة الموقع ومحجوبة عن الفهرسة.
 */
for (const lang of LANGS) {
  const title = escape(`${say("done.title", lang)} | ${lang === "en" ? "The Edible Codex" : "ذا إديبل كودكس"}`);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
  if (lang === "en") html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  const target = path.join(dist, at("/checkout/complete/", lang), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

/**
 * Where the link in the sign-up confirmation email lands. It must answer 200,
 * but it is a page for one person, so it stays out of the sitemap and says
 * noindex.
 * صفحة تأكيد الاشتراك: تُخدم بنجاح، لكنها خارج خريطة الموقع ومحجوبة عن الفهرسة.
 */
for (const lang of LANGS) {
  const title = escape(`${say("sub.title", lang)} | ${lang === "en" ? "The Edible Codex" : "ذا إديبل كودكس"}`);
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`)
    .replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
  if (lang === "en") html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  const target = path.join(dist, at("/subscribe/confirm/", lang), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

/**
 * The Digistore24 sales page for the book: the book page with its buy button
 * pointed at the Digistore24 order form, so affiliate sales are credited. It
 * must answer 200, but it duplicates the shop page, so it stays out of the
 * sitemap and says noindex.
 * صفحة بيع Digistore24: تُخدم بنجاح، لكنها خارج خريطة الموقع ومحجوبة عن الفهرسة.
 */
for (const lang of LANGS) {
  const title = lang === "en" ? "The Edible Codex | 395 Recipes" : "ذا إديبل كودكس | ٣٩٥ وصفة";
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(
      "</head>",
      `  <meta name="robots" content="noindex" />\n` +
        // Digistore24 promocode: carries the affiliate id from the affiliate's
        // link to the order form, so the sale is credited to them.
        // كود Digistore24: ينقل رقم المسوّق إلى صفحة الدفع لتُحسب له العمولة.
        `  <script src="https://www.digistore24-scripts.com/service/digistore.js"></script>\n` +
        `  <script>digistorePromocode({ "product_id": 749266, "adjust_domain": true });</script>\n` +
        `  </head>`,
    );
  // Digistore24's review asked for its trusted badge to be removed.
  // طلبت مراجعة Digistore24 إزالة شارتها من صفحة البيع.
  if (lang === "en") html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
  const target = path.join(dist, at("/codex/", lang), "index.html");
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

/**
 * The pages the Digistore24 sales page links to: its thank-you page and bare
 * copies of the privacy and terms pages, all without the site's navigation so
 * no link leads to another checkout. They must answer 200 and stay noindex.
 * صفحات تابعة لصفحة البيع: الشكر والخصوصية والشروط، بلا قائمة الموقع ومحجوبة عن الفهرسة.
 */
for (const lang of LANGS) {
  for (const sub of ["thanks", "privacy", "terms", "legal"]) {
    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, "<title>The Edible Codex</title>")
      .replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`);
    if (lang === "en") html = html.replace('<html lang="ar" dir="rtl">', '<html lang="en" dir="ltr">');
    const target = path.join(dist, at(`/codex/${sub}/`, lang), "index.html");
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, html);
  }
}

/**
 * Addresses Google may still hold from earlier versions of the site: the
 * /product/<slug> shape the shop first used, and four products that were
 * retired. Without a page behind them they surface as "Not found (404)" in
 * Search Console. Each gets a stub that sends the visitor — and Google,
 * which reads an immediate meta refresh as a permanent redirect — to the
 * page that replaced it. The free Five Sauces guide was retired into the
 * book, which holds all five sauces, so its page leads there.
 * عناوين قديمة قد يعرفها جوجل؛ لكل منها صفحة تحوّل فوراً إلى بديلها حتى لا
 * تظهر خطأ 404 في Search Console.
 */
const RETIRED = ["chefs-table-bundle", "meat-and-fire", "signature-plating-masterclass", "the-sauce-lab"];
const moved = new Map([
  ...products.map((p) => [`/product/${p.slug}`, `/shop/${p.slug}`]),
  ...RETIRED.flatMap((slug) => [[`/product/${slug}`, "/shop"], [`/shop/${slug}`, "/shop"]]),
  ...["/product/the-five-sauces", "/shop/the-five-sauces"].map((from) => [from, "/shop/the-edible-codex"]),
  ["/en/shop/the-five-sauces", "/en/shop/the-edible-codex"],
  ["/index", "/"],
]);
for (const [from, to] of moved) {
  const target = pageUrl({ path: to });
  const stub =
    `<!doctype html>\n<html lang="ar"><head><meta charset="utf-8" />\n` +
    `<title>${escape(pageTitle(routes.find((r) => r.path === to.replace(/^\/en(?=\/)/, ""))))}</title>\n` +
    `<link rel="canonical" href="${target}" />\n` +
    `<meta http-equiv="refresh" content="0; url=${target}" />\n` +
    `</head><body><a href="${target}">${target}</a></body></html>\n`;
  fs.mkdirSync(path.join(dist, from), { recursive: true });
  fs.writeFileSync(path.join(dist, from, "index.html"), stub);
}

/**
 * llms-full.txt: every free recipe and guide written out in plain English,
 * so an AI assistant can read the whole library in one fetch and cite the
 * right page. llms.txt stays the short index that points here. Built from
 * the same data as the pages, so it never drifts from them.
 * ملف llms-full.txt: كل الوصفات والأدلة المجانية بنص واحد يقرؤه الذكاء الاصطناعي.
 */
{
  const en = (p) => `${origin}${at(p, "en")}`;
  const ar = (p) => `${origin}${at(p, "ar")}`;
  const book = products.find((p) => p.slug === "the-edible-codex");
  const lines = [
    "# The Edible Codex — full text",
    "",
    "> A recipe book PDF, in English and Arabic, by Chef Ahmet Salameh: 395 recipes over 440 pages (261 chef recipes, 100 viral dishes and 34 from the kitchen videos) plus 27 pages of kitchen science. This file holds the complete text of every free recipe and cooking guide published on ediblecodex.com, in English. Each recipe links to its English page and its Arabic twin.",
    "",
    "## The book",
    "",
    `- [${book.title.en}](${en("/shop/the-edible-codex/")}): $${book.price}, instant digital download (PDF).`,
    `- ${withBonus(book, "en")}`,
    ...products
      .filter((p) => p.price > 0 && p.slug !== book.slug && !ended(p))
      .map((p) => `- [${p.title.en}](${en(`/shop/${p.slug}/`)}): $${p.price}, instant digital download (PDF). ${p.description.en}`),
    "",
    "## Free recipes",
    "",
  ];
  for (const recipe of recipes) {
    const seo = recipeSeo[recipe.slug];
    const tip = typeof recipe.tip === "string" ? recipe.tip : recipe.tip?.en;
    lines.push(
      `### ${recipe.title.en}`,
      "",
      seo?.description.en ?? recipe.subtitle.en,
      "",
      `- English: ${en(`/recipes/${recipe.slug}/`)}`,
      `- Arabic: ${ar(`/recipes/${recipe.slug}/`)}`,
      `- Time: ${recipe.time} · Serves: ${recipe.serves} · Tags: ${recipe.tags.join(", ")}`,
      "",
      "Ingredients:",
      ...recipe.ingredients.map((item) => `- ${item}`),
      "",
      "Method:",
      ...recipe.steps.map((step, i) => `${i + 1}. ${step}`),
      ...(tip ? ["", `Chef's note: ${tip}`] : []),
      "",
    );
  }
  lines.push("## Cooking guides", "");
  for (const guide of guides) {
    lines.push(
      `### ${guide.title.en}`,
      "",
      guide.description.en,
      "",
      `- English: ${en(`/guides/${guide.slug}/`)}`,
      `- Arabic: ${ar(`/guides/${guide.slug}/`)}`,
      "",
      ...guide.intro.map((paragraph) => paragraph.en),
      "",
      "Recipes in this guide:",
      ...guide.picks.map((pick) => {
        const name = recipes.find((r) => r.slug === pick.recipe)?.title.en ?? pick.recipe;
        return `- ${name}: ${pick.why.en} (${en(`/recipes/${pick.recipe}/`)})`;
      }),
      "",
      ...guide.faq.flatMap((item) => [`Q: ${item.q.en}`, `A: ${item.a.en}`, ""]),
    );
  }
  fs.writeFileSync(path.join(dist, "llms-full.txt"), `${lines.join("\n").trim()}\n`);
  // llms.txt names each offer only while it is on: the launch bonus, and a
  // product whose end has passed. كل عرض يُذكر طوال مدته فقط.
  const gone = [
    ...(bonus ? [] : ["free with the book until"]),
    ...products.filter(ended).map((p) => `/shop/${p.slug}/`),
  ];
  if (gone.length) {
    const index = path.join(dist, "llms.txt");
    fs.writeFileSync(index, fs.readFileSync(index, "utf8").split("\n").filter((line) => !gone.some((mark) => line.includes(mark))).join("\n"));
  }
}

/**
 * rss.xml: the free recipes as a feed, for feed readers and the search and
 * AI tools that discover new pages through one.
 * خلاصة RSS للوصفات المجانية.
 */
{
  const xml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const items = recipes.map((recipe) => {
    const link = `${origin}${at(`/recipes/${recipe.slug}/`, "en")}`;
    const seo = recipeSeo[recipe.slug];
    return [
      "    <item>",
      `      <title>${xml(seo?.title.en ?? recipe.title.en)}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <description>${xml(seo?.description.en ?? recipe.subtitle.en)}</description>`,
      "    </item>",
    ].join("\n");
  });
  const feed = [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0">`,
    "  <channel>",
    "    <title>The Edible Codex — Free Recipes</title>",
    `    <link>${origin}${at("/recipes/", "en")}</link>`,
    "    <description>Free recipes from The Edible Codex by Chef Ahmet Salameh, with exact measurements and step-by-step methods.</description>",
    "    <language>en</language>",
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    ...items,
    "  </channel>",
    "</rss>",
  ];
  fs.writeFileSync(path.join(dist, "rss.xml"), `${feed.join("\n")}\n`);
}

// Kept for any address not in the list — a mistyped URL still lands in the app.
fs.writeFileSync(path.join(dist, "404.html"), template);

console.log(`prerender: ${written} routes written under dist/, ${moved.size} old addresses redirected`);
