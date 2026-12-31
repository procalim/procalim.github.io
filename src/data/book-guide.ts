import type { Localized } from "@/i18n/LanguageContext";

/**
 * The book explained several ways on its own page, each part under a heading
 * built on a phrase people search for. Google Trends (December 2026) put
 * «كتاب طبخ» and «كتاب وصفات» far ahead in Arabic, and "cookbook PDF" and
 * "recipe book PDF" far ahead of "digital cookbook" or "recipe ebook", which
 * almost nobody types. Every claim here is already in the book's own
 * description: add nothing the book does not have.
 *
 * شرح الكتاب بأكثر من طريقة في صفحته، كل قسم تحت عنوان مبني على كلمة بحث
 * قوية («كتاب طبخ PDF»، «كتاب وصفات»). لا تضف هنا شيئاً ليس في الكتاب.
 */
export type BookSection = { heading: Localized; body: Localized; points?: Localized[] };

export const bookSections: BookSection[] = [
  {
    heading: { ar: "كتاب طبخ PDF بالعربي والإنجليزي", en: "A Cookbook PDF in Arabic and English" },
    body: {
      ar: "ذا إديبل كودكس كتاب طبخ بصيغة PDF، يصلك بنسختين عربية وإنجليزية في شراء واحد. تحمّله فور الدفع، وتفتحه على الجوال أو الآيباد أو الكمبيوتر، أو تطبعه إن كنت تحب الورق. كل وصفة كاملة على صفحة واحدة بصورتها، فتطبخ من شاشة الجوال دون تقليب.",
      en: "The Edible Codex is a cookbook PDF that comes in two editions, Arabic and English, in one purchase. Download it the moment you pay, open it on your phone, tablet or computer, or print it if you like paper. Every recipe is complete on one page with its photograph, so you cook from your phone without flipping back and forth.",
    },
  },
  {
    heading: { ar: "كتاب وصفات من مطبخ مطعم، لمطبخ بيتك", en: "A Recipe Book From a Restaurant Kitchen, for Yours" },
    body: {
      ar: "٣٩٥ وصفة: ٢٦١ من المطبخ المحترف، و١٠٠ من أشهر وصفات الإنترنت، و٣٤ طبقاً جديداً من فيديوهات المطبخ. مقادير دقيقة، خطوات مرقّمة، وملاحظات شيف على ١٣٩ وصفة تنبّهك للخطأ الذي يفسد الطبق قبل أن تقع فيه. وكلها لمطبخ بيتي عادي: مقلاة، فرن وخلاط.",
      en: "395 recipes: 261 from a professional kitchen, 100 of the internet's most-cooked dishes and 34 new ones from the kitchen videos. Exact measurements, numbered steps, and chef's notes on 139 of them that warn you about the mistake that ruins the dish before you make it. All of it for an ordinary home kitchen: a pan, an oven and a blender.",
    },
  },
  {
    heading: { ar: "علم المطبخ: لماذا تنجح الوصفة", en: "Kitchen Science: Why a Recipe Works" },
    body: {
      ar: "في آخر الكتاب ٢٧ صفحة تعلّمك ما لا تقوله الوصفات، فتفهم الطبق بدل أن تحفظه:",
      en: "At the back of the book, 27 pages teach what recipes leave out, so you understand a dish instead of memorising it:",
    },
    points: [
      { ar: "متى تملّح اللحم: قبل المقلاة مباشرة أو قبلها بـ٤٠ دقيقة، لا بعشر دقائق", en: "When to salt meat: right before the pan or 40 minutes ahead, never ten" },
      { ar: "رشّة بيكربونات في ماء السلق تجعل البطاطا مقرمشة", en: "A pinch of baking soda in the boiling water makes potatoes crunch" },
      { ar: "سرّ الحمّص الناعم كالحرير", en: "The secret of silky hummus" },
      { ar: "كيف تنقذ مايونيز أو ثومية انفصلت", en: "How to rescue a split mayonnaise or toum" },
      { ar: "لماذا لا يُسقى القطر الحار على كنافة حارّة", en: "Why hot syrup never goes on hot kunafa" },
    ],
  },
  {
    heading: { ar: "لمن هذا الكتاب؟", en: "Who Is This Cookbook For?" },
    body: {
      ar: "لكل من يطبخ في البيت ويريد نتيجة تشبه المطاعم:",
      en: "Anyone cooking at home who wants restaurant results:",
    },
    points: [
      { ar: "المبتدئ: خطوات مرقّمة ومقادير دقيقة وصورة للطبق النهائي، فتعرف إلى أين تتجه", en: "Beginners: numbered steps, exact measurements and a photo of the finished dish, so you know where you're heading" },
      { ar: "من تعب من سؤال «شو نطبخ اليوم؟»: افتح الكتاب واختر صورة تشتهيها", en: "Anyone tired of “what's for dinner?”: open the book and pick a photo that makes you hungry" },
      { ar: "من يستقبل ضيوفاً: أطباق بشكل المطاعم تسمع بعدها «من وين هالوصفة؟»", en: "Hosts: restaurant-looking plates that get you asked where the recipe came from" },
      { ar: "المطبخ الحلال: لماذا لا «يتبخّر» الكحول بالطبخ، وما الذي تخفيه كلمة «منفحة» على علبة الجبنة", en: "The halal kitchen: why alcohol does not “cook off”, and what the word “rennet” hides on a cheese label" },
    ],
  },
];

