import type { Localized } from "@/i18n/LanguageContext";
import { falafelPitch } from "./falafel-pitch";

const base = import.meta.env.BASE_URL;
const img = (name: string) => `${base}brand/codex/${name}.jpg`;

/**
 * The Edible Codex's own sales page, built like Falafel VIP's: the dishes,
 * then a look inside. Names are the book's own. The page shown is a recipe
 * the site already gives free (/recipes/sheet-pan-pancakes/), so nothing of
 * the paid book is given away.
 * صفحة بيع ذا إديبل كودكس على فكرة صفحة فلافل VIP. الصفحة المعروضة وصفة مجانية أصلاً على الموقع.
 */
export const codexPitch = {
  /** The cover, in the page's language. */
  cover: { ar: img("cover-ar"), en: img("cover-en") } satisfies Localized,

  dishesKicker: { ar: "شو رح تطبخ", en: "What you'll be cooking" } satisfies Localized,
  dishesTitle: { ar: ["395 وصفة.", "هاي 36 منهم."], en: ["395 recipes.", "Here are 36."] },
  rows: [
    {
      title: { ar: "أكل بتعرفه من زمان", en: "Dishes you grew up with" },
      dishes: [
        { photo: "maqluba", name: { ar: "المقلوبة", en: "Maqluba" } },
        { photo: "fried-kibbeh", name: { ar: "الكبّة المقلية", en: "Kibbeh" } },
        { photo: "fattoush", name: { ar: "الفتّوش", en: "Fattoush" } },
        { photo: "moroccan-chicken-tagine", name: { ar: "طاجين الدجاج المغربي بالمشمش واللوز", en: "Moroccan Chicken Tagine with Apricots & Almonds" } },
        { photo: "moroccan-lamb-tagine", name: { ar: "طاجين لحم الضأن المغربي", en: "Moroccan Lamb Tagine" } },
        { photo: "turkish-kisir", name: { ar: "الكِسِر التركية", en: "Turkish Kisir" } },
      ],
    },
    {
      title: { ar: "دجاج ولحمة", en: "Chicken and beef" },
      dishes: [
        { photo: "roast-chicken", name: { ar: "الدجاج المحمّر الكلاسيكي", en: "Classic Roast Chicken" } },
        { photo: "butter-chicken", name: { ar: "دجاج الزبدة الهندي", en: "Indian Butter Chicken" } },
        { photo: "birria-tacos", name: { ar: "تاكو بيريا اللحم الناري بالجبن", en: "Fiery Beef Birria Quesa-tacos" } },
        { photo: "creamy-tuscan-chicken", name: { ar: "الدجاج التوسكاني الكريمي", en: "Creamy Tuscan Chicken" } },
        { photo: "chili-butter-steak-bites", name: { ar: "لقيمات الستيك بزبدة الفلفل الكالابري", en: "Calabrian Chili Butter Steak Bites" } },
        { photo: "chicken-parmesan", name: { ar: "دجاج بارميجانا", en: "Chicken Parmesan" } },
      ],
    },
    {
      title: { ar: "سمك وجمبري", en: "Fish and shrimp" },
      dishes: [
        { photo: "bang-bang-shrimp", name: { ar: "روبيان بانغ بانغ", en: "Bang Bang Shrimp" } },
        { photo: "baked-salmon-asparagus", name: { ar: "السلمون المخبوز مع الهليون", en: "Baked Salmon with Asparagus" } },
        { photo: "thai-red-shrimp-curry", name: { ar: "كاري الروبيان الأحمر التايلندي", en: "Thai Red Curry with Shrimp" } },
        { photo: "shrimp-tacos", name: { ar: "تاكو الروبيان مع سلطة الملفوف", en: "Shrimp Tacos with Cabbage Slaw" } },
        { photo: "garlic-shrimp", name: { ar: "الروبيان بالثوم على الطريقة الإسبانية", en: "Spanish Garlic Shrimp" } },
        { photo: "fish-tacos", name: { ar: "تاكو السمك بكريمة التشيبوتلي", en: "Fish Tacos with Chipotle Crema" } },
      ],
    },
    {
      title: { ar: "باستا ونودلز", en: "Pasta and noodles" },
      dishes: [
        { photo: "lasagna", name: { ar: "اللازانيا المخبوزة الكلاسيكية", en: "Lasagna al Forno" } },
        { photo: "spaghetti-meatballs", name: { ar: "سباغيتي بكرات اللحم", en: "Spaghetti and Meatballs" } },
        { photo: "mac-and-cheese", name: { ar: "المعكرونة بالجبنة المخبوزة", en: "Baked Mac and Cheese" } },
        { photo: "honeycomb-pasta-pie", name: { ar: "فطيرة الباستا خلية النحل", en: "Honeycomb Pasta Pie" } },
        { photo: "pesto-pasta", name: { ar: "معكرونة البيستو الجنوية", en: "Pesto Genovese" } },
        { photo: "yakisoba", name: { ar: "الياكيسوبا اليابانية", en: "Japanese Yakisoba" } },
      ],
    },
    {
      title: { ar: "خبز وفطور", en: "Bread and breakfast" },
      dishes: [
        { photo: "crispy-feta-fried-egg", name: { ar: "بيض مقلي بالفيتا المقرمشة", en: "Crispy Feta Fried Egg" } },
        { photo: "bagels", name: { ar: "الباغل", en: "Bagels" } },
        { photo: "focaccia", name: { ar: "خبز الفوكاتشا", en: "Focaccia Bread" } },
        { photo: "soft-pretzels", name: { ar: "البريتزل الطري", en: "Soft Pretzels" } },
        { photo: "pita-bread", name: { ar: "خبز البيتا", en: "Pita Bread" } },
        { photo: "banana-bread", name: { ar: "كيكة الموز", en: "Banana Bread" } },
      ],
    },
    {
      title: { ar: "حلو", en: "Something sweet" },
      dishes: [
        { photo: "dubai-kunafa-chocolate", name: { ar: "شوكولاتة دبي بالكنافة والفستق", en: "Dubai Pistachio Kunafa Chocolate" } },
        { photo: "oreo-mug-cake", name: { ar: "كيكة الأوريو في الكوب بمكوّنين", en: "2-Ingredient Oreo Mug Cake" } },
        { photo: "souffle-pancakes", name: { ar: "بان كيك السوفليه الياباني", en: "Japanese Soufflé Pancakes" } },
        { photo: "cinnamon-rolls", name: { ar: "حيلة لفائف القرفة الشهيرة", en: "The Viral Cinnamon Roll Hack" } },
        { photo: "watermelon-pizza", name: { ar: "بيتزا البطيخ", en: "Watermelon Pizza" } },
        { photo: "sheet-pan-pancakes", name: { ar: "بان كيك الصينية", en: "Sheet Pan Pancakes" } },
      ],
    },
  ] satisfies { title: Localized; dishes: { photo: string; name: Localized }[] }[],

  insideKicker: falafelPitch.insideKicker,
  insideTitle: { ar: ["كل وصفة بصفحة.", "وما بتقلّب وإنت بتطبخ."], en: ["One recipe, one page.", "No flipping while you cook."] },
  insideImage: { ar: img("inside-ar"), en: img("inside-en") } satisfies Localized,
  insideAlt: {
    ar: "صفحة بان كيك الصينية من كتاب ذا إديبل كودكس، بصورتها ومقاديرها وخطواتها",
    en: "The Sheet Pan Pancakes page from The Edible Codex, with its photograph, ingredients and steps",
  } satisfies Localized,
  insideList: { ar: "شو بتلاقي بالكتاب", en: "What's in the book" } satisfies Localized,
  insidePoints: [
    { ar: "صورة خاصة لكل وصفة من الـ395", en: "Its own photograph for each of the 395 recipes" },
    { ar: "كل المقادير بالغرام والمل بالنسخة العربية، وبالكوب والملعقة بالإنجليزية", en: "Cups, spoons and ounces in the English edition, grams and millilitres in the Arabic one" },
    { ar: "خطوات مرقّمة وقصيرة", en: "Short, numbered steps" },
    { ar: "27 صفحة من علم المطبخ: ليش بتزبط الوصفة وليش بتخرب", en: "27 pages of kitchen science: why a recipe works, and what ruins it" },
  ] satisfies Localized[],
  cta: { ar: "اشتري الكتاب", en: "Get the book" } satisfies Localized,
  refund: falafelPitch.refund,
};

/** A dish photograph's address. */
export const codexDishPhoto = (photo: string) => img(`dish/${photo}`);
