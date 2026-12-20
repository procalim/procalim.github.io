/**
 * The single list of addresses the site serves — read by the sitemap writer
 * and by the pre-render step, so the two can never disagree about what
 * exists. Titles and descriptions mirror the `seo.*` entries in
 * src/i18n/dictionary.ts; change them there and here together.
 *
 * قائمة صفحات الموقع الوحيدة، تقرأ منها خريطة الموقع وصفحات ما قبل البناء.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export const origin = JSON.parse(
  fs.readFileSync(path.join(root, "site.config.json"), "utf8"),
).url.replace(/\/$/, "");

/**
 * Pulls slug, Arabic title, subtitle and description out of a catalogue
 * file, plus the search-result title and description (`seo`) when an entry
 * has one.
 */
const readEntries = (file) => {
  const source = fs.readFileSync(path.join(root, file), "utf8");
  const entries = [];
  const slugs = [...source.matchAll(/slug:\s*"([^"]+)"/g)];
  slugs.forEach((match, i) => {
    const rest = source.slice(match.index);
    const own = source.slice(match.index, slugs[i + 1]?.index);
    const title = rest.match(/title:\s*\{\s*ar:\s*"([^"]+)"/);
    const subtitle = rest.match(/subtitle:\s*\{\s*\n?\s*ar:\s*"([^"]+)"/);
    const description = rest.match(/description:\s*\{\s*\n?\s*ar:\s*"([^"]+)"/);
    const seo = own.match(/seo:\s*\{([\s\S]*?)\n {4}\},/)?.[1] ?? "";
    entries.push({
      slug: match[1],
      // A product on sale only until the year-end bundle's end. يُباع حتى نهاية العرض.
      until: /until:\s*BUNDLE_ENDS/.test(own) ? bundleEnds : undefined,
      title: title?.[1] ?? "",
      subtitle: subtitle?.[1] ?? "",
      description: description?.[1] ?? "",
      seoTitle: seo.match(/title:\s*\{\s*ar:\s*"([^"]+)"/)?.[1],
      seoDescription: seo.match(/description:\s*\{\s*\n?\s*ar:\s*"([^"]+)"/)?.[1],
    });
  });
  return entries;
};

/** The year-end bundle's end, from src/data/offer.ts. */
const bundleEnds = fs.readFileSync(path.join(root, "src/data/offer.ts"), "utf8").match(/export const BUNDLE_ENDS = "([^"]+)";/)?.[1];

const products = readEntries("src/data/products.ts");
const recipes = [...readEntries("src/data/recipes.ts"), ...readEntries("src/data/recipes.extra.ts")];
const clips = readEntries("src/data/videos.ts");
const guides = readEntries("src/data/guides.ts");

const brand = "ذا إديبل كودكس";
const productSuffix = "تحميل فوري · استرداد خلال ٣٠ يوماً";
const recipeSuffix = "وصفة مجانية مصوّرة خطوة بخطوة من ذا إديبل كودكس";

