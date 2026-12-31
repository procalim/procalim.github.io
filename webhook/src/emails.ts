import type { Localized, Product } from "./products";
import type { Links } from "./downloads";

/**
 * The two emails a buyer receives: an order confirmation the moment they pay,
 * and a review request a few days later. Arabic first with the English
 * underneath, because the payment does not say which language the buyer
 * shopped in.
 *
 * Built the way email has to be: tables, inline styles and hosted images,
 * because Gmail and Outlook drop most of what a web page relies on. The one
 * <style> block only adds a gentle fade-in and a shimmer on the button for
 * the mail apps that run CSS animation (Apple Mail, iOS); everywhere else the
 * email looks the same, just still.
 * رسالتان: تأكيد الطلب فور الدفع، وطلب تقييم بعد أيام — بالعربية ثم الإنجليزية.
 */
export type Email = { subject: string; html: string; text: string };

/** The site's own black, and the warm brown of its cards. أسود الموقع وبنّي بطاقاته. */
const INK = "#050505";
const CARD = "#1A1108";
const GOLD = "#C9A227";
const IVORY = "#F7F3EA";
const MUTED = "#C4BDAF";
const SITE = "https://ediblecodex.com";
const CREST = `${SITE}/brand/email/crest.jpg`;
const INSTAGRAM = "https://instagram.com/chef_ahmet_salameh";

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

type Lang = "ar" | "en";
const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");
const alignOf = (lang: Lang) => (lang === "ar" ? "right" : "left");
const fontOf = (lang: Lang) =>
  lang === "ar" ? "Tahoma,'Segoe UI',Arial,sans-serif" : "'Helvetica Neue',Helvetica,Arial,sans-serif";

const row = (inner: string, padding = "0 32px") =>
  `<tr><td style="padding:${padding}">${inner}</td></tr>`;

const button = (href: string, label: string) => `
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto">
  <tr><td class="cta" align="center" bgcolor="${GOLD}" style="border-radius:6px;background:${GOLD};background-image:linear-gradient(90deg,${GOLD} 0%,#E4C55A 50%,${GOLD} 100%)">
    <a href="${escape(href)}" target="_blank" style="display:inline-block;padding:16px 40px;font-family:Tahoma,Arial,sans-serif;font-size:17px;font-weight:bold;color:${INK};text-decoration:none;border-radius:6px">${escape(label)}</a>
  </td></tr>
</table>`;

const eyebrow = (text: string, lang: Lang) =>
  `<p style="margin:0 0 10px;font-family:${fontOf(lang)};font-size:12px;letter-spacing:${lang === "en" ? "3px" : "0"};text-transform:uppercase;color:${GOLD};text-align:center">${escape(text)}</p>`;

const headline = (text: string, lang: Lang) =>
  `<h1 dir="${dirOf(lang)}" style="margin:0 0 12px;font-family:Georgia,'Times New Roman',serif;font-size:30px;line-height:1.3;font-weight:normal;color:${IVORY};text-align:center">${escape(text)}</h1>`;

const paragraph = (text: string, lang: Lang, color = MUTED, size = 16) =>
  `<p dir="${dirOf(lang)}" style="margin:0 0 16px;font-family:${fontOf(lang)};font-size:${size}px;line-height:1.8;color:${color};text-align:${alignOf(lang)}">${text}</p>`;

const divider = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:28px 0"><div style="height:1px;line-height:1px;font-size:1px;background:${GOLD};opacity:.35">&nbsp;</div></td></tr></table>`;

const features = (items: Localized[], lang: Lang) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" dir="${dirOf(lang)}">${items
    .map(
      (f) => `<tr>
  <td width="28" valign="top" style="padding:6px 0;font-family:Arial,sans-serif;font-size:16px;color:${GOLD};text-align:${alignOf(lang)}">✦</td>
  <td valign="top" style="padding:6px 0;font-family:${fontOf(lang)};font-size:15px;line-height:1.6;color:${IVORY};text-align:${alignOf(lang)}">${escape(f[lang])}</td>
</tr>`,
    )
    .join("")}</table>`;

/** The product card: hero image, name, tagline. */
const productCard = (product: Product) => `
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${CARD};border:1px solid rgba(201,162,39,.35);border-radius:10px;overflow:hidden">
  <tr><td class="fade"><img src="${escape(product.image)}" width="534" alt="${escape(product.name.en)}" style="display:block;width:100%;max-width:534px;height:auto;border:0"></td></tr>
  <tr><td style="padding:22px 24px 6px;text-align:center">
    <p style="margin:0 0 4px;font-family:Georgia,serif;font-size:24px;color:${IVORY}">${escape(product.name.ar)}</p>
    <p style="margin:0 0 10px;font-family:Georgia,serif;font-size:15px;font-style:italic;color:${GOLD}">${escape(product.name.en)}</p>
  </td></tr>
  <tr><td dir="rtl" style="padding:0 24px 22px;text-align:center;font-family:${fontOf("ar")};font-size:14px;line-height:1.7;color:${MUTED}">${escape(product.tagline.ar)}<br><span dir="ltr">${escape(product.tagline.en)}</span></td></tr>
