import type { Localized } from "@/i18n/LanguageContext";

const base = import.meta.env.BASE_URL;
const img = (name: string) => `${base}brand/falafel/${name}.jpg`;

/**
 * Falafel VIP's own sales page: the words, the dishes and the look inside.
 * Names, calories and protein are as printed in the book, per serving.
 *
 * The recipes stay in the book. This repository and everything in it is
 * public, so no ingredient, amount or step may be written here, the base
 * falafel mix above all: every recipe is built on it. The two `inside`
 * images carry a page's title and figures only; the text under them is
 * painted bars, not the real page blurred.
 *
 * صفحة بيع كتاب فلافل VIP. ممنوع كتابة أي مقدار أو خطوة هنا، وخصوصاً الخلطة
 * الأساسية: كل الوصفات مبنية عليها، وهذا المستودع عام.
 */
export const falafelPitch = {
  headline: {
    ar: "طعم الفلافل اللي كبرت عليها.. وبروتين وجبة جيم",
    en: "The falafel you grew up on, with the protein of a gym meal",
  } satisfies Localized,
  subline: {
    ar: "قوارب، تاكو، بيتزا وبرغر. كلها فلافل، وكلها من الفرن.",
    en: "Boats, tacos, pizza and burgers. All falafel, all baked.",
  } satisfies Localized,
  /** The owner's figure from Instagram's own insights for the boats reel. */
  proof: {
    ar: "29,000 مشاركة لفيديو قوارب الفلافل على إنستغرام",
    en: "The falafel boats reel was shared 29,000 times on Instagram",
  } satisfies Localized,
  body: {
    ar: "خلطة وحدة بتعملها ببيتك، وبتطلّع منها 28 أكلة. بتشكّلها وبتفرّزها لشهر، وبتخبزها وقت ما بدك.\nكل حصة فيها 30 غ بروتين أو أكتر، و600 سعرة أو أقل، والأرقام مكتوبة على كل وصفة.",
    en: "One mix you make at home, and 28 dishes come out of it. Shape it, freeze it for up to a month, and bake it when you want it.\nEvery serving has 30 g of protein or more and 600 kcal or less, with the figures printed on every recipe.",
  } satisfies Localized,
  cta: { ar: "ابدأ بأول وصفة", en: "Start with the first recipe" } satisfies Localized,
  refund: {
    ar: "ما عجبك الكتاب؟ مصاريك بترجعلك كاملة خلال 30 يوم.",
    en: "Not for you? Your money back in full within 30 days.",
  } satisfies Localized,
  help: {
    ar: "خربت معك وصفة؟ ابعتلي صورتها عالواتساب، وبنزبطها سوا.",
    en: "A recipe went wrong? Send me a photo on WhatsApp and we'll fix it together.",
  } satisfies Localized,
  helpMessage: {
    ar: "مرحبا شيف، جربت وصفة من كتاب فلافل VIP وبدي مساعدة:",
    en: "Hi Chef, I tried a recipe from Falafel VIP and need some help:",
  } satisfies Localized,

  dishesTitle: { ar: "شو بدك تطبخ أول إشي؟", en: "What will you cook first?" } satisfies Localized,
  dishesNote: { ar: "السعرات والبروتين للحصة الوحدة", en: "Calories and protein per serving" } satisfies Localized,
  /** The dishes shown with their photographs, by their number in `recipes`. */
  dishes: [
    { photo: img("shrimp-falafel-boats"), recipe: "1" },
    { photo: img("boats-hot-honey-chicken"), recipe: "1+" },
    { photo: img("giant-stuffed-falafel-shawarma"), recipe: "2" },
    { photo: img("beet-chicken-tacos-falafel-shells"), recipe: "5+" },
    { photo: img("falafel-cups-chicken-caesar"), recipe: "6" },
    { photo: img("falafel-tarts-shish-tawook"), recipe: "11" },
    { photo: img("falafel-bowl-tuna-poke"), recipe: "10" },
    { photo: img("zucchini-boats-shrimp-falafel-crust"), recipe: "24" },
  ],

  insideTitle: { ar: "هيك الكتاب من جوّا", en: "Inside the book" } satisfies Localized,
  insideImage: { ar: img("inside-ar"), en: img("inside-en") } satisfies Localized,
  insideAlt: {
    ar: "صفحة وصفة قوارب الفلافل بالجمبري من الكتاب، والمقادير والخطوات مخفية",
    en: "The Shrimp Falafel Boats page from the book, with the ingredients and steps hidden",
  } satisfies Localized,
  insideLock: { ar: "المقادير والخطوات بالكتاب", en: "Ingredients and steps are in the book" } satisfies Localized,
  insidePoints: [
    { ar: "كل مقدار بالغرام", en: "Every amount in grams" },
    { ar: "قياس كل شكل، ووقت خبزه، ولون الفلافل لما تجهز", en: "The size of every shape, its baking time, and how it looks when it is done" },
    { ar: "حرارة الفرن العادي والفرن بمروحة", en: "Temperatures for conventional and fan ovens" },
    { ar: "السعرات والبروتين والألياف والدهون والكربوهيدرات", en: "Calories, protein, fibre, fat and carbs" },
    { ar: "الكتاب نسختين: عربي وإنجليزي", en: "Two editions: Arabic and English" },
  ] satisfies Localized[],

  listTitle: { ar: "شوف كل الوصفات", en: "See every recipe" } satisfies Localized,
  listNote: { ar: "28 وصفة، وفوقها حشوتين جداد", en: "28 recipes, plus two new fillings" } satisfies Localized,

  faqs: [
    {
      q: { ar: "الفلافل بالفرن بتتفتت؟", en: "Does baked falafel fall apart?" },
      a: {
        ar: "هاد أكتر إشي بيخرّب فلافل الفرن، وعشان هيك الكتاب بيبلّش فيه: اختبار صغير قبل التشكيل بيقلك إذا الخلطة جاهزة، وشو تزيد إذا تشققت أو لزقت.",
        en: "It is what ruins most baked falafel, so the book starts there: a small test before shaping tells you whether the mix is ready, and what to add if it cracks or sticks.",
      },
    },
    {
      q: { ar: "شو بدي معدات؟", en: "What equipment do I need?" },
      a: {
        ar: "فرن عادي ومحضّرة طعام. وإذا عندك قلاية هوائية بتمشي كمان. ولا وصفة مقلية بالزيت.",
        en: "An ordinary oven and a food processor. An air fryer works too. Not one recipe is deep-fried.",
      },
    },
    {
      q: { ar: "بتاخد وقت؟", en: "Does it take long?" },
      a: {
        ar: "الخلطة بدها تحضير من قبل بيوم. بعدها بتشكّلها وبتفرّزها لشهر، وبتخبزها من الفريزر مباشرة.",
        en: "The mix needs a day's notice. After that you can shape it, freeze it for up to a month, and bake straight from the freezer.",
      },
    },
  ] satisfies { q: Localized; a: Localized }[],

  /** Every dish in the book, in its order; "+" is a recipe's second filling. */
  recipes: [
    { id: "1", kcal: 560, protein: 43, name: { ar: "قوارب فلافل بالجمبري", en: "Shrimp Falafel Boats" } },
    { id: "1+", kcal: 595, protein: 47, name: { ar: "قوارب فلافل بدجاج العسل الحار", en: "Falafel Boats with Hot Honey Chicken" } },
    { id: "2", kcal: 485, protein: 43, name: { ar: "فلافلة عملاقة محشية شاورما", en: "Giant Falafel Stuffed with Chicken Shawarma" } },
    { id: "3", kcal: 485, protein: 34, name: { ar: "سوشي فلافل بالسلمون", en: "Falafel Sushi Squares with Salmon" } },
    { id: "4", kcal: 560, protein: 41, name: { ar: "فلافل محشية لحمة على طريقة الكبة", en: "Kibbeh-Style Falafel Stuffed with Lean Beef" } },
    { id: "5", kcal: 455, protein: 39, name: { ar: "تاكو فلافل بالسمك", en: "Fish Tacos in Falafel Shells" } },
    { id: "5+", kcal: 485, protein: 45, name: { ar: "تاكو فلافل باللبنة الزهرية والدجاج المشوي", en: "Falafel Tacos with Pink Beetroot Labneh and Grilled Chicken" } },
    { id: "6", kcal: 505, protein: 47, name: { ar: "كاسات فلافل بسلطة سيزر الدجاج", en: "Falafel Cups with Chicken Caesar" } },
    { id: "7", kcal: 400, protein: 47, name: { ar: "جمبري بقشرة فلافل", en: "Falafel-Crusted Shrimp" } },
    { id: "8", kcal: 515, protein: 40, name: { ar: "وافل فلافل بالستيك والبيض", en: "Falafel Waffles with Steak and Egg" } },
    { id: "9", kcal: 560, protein: 38, name: { ar: "عش فلافل بالبيض والسبانخ", en: "Falafel Nests with Eggs and Spinach" } },
    { id: "10", kcal: 590, protein: 52, name: { ar: "صحن فلافل بيتاكل مع بوكي التونة", en: "Edible Falafel Bowl with Tuna Poke" } },
    { id: "11", kcal: 425, protein: 44, name: { ar: "تارت فلافل بشيش طاووق", en: "Falafel Tarts with Shish Tawook" } },
    { id: "12", kcal: 560, protein: 35, name: { ar: "بيض مخبّى بقلب الفلافل", en: "Falafel Scotch Eggs" } },
    { id: "13", kcal: 400, protein: 40, name: { ar: "كورنيه فلافل بسلطة الجمبري", en: "Falafel Cones with Shrimp Salad" } },
    { id: "14", kcal: 395, protein: 48, name: { ar: "صدر دجاج قلبه فلافل", en: "Chicken Breast with a Falafel Heart" } },
    { id: "15", kcal: 475, protein: 41, name: { ar: "أسياخ فلافل وكفتة", en: "Falafel and Kofta Skewers" } },
    { id: "16", kcal: 590, protein: 33, name: { ar: "كاسات فلافل بالشكشوكة", en: "Shakshuka Falafel Cups" } },
    { id: "17", kcal: 365, protein: 39, name: { ar: "سمك بقشرة فلافل", en: "Falafel-Crusted White Fish" } },
    { id: "18", kcal: 460, protein: 40, name: { ar: "بيتزا قاعدتها فلافل بالدجاج والخضار", en: "Falafel-Crust Pizza with Chicken and Vegetables" } },
    { id: "19", kcal: 480, protein: 42, name: { ar: "تاكو جمبري بقشرة فلافل", en: "Shrimp Tacos in Falafel Shells" } },
    { id: "20", kcal: 425, protein: 39, name: { ar: "برغر لحمة خبزه فلافل", en: "Lean Beef Burger in a Falafel Bun" } },
    { id: "21", kcal: 485, protein: 44, name: { ar: "ناتشوز فلافل بالدجاج", en: "Falafel Nachos with Chicken" } },
    { id: "22", kcal: 550, protein: 37, name: { ar: "قوارب فلافل بالسلمون والأفوكادو", en: "Falafel Boats with Salmon and Avocado" } },
    { id: "23", kcal: 410, protein: 35, name: { ar: "كيش قاعدته فلافل", en: "Falafel-Crust Quiche" } },
    { id: "24", kcal: 295, protein: 30, name: { ar: "قوارب كوسا بالجمبري وغطا فلافل", en: "Courgette Boats with Shrimp and a Falafel Crust" } },
    { id: "25", kcal: 585, protein: 51, name: { ar: "صحن فلافل بيتاكل مع فتوش الشاورما", en: "Edible Falafel Bowl with Shawarma Fattoush" } },
    { id: "26", kcal: 345, protein: 33, name: { ar: "فليفلة محشية كفتة بغطا فلافل", en: "Peppers Stuffed with Kofta under a Falafel Lid" } },
    { id: "27", kcal: 440, protein: 49, name: { ar: "تندر دجاج بقشرة فلافل", en: "Falafel-Crusted Chicken Tenders" } },
    { id: "28", kcal: 350, protein: 35, name: { ar: "رقاقة فلافل بسلطة التونة", en: "Falafel Flatbreads with Tuna Salad" } },
  ] satisfies { id: string; kcal: number; protein: number; name: Localized }[],
};
