import type { Localized } from "@/i18n/LanguageContext";
import { bookPages, brandImages } from "./site";
import { BUNDLE_ENDS, falafel, offerOpen } from "./offer";

const base = import.meta.env.BASE_URL;
/** Falafel VIP's images (jpg, each with a webp twin). */
const falafelImg = (name: string) => `${base}brand/falafel/${name}.jpg`;

/** Each book's own price; the bundle's struck-through price is the two added up. */
const CODEX_PRICE = 14.99;
const FALAFEL_PRICE = 19.99;

/**
 * Falafel VIP comes with the book until the offer ends (./offer): its line
 * on the list of what is included and its question lead while it lasts.
 * كتاب فلافل VIP هدية حتى نهاية العرض: يظهر في المميزات والأسئلة طوال العرض.
 */
const bonus = offerOpen();

export type Product = {
  id: number;
  slug: string;
  title: Localized;
  subtitle: Localized;
  description: Localized;
  features: Localized[];
  /**
   * What Google shows for this page, written around the words people type
   * («كتاب طبخ PDF», «كتاب وصفات», "cookbook PDF"). The product page uses
   * this title as its headline too. Mirrored in scripts/routes.mjs.
   * عنوان ووصف نتيجة البحث بكلمات البحث الأقوى، وهو نفسه عنوان صفحة المنتج.
   */
  seo?: { title: Localized; description: Localized };
  image: string;
  gallery: string[];
  price: number;
  compareAt?: number;
  badge?: "bestseller" | "new" | "free" | "bestvalue";
  featured?: boolean;
  /** The offer the shop leads with: its card is ringed in gold. */
  highlight?: boolean;
  /**
   * A bundle: the slugs of the products it holds. Their pages point to it,
   * and its card shows what it saves on buying them one by one.
   * الباقة: المنتجات التي تضمّها.
   */
  includes?: string[];
  /**
   * On sale only until this moment (ISO time), with a countdown to it; after
   * it the product leaves the shop and its page says the offer has ended.
   * يُباع حتى هذه اللحظة فقط، مع عدّاد إليها.
   */
  until?: string;
  /** The format row of the spec list, when it differs from the cookbook's. */
  format?: Localized;
  /** The page carries the cookbook's long guide (src/data/book-guide.ts). */
  guide?: boolean;
  /** The launch offer's bonus (./offer) came with this product. */
  offerBonus?: boolean;
  /** CSS object-position for the cover crop — keeps the dish in frame. */
  focus?: string;
  /**
   * رابط هذا المنتج على Whop — ضعه هنا وسيفتح زر الشراء صفحة الدفع مباشرة.
   * This product's Whop checkout link. Falls back to site.checkout.url.
   */
  checkoutUrl?: string;
  /**
   * Whop plan id — lets the checkout open inside our own page instead of
   * sending the buyer to another domain.
   * معرّف الخطة في Whop — يجعل الدفع يفتح داخل صفحتنا بدل الانتقال لموقع آخر.
   */
  planId?: string;
  /**
   * Where a buyer opens what they bought, on Whop — the button on the page
   * they land on after paying, and the same link the order emails carry.
   * صفحة المنتج على Whop التي يفتح منها المشتري ما اشتراه.
   */
  accessUrl?: string;
  /** Digistore24 order form, used on the affiliate sales page (/codex). */
  digistoreUrl?: string;
  /**
   * Bought on the site, the PDFs download straight from ediblecodex.com
   * (Arabic and English) — the thank-you page shows the buttons. Whop only
   * takes the payment. See webhook/src/downloads.ts.
   * يُحمَّل الكتاب من الموقع مباشرة بعد الدفع؛ Whop للدفع فقط.
   */
  directDownload?: boolean;
};

/**
 * المنتجات · The products
 * عدّل الأسعار والنصوص وروابط Whop من هنا فقط.
 */