</table>`;

const summary = (product: Product, reference: string, lang: Lang) => {
  const label = lang === "ar" ? { title: "ملخّص الطلب", item: "المنتج", total: "المبلغ", ref: "رقم الطلب" }
                              : { title: "Order summary", item: "Item", total: "Total", ref: "Order no." };
  const line = (k: string, v: string, mono = false) => `<tr>
  <td style="padding:8px 0;font-family:${fontOf(lang)};font-size:14px;color:${MUTED};text-align:${alignOf(lang)}">${k}</td>
  <td style="padding:8px 0;font-family:${mono ? "'Courier New',monospace" : fontOf(lang)};font-size:14px;color:${IVORY};text-align:${lang === "ar" ? "left" : "right"}" dir="ltr">${v}</td>
</tr>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" dir="${dirOf(lang)}" style="background:${CARD};border-radius:8px">
  <tr><td colspan="2" style="padding:16px 20px 4px;font-family:${fontOf(lang)};font-size:13px;letter-spacing:${lang === "en" ? "2px" : "0"};text-transform:uppercase;color:${GOLD};text-align:${alignOf(lang)}">${label.title}</td></tr>
  <tr><td colspan="2" style="padding:0 20px 12px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
    ${line(label.item, escape(product.name[lang]))}
    ${line(label.total, escape(product.price[lang]))}
    ${line(label.ref, escape(reference), true)}
  </table></td></tr>
</table>`;
};

const steps = (lang: Lang, direct = false) => {
  const items = direct
    ? lang === "ar"
      ? ["اضغط زر النسخة التي تريدها أعلاه: العربية أو الإنجليزية، أو الاثنتين.", "يبدأ التحميل فوراً. على الآيفون اضغط «تنزيل»، وتجد الملف في تطبيق «الملفات».", "الروابط شخصية لك: تعمل ٣٠ يوماً ولعشر تحميلات لكل نسخة. احفظ الملف على جهازك، فهو لك مدى الحياة."]
      : ["Tap the edition you want above: Arabic, English, or both.", "The download starts at once. On iPhone, tap “Download” and find the file in the Files app.", "These links are yours: they work for 30 days and 10 downloads per edition. Keep the file on your device — it's yours for life."]
    : lang === "ar"
      ? ["اضغط زر «افتح المحتوى» أعلاه.", "سجّل الدخول في Whop بنفس هذا الإيميل.", "حمّل الملف أو اقرأه مباشرة — واحفظه على جهازك."]
      : ["Tap “Open your content” above.", "Sign in to Whop with this same email.", "Download or read it right away — it's yours for life."];
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" dir="${dirOf(lang)}">${items
    .map(
      (text, i) => `<tr>
  <td width="40" valign="top" style="padding:6px 0"><div style="width:28px;height:28px;line-height:28px;border-radius:14px;border:1px solid ${GOLD};text-align:center;font-family:Georgia,serif;font-size:14px;color:${GOLD}">${i + 1}</div></td>
  <td valign="middle" style="padding:6px 0;font-family:${fontOf(lang)};font-size:15px;line-height:1.6;color:${IVORY};text-align:${alignOf(lang)}">${escape(text)}</td>
</tr>`,
    )
    .join("")}</table>`;
};

/** Five stars, each a link: one address for all, or one per number of stars. */
const stars = (href: string | ((n: number) => string)) =>
  `<p style="margin:0 0 6px;text-align:center;font-size:34px;letter-spacing:6px;line-height:1">${[1, 2, 3, 4, 5]
    .map((n) => `<a href="${escape(typeof href === "string" ? href : href(n))}" target="_blank" title="${n}/5" style="color:${GOLD};text-decoration:none">★</a>`)
    .join("")}</p>`;

