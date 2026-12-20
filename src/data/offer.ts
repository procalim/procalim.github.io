import type { Localized } from "@/i18n/LanguageContext";

/**
 * Falafel VIP · the launch offer · عرض فلافل VIP
 *
 * A free bonus book (PDF, Arabic and English) that comes with The Edible
 * Codex until OFFER_ENDS. It is one real moment, the same for everyone: the
 * countdown counts down to it, every mention of the bonus leaves the site
 * at it (live in the browser, and in the pages Google reads at the next
 * hourly check, scripts/check-reviews.mjs), and the Worker stops handing
 * the bonus files to books paid after it. The Worker reads the same moment
 * as BONUS_ENDS in webhook/wrangler.toml; a test keeps the two equal.
 * The price does not change: $14.99 for both books.
 *
 * كتاب هدية مع الكتاب حتى OFFER_ENDS، لحظة واحدة حقيقية للجميع: العدّاد يعدّ
 * إليها، والعرض يختفي من الموقع عندها، والمشتري بعدها يأخذ الكتاب وحده.
 */
export const OFFER_ENDS = "2026-12-20T13:00:00Z";

const base = import.meta.env.BASE_URL;

/** Whether the bonus still comes with the book. */
export const offerOpen = (now = Date.now()) => now < Date.parse(OFFER_ENDS);

/**
 * The year-end bundle: The Edible Codex and Falafel VIP together for $24.99
 * until midnight on 1 January 2027 in Amman (21:00 UTC on 31 December). One
 * real moment for everyone, like the launch offer: the countdown counts down
 * to it, the bundle leaves the site at it (live in the browser, and in the
 * pages Google reads at the next hourly check), and its page then says the
 * offer has ended. A payment that still reaches the Worker is delivered.
 * عرض الكتابين معاً حتى منتصف ليلة رأس السنة بتوقيت عمّان، لحظة حقيقية واحدة للجميع.
 */
export const BUNDLE_ENDS = "2026-12-31T21:00:00Z";

/** Whether the year-end bundle is still on sale. */
export const bundleOpen = (now = Date.now()) => now < Date.parse(BUNDLE_ENDS);

/** Folder of the bonus book's images (jpg, each with a webp twin). */
const img = (name: string) => `${base}brand/falafel/${name}.jpg`;

export const falafel = {
  /** The bonus book's cover, in the page's language. */
  cover: { ar: img("cover-ar"), en: img("cover-en") } satisfies Localized,
  /** The square offer image: both books, the price and the PDF label. */
  offerImage: { ar: img("offer-ar"), en: img("offer-en") } satisfies Localized,

  badge: { ar: "جديد · هدية مع الكتاب", en: "New · free with the book" } satisfies Localized,
  headline: { ar: "احصل على 28 وصفة فلافل صحية VIP", en: "Get 28 healthy falafel recipes, VIP" } satisfies Localized,
  line: {
    ar: "كتاب PDF بـ395 وصفة حلال، ومعه كتاب Falafel VIP هدية.",
    en: "A 395-recipe halal PDF cookbook, with Falafel VIP free inside.",
  } satisfies Localized,
  points: [
    { ar: "كلها بالفرن، ولا وصفة مقلية", en: "All baked, not one recipe fried" },
    { ar: "كل حصة 600 سعرة أو أقل، و25 غ بروتين أو أكتر", en: "600 kcal or less and 25 g protein or more per serving" },
    {
      ar: "قوارب بالجمبري، تارت بالطاووق، سوشي بالسلمون، وصحون بتنأكل",
      en: "Shrimp boats, shish tawook tarts, salmon sushi squares and edible bowls",
    },
    { ar: "عربي وإنجليزي · PDF · تحميل فوري", en: "Arabic and English · PDF · instant download" },
  ] satisfies Localized[],
  price: { ar: "14.99 دولار للكتابين", en: "$14.99 for both books" } satisfies Localized,
  gift: { ar: "هدية مع الكتاب", en: "Free with the book" } satisfies Localized,

  /** The line on the book's list of what is included. */
  feature: {
    ar: "كتاب Falafel VIP هدية: 28 وصفة فلافل صحية بالفرن، عربي وإنجليزي",
    en: "Falafel VIP free: 28 healthy baked falafel recipes, Arabic and English",
  } satisfies Localized,
  faq: {
    q: { ar: "شو هو Falafel VIP؟", en: "What is Falafel VIP?" },
    a: {
      ar: "كتاب PDF هدية مع The Edible Codex: 28 وصفة فلافل صحية بالفرن بأشكال جديدة (قوارب، كاسات، تارت، تاكو، صحون بتنأكل)، كل حصة 600 سعرة أو أقل و25 غ بروتين أو أكتر، بالعربي والإنجليزي. بيوصلك مع روابط تحميل الكتاب.",
      en: "A free PDF with The Edible Codex: 28 healthy baked falafel recipes in new shapes (boats, cups, tarts, tacos, edible bowls), each serving 600 kcal or less with 25 g protein or more, in Arabic and English. It arrives with the book's download links.",
    },
  } satisfies { q: Localized; a: Localized },
  /** One sentence added to the book's description in its structured data. */
  description: {
    ar: "ومعه هدية: كتاب Falafel VIP بصيغة PDF، 28 وصفة فلافل صحية بالفرن بالعربي والإنجليزي، كل حصة 600 سعرة أو أقل و25 غ بروتين أو أكثر.",
    en: "Comes with a free bonus PDF, Falafel VIP: 28 healthy baked falafel recipes in Arabic and English, each serving 600 kcal or less with 25 g protein or more.",
  } satisfies Localized,

  /**
   * Four recipes shown in the 3D book, from the bonus book's own contents
   * (content-studio/falafel-vip/offer/preview.json): titles and figures as
   * printed, per serving.
   */
  preview: [
    {
      n: 1,
      photo: img("shrimp-falafel-boats"),
      title: { ar: "قوارب فلافل بالجمبري", en: "Shrimp Falafel Boats" },
      kcal: 560,
      protein: 43,
      makes: { ar: "8 قوارب", en: "8 boats" },
    },
    {
      n: 6,
      photo: img("falafel-cups-chicken-caesar"),
      title: { ar: "كاسات فلافل بسلطة سيزر الدجاج", en: "Falafel Cups with Chicken Caesar" },
      kcal: 505,
      protein: 47,
      makes: { ar: "8 كاسات", en: "8 cups" },
    },
    {
      n: 10,
      photo: img("falafel-bowl-tuna-poke"),
      title: { ar: "صحن فلافل بيتاكل مع بوكي التونة", en: "Edible Falafel Bowl with Tuna Poke" },
      kcal: 590,
      protein: 52,
      makes: { ar: "صحنين", en: "2 bowls" },
    },
    {
      n: 24,
      photo: img("zucchini-boats-shrimp-falafel-crust"),
      title: { ar: "قوارب كوسا بالجمبري وغطا فلافل", en: "Courgette Boats with Shrimp and a Falafel Crust" },
      kcal: 295,
      protein: 30,
      makes: { ar: "8 أنصاف كوسا", en: "8 courgette halves" },
    },
  ],
};

export type FalafelRecipe = (typeof falafel.preview)[number];