export const products: Product[] = [
  {
    id: 1,
    slug: "the-edible-codex",
    // The words people search for ("cookbook PDF"), on every card, cart and
    // link, the same as the search title below.
    // كلمات البحث نفسها في كل مكان يظهر فيه اسم الكتاب.
    title: { ar: "كتاب طبخ PDF: ٣٩٥ وصفة مصوّرة بالعربي والإنجليزي", en: "Cookbook PDF: 395 Photographed Recipes, Arabic & International" },
    subtitle: { ar: "٣٩٥ وصفة مصوّرة، و٢٧ صفحة من علم المطبخ تكشف لماذا ينجح الطبق — وينتهي سؤال «شو نطبخ اليوم؟»", en: "395 photographed recipes, plus 27 pages of kitchen science on why a dish works — and no more \"what's for dinner?\"" },
    description: {
      ar: "افتح الكتاب، اختر صورة تشتهيها، وبعد ساعة يكون الطبق نفسه على سفرتك. ٢٦١ وصفة من المطبخ المحترف — مقبلات، خبز، سلطات، أطباق رئيسية، باستا وحلويات — ومعها ١٠٠ من أشهر وصفات الإنترنت هدية، و٣٤ طبقاً جديداً من فيديوهات المطبخ. مقادير دقيقة، خطوات مرقّمة، وملاحظة شيف تنبّهك للخطأ الذي يفسد الطبق قبل أن تقع فيه. كل وصفة على صفحة واحدة بصورتها، فتطبخ من جوالك دون تقليب، وتسمع من ضيوفك: «من وين هالوصفة؟». وفي آخر الكتاب ٢٧ صفحة من علم المطبخ تعلّمك ما لا تقوله الوصفات: متى تملّح اللحم (قبل المقلاة مباشرة أو قبلها بـ٤٠ دقيقة، لا بعشر دقائق)، وكيف تقرمش البطاطا برشّة بيكربونات في ماء السلق، وسرّ الحمّص الناعم كالحرير، وكيف تنقذ مايونيز أو ثومية انفصلت، ولماذا لا يُسقى القطر الحار على كنافة حارّة. وللمطبخ الحلال: لماذا لا «يتبخّر» الكحول بالطبخ، وما الذي تخفيه كلمة «منفحة» على علبة الجبنة. وإن لم يعجبك، تستردّ مالك كاملاً خلال ٣٠ يوماً.",
      en: "Open the book, pick a photo that makes you hungry, and an hour later that same dish is on your table. 261 recipes from a professional kitchen — starters, breads, salads, mains, pasta and desserts — plus 100 of the internet's most-cooked dishes as a gift, and 34 new dishes from the kitchen videos. Exact measurements, numbered steps, and a chef's note that warns you about the mistake that ruins a dish before you make it. Every recipe sits on one page with its own photograph, so you cook straight from your phone without flipping, and your guests ask where the recipe came from. At the back, 27 pages of kitchen science teach what recipes leave out: when to salt meat (right before the pan or 40 minutes ahead, never ten), how a pinch of baking soda in the boiling water makes potatoes crunch, the secret of silky hummus, how to rescue a split mayonnaise or toum, and why hot syrup never goes on hot kunafa. And for the halal kitchen: why alcohol does not “cook off”, and what the word “rennet” hides on a cheese label. And if it isn't for you, you get every cent back within 30 days.",
    },
    seo: {
      title: { ar: "كتاب طبخ PDF: ٣٩٥ وصفة مصوّرة بالعربي والإنجليزي", en: "Cookbook PDF: 395 Photographed Recipes, Arabic & International" },
      description: {
        ar: "كتاب طبخ بصيغة PDF من الشيف أحمد سلامة: ٣٩٥ وصفة مصوّرة خطوة بخطوة و٢٧ صفحة من علم المطبخ، بنسختين عربية وإنجليزية. تحميل فوري واسترداد خلال ٣٠ يوماً.",
        en: "A cookbook PDF by Chef Ahmet Salameh: 395 photographed recipes, Arabic classics to world favourites, plus kitchen science. Arabic & English, instant download.",
      },
    },
    features: [
      ...(bonus ? [falafel.feature] : []),
      { ar: "من الفطور إلى الحلو: مقبلات، خبز، سلطات، أطباق رئيسية، باستا وحلويات", en: "Breakfast to dessert: starters, breads, salads, mains, pasta and sweets" },
      { ar: "٢٧ صفحة من علم المطبخ: لماذا تنجح الوصفة، والخرافات التي تفسدها", en: "27 pages of kitchen science: why recipes work, and the myths that ruin them" },
      { ar: "صورة خاصة لكل وصفة — ٣٩٥ صورة، لا تتكرّر", en: "Its own photograph for every recipe — 395, none repeated" },
      { ar: "كل وصفة كاملة على صفحة واحدة", en: "Every recipe complete on one page" },
      { ar: "ملاحظة الشيف مع كل وصفة", en: "A chef's note with every recipe" },
      { ar: "ملف رقمي يُقرأ على الجوال واللوح والحاسوب", en: "A digital file that reads on phone, tablet and desktop" },
      { ar: "تحميل فوري بعد الدفع، احفظه على جهازك", en: "Instant download after payment, yours to save on your device" },
    ],
    image: bookPages.cover,
    gallery: [
      bookPages.cover,
      bookPages.onScreen,
      bookPages.recipeMain,
      bookPages.contents,
      bookPages.recipeSide,
      bookPages.frontispiece,
    ],
    price: CODEX_PRICE,
    compareAt: 29.99,
    badge: "bestseller",
    featured: true,
    checkoutUrl: "https://whop.com/c/the-edible-codex-cookbook/codex",
    planId: "plan_em9IY2N3WR5Je",
    accessUrl: "https://whop.com/the-edible-codex-cookbook",
    directDownload: true,
    digistoreUrl: "https://www.checkout-ds24.com/product/749266",
    guide: true,
    offerBonus: true,
  },
  {
    id: 2,
    slug: "the-edible-codex-falafel-vip",
    title: { ar: "الكتابين معاً: ذا إديبل كودكس + فلافل VIP", en: "Both Books: The Edible Codex + Falafel VIP" },
    subtitle: { ar: "كتاب الطبخ الكامل بـ٣٩٥ وصفة مصوّرة، ومعه ٢٨ وصفة فلافل صحية بالفرن: كتابا PDF بأقل من سعرهما منفصلين.", en: "The full 395-recipe cookbook with 28 healthy baked falafel recipes: two PDF books for less than buying them one by one." },
    description: {
      ar: "الكتابان في طلب واحد. ذا إديبل كودكس: ٣٩٥ وصفة مصوّرة من الفطور إلى الحلو، كل وصفة على صفحة واحدة بصورتها وملاحظة الشيف، و٢٧ صفحة من علم المطبخ تشرح لماذا ينجح الطبق. ومعه فلافل VIP: ٢٨ وصفة فلافل صحية بالفرن بأشكال لم يصنعها أحد، قوارب وكاسات وتارت وتاكو وصحون تؤكل، كل حصة ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكثر. الكتابان بالعربية والإنجليزية، يُحمَّلان فوراً بعد الدفع، وإن لم يعجباك تستردّ مالك كاملاً خلال ٣٠ يوماً.",
      en: "Both books in one order. The Edible Codex: 395 photographed recipes from breakfast to dessert, every recipe on one page with its own photograph and a chef's note, plus 27 pages of kitchen science on why a dish works. With it, Falafel VIP: 28 healthy baked falafel recipes in shapes nobody has made, boats, cups, tarts, tacos and edible bowls, every serving 600 kcal or less with 25 g protein or more. Both in Arabic and English, both download the moment you pay, and if they aren't for you, you get every cent back within 30 days.",
    },
    seo: {
      title: { ar: "كتاب طبخ PDF + وصفات فلافل صحية: ٣٩٥ وصفة و٢٨ فلافل VIP", en: "Cookbook PDF + Healthy Falafel Recipes: 395 Recipes & 28 Falafel VIP" },
      description: {
        ar: "كتابا PDF من الشيف أحمد سلامة في طلب واحد: ذا إديبل كودكس بـ٣٩٥ وصفة مصوّرة، وفلافل VIP بـ٢٨ وصفة فلافل صحية بالفرن. عربي وإنجليزي، تحميل فوري.",
        en: "Two PDF books by Chef Ahmet Salameh in one order: The Edible Codex with 395 photographed recipes, and Falafel VIP with 28 healthy baked falafel recipes. Arabic & English, instant download.",
      },
    },
    features: [
      { ar: "ذا إديبل كودكس: ٣٩٥ وصفة، لكل وصفة صورتها الخاصة", en: "The Edible Codex: 395 recipes, each with its own photograph" },
      { ar: "٢٧ صفحة من علم المطبخ: لماذا تنجح الوصفة", en: "27 pages of kitchen science: why recipes work" },
      { ar: "فلافل VIP: ٢٨ وصفة فلافل صحية بالفرن، لا وصفة مقلية واحدة", en: "Falafel VIP: 28 healthy baked falafel recipes, not one fried" },
      { ar: "كل حصة فلافل ٦٠٠ سعرة أو أقل، و٢٥ غ بروتين أو أكثر", en: "Every falafel serving 600 kcal or less, with 25 g protein or more" },
      { ar: "الكتابان بالعربية والإنجليزية، يُقرآن على الجوال والحاسوب", en: "Both books in Arabic and English, on phone or desktop" },
      { ar: "تحميل فوري للكتابين بعد الدفع", en: "Both books download instantly after payment" },
    ],
    image: falafelImg("bundle"),
    gallery: [
      falafelImg("bundle"),
      bookPages.cover,
      falafelImg("product"),
      bookPages.recipeMain,
      falafelImg("shrimp-falafel-boats"),
      bookPages.onScreen,
    ],
    price: 24.99,
    compareAt: Math.round((CODEX_PRICE + FALAFEL_PRICE) * 100) / 100,
    badge: "bestvalue",
    highlight: true,
    until: BUNDLE_ENDS,
    includes: ["the-edible-codex", "falafel-vip"],
    format: { ar: "PDF · كتابان، كلٌّ بالعربية والإنجليزية", en: "PDF · two books, each in Arabic and English" },
    checkoutUrl: "https://whop.com/checkout/plan_xyiZjIGhtpcMN",
    planId: "plan_xyiZjIGhtpcMN",
    directDownload: true,
  },
  {
    id: 3,
    slug: "falafel-vip",
    title: { ar: "فلافل VIP: ٢٨ وصفة فلافل صحية بالفرن", en: "Falafel VIP: 28 Healthy Baked Falafel Recipes" },
    subtitle: { ar: "قوارب، كاسات، تارت، تاكو، وصحون تؤكل: كلها بالفرن، وكل حصة ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكثر.", en: "Boats, cups, tarts, tacos and edible bowls: all baked, every serving 600 kcal or less with 25 g protein or more." },
    description: {
      ar: "الفلافل التي تعرفها، بأشكال لم يصنعها أحد: قوارب فلافل بالجمبري، كاسات فلافل بسلطة سيزر الدجاج، تارت بالطاووق، مربعات سوشي بالسلمون، وصحن فلافل يؤكل مع بوكي التونة. ٢٨ وصفة كلها بالفرن، لا وصفة مقلية واحدة، وكل حصة ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكثر، والسعرات والبروتين مطبوعة مع كل وصفة. كتاب PDF بالعربية والإنجليزية من الشيف أحمد سلامة، يُحمَّل فوراً بعد الدفع، وإن لم يعجبك تستردّ مالك كاملاً خلال ٣٠ يوماً.",
      en: "The falafel you know, in shapes nobody has made: shrimp falafel boats, falafel cups with chicken Caesar, shish tawook tarts, salmon sushi squares and an edible falafel bowl with tuna poke. 28 recipes, all baked, not one fried, every serving 600 kcal or less with 25 g protein or more, with the calories and protein printed on every recipe. A PDF in Arabic and English by Chef Ahmet Salameh that downloads the moment you pay, and if it isn't for you, you get every cent back within 30 days.",
    },
    seo: {
      title: { ar: "وصفات فلافل صحية PDF: ٢٨ وصفة فلافل بالفرن · فلافل VIP", en: "Healthy Falafel Recipes PDF: 28 Baked Falafel Recipes · Falafel VIP" },
      description: {
        ar: "كتاب فلافل VIP بصيغة PDF من الشيف أحمد سلامة: ٢٨ وصفة فلافل صحية بالفرن بأشكال جديدة، كل حصة ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكثر. عربي وإنجليزي، تحميل فوري.",
        en: "Falafel VIP, a PDF by Chef Ahmet Salameh: 28 healthy baked falafel recipes in new shapes, each serving 600 kcal or less with 25 g protein or more. Arabic & English, instant download.",
      },
    },
    features: [
      { ar: "٢٨ وصفة فلافل، كلها بالفرن، لا وصفة مقلية واحدة", en: "28 falafel recipes, all baked, not one fried" },
      { ar: "كل حصة ٦٠٠ سعرة أو أقل، و٢٥ غ بروتين أو أكثر", en: "600 kcal or less and 25 g protein or more per serving" },
      { ar: "قوارب بالجمبري، تارت بالطاووق، سوشي بالسلمون، وصحون تؤكل", en: "Shrimp boats, shish tawook tarts, salmon sushi squares and edible bowls" },
      { ar: "السعرات والبروتين مطبوعة مع كل وصفة", en: "Calories and protein printed on every recipe" },
      { ar: "بالعربية والإنجليزية، يُقرأ على الجوال والحاسوب", en: "Arabic and English, on phone or desktop" },
      { ar: "تحميل فوري بعد الدفع، احفظه على جهازك", en: "Instant download after payment, yours to save on your device" },
    ],
    image: falafelImg("product"),
    gallery: [
      falafelImg("product"),
      falafelImg("shrimp-falafel-boats"),
      falafelImg("falafel-cups-chicken-caesar"),
      falafelImg("falafel-bowl-tuna-poke"),
      falafelImg("zucchini-boats-shrimp-falafel-crust"),
    ],
    price: FALAFEL_PRICE,
    badge: "new",
    format: { ar: "PDF · بالعربية والإنجليزية", en: "PDF · Arabic and English" },
    checkoutUrl: "https://whop.com/checkout/plan_Vq8HAfkfsg2xZ",
    planId: "plan_Vq8HAfkfsg2xZ",
    directDownload: true,
  },
];