/** Recipes from the book that are free on the site: the way to try it first. */
export const bookSamples: { slug: string; title: Localized }[] = [
  { slug: "maqluba", title: { ar: "المقلوبة", en: "Maqluba" } },
  { slug: "kibbeh", title: { ar: "الكبة المقلية", en: "Kibbeh" } },
  { slug: "fattoush", title: { ar: "الفتوش", en: "Fattoush" } },
  { slug: "lasagna-al-forno", title: { ar: "لازانيا الفرن", en: "Lasagna al Forno" } },
  { slug: "marry-me-chicken", title: { ar: "دجاج ماري مي", en: "Marry Me Chicken" } },
  { slug: "banana-bread", title: { ar: "خبز الموز", en: "Banana Bread" } },
];

export const bookGuideText = {
  samplesHeading: { ar: "جرّب وصفات من الكتاب مجاناً", en: "Try Recipes From the Book for Free" },
  samplesBody: { ar: "قبل أن تشتري، اطبخ من الكتاب نفسه:", en: "Before you buy, cook from the book itself:" },
  allRecipes: { ar: "كل الوصفات المجانية", en: "All the free recipes" },
  faqHeading: { ar: "أسئلة عن الكتاب", en: "Questions About the Book" },
} satisfies Record<string, Localized>;

/** Asked the way people search; the buying questions follow from faqs. */
export const bookFaqs: { q: Localized; a: Localized }[] = [
  {
    q: { ar: "هل الكتاب PDF؟", en: "Is the cookbook a PDF?" },
    a: {
      ar: "نعم. كتاب طبخ بصيغة PDF بنسختين عربية وإنجليزية، تحمّلهما فور الدفع وتحفظهما على جهازك، ويُطبعان بوضوح إن أردت نسخة ورقية.",
      en: "Yes. It is a cookbook PDF in two editions, Arabic and English. You download both the moment you pay, keep them on your device, and they print cleanly if you want paper.",
    },
  },
  {
    q: { ar: "ما نوع الوصفات في الكتاب؟", en: "What kind of recipes are in it?" },
    a: {
      ar: "أطباق عربية مثل المقلوبة والكبة والفتوش، وأطباق عالمية مثل لازانيا الفرن ودجاج ماري مي وخبز الموز: مقبلات، خبز، سلطات، أطباق رئيسية، باستا وحلويات.",
      en: "Arabic dishes like maqluba, kibbeh and fattoush, and world favourites like lasagna al forno, Marry Me Chicken and banana bread: starters, breads, salads, mains, pasta and desserts.",
    },
  },
  {
    q: { ar: "هل يناسب المبتدئين؟", en: "Is it good for beginners?" },
    a: {
      ar: "نعم. كل وصفة بخطوات مرقّمة ومقادير دقيقة وصورة للطبق النهائي، وعلى ١٣٩ وصفة ملاحظة شيف عن الخطأ الذي يفسد الطبق قبل أن تقع فيه.",
      en: "Yes. Every recipe has numbered steps, exact measurements and a photo of the finished dish, and 139 of them carry a chef's note on the mistake that ruins the dish before you make it.",
    },
  },
];