export const routes = [
  {
    path: "/",
    priority: "1.0",
    changefreq: "weekly",
    title: "📖 كتاب وصفات PDF: ٣٩٥ وصفة تجعلك تطبخ كالمطاعم 👨‍🍳",
    description:
      "🍽️ تخيّل عائلتك تسكت من أول لقمة… ثم تسألك: «من وين تعلّمتها؟» كتاب وصفات PDF بالعربي والإنجليزي: ٣٩٥ وصفة مصوّرة خطوة بخطوة وعلم المطبخ. ✨ تحميل فوري.",
  },
  {
    path: "/shop",
    priority: "0.9",
    changefreq: "weekly",
    title: "المتجر: كتاب الطبخ الكامل، ٣٩٥ وصفة",
    description:
      "كتاب ذا إديبل كودكس: ٣٩٥ وصفة مصوّرة بـ ١٤٫٩٩ دولاراً، وفلافل VIP: ٢٨ وصفة فلافل صحية بالفرن بـ ١٩٫٩٩ دولاراً. تحميل فوري، واسترداد خلال ٣٠ يوماً.",
  },
  ...products.map((product) => ({
    path: `/shop/${product.slug}`,
    // Past its end, the page stays (and says noindex) but leaves the sitemap.
    // بعد انتهاء العرض تبقى الصفحة لكنها تخرج من خريطة الموقع.
    unlisted: Boolean(product.until) && Date.now() >= Date.parse(product.until),
    priority: "0.9",
    changefreq: "weekly",
    title: product.seoTitle ?? product.title,
    description: product.seoDescription ?? `${product.subtitle} · ${productSuffix}`,
  })),
  {
    path: "/recipes",
    priority: "0.9",
    changefreq: "weekly",
    title: "٥٨ وصفة مجانية مصوّرة",
    description:
      "وصفات مجانية من الكتاب — المقلوبة، الكبة، الفتوش، الكوكيز، اللازانيا، دجاج ماري مي وباستا الفيتا وغيرها. مقادير دقيقة، خطوات واضحة، وصورة للطبق النهائي.",
  },
  ...recipes.map((recipe) => ({
    path: `/recipes/${recipe.slug}`,
    priority: "0.8",
    changefreq: "monthly",
    title: `طريقة عمل ${recipe.title}`,
    description: `${recipe.subtitle} · ${recipeSuffix}`,
  })),
  {
    path: "/videos",
    priority: "0.8",
    changefreq: "monthly",
    title: "تقنيات مطبخ مصوّرة",
    description:
      "مقاطع قصيرة من مطبخ محترف: لماذا تتسرّب الجبنة المقلية، متى ينفصل الهولنديز، وكيف يُضغط الأرز المقرمش. قاعدة واحدة في كل مقطع.",
  },
  ...clips.map((clip) => ({
    path: `/videos/${clip.slug}`,
    priority: "0.7",
    changefreq: "monthly",
    title: clip.title,
    description: clip.description,
  })),
  {
    path: "/guides",
    priority: "0.8",
    changefreq: "weekly",
    title: "أدلة الطبخ — وصفات الترند وأفكار العشاء",
    description:
      "أدلة من الشيف أحمد سلامة: طبخات سهلة، أفكار غداء، سلطات، شوربات، سحور وإفطار رمضان، أكلات عزايم، طبخات لحمة ودجاج، أكلات عربية، خبز بيتي، حلويات سهلة، فطور ووصفات الترند.",
  },
  ...guides.map((guide) => ({
    path: `/guides/${guide.slug}`,
    priority: "0.8",
    changefreq: "monthly",
    title: guide.title,
    description: guide.description,
  })),
  {
    path: "/about",
    priority: "0.6",
    changefreq: "monthly",
    title: "الشيف أحمد سلامة",
    description:
      "قصة المطبخ الذي وُلد منه ذا إديبل كودكس — من الخدمة اليومية إلى كتاب من ٣٩٥ وصفة مصوّرة.",
  },
  {
    path: "/faq",
    priority: "0.6",
    changefreq: "monthly",
    title: "الأسئلة الشائعة — الشراء والتحميل",
    description:
      "كل ما تحتاج معرفته قبل الشراء: صيغ الملفات، طريقة التحميل، اللغات، طرق الدفع، وسياسة الاسترداد خلال ٣٠ يوماً.",
  },
  {
    path: "/contact",
    priority: "0.5",
    changefreq: "monthly",
    title: "تواصل معنا",
    description: "أسئلة عن الكتاب أو عن طلبك؟ راسلنا على واتساب ونردّ خلال ساعات.",
  },
  {
    path: "/policies/privacy",
    priority: "0.3",
    changefreq: "yearly",
    title: "سياسة الخصوصية",
    description: "كيف نتعامل مع بياناتك عند الشراء من ذا إديبل كودكس.",
  },
  {
    path: "/policies/terms",
    priority: "0.3",
    changefreq: "yearly",
    title: "الشروط والأحكام",
    description: "شروط استخدام الموقع وشراء الإصدارات الرقمية.",
  },
  {
    path: "/policies/refund",
    priority: "0.3",
    changefreq: "yearly",
    title: "سياسة الاسترداد",
    description: "استرداد كامل خلال ٣٠ يوماً من الشراء، دون أسئلة.",
  },
];

export const pageTitle = (route) => `${route.title} | ${brand}`;

/**
 * The address a route is served from. Each page is written as
 * <path>/index.html, and GitHub Pages answers "/shop" with a 301 to
 * "/shop/" — so the sitemap and canonicals must name the slashed form, or
 * Google is handed a redirect instead of a page.
 * العنوان الذي تُخدَم منه الصفحة فعلاً، بالشرطة الأخيرة.
 */
export const pageUrl = (route) => `${origin}${route.path.endsWith("/") ? route.path : `${route.path}/`}`;

/**
 * The English twin of an address. Arabic lives at the root, English under
 * /en — the same rule as src/i18n/locale-path.ts.
 * العنوان الإنجليزي المقابل: العربية في الجذر والإنجليزية تحت /en.
 */
export const enPath = (path) => (path === "/" ? "/en/" : `/en${path}`);

/** Both addresses of a route, for hreflang. */
export const alternates = (route) => ({
  ar: pageUrl(route),
  en: pageUrl({ path: enPath(route.path) }),
});