/** Whether a product is still on sale at `now` (always, without an end). */
export const onSale = (product: Product, now = Date.now()) => !product.until || now < Date.parse(product.until);

/** The bundle that holds this product, if one does. */
export const bundleFor = (slug?: string) => products.find((p) => slug && p.includes?.includes(slug));

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug);


export const faqs: { q: Localized; a: Localized }[] = [
  ...(bonus ? [falafel.faq] : []),
  {
    q: { ar: "كيف أستلم الكتاب بعد الشراء؟", en: "How do I receive the book after buying?" },
    a: {
      ar: "الدفع يتم عبر Whop، وفور إتمامه يصلك رابط التحميل مباشرة على بريدك. احفظ الملف على جهازك بعد التحميل.",
      en: "Payment goes through Whop, and the download link reaches your email the moment it completes. Save the file to your device once it downloads.",
    },
  },
  {
    q: { ar: "هل الكتاب بالعربية أم الإنجليزية؟", en: "Is the book in Arabic or English?" },
    a: {
      ar: "يأتي بالنسختين العربية والإنجليزية في شراء واحد، دون رسوم إضافية.",
      en: "It ships with both the Arabic and the English version in one purchase, at no extra cost.",
    },
  },
  {
    q: { ar: "هل أحتاج معدات مطبخ احترافية؟", en: "Do I need professional kitchen equipment?" },
    a: {
      ar: "لا. كل الوصفات صُمِّمت لمطبخ منزلي عادي: مقلاة، فرن، وخلاط. المعدات الاختيارية مذكورة بوضوح مع بدائل منزلية لكل منها.",
      en: "No. Every recipe is designed for an ordinary home kitchen: a pan, an oven and a blender. Optional equipment is clearly marked with a home substitute for each.",
    },
  },
  {
    q: { ar: "ما سياسة الاسترداد؟", en: "What is the refund policy?" },
    a: {
      ar: "إذا لم يعجبك الإصدار خلال ٣٠ يوماً من الشراء، راسلنا وسنعيد المبلغ كاملاً دون أسئلة.",
      en: "If the edition isn't for you within 30 days of purchase, write to us and we refund in full, no questions asked.",
    },
  },
  {
    q: { ar: "هل يعمل على الجوال والآيباد؟", en: "Does it work on phone and tablet?" },
    a: {
      ar: "نعم. الملف مُحسَّن للقراءة على الجوال واللوح والحاسوب، ويمكن طباعته أيضاً إن فضّلت النسخة الورقية.",
      en: "Yes. The file is optimised for phone, tablet and desktop, and prints cleanly if you prefer paper.",
    },
  },
  {
    q: { ar: "هل يمكنني استخدام الوصفات في مطعمي؟", en: "Can I use the recipes in my restaurant?" },
    a: {
      ar: "الاستخدام التجاري متاح عبر ترخيص خاص — راسلنا وسنرسل لك التفاصيل خلال يوم عمل.",
      en: "Commercial use is available under a separate licence — write to us and we'll send the details within one business day.",
    },
  },
];
