/**
 * The plans this webhook sends emails for, what each email says about the
 * product, and where each buyer goes to get their content. A payment for any
 * other plan is logged and left alone. The copy mirrors src/data/products.ts.
 * الخطط التي تُرسل لها الرسائل، ووصف كل منتج ورابط محتواه.
 */
import type { Edition } from "./downloads";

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
  /**
   * The files of `download` this plan sells. Left out, the cookbook's own
   * two, plus Falafel VIP for books paid before BONUS_ENDS (./downloads).
   * الملفات التي تبيعها هذه الخطة.
   */
  editions?: readonly Edition[];
  /** The site's shop page for this product, where it is reviewed. Defaults to `download`. */
  slug?: string;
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
  // Falafel VIP on its own. Its files are stored with the cookbook's, under
  // the same product, so only the list of editions sets it apart.
  plan_Vq8HAfkfsg2xZ: {
    name: { ar: "فلافل VIP", en: "Falafel VIP" },
    tagline: { ar: "٢٨ وصفة فلافل صحية بالفرن", en: "28 healthy baked falafel recipes" },
    description: {
      ar: "كتاب PDF من الشيف أحمد سلامة: ٢٨ وصفة فلافل صحية بالفرن بأشكال جديدة — قوارب، كاسات، تارت، تاكو، وصحون بتنأكل. كل حصة ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكثر، بالعربي والإنجليزي.",
      en: "A PDF by Chef Ahmet Salameh: 28 healthy baked falafel recipes in new shapes — boats, cups, tarts, tacos and edible bowls. Every serving 600 kcal or less with 25 g protein or more, in Arabic and English.",
    },
    features: [
      { ar: "كلها بالفرن، ولا وصفة مقلية", en: "All baked, not one recipe fried" },
      { ar: "كل حصة ٦٠٠ سعرة أو أقل، و٢٥ غ بروتين أو أكثر", en: "600 kcal or less and 25 g protein or more per serving" },
      { ar: "قوارب بالجمبري، تارت بالطاووق، سوشي بالسلمون، وصحون بتنأكل", en: "Shrimp boats, shish tawook tarts, salmon sushi squares and edible bowls" },
      { ar: "عربي وإنجليزي · PDF · تحميل فوري", en: "Arabic and English · PDF · instant download" },
    ],
    image: `${IMAGES}/falafel-vip.jpg`,
    price: { ar: "١٩٫٩٩ دولار", en: "$19.99" },
    url: "https://whop.com/the-edible-codex/",
    download: "the-edible-codex",
    editions: ["falafel-ar", "falafel-en"],
    slug: "falafel-vip",
  },
  // The cookbook and Falafel VIP together: all four files.
  plan_xyiZjIGhtpcMN: {
    name: { ar: "ذا إديبل كودكس + فلافل VIP", en: "The Edible Codex + Falafel VIP" },
    tagline: { ar: "كتابين PDF: ٣٩٥ وصفة + ٢٨ وصفة فلافل صحية", en: "Two PDF books: 395 recipes + 28 healthy falafel recipes" },
    description: {
      ar: "الكتابين مع بعض: ذا إديبل كودكس، ٣٩٥ وصفة مصوّرة و٢٧ صفحة من علم المطبخ، ومعه فلافل VIP، ٢٨ وصفة فلافل صحية بالفرن، كل حصة ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكثر. الاثنين بالعربي والإنجليزي.",
      en: "Both books together: The Edible Codex, 395 photographed recipes and 27 pages of kitchen science, with Falafel VIP, 28 healthy baked falafel recipes, every serving 600 kcal or less with 25 g protein or more. Both in Arabic and English.",
    },
    features: [
      { ar: "٣٩٥ وصفة، لكل وصفة صورتها الخاصة", en: "395 recipes, each with its own photograph" },
      { ar: "٢٧ صفحة من علم المطبخ: لماذا تنجح الوصفة", en: "27 pages of kitchen science: why recipes work" },
      { ar: "٢٨ وصفة فلافل صحية بالفرن، ولا وصفة مقلية", en: "28 healthy baked falafel recipes, not one fried" },
      { ar: "كل حصة فلافل ٦٠٠ سعرة أو أقل، و٢٥ غ بروتين أو أكثر", en: "Every falafel serving 600 kcal or less, 25 g protein or more" },
      { ar: "الكتابين بالعربي والإنجليزي · PDF", en: "Both books in Arabic and English · PDF" },
      { ar: "تحميل فوري بعد الدفع", en: "Instant download after payment" },
    ],
    image: `${IMAGES}/falafel-bundle.jpg`,
    price: { ar: "٢٤٫٩٩ دولار", en: "$24.99" },
    url: "https://whop.com/the-edible-codex/the-edible-codex-falafel-vip",
    download: "the-edible-codex",
    editions: ["ar", "en", "falafel-ar", "falafel-en"],
    slug: "the-edible-codex-falafel-vip",
  },
};