const footer = `
<tr><td style="padding:28px 32px 36px;text-align:center;border-top:1px solid rgba(201,162,39,.2)">
  <p style="margin:0 0 10px;font-family:Georgia,serif;font-size:14px;letter-spacing:3px;color:${GOLD}">THE EDIBLE CODEX</p>
  <p style="margin:0 0 14px;font-family:Arial,sans-serif;font-size:13px;line-height:1.8">
    <a href="${SITE}" target="_blank" style="color:${MUTED};text-decoration:none">ediblecodex.com</a>
    <span style="color:#6B5A2E">&nbsp;·&nbsp;</span>
    <a href="${INSTAGRAM}" target="_blank" style="color:${MUTED};text-decoration:none">Instagram</a>
  </p>
  <p dir="rtl" style="margin:0;font-family:${fontOf("ar")};font-size:12px;line-height:1.7;color:#958D7E">وصلتك هذه الرسالة لأنك طلبت من ذا إديبل كودكس. لإيقاف الرسائل، رد بكلمة «إلغاء».<br><span dir="ltr">You're receiving this because you ordered from The Edible Codex. Reply "unsubscribe" to stop these emails.</span></p>
</td></tr>`;

const shell = (preheader: string, rows: string) => `<!doctype html>
<html lang="ar" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark">
<title>The Edible Codex</title>
<style>
  @keyframes fadeUp { from { opacity: 0; transform: translateY(12px) } to { opacity: 1; transform: none } }
  @keyframes shimmer { 0% { background-position: -200% 0 } 100% { background-position: 200% 0 } }
  .fade { animation: fadeUp .9s ease-out both }
  .cta { background-size: 200% 100% !important; animation: shimmer 3.5s linear infinite }
  @media (prefers-reduced-motion: reduce) { .fade, .cta { animation: none !important } }
  @media (max-width: 620px) { .wrap { width: 100% !important } h1 { font-size: 26px !important } }
</style>
</head>
<body style="margin:0;padding:0;background:${INK};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${INK}">${escape(preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${INK}" style="background:${INK}">
<tr><td align="center" style="padding:24px 12px">
<table role="presentation" class="wrap" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:${INK};border:1px solid rgba(201,162,39,.25);border-radius:12px">
  <tr><td style="height:4px;line-height:4px;font-size:4px;background:${GOLD};border-radius:12px 12px 0 0">&nbsp;</td></tr>
  <tr><td style="padding:32px 32px 8px;text-align:center">
    <img src="${CREST}" width="84" height="84" alt="The Edible Codex" style="display:inline-block;border:0">
    <p style="margin:12px 0 0;font-family:Georgia,serif;font-size:13px;letter-spacing:4px;color:${GOLD}">THE EDIBLE CODEX</p>
  </td></tr>
  ${rows}
  ${footer}
</table>
</td></tr></table>
</body></html>`;

const LABELS = {
  ar: {
    ar: "⬇️ حمّل الكتاب بالعربي",
    en: "⬇️ حمّل النسخة الإنجليزية",
    "falafel-ar": "🧆 تحميل فلافل VIP بالعربي",
    "falafel-en": "🧆 تحميل فلافل VIP بالإنجليزي",
    open: "افتح المحتوى الآن ←",
    gift: "🎁 وهديتك مع الكتاب: Falafel VIP، ٢٨ وصفة فلافل صحية بالفرن",
    second: "🧆 وكتابك الثاني: Falafel VIP، ٢٨ وصفة فلافل صحية بالفرن",
  },
  en: {
    ar: "⬇️ Download the Arabic edition",
    en: "⬇️ Download in English",
    "falafel-ar": "🧆 Download Falafel VIP (Arabic)",
    "falafel-en": "🧆 Download Falafel VIP (English)",
    open: "Open your content →",
    gift: "🎁 Your gift with the book: Falafel VIP, 28 healthy baked falafel recipes",
    second: "🧆 And your second book: Falafel VIP, 28 healthy baked falafel recipes",
  },
} as const;
const BOOK_FILES = ["ar", "en"] as const;
const BONUS_FILES = ["falafel-ar", "falafel-en"] as const;
const gap = `<div style="height:12px;line-height:12px;font-size:12px">&nbsp;</div>`;

/**
 * The download buttons: the cookbook's editions first, then Falafel VIP's —
 * the second book of the bundle, or the launch offer's gift; Falafel VIP
 * bought alone has only its own. With no files, the one button to the content.
 */
