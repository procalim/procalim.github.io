/**
 * The plans this webhook sends emails for, what each email says about the
 * product, and where each buyer goes to get their content. A payment for any
 * other plan is logged and left alone. The copy mirrors src/data/products.ts.
 * الخطط التي تُرسل لها الرسائل، ووصف كل منتج ورابط محتواه.
 */
export type Localized = { ar: string; en: string };

export type Product = {
  name: Localized;
  /** One line under the name. */
  tagline: Localized;
  description: Localized;
  features: Localized[];
  /** 1200×720 hero, served from the site (public/brand/email/). */
  image: string;
  /** What the buyer paid, as shown in the order summary. */
  price: Localized;
  url: string;
  /** A free plan, claimed without a payment — emailed on `membership.activated`. */
  free?: boolean;
  /**
   * The site product whose PDFs the buyer downloads from ediblecodex.com
   * (see ./downloads). Without it, the email sends the buyer to `url`.
   * المنتج الذي يُحمَّل من الموقع مباشرة بعد الدفع.
   */
  download?: string;
};

const IMAGES = "https://ediblecodex.com/brand/email";

export const PRODUCTS: Record<string, Product> = {
  plan_yC2EH8kuwf8pi: {
    name: { ar: "الصلصات الخمس", en: "The Five Signature Sauces" },
    tagline: { ar: "دليل مجاني من مطبخ الشيف أحمد سلامة", en: "A free guide from Chef Ahmet Salameh's kitchen" },
    description: {
      ar: "الصلصة هي الفرق بين طبق جيّد وطبق يُذكر. خمس صلصات — البنجر، الكركم، الأعشاب، الفلفل المشوي، والبلسمك المركّز — بنِسَب مضبوطة بالجرام، وخطوات مصوّرة. نفس الصلصات التي تراها في صور الأطباق.",
      en: "Sauce is the difference between a good plate and a memorable one. Five sauces — beetroot, turmeric, herb, roasted pepper and reduced balsamic — with exact ratios in grams and photographed steps. The same sauces you see on the plates.",
    },
    features: [
      { ar: "خمس صلصات بنِسَب دقيقة بالجرام", en: "Five sauces with exact ratios in grams" },
      { ar: "خطوات مصوّرة لكل صلصة", en: "Photographed steps for each sauce" },
      { ar: "طريقة الرسم والتوزيع على الطبق", en: "How to draw and place them on the plate" },
      { ar: "طرق الحفظ ومدد الصلاحية", en: "Storage methods and shelf lives" },
    ],
    image: `${IMAGES}/five-sauces.jpg`,
    price: { ar: "مجاناً", en: "Free" },
    url: "https://whop.com/the-edible-codex-five-sauces",
    free: true,
  },
  plan_em9IY2N3WR5Je: {
    name: { ar: "ذا إديبل كودكس", en: "The Edible Codex" },
    tagline: { ar: "٣٩٥ وصفة + ٢٧ صفحة من علم المطبخ", en: "395 recipes + 27 pages of kitchen science" },
    description: {
      ar: "المجلّد الرقمي الكامل: ٣٩٥ وصفة — ٢٦١ وصفة من المطبخ المحترف، و١٠٠ وصفة من الوصفات التي اجتاحت الإنترنت، و٣٤ طبقاً جديداً من فيديوهات المطبخ، ثم ٢٧ صفحة من علم المطبخ. كل وصفة على صفحة واحدة، بصورتها الخاصة، بالمقادير والخطوات وملاحظة الشيف.",
      en: "The complete digital volume: 395 recipes — 261 from a professional kitchen, 100 of the internet's most-cooked dishes and 34 new dishes from the kitchen videos, then 27 pages of kitchen science. Every recipe on a single page, with its own photograph, measurements, method and a chef's note.",
    },
    features: [
      { ar: "٣٩٥ وصفة، لكل وصفة صورتها الخاصة", en: "395 recipes, each with its own photograph" },
      { ar: "٢٧ صفحة من علم المطبخ: لماذا تنجح الوصفة", en: "27 pages of kitchen science: why recipes work" },
      { ar: "كل وصفة كاملة على صفحة واحدة", en: "Every recipe complete on one page" },
      { ar: "ملاحظة الشيف مع كل وصفة", en: "A chef's note with every recipe" },
      { ar: "يُقرأ على الجوال واللوح والحاسوب", en: "Reads on phone, tablet and desktop" },
      { ar: "تحميل فوري بعد الدفع", en: "Instant download after payment" },
    ],
    image: `${IMAGES}/cookbook.jpg`,
    price: { ar: "١٤٫٩٩ دولار", en: "$14.99" },
    url: "https://whop.com/the-edible-codex-cookbook",
    download: "the-edible-codex",
  },
};
