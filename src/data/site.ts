/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE FIRST  ·  ابدأ بتعديل هذا الملف
 *  Every piece of contact / brand information used across the
 *  site lives here, so you never have to hunt through components.
 *  كل بيانات التواصل والهوية مجمّعة هنا لتعديلها من مكان واحد.
 * ─────────────────────────────────────────────────────────────
 */

import config from "../../site.config.json";

export const site = {
  /**
   * العنوان الكامل للموقع — غيّره هنا فقط عند شراء النطاق
   * (site.config.json)، فخريطة الموقع والروابط الأساسية تقرأ منه.
   */
  url: config.url,

  brand: {
    name: "The Edible Codex",
    nameAr: "ذا إديبل كودكس",
    taglineEn: "Modern Culinary Adventures",
    taglineAr: "مغامرات الطهي الحديثة",
    chefEn: "Chef Ahmet Salameh",
    chefAr: "الشيف أحمد سلامة",
    establishedYear: 2021,
  },

  contact: {
    /** بريد المتجر — اتركه فارغاً ليختفي من الموقع · store email, empty hides it */
    email: "",
    /** International format, digits only — used to build the WhatsApp link */
    whatsapp: "962775320369",
    phoneDisplay: "+962 7 7532 0369",
    cityEn: "Amman, Jordan",
    cityAr: "عمّان، الأردن",
    hoursEn: "Sun – Thu · 10:00 – 18:00",
    hoursAr: "الأحد – الخميس · ١٠:٠٠ – ١٨:٠٠",
  },

  social: {
    /** ضع رابط حسابك هنا · put your real profile link here */
    instagram: "https://instagram.com/chef_ahmet_salameh",
  },

  /** Currency shown on every price · العملة المعروضة */
  currency: {
    code: "USD",
    symbol: "$",
  },

  /**
   * Whop checkout · الدفع عبر Whop
   * ضع رابط متجرك أو منتجك على Whop هنا، مثال:
   *   https://whop.com/your-store/the-edible-codex
   * يمكن أيضاً إعطاء كل منتج رابطه الخاص عبر `checkoutUrl` في products.ts.
   * إن ترك فارغاً يعمل نموذج الطلب الداخلي + واتساب بدلاً منه.
   * Leave empty to fall back to the built-in order form.
   */
  checkout: {
    provider: "whop" as const,
    url: "",
  },
} as const;

/** The Whop link a given product should open, if one is configured. */
export const checkoutUrlFor = (product?: { checkoutUrl?: string }) =>
  product?.checkoutUrl || site.checkout.url || null;

/**
 * The checkout destination, written out for the visitor — seeing
 * "whop.com/the-edible-codex" before the jump is what makes the handoff
 * feel deliberate instead of like being thrown to a stranger's site.
 */
export const checkoutDomainLabel = (url: string | null) => {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const store = parsed.pathname.split("/").filter(Boolean)[0];
    return store ? `${parsed.host}/${store}` : parsed.host;
  } catch {
    return null;
  }
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;

/**
 * Brand images — resolved against the deployment's base path, so the site
 * works served from the root or from a sub-folder.
 */
const base = import.meta.env.BASE_URL;

export const brandImages = {
  /** أطباق فلافل من فوق: خلفية الصفحات الداخلية · the dishes from above, behind the inner pages' titles */
  falafelTable: `${base}brand/home/falafel-table.jpg`,
  logoCrest: `${base}brand/logo-crest.jpg`,
  logoFull: `${base}brand/logo-square.jpg`,
  /** الشيف بالبرتقالي · the chef: his portrait, then at his counter, upright and wide */
  chefPortrait: `${base}brand/home/chef-orange.jpg`,
  chefBoat: `${base}brand/home/chef-falafel-boat.jpg`,
  chefServing: `${base}brand/home/chef-serving.jpg`,
  chefTable: `${base}brand/home/chef-table.jpg`,
  chefTableWide: `${base}brand/home/wide-chef-table.jpg`,
  codexCover: `${base}brand/edible-codex-cover.jpg`,
  /** The black-and-gold kitchen behind the 3D book on the home page: a tall
   *  crop for phones and a wide one for larger screens.
   *  المطبخ الأسود والذهبي خلف الكتاب في الصفحة الرئيسية. */
  kitchenPortrait: `${base}brand/kitchen-portrait.webp`,
  kitchenLandscape: `${base}brand/kitchen-landscape.webp`,
  /** The same place while the two-book offer runs: the book's own falafel
   *  photographs over its dark cover photo, in the same two crops.
   *  صور الفلافل من الكتاب نفسه خلف الكتاب طول فترة عرض الكتابين. */
  falafelPortrait: `${base}brand/falafel-portrait.webp`,
  falafelLandscape: `${base}brand/falafel-landscape.webp`,
  /** The finished plate with all five sauces drawn across it */
} as const;

/**
 * صفحات حقيقية من داخل الكتاب — الغلاف، صفحة الافتتاح، الفهرس، ووصفتان.
 * Real pages lifted out of the book itself. A buyer deciding on a cookbook
 * wants to see a page, not another photograph of a plate.
 */
export const bookPages = {
  cover: `${base}brand/book/cover.jpg`,
  frontispiece: `${base}brand/book/frontispiece.jpg`,
  contents: `${base}brand/book/contents.jpg`,
  recipeMain: `${base}brand/book/recipe-main.jpg`,
  recipeSide: `${base}brand/book/recipe-side.jpg`,
  /** The book on a tablet and a phone — it is a file, not a parcel. */
  onScreen: `${base}brand/book/on-screen.jpg`,
} as const;