const access = (product: Product, links: Links | undefined, lang: Lang) => {
  const labels = LABELS[lang];
  const book = BOOK_FILES.filter((edition) => links?.[edition]).map((edition) => button(links![edition]!, labels[edition]));
  const bonus = BONUS_FILES.filter((edition) => links?.[edition]).map((edition) => button(links![edition]!, labels[edition]));
  if (!book.length && !bonus.length) return button(product.url, labels.open);
  if (!book.length) return bonus.join(gap);
  return (
    book.join(gap) +
    (bonus.length
      ? `<p dir="${lang === "ar" ? "rtl" : "ltr"}" style="margin:24px 0 12px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6;color:${GOLD};text-align:center">${product.editions ? labels.second : labels.gift}</p>` +
        bonus.join(gap)
      : "")
  );
};

export const thankYouEmail = (product: Product, reference: string, links?: Links): Email => {
  const direct = Boolean(links && Object.keys(links).length);
  // Falafel VIP is a gift only when the launch offer added it to the book.
  const gift = (lang: Lang) => (product.editions ? "" : lang === "ar" ? " (هدية)" : " (gift)");
  const books = Number(Boolean(links?.ar || links?.en)) + Number(Boolean(links?.["falafel-ar"] || links?.["falafel-en"]));
  const textLinks = (lang: Lang) =>
    direct
      ? [
          links!.ar ? `${lang === "ar" ? "حمّل الكتاب بالعربي" : "Arabic edition"}: ${links!.ar}` : "",
          links!.en ? `${lang === "ar" ? "النسخة الإنجليزية" : "English edition"}: ${links!.en}` : "",
          links!["falafel-ar"] ? `${lang === "ar" ? "فلافل VIP بالعربي" : "Falafel VIP, Arabic"}${gift(lang)}: ${links!["falafel-ar"]}` : "",
          links!["falafel-en"] ? `${lang === "ar" ? "فلافل VIP بالإنجليزي" : "Falafel VIP, English"}${gift(lang)}: ${links!["falafel-en"]}` : "",
        ].filter(Boolean)
      : [lang === "ar" ? `افتح المحتوى: ${product.url}` : `Open your content: ${product.url}`];
  const html = shell(
    direct
      ? books > 1
        ? `كتبك جاهزة للتحميل — ${product.name.ar}، بالعربي والإنجليزي · Your books are ready to download.`
        : `كتابك جاهز للتحميل — ${product.name.ar}، بالعربي والإنجليزي · Your book is ready to download.`
      : `طلبك جاهز — ${product.name.ar}. افتح المحتوى من هنا · Your order is ready.`,
    [
      row(`${eyebrow("✓ تمّ تأكيد طلبك", "ar")}${headline("طلبك جاهز! 🎉", "ar")}${paragraph(
        `شكراً لك على ثقتك. <strong style="color:${IVORY}">${escape(product.name.ar)}</strong> صار لك الآن — تقدر توصل له بضغطة واحدة.`,
        "ar",
        MUTED,
        16,
      ).replace("text-align:right", "text-align:center")}`, "16px 32px 8px"),
      row(productCard(product), "12px 32px 8px"),
      row(paragraph(escape(product.description.ar), "ar"), "20px 32px 0"),
      row(features(product.features, "ar"), "0 32px 8px"),
      row(access(product, links, "ar"), "24px 32px 28px"),
      row(summary(product, reference, "ar"), "0 32px 24px"),
      row(`${paragraph(`<strong style="color:${GOLD}">${direct ? (books > 1 ? "كيف تحمّل كتبك" : "كيف تحمّل كتابك") : "كيف توصل لمحتواك"}</strong>`, "ar", IVORY, 15)}${steps("ar", direct)}`, "0 32px 8px"),
      row(paragraph("إذا احتجت أي مساعدة، رد على هذا الإيميل مباشرة وراح نساعدك. 🤍", "ar", MUTED, 15), "16px 32px 0"),
      row(divider),
      row(`${eyebrow("Order confirmed", "en")}${headline("Your order is ready", "en")}${paragraph(
        `Thank you. <strong style="color:${IVORY}">${escape(product.name.en)}</strong> is yours now — one tap away.`,
        "en",
      ).replace("text-align:left", "text-align:center")}`, "0 32px 8px"),
      row(paragraph(escape(product.description.en), "en"), "8px 32px 0"),
      row(features(product.features, "en"), "0 32px 8px"),
      row(access(product, links, "en"), "24px 32px 28px"),
      row(summary(product, reference, "en"), "0 32px 24px"),
      row(steps("en", direct), "0 32px 8px"),
      row(paragraph("Need a hand? Just reply to this email and we'll help.", "en", MUTED, 15), "16px 32px 28px"),
    ].join(""),
  );
  return {
    subject: `طلبك جاهز! 🎉 ${product.name.ar} · Your Edible Codex order is ready`,
    html,
    text: [
      "طلبك جاهز! 🎉",
      `شكراً لك! ${product.name.ar} صار لك الآن.`,
      product.description.ar,
      ...product.features.map((f) => `• ${f.ar}`),
      ...textLinks("ar"),
      `المبلغ: ${product.price.ar} · رقم الطلب: ${reference}`,
      "إذا احتجت أي مساعدة، رد على هذا الإيميل وراح نساعدك.",
      "",
      "Your order is ready",
      `Thank you! ${product.name.en} is yours now.`,
      product.description.en,
      ...product.features.map((f) => `• ${f.en}`),
      ...textLinks("en"),
      `Total: ${product.price.en} · Order no. ${reference}`,
      "Need a hand? Just reply to this email and we'll help.",
      "",
      "The Edible Codex · https://ediblecodex.com",
    ].join("\n"),
  };
};

