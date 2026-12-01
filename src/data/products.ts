import type { Localized } from "@/i18n/LanguageContext";
import { bookPages, brandImages } from "./site";

export type Product = {
  id: number;
  slug: string;
  title: Localized;
  subtitle: Localized;
  description: Localized;
  features: Localized[];
  image: string;
  gallery: string[];
  price: number;
  compareAt?: number;
  badge?: "bestseller" | "new" | "free";
  featured?: boolean;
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
  /**
   * The buyers' own star ratings on Whop, copied by hand from the product's
   * Whop page; tapping it scrolls to the reviews written on the site. Shown on the page only — never in the
   * structured data, since Google refuses ratings gathered on another site.
   * Update both numbers when a new rating arrives on Whop.
   * تقييمات المشترين الحقيقية على Whop. تُعرض في الصفحة فقط، لا في بيانات جوجل.
   */
  whopRating?: { average: number; count: number };
};

/**
 * المنتجان · The two products
 * عدّل الأسعار والنصوص وروابط Whop من هنا فقط.
 */
export const products: Product[] = [
  {
    id: 1,
    slug: "the-edible-codex",
    title: { ar: "كتاب الطبخ الذي يجعلك تطبخ كالمطاعم: ٣٩٥ وصفة", en: "The Cookbook That Has You Cooking Like a Chef: 395 Recipes" },
    subtitle: { ar: "٣٩٥ وصفة مصوّرة، و٢٧ صفحة من علم المطبخ تكشف لماذا ينجح الطبق — وينتهي سؤال «شو نطبخ اليوم؟»", en: "395 photographed recipes, plus 27 pages of kitchen science on why a dish works — and no more \"what's for dinner?\"" },
    description: {
      ar: "افتح الكتاب، اختر صورة تشتهيها، وبعد ساعة يكون الطبق نفسه على سفرتك. ٢٦١ وصفة من المطبخ المحترف — مقبلات، خبز، سلطات، أطباق رئيسية، باستا وحلويات — ومعها ١٠٠ من أشهر وصفات الإنترنت هدية، و٣٤ طبقاً جديداً من فيديوهات المطبخ. مقادير دقيقة، خطوات مرقّمة، وملاحظة شيف تنبّهك للخطأ الذي يفسد الطبق قبل أن تقع فيه. كل وصفة على صفحة واحدة بصورتها، فتطبخ من جوالك دون تقليب، وتسمع من ضيوفك: «من وين هالوصفة؟». وفي آخر الكتاب ٢٧ صفحة من علم المطبخ تعلّمك ما لا تقوله الوصفات: متى تملّح اللحم (قبل المقلاة مباشرة أو قبلها بـ٤٠ دقيقة، لا بعشر دقائق)، وكيف تقرمش البطاطا برشّة بيكربونات في ماء السلق، وسرّ الحمّص الناعم كالحرير، وكيف تنقذ مايونيز أو ثومية انفصلت، ولماذا لا يُسقى القطر الحار على كنافة حارّة. وللمطبخ الحلال: لماذا لا «يتبخّر» الكحول بالطبخ، وما الذي تخفيه كلمة «منفحة» على علبة الجبنة. وإن لم يعجبك، تستردّ مالك كاملاً خلال ٣٠ يوماً.",
      en: "Open the book, pick a photo that makes you hungry, and an hour later that same dish is on your table. 261 recipes from a professional kitchen — starters, breads, salads, mains, pasta and desserts — plus 100 of the internet's most-cooked dishes as a gift, and 34 new dishes from the kitchen videos. Exact measurements, numbered steps, and a chef's note that warns you about the mistake that ruins a dish before you make it. Every recipe sits on one page with its own photograph, so you cook straight from your phone without flipping, and your guests ask where the recipe came from. At the back, 27 pages of kitchen science teach what recipes leave out: when to salt meat (right before the pan or 40 minutes ahead, never ten), how a pinch of baking soda in the boiling water makes potatoes crunch, the secret of silky hummus, how to rescue a split mayonnaise or toum, and why hot syrup never goes on hot kunafa. And for the halal kitchen: why alcohol does not “cook off”, and what the word “rennet” hides on a cheese label. And if it isn't for you, you get every cent back within 30 days.",
    },
    features: [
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
    price: 14.99,
    compareAt: 29.99,
    badge: "bestseller",
    featured: true,
    checkoutUrl: "https://whop.com/c/the-edible-codex-cookbook/codex",
    planId: "plan_em9IY2N3WR5Je",
    accessUrl: "https://whop.com/the-edible-codex-cookbook",
    directDownload: true,
    // As shown on Whop, 1 December 2026: two buyers, both five stars.
    whopRating: { average: 5, count: 2 },
    digistoreUrl: "https://www.checkout-ds24.com/product/749266",
  },
  {
    id: 2,
    slug: "the-five-sauces",
    title: { ar: "الصلصات الخمس", en: "The Five Signature Sauces" },
    subtitle: { ar: "خمس صلصات ملوّنة — السرّ خلف كل طبق، مجاناً", en: "Five colour sauces — the secret behind every plate, free" },
    description: {
      ar: "الصلصة هي الفرق بين طبق جيّد وطبق يُذكر. خمس صلصات — البنجر، الكركم، الأعشاب، الفلفل المشوي، والبلسمك المركّز — بنِسَب مضبوطة بالجرام، وخطوات مصوّرة، وطرق حفظ ومدد صلاحية واضحة. نفس الصلصات التي تراها في صور الأطباق.",
      en: "Sauce is the difference between a good plate and a memorable one. Five sauces — beetroot, turmeric, herb, roasted pepper and reduced balsamic — with exact ratios in grams, photographed steps, storage methods and honest shelf lives. The same sauces you see on the plates.",
    },
    features: [
      { ar: "خمس صلصات بنِسَب دقيقة بالجرام", en: "Five sauces with exact ratios in grams" },
      { ar: "خطوات مصوّرة لكل صلصة", en: "Photographed steps for each sauce" },
      { ar: "طريقة الرسم والتوزيع على الطبق", en: "How to draw and place them on the plate" },
      { ar: "طرق الحفظ ومدد الصلاحية", en: "Storage methods and shelf lives" },
    ],
    image: brandImages.chefShrimp,
    gallery: [brandImages.chefShrimp, brandImages.chefDuck, brandImages.chefBeef],
    /** مجاني · free — a price of 0 renders as "مجاناً" everywhere */
    price: 0,
    badge: "free",
    featured: true,
    focus: "center 75%",
    checkoutUrl: "https://whop.com/checkout/plan_yC2EH8kuwf8pi",
    planId: "plan_yC2EH8kuwf8pi",
    accessUrl: "https://whop.com/the-edible-codex-five-sauces",
  },
];

export const getProduct = (slug?: string) => products.find((p) => p.slug === slug);

/**
 * Real customer reviews only, shown on the home page — each one written by a
 * buyer, with their permission. Empty, the reviews section is not shown.
 * Never invent one: shoppers and the law treat a made-up review as a lie.
 * آراء عملاء حقيقيين فقط وبإذنهم. القائمة فارغة = القسم لا يظهر.
 */
export const testimonials: { name: Localized; role: Localized; quote: Localized; rating: number }[] = [];

export const faqs: { q: Localized; a: Localized }[] = [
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
