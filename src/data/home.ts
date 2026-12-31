import type { Localized } from "@/i18n/LanguageContext";

const base = import.meta.env.BASE_URL;

/**
 * The home page's own words, in the order a visitor meets them: the promise
 * over the chef's photograph, the two books, a week of dishes, the chef, the
 * last offer. Figures are the books' own or the owner's; the 29,000 shares
 * and the followers come from Instagram's own insights.
 *
 * As in falafel-pitch.ts, no ingredient, amount or step may be written here.
 *
 * نصوص الصفحة الرئيسية بترتيب ظهورها. ممنوع كتابة أي مقدار أو خطوة هنا.
 */
export const home = {
  hero: {
    image: `${base}brand/home/hero-chef-falafel.jpg`,
    alt: {
      ar: "الشيف أحمد سلامة وقدامه قوارب وتاكو وتارت وكورنيه فلافل من كتاب فلافل VIP",
      en: "Chef Ahmet Salameh behind falafel boats, tacos, tarts and cones from Falafel VIP",
    } satisfies Localized,
    /** The owner's approved line: most visitors arrive from a falafel reel. */
    hook: {
      ar: "شفتها على الإنستغرام؟ وصفتها بكتاب فلافل VIP",
      en: "Saw it on Instagram? The recipe is in Falafel VIP",
    } satisfies Localized,
    line1: { ar: "خلطة وحدة.", en: "One mix." } satisfies Localized,
    line2: { ar: "28 أكلة فلافل.", en: "28 falafel meals." } satisfies Localized,
    sub: {
      ar: "قوارب، تاكو، تارت وبيتزا. كلها من الفرن، وكل حصة فيها 30\u00a0غ بروتين أو أكتر.",
      en: "Boats, tacos, tarts and pizza. All baked, with 30\u00a0g of protein or more in every serving.",
    } satisfies Localized,
    buy: { ar: "اشتري فلافل VIP", en: "Get Falafel VIP" } satisfies Localized,
    more: { ar: "شوف الكتابين", en: "See both books" } satisfies Localized,
  },

  books: {
    title: { ar: "فلافل VIP", en: "Falafel VIP" } satisfies Localized,
    body: {
      ar: "الأكلة اللي كبرت عليها صارت غدا كامل: لحمة وجمبري ودجاج، والسعرات والبروتين مكتوبين على كل وصفة.",
      en: "The food you grew up on, turned into a full meal: beef, shrimp and chicken, with calories and protein printed on every recipe.",
    } satisfies Localized,
    figures: [
      { value: "28", label: { ar: "أكلة فلافل", en: "falafel meals" } },
      { value: "30+", label: { ar: "غرام بروتين بالحصة", en: "g protein a serving" } },
      { value: "0", label: { ar: "قلي بالزيت", en: "deep-frying" } },
    ] satisfies { value: string; label: Localized }[],
    ticks: [
      { ar: "تحميل فوري", en: "Instant download" },
      { ar: "عربي وإنجليزي", en: "Arabic and English" },
      { ar: "PDF على جوالك", en: "PDF on your phone" },
    ] satisfies Localized[],
    other: { ar: "وبدك كتاب لكل يوم؟", en: "Want a book for every day?" } satisfies Localized,
    codexName: { ar: "ذا إديبل كودكس", en: "The Edible Codex" } satisfies Localized,
    codexLine: {
      ar: "395 وصفة مصوّرة، من الفطور للحلو",
      en: "395 photographed recipes, breakfast to dessert",
    } satisfies Localized,
    codexMore: { ar: "افتح الكتاب من جوّا", en: "Open the book" } satisfies Localized,
  },

  /** The moving strip of proof. The readers' stars join it live. */
  proof: [
    { ar: "29,000 مشاركة لفيديو قوارب الفلافل", en: "29,000 shares on the falafel boats reel" },
    { ar: "16,000+ متابع على إنستغرام", en: "16,000+ Instagram followers" },
    { ar: "11 سنة بالمطبخ", en: "11 years in kitchens" },
    { ar: "395 وصفة مصوّرة", en: "395 photographed recipes" },
  ] satisfies Localized[],

  week: {
    title: { ar: "زهقت من صدر الدجاج والرز؟", en: "Tired of chicken breast and rice?" } satisfies Localized,
    body: {
      ar: "هاد أسبوع كامل من الكتاب. كل يوم شكل جديد، وكل يوم فلافل.",
      en: "Here is a full week from the book. A new shape every day, and falafel every day.",
    } satisfies Localized,
    /** Seven dishes with their photographs, by their number in falafel-pitch's `recipes`. */
    dishes: [
      { photo: "shrimp-falafel-boats", recipe: "1" },
      { photo: "beet-chicken-tacos-falafel-shells", recipe: "5+" },
      { photo: "falafel-tarts-shish-tawook", recipe: "11" },
      { photo: "falafel-cones-shrimp-salad", recipe: "13" },
      { photo: "giant-stuffed-falafel-shawarma", recipe: "2" },
      { photo: "falafel-cups-chicken-caesar", recipe: "6" },
      { photo: "falafel-bowl-tuna-poke", recipe: "10" },
    ].map(({ photo, recipe }) => ({ photo: `${base}brand/falafel/${photo}.jpg`, recipe })),
    days: {
      ar: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
      en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    },
  },

  chef: {
    image: `${base}brand/home/chef-falafel-boat.jpg`,
    alt: { ar: "الشيف أحمد سلامة ماسك قارب فلافل بالجمبري", en: "Chef Ahmet Salameh holding a shrimp falafel boat" } satisfies Localized,
    hello: { ar: "أنا الشيف أحمد سلامة", en: "I'm Chef Ahmet Salameh" } satisfies Localized,
    figures: [
      { value: "11", label: { ar: "سنة بالمطبخ", en: "years in kitchens" } },
      { value: "395", label: { ar: "وصفة بكتابي", en: "recipes in my book" } },
      { value: "16K+", label: { ar: "متابع على إنستغرام", en: "Instagram followers" } },
    ] satisfies { value: string; label: Localized }[],
  },

  reviewsNote: {
    ar: "هاي آراء الناس بكتاب ذا إديبل كودكس. كتاب فلافل VIP لسا جديد.",
    en: "These are readers of The Edible Codex. Falafel VIP is still new.",
  } satisfies Localized,

  ask: { ar: "عندك سؤال قبل ما تشتري؟ ابعتلي واتساب", en: "A question before you buy? Message me on WhatsApp" } satisfies Localized,
  askMessage: { ar: "مرحبا شيف، عندي سؤال عن الكتب:", en: "Hi Chef, I have a question about the books:" } satisfies Localized,

  final: {
    title: { ar: "اختار كتابك وابدأ", en: "Pick your book and start" } satisfies Localized,
    falafelLine: { ar: "28 أكلة فلافل من الفرن", en: "28 baked falafel meals" } satisfies Localized,
  },
};