/**
 * Where a buyer leaves their review. A book bought on the site is reviewed
 * on its own page there, so the stars count on Google; `?rate=` only
 * pre-selects the stars, the buyer still taps to send. Anything else is
 * reviewed where it was delivered.
 * الكتاب يُقيَّم على صفحته في الموقع لتظهر النجوم في جوجل.
 */
const reviewLink = (product: Product, lang: Lang, n?: number) =>
  product.download
    ? `${SITE}${lang === "en" ? "/en" : ""}/shop/${product.slug ?? product.download}/${n ? `?rate=${n}` : ""}#reviews`
    : product.url;

export const reviewEmail = (product: Product): Email => {
  const ar = reviewLink(product, "ar");
  const en = reviewLink(product, "en");
  const backAr = product.download
    ? "وروابط التحميل موجودة في إيميل الشكر، لو احتجت تحمّل الكتاب مرة ثانية."
    : `ولو احتجت ترجع للمحتوى، نفس الرابط يوديك له: <a href="${escape(product.url)}" style="color:${GOLD}">${escape(product.url)}</a>`;
  const backEn = product.download
    ? "Your download links are in the thank-you email, if you need the book again."
    : `The same link takes you back to your content: <a href="${escape(product.url)}" style="color:${GOLD}">${escape(product.url)}</a>`;
  const html = shell(
    `وش رأيك بـ ${product.name.ar}؟ قيّمنا بنقرة · How's it going so far?`,
    [
      row(`${eyebrow("رأيك يهمّنا", "ar")}${headline("وش رأيك بتجربتك؟", "ar")}${paragraph(
        `صار لك أيام مع <strong style="color:${IVORY}">${escape(product.name.ar)}</strong> — جربت شي منه؟ نحب نسمع رأيك.`,
        "ar",
      ).replace("text-align:right", "text-align:center")}`, "16px 32px 8px"),
      row(productCard(product), "12px 32px 8px"),
      row(`${paragraph("اضغط على عدد النجوم وقيّمنا — تاخذ دقيقة وتفرق معنا كثير:", "ar", IVORY, 15).replace("text-align:right", "text-align:center")}${stars((n) => reviewLink(product, "ar", n))}`, "24px 32px 8px"),
      row(button(ar, "قيّم تجربتك ←"), "16px 32px 16px"),
      row(paragraph(backAr, "ar", MUTED, 14), "8px 32px 0"),
      row(divider),
      row(`${eyebrow("We'd love your thoughts", "en")}${headline("How's it going so far?", "en")}${paragraph(
        `It's been a few days with <strong style="color:${IVORY}">${escape(product.name.en)}</strong>. Tried something yet? A quick review means a lot to us.`,
        "en",
      ).replace("text-align:left", "text-align:center")}`, "0 32px 8px"),
      row(stars((n) => reviewLink(product, "en", n)), "8px 32px 8px"),
      row(button(en, "Leave a quick review →"), "16px 32px 16px"),
      row(paragraph(backEn, "en", MUTED, 14), "8px 32px 28px"),
    ].join(""),
  );
  return {
    subject: `وش رأيك بتجربتك؟ ⭐ ${product.name.ar} · How's it going so far?`,
    html,
    text: [
      `جربت ${product.name.ar}؟ نحب نسمع رأيك! خذ دقيقة وقيّمنا من هنا: ${ar}`,
      product.download ? "وروابط التحميل موجودة في إيميل الشكر." : `ولو احتجت ترجع للمحتوى، نفس الرابط يوديك له: ${product.url}`,
      "",
      `Tried ${product.name.en} yet? We'd love a quick review: ${en}`,
      product.download ? "Your download links are in the thank-you email." : `The same link takes you back to your content: ${product.url}`,
      "",
      "The Edible Codex · https://ediblecodex.com",
    ].join("\n"),
  };
};

