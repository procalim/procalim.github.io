import type { Localized } from "@/i18n/LanguageContext";

const base = import.meta.env.BASE_URL;

/** A headline's two lines; the second is set in gold. سطرا العنوان، الثاني ذهبي. */
type TwoLines = { ar: [string, string]; en: [string, string] };

/**
 * The home page's own words, in the order a visitor meets them: the promise
 * over the chef's photograph, the two books, a week of falafel, the chef, why
 * it works, the last offer. Figures are the books' own or the owner's; the
 * 29,000 shares and the followers come from Instagram's own insights.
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
    name: { ar: "فلافل VIP", en: "Falafel VIP" } satisfies Localized,
    kicker: { ar: "كتاب فلافل VIP", en: "The Falafel VIP book" } satisfies Localized,
    title: { ar: ["الفلافل اللي كبرت عليها", "صارت غدا كامل."], en: ["The falafel you grew up on", "is now a full meal."] } satisfies TwoLines,
    body: {
      ar: "محشية لحمة، وعليها جمبري، ومعها دجاج. والسعرات والبروتين مكتوبين على كل وصفة.",
      en: "Stuffed with beef, topped with shrimp, served with chicken. Calories and protein are printed on every recipe.",
    } satisfies Localized,
    badge: { ar: "كتاب جديد", en: "New book" } satisfies Localized,
    /** Two of the book's own photo pages, fanned behind its cover. */
    pages: { ar: ["page-tacos-ar", "page-boats-ar"], en: ["page-tacos-en", "page-boats-en"] },
    figures: [
      { value: "28", label: { ar: "أكلة فلافل", en: "falafel meals" } },
      { value: "30+", label: { ar: "غرام بروتين بالحصة", en: "g protein a serving" } },
      { value: "0", label: { ar: "قلي بالزيت", en: "deep-frying" } },
    ] satisfies { value: string; label: Localized }[],
    once: { ar: "دفعة وحدة، والكتاب إلك", en: "One payment, yours to keep" } satisfies Localized,
    ticks: [
      { ar: "تحميل فوري", en: "Instant download" },
      { ar: "عربي وإنجليزي", en: "Arabic and English" },
      { ar: "PDF على جوالك", en: "PDF on your phone" },
    ] satisfies Localized[],
    other: { ar: "بدك كتاب لكل يوم؟ أو الكتابين؟", en: "Want a book for every day, or both?" } satisfies Localized,
  },

  /** The three ways to buy, on small cards. الخيارات الثلاثة. */
  choice: {
    kicker: { ar: "اختار اللي بناسبك", en: "Pick what suits you" } satisfies Localized,
    title: { ar: ["كتاب واحد،", "ولا الكتابين؟"], en: ["One book,", "or both?"] } satisfies TwoLines,
    falafel: {
      name: { ar: "فلافل VIP", en: "Falafel VIP" },
      line: { ar: "28 أكلة فلافل بالفرن، كل حصة 30 غ بروتين أو أكتر", en: "28 baked falafel meals, 30 g of protein or more a serving" },
      buy: { ar: "اشتريه", en: "Get it" },
    },
    codex: {
      name: { ar: "ذا إديبل كودكس", en: "The Edible Codex" },
      line: { ar: "395 وصفة مصوّرة، من الفطور للحلو", en: "395 photographed recipes, breakfast to dessert" },
      buy: { ar: "اشتريه", en: "Get it" },
    },
    both: {
      name: { ar: "الكتابين مع بعض", en: "Both books together" },
      line: { ar: "395 وصفة + 28 أكلة فلافل، بطلب واحد", en: "395 recipes + 28 falafel meals in one order" },
      buy: { ar: "خذ الكتابين", en: "Get both" },
    },
  },

  /** The moving strip of proof. The readers' stars join it live. */
  proof: [
    { ar: "29,000 مشاركة لفيديو قوارب الفلافل", en: "29,000 shares on the falafel boats reel" },
    { ar: "16,000+ متابع على إنستغرام", en: "16,000+ Instagram followers" },
    { ar: "11 سنة بالمطبخ", en: "11 years in kitchens" },
    { ar: "395 وصفة مصوّرة", en: "395 photographed recipes" },
  ] satisfies Localized[],

  week: {
    image: `${base}brand/home/falafel-table.jpg`,
    alt: { ar: "قوارب وتارت وكاسات ووافل وصحن فلافل من الكتاب، من فوق", en: "Falafel boats, tarts, cups, a waffle and a bowl from the book, seen from above" } satisfies Localized,
    kicker: { ar: "إذا بتعدّ بروتينك", en: "If you count your protein" } satisfies Localized,
    title: { ar: ["زهقت من", "صدر الدجاج والرز؟"], en: ["Tired of", "chicken and rice?"] } satisfies TwoLines,
    body: { ar: "جهّز خلطة فلافل وحدة،", en: "Make one falafel mix," } satisfies Localized,
    mark: { ar: "وكل يوم اطبخ منها أكلة.", en: "cook a new meal from it daily." } satisfies Localized,
    card: { ar: "أسبوعك مع الكتاب", en: "Your week with the book" } satisfies Localized,
    same: { ar: "دجاج ورز", en: "chicken and rice" } satisfies Localized,
    /** One dish a day, by its number in falafel-pitch's `recipes`. */
    dishes: ["1", "5+", "11", "13", "2", "6", "10"],
    days: {
      ar: ["السبت", "الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة"],
      en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    },
  },

  chef: {
    image: `${base}brand/home/chef-orange.jpg`,
    alt: { ar: "الشيف أحمد سلامة", en: "Chef Ahmet Salameh" } satisfies Localized,
    kicker: { ar: "مين كتبه؟", en: "Who wrote it?" } satisfies Localized,
    title: { ar: ["أنا الشيف أحمد سلامة.", "بطبخها، وبعدين بكتبها."], en: ["I'm Chef Ahmet Salameh.", "I cook it, then I write it."] } satisfies TwoLines,
    body: {
      ar: "كتبت 395 وصفة متل ما بطبخها عن جد، مش متل ما بتنكتب بالكتب. وفلافل VIP كتابي الجديد.",
      en: "I wrote 395 recipes the way I actually cook them, not the way books write them. Falafel VIP is my new one.",
    } satisfies Localized,
    figures: [
      { value: "11", label: { ar: "سنة بالمطبخ", en: "years in kitchens" } },
      { value: "395", label: { ar: "وصفة بكتابي", en: "recipes in my cookbook" } },
      { value: "29K", label: { ar: "مشاركة لفيديو الفلافل", en: "shares on one falafel reel" } },
    ] satisfies { value: string; label: Localized }[],
    followers: "16K+",
  },

  reviews: {
    kicker: { ar: "آراء القرّاء", en: "Reader reviews" } satisfies Localized,
    title: { ar: ["شو قالوا عن", "ذا إديبل كودكس"], en: ["What readers say about", "The Edible Codex"] } satisfies TwoLines,
    note: { ar: "فلافل VIP لسا جديد، وآراؤه جاية.", en: "Falafel VIP is new, so its reviews are still to come." } satisfies Localized,
  },

  why: {
    kicker: { ar: "ليش بتزبط", en: "Why it works" } satisfies Localized,
    title: { ar: ["أكل بتحبه،", "وأرقام بتناسبك."], en: ["Food you love,", "numbers that fit."] } satisfies TwoLines,
    cards: [
      {
        dish: "4",
        title: { ar: "طعم بتعرفه", en: "A taste you know" },
        line: { ar: "فلافل عن جد، بس بأشكال جديدة.", en: "Real falafel, in shapes you haven't seen." },
      },
      {
        dish: "3",
        title: { ar: "خلطة وحدة", en: "One mix" },
        line: { ar: "بتعملها مرة، وبتفرّزها لشهر.", en: "Make it once, freeze it for up to a month." },
      },
      {
        dish: "9",
        title: { ar: "من الفرن", en: "From the oven" },
        line: { ar: "ولا وصفة مقلية بالزيت.", en: "Not one recipe is deep-fried." },
      },
      {
        dish: "14",
        title: { ar: "بتشبّع", en: "It fills you up" },
        line: { ar: "30 غ بروتين أو أكتر، و600 سعرة أو أقل.", en: "30 g of protein or more, 600 kcal or less." },
      },
    ] satisfies { dish: string; title: Localized; line: Localized }[],
  },

  faqTitle: { ar: ["عندك سؤال؟", "هاي الأجوبة."], en: ["Got a question?", "Here are the answers."] } satisfies TwoLines,
  /** Asked after the falafel questions, answered as the FAQ page answers them. */
  faqs: [
    {
      q: { ar: "كيف بيوصلني الكتاب؟", en: "How do I get the book?" },
      a: {
        ar: "بتدفع عن طريق Whop، وأول ما تخلص بيوصلك رابط التحميل على إيميلك. نزّل الملف واحفظه على جهازك.",
        en: "You pay through Whop, and the download link reaches your email as soon as you finish. Download the file and save it to your device.",
      },
    },
    {
      q: { ar: "عربي ولا إنجليزي؟", en: "Arabic or English?" },
      a: { ar: "بيوصلك بالنسختين مع بعض، بنفس السعر.", en: "You get both editions together, for the same price." },
    },
    {
      q: { ar: "بيفتح على الجوال؟", en: "Does it open on a phone?" },
      a: { ar: "أكيد. على الجوال والآيباد واللابتوب، وبتقدر تطبعه كمان.", en: "Yes, on a phone, a tablet or a laptop, and you can print it too." },
    },
    {
      q: { ar: "وإذا ما عجبني؟", en: "What if I don't like it?" },
      a: { ar: "راسلني خلال 30 يوم من الشراء، وبرجّعلك المبلغ كامل بدون أسئلة.", en: "Write to me within 30 days of buying and I refund it in full, no questions asked." },
    },
  ] satisfies { q: Localized; a: Localized }[],
  faqAll: { ar: "شوف كل الأسئلة", en: "See all questions" } satisfies Localized,
  ask: { ar: "اسألني على واتساب", en: "Ask me on WhatsApp" } satisfies Localized,
  askMessage: { ar: "مرحبا شيف، عندي سؤال عن الكتب:", en: "Hi Chef, I have a question about the books:" } satisfies Localized,

  final: {
    image: `${base}brand/home/chef-falafel-boat.jpg`,
    alt: { ar: "الشيف أحمد سلامة ماسك قارب فلافل بالجمبري", en: "Chef Ahmet Salameh holding out a shrimp falafel boat" } satisfies Localized,
    title: { ar: ["شغّل الفرن.", "والباقي بالكتاب."], en: ["Heat the oven.", "The rest is in the book."] } satisfies TwoLines,
    or: { ar: "أو اختار غيره", en: "Or choose another" } satisfies Localized,
  },
};
