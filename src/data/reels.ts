import type { Localized } from "@/i18n/LanguageContext";

const base = import.meta.env.BASE_URL;
const img = (name: string) => `${base}brand/falafel/${name}.jpg`;

/**
 * The falafel dishes that ran as Instagram reels, most viewed first. A
 * visitor who arrives from a reel looks for the dish they saw: these name it
 * and say which book holds its recipe. Photographs and names only; the
 * recipes themselves stay in the book.
 * أطباق الفلافل التي نزلت مقاطع على إنستغرام: صورة واسم فقط، والوصفة في الكتاب.
 */
export const reels = {
  title: {
    ar: "شفتها على الإنستغرام؟ وصفتها بكتاب فلافل VIP",
    en: "Saw it on Instagram? The recipe is in Falafel VIP",
  } satisfies Localized,
  line: {
    ar: "كل وصفة بالغرامات وخطوة بخطوة، عربي وإنجليزي، PDF بيوصلك فوراً",
    en: "Every recipe in grams, step by step, Arabic & English, instant PDF",
  } satisfies Localized,
  dishes: [
    { photo: img("shrimp-falafel-boats"), name: { ar: "قوارب الفلافل بالجمبري", en: "Shrimp Falafel Boats" } },
    { photo: img("giant-stuffed-falafel-shawarma"), name: { ar: "فلافل محشية شاورما", en: "Shawarma-Stuffed Falafel" } },
    { photo: img("beet-chicken-tacos-falafel-shells"), name: { ar: "تاكو الفلافل", en: "Falafel Tacos" } },
    { photo: img("falafel-tarts-shish-tawook"), name: { ar: "تارت الفلافل بالطاووق", en: "Shish Tawook Falafel Tarts" } },
    { photo: img("falafel-cones-shrimp-salad"), name: { ar: "كورنيه الفلافل", en: "Falafel Cones" } },
    { photo: img("falafel-nests-eggs-spinach"), name: { ar: "أعشاش الفلافل بالبيض والسبانخ", en: "Falafel Nests with Eggs & Spinach" } },
  ] satisfies { photo: string; name: Localized }[],
};