/**
 * The updated edition of a book someone already owns: what changed, their
 * new download buttons, and the review request in the same email. Sent by
 * ./updates, one buyer at a time. Bought `together`, the two books are rated
 * once, on the page that sells them both; otherwise each has its own stars.
 * النسخة الجديدة من كتاب المشتري: ما تغيّر، وأزرار التحميل، وطلب التقييم.
 */
export const updateEmail = (product: Product, links: Links, together = false): Email => {
  const codex = Boolean(links.ar || links.en);
  const falafel = Boolean(links["falafel-ar"] || links["falafel-en"]);
  const both = codex && falafel;
  const T = {
    ar: {
      eyebrow: "هاي إلك، بدون ما تدفع إشي",
      title: both ? "نسخة جديدة من كتابينك" : "نسخة جديدة من كتابك",
      intro: both ? "جدّدنا الكتابين اللي معك، وهاي نسختك الجديدة منهم:" : "جدّدنا الكتاب اللي اشتريته، وهاي نسختك الجديدة منه:",
      codex: "ذا إديبل كودكس: غلاف جديد، ومقادير كل وصفة صارت مكتوبة بدقة. بالغرام بالنسخة العربية، وبالكوب والملعقة بالإنجليزية",
      falafel: "فلافل VIP: غلاف جديد، ونفس الـ٢٨ وصفة",
      note: "الأزرار بتشتغل ٣٠ يوم. احفظ الملف على جهازك وبضل معك.",
      ask: together ? "طبخت منهم؟ قيّمهم بصراحة" : "طبخت منه؟ قيّمه بصراحة",
      askLine: "اضغط على عدد النجوم، وإذا بتحب اكتب كلمتين. رأيك بيساعد غيرك يقرر.",
      write: "✍️ اكتب رأيك هون…",
      names: ["ذا إديبل كودكس", "فلافل VIP", "الكتابين مع بعض"],
      help: "في مشكلة بالتحميل أو سؤال عن وصفة؟ رد على هالإيميل. 🤍",
    },
    en: {
      eyebrow: "Yours, at no extra cost",
      title: both ? "New editions of both your books" : "A new edition of your book",
      intro: both ? "We've updated both your books. Here are your new copies:" : "We've updated the book you bought. Here's your new copy:",
      codex: "The Edible Codex: a new cover, and exact amounts in every recipe. Cups and spoons in the English edition, grams in the Arabic one",
      falafel: "Falafel VIP: a new cover, and the same 28 recipes",
      note: "The buttons work for 30 days. Save the file on your device and it stays with you.",
      ask: together ? "Cooked from them? Rate them honestly" : "Cooked from it? Rate it honestly",
      askLine: "Tap the number of stars, and add a few words if you like. It helps the next person decide.",
      write: "✍️ Write your review here…",
      names: ["The Edible Codex", "Falafel VIP", "Both books together"],
      help: "Trouble downloading, or a question about a recipe? Just reply to this email.",
    },
  } as const;
  const books = together ? [{ slug: "the-edible-codex-falafel-vip", i: 2 as const }] : [
    ...(codex ? [{ slug: "the-edible-codex", i: 0 as const }] : []),
    ...(falafel ? [{ slug: "falafel-vip", i: 1 as const }] : []),
  ];
  const rate = (slug: string, lang: Lang, n?: number) => `${SITE}${lang === "en" ? "/en" : ""}/shop/${slug}/${n ? `?rate=${n}` : ""}#reviews`;
  // Mail apps drop real form fields, so this box opens the one on the book's page.
  // تطبيقات البريد تحذف خانات الكتابة، فهذا المربع يفتح خانة الكتابة في صفحة الكتاب.
  const writeBox = (slug: string, lang: Lang) =>
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:10px 0 12px"><tr><td style="background:${INK};border:1px solid rgba(201,162,39,.55);border-radius:8px">` +
    `<a href="${SITE}${lang === "en" ? "/en" : ""}/shop/${slug}/#write-review" target="_blank" dir="${dirOf(lang)}" style="display:block;padding:14px 16px 34px;font-family:${fontOf(lang)};font-size:15px;line-height:1.5;color:${MUTED};text-align:${alignOf(lang)};text-decoration:none">${T[lang].write}</a></td></tr></table>`;
  const centred = (html: string) => html.replace(/text-align:(right|left)/, "text-align:center");
  const news = (lang: Lang) => [
    ...(codex ? [{ ar: T.ar.codex, en: T.en.codex }] : []),
    ...(falafel ? [{ ar: T.ar.falafel, en: T.en.falafel }] : []),
  ].map((item) => item[lang]);
  const part = (lang: Lang) => {
    const t = T[lang];
    return [
      row(`${eyebrow(t.eyebrow, lang)}${headline(t.title, lang)}${centred(paragraph(t.intro, lang))}`, "16px 32px 8px"),
      lang === "ar" ? row(`<img class="fade" src="${escape(product.image)}" width="534" alt="${escape(product.name.en)}" style="display:block;width:100%;max-width:534px;height:auto;border:0;border-radius:10px">`, "4px 32px 8px") : "",
      row(features(news(lang).map((text) => ({ ar: text, en: text })), lang), "12px 32px 0"),
      row(access(product, links, lang), "24px 32px 8px"),
      row(centred(paragraph(t.note, lang, MUTED, 14)), "8px 32px 16px"),
      row(
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${CARD};border-radius:10px"><tr><td style="padding:22px 20px 14px">` +
          `<p dir="${dirOf(lang)}" style="margin:0 0 8px;font-family:${fontOf(lang)};font-size:19px;font-weight:bold;color:${IVORY};text-align:center">${t.ask}</p>` +
          centred(paragraph(t.askLine, lang, MUTED, 14)) +
          books
            .map(
              (book) =>
                (books.length > 1 ? `<p style="margin:10px 0 4px;font-family:${fontOf(lang)};font-size:14px;color:${GOLD};text-align:center">${t.names[book.i]}</p>` : "") +
                stars((n) => rate(book.slug, lang, n)) +
                writeBox(book.slug, lang),
            )
            .join("") +
          `</td></tr></table>`,
        "0 32px 16px",
      ),
      row(centred(paragraph(t.help, lang, MUTED, 14)), "0 32px 4px"),
    ].join("");
  };
  const files = (lang: Lang) =>
    ([["ar", "العربية", "Arabic"], ["en", "الإنجليزية", "English"], ["falafel-ar", "فلافل VIP بالعربي", "Falafel VIP, Arabic"], ["falafel-en", "فلافل VIP بالإنجليزي", "Falafel VIP, English"]] as const)
      .filter(([edition]) => links[edition])
      .map(([edition, ar, en]) => `${lang === "ar" ? ar : en}: ${links[edition]}`);
  const text = (lang: Lang) => {
    const t = T[lang];
    return [t.title, t.intro, ...news(lang).map((item) => `• ${item}`), ...files(lang), t.note, "", t.ask, ...books.map((book) => `${t.names[book.i]}: ${rate(book.slug, lang)}`), t.help];
  };
  return {
    subject: both ? "نسخة جديدة من كتابينك 📕🧆 حمّلهم · New editions of your books" : `نسخة جديدة من كتابك ${codex ? "📕" : "🧆"} حمّلها · A new edition of your book`,
    html: shell(`${T.ar.intro} · ${T.en.intro}`, `${part("ar")}${row(divider)}${part("en")}${row("&nbsp;", "0 32px 12px")}`),
    text: [...text("ar"), "", ...text("en"), "", "The Edible Codex · https://ediblecodex.com"].join("\n"),
  };
};

/**
 * A one-off email for buyers who got the free guide before these emails
 * existed: the link to what they already own, a review request, and the
 * full book. Sent by scripts/send-catchup.ts, never by the webhook.
 * رسالة لمرة واحدة لمن حصل على الدليل المجاني قبل تفعيل الرسائل: رابط
 * المحتوى، وطلب تقييم، وعرض الكتاب الكامل.
 */
export const catchUpEmail = (gift: Product, book: Product, bookPage: Localized): Email => {
  const offer = (lang: Lang) => {
    const t = lang === "ar"
      ? { eyebrow: "الخطوة التالية في مطبخك", title: "جاهز للكتاب الكامل؟", price: "١٤٫٩٩ دولار فقط", was: "بدل ٢٩٫٩٩", cta: "احصل على الكتاب ←", note: "تحميل فوري · استرداد كامل خلال ٣٠ يوماً" }
      : { eyebrow: "The next step in your kitchen", title: "Ready for the full book?", price: "Just $14.99", was: "was $29.99", cta: "Get the book →", note: "Instant download · 30-day full refund" };
    return [
      row(`${eyebrow(t.eyebrow, lang)}${headline(t.title, lang)}`, "8px 32px 8px"),
      row(productCard(book), "8px 32px 8px"),
      row(features(book.features, lang), "16px 32px 8px"),
      row(`<p style="margin:0;text-align:center;font-family:Georgia,serif;font-size:28px;color:${GOLD}">${t.price} <span style="font-size:16px;color:${MUTED};text-decoration:line-through">${t.was}</span></p>`, "16px 32px 8px"),
      row(button(bookPage[lang], t.cta), "16px 32px 8px"),
      row(`<p style="margin:0;text-align:center;font-family:${fontOf(lang)};font-size:13px;color:${MUTED}">${t.note}</p>`, "8px 32px 8px"),
    ].join("");
  };

  const html = shell(
    `هديتك تنتظرك: ${gift.name.ar} — رابط الوصول بالداخل · Your free guide is waiting`,
    [
      row(`${eyebrow("🎁 هديتك تنتظرك", "ar")}${headline(`${gift.name.ar} — صارت لك`, "ar")}${paragraph(
        `حصلت قبل فترة على <strong style="color:${IVORY}">${escape(gift.name.ar)}</strong> من ذا إديبل كودكس، وحبينا نتأكد إنها وصلتك. هذا رابط الوصول المباشر:`,
        "ar",
      ).replace("text-align:right", "text-align:center")}`, "16px 32px 8px"),
      row(productCard(gift), "12px 32px 8px"),
      row(button(gift.url, "افتح الدليل الآن ←"), "24px 32px 12px"),
      row(paragraph("سجّل الدخول في Whop بنفس هذا الإيميل، وتلقى الدليل جاهز للتحميل.", "ar", MUTED, 14).replace("text-align:right", "text-align:center"), "0 32px 8px"),
      row(`${paragraph("وإذا جربت صلصة منها، قيّمنا بنقرة — يفرق معنا كثير:", "ar", IVORY, 15).replace("text-align:right", "text-align:center")}${stars(gift.url)}`, "16px 32px 8px"),
      row(divider),
      offer("ar"),
      row(divider),
      row(`${eyebrow("Your free guide is waiting", "en")}${headline(`${gift.name.en} — it's yours`, "en")}${paragraph(
        `You picked up <strong style="color:${IVORY}">${escape(gift.name.en)}</strong> from The Edible Codex, and we wanted to make sure it reached you. Here's your direct link:`,
        "en",
      ).replace("text-align:left", "text-align:center")}`, "0 32px 8px"),
      row(button(gift.url, "Open the guide →"), "16px 32px 12px"),
      row(`${paragraph("Tried one of the sauces? A one-tap review means a lot:", "en", IVORY, 15).replace("text-align:left", "text-align:center")}${stars(gift.url)}`, "8px 32px 8px"),
      row(divider),
      offer("en"),
      row(paragraph("Questions? Just reply to this email. · عندك سؤال؟ رد على هذا الإيميل مباشرة.", "en", MUTED, 13).replace("text-align:left", "text-align:center"), "16px 32px 28px"),
    ].join(""),
  );
  return {
    subject: `🎁 هديتك تنتظرك: ${gift.name.ar} · Your free guide is waiting`,
    html,
    text: [
      `هديتك تنتظرك: ${gift.name.ar}`,
      `رابط الوصول: ${gift.url}`,
      "سجّل الدخول في Whop بنفس هذا الإيميل.",
      `قيّمنا: ${gift.url}`,
      "",
      `جاهز للكتاب الكامل؟ ${book.name.ar} — ١٤٫٩٩ دولار بدل ٢٩٫٩٩: ${bookPage.ar}`,
      "",
      `Your free guide is waiting: ${gift.name.en} — ${gift.url}`,
      `Ready for the full book? ${book.name.en} — $14.99 (was $29.99): ${bookPage.en}`,
      "",
      "The Edible Codex · https://ediblecodex.com",
    ].join("\n"),
  };
};
