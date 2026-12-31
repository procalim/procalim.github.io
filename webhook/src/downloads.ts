/**
 * Book downloads · تحميل الكتاب
 *
 *   GET /api/download?payment=pay_…                 → { status, files? }
 *   GET /api/download/file?payment=…&lang=ar&sig=…  → the PDF itself
 *
 * Whop only takes the payment. When its webhook reports a paid book, the
 * payment is recorded here, and the buyer downloads the Arabic and English
 * editions straight from ediblecodex.com — from the thank-you page, and from
 * the same links in the thank-you email. No Whop sign-in, no app.
 *
 * The files sit in the ORDERS store, never in the public site, in pieces of
 * at most 20 MB (a stored value cannot pass 25 MB). The owner uploads them
 * from a private page (./books); `book:<product>:<lang>` names the current
 * pieces.
 *
 * A file link is signed per payment, so it cannot be made up from a payment
 * number. The thank-you page may ask for the links only in the first day
 * after paying, and only from the browser that asked first — the buyer's,
 * which asks the moment the payment goes through. That browser keeps a
 * cookie; anyone else opening a shared thank-you address is sent to the
 * email, which only the buyer has. Each link works
 * for 30 days after the payment and for 10 downloads per edition, so a link
 * posted somewhere cannot give the book away for long.
 *
 * One product's files are four editions: the cookbook in Arabic and English,
 * and Falafel VIP in Arabic and English. Each plan says which of them its
 * buyer gets (products.ts `editions`), and the payment's record keeps that
 * list: Falafel VIP alone gives its two files, the bundle all four. A link
 * to an edition outside the list is refused even though its signature is
 * good.
 *
 * A cookbook record without a list follows the launch offer: Falafel VIP
 * came free with every cookbook paid before BONUS_ENDS, and a payment made
 * after that time gets the book alone.
 * كل خطة تحدد ملفاتها: فلافل VIP وحده ملفّان، والباقة الأربعة. والكتاب وحده
 * كان معه فلافل VIP هدية قبل BONUS_ENDS فقط.
 * Whop يستلم الدفع فقط، والمشتري يحمّل الكتاب من الموقع مباشرة.
 * الرابط موقّع لكل دفعة، يعمل ٣٠ يوماً ولعشر تحميلات لكل نسخة.
 * صفحة الشكر تعطي الروابط لمتصفح المشتري وحده؛ من يفتح رابطها المنسوخ يُحال إلى الإيميل.
 */
import { json } from "./ratings";

export interface DownloadsEnv {
  ORDERS: KVNamespace;
  /** Keys the link signatures. The Resend key is secret already, so no new secret is needed. */
  EMAIL_API_KEY: string;
  /** When Falafel VIP stops coming with the book, as an ISO time. Unset or invalid: no bonus. */
  BONUS_ENDS?: string;
}

export type Edition = "ar" | "en" | "falafel-ar" | "falafel-en";
export const EDITIONS: readonly Edition[] = ["ar", "en", "falafel-ar", "falafel-en"];
/** The cookbook's own files. */
export const BOOK: readonly Edition[] = ["ar", "en"];
/** The Falafel VIP files: sold on their own and in the bundle, and the launch offer's bonus. */
export const BONUS: readonly Edition[] = ["falafel-ar", "falafel-en"];
export type Links = Partial<Record<Edition, string>>;

/**
 * `editions` are the files the plan sold; records written before plans
 * named them leave it out (see `editionsFor`). `claim` marks the browser the
 * thank-you page handed the links to.
 */
type Paid = { product: string; at: string; editions?: Edition[]; claim?: string };
/** Written by the sync workflow next to the pieces it uploads. */
type Manifest = { version: string; chunks: number; size: number; filename: string };

const SITE = "https://ediblecodex.com";
const DAY = 24 * 60 * 60 * 1000;
/** How long after paying the thank-you page can still fetch the links. */
const PAGE_WINDOW = DAY;
/** How long after paying a link keeps working. */
const LINK_DAYS = 30;
/** Downloads allowed per edition per payment. */
const MAX_DOWNLOADS = 10;
/** Records outlive the links a little, then clean themselves up. */
const KEEP = 60 * 24 * 60 * 60;

const PAYMENT = /^pay_[A-Za-z0-9]+$/;
const paidKey = (payment: string) => `paid:${payment}`;
export const bookKey = (product: string, lang: Edition) => `book:${product}:${lang}`;
const pieceKey = (product: string, lang: Edition, version: string, n: number) => `book:${product}:${lang}:${version}:${n}`;
const countKey = (payment: string, lang: Edition) => `downloads:${payment}:${lang}`;

const sign = async (env: DownloadsEnv, payment: string) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`edible-codex-downloads:${env.EMAIL_API_KEY}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(payment));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

/**
 * Remembers a paid order and the editions its plan sells, so its links can
 * be handed out. Called by the webhook.
 */
export const recordPaid = (env: DownloadsEnv, payment: string, product: string, editions?: readonly Edition[]) =>
  env.ORDERS.put(
    paidKey(payment),
    JSON.stringify({ product, at: new Date().toISOString(), ...(editions ? { editions: [...editions] } : {}) } satisfies Paid),
    { expirationTtl: KEEP },
  );

/**
 * The same for an updated book sent to someone who already owns it (see
 * ./updates). Its links live in that email only: the claim is one no browser
 * holds, so the thank-you page never hands them out.
 */
export const recordUpdate = async (env: DownloadsEnv, payment: string, product: string, editions: readonly Edition[]) => {
  const paid: Paid = { product, at: new Date().toISOString(), editions: [...editions], claim: "email" };
  await env.ORDERS.put(paidKey(payment), JSON.stringify(paid), { expirationTtl: KEEP });
  return paid;
};

/** Whether a book paid at `at` comes with Falafel VIP. */
export const withBonus = (env: DownloadsEnv, at: string) => {
  const ends = Date.parse(env.BONUS_ENDS ?? "");
  return Number.isFinite(ends) && Date.parse(at) < ends;
};

/** The editions one payment may download: its plan's list, or the cookbook with the launch bonus while it ran. */
export const editionsFor = (env: DownloadsEnv, paid: Pick<Paid, "at" | "editions">): readonly Edition[] =>
  paid.editions?.filter((lang) => EDITIONS.includes(lang)) ?? (withBonus(env, paid.at) ? EDITIONS : BOOK);

/**
 * The signed links for one payment, for its editions that are uploaded.
 * `paid` is its record; left out, it is read from the store.
 */
export const downloadLinks = async (
  env: DownloadsEnv,
  payment: string,
  product: string,
  paid?: Pick<Paid, "at" | "editions">,
): Promise<Links> => {
  const sig = await sign(env, payment);
  const record = paid ?? (await env.ORDERS.get<Paid>(paidKey(payment), "json")) ?? { at: new Date().toISOString() };
  const allowed = editionsFor(env, record);
  const links: Links = {};
  for (const lang of EDITIONS) {
    if (!allowed.includes(lang)) continue;
    if (await env.ORDERS.get(bookKey(product, lang))) {
      links[lang] = `${SITE}/api/download/file?payment=${payment}&lang=${lang}&sig=${sig}`;
    }
  }
  return links;
};

const page = (title: string, body: string, status: number) =>
  new Response(
    `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title></head>` +
      `<body style="margin:0;background:#050505;color:#f4efe4;font-family:Arial,sans-serif;padding:48px 20px;line-height:1.8;text-align:center">` +
      `<div style="max-width:480px;margin:0 auto">${body}` +
      `<p style="margin-top:28px"><a href="https://wa.me/962775320369" style="background:#C9A227;color:#0a0a0b;padding:12px 22px;text-decoration:none;font-weight:bold;border-radius:3px">💬 راسلنا على واتساب · WhatsApp</a></p>` +
      `<p style="margin-top:22px"><a href="${SITE}/" style="color:#C9A227">ediblecodex.com</a></p></div></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );

const age = (paid: Paid) => Date.now() - Date.parse(paid.at);

export const handleDownloads = async (request: Request, env: DownloadsEnv, ctx: ExecutionContext): Promise<Response> => {
  const url = new URL(request.url);
  const payment = url.searchParams.get("payment") ?? "";
  const isFile = url.pathname.startsWith("/api/download/file");
  if (request.method !== "GET" && request.method !== "HEAD") return json({ error: "method" }, 405);

  if (!isFile) {
    // The thank-you page asks, and asks again until the webhook has landed.
    if (!PAYMENT.test(payment)) return json({ error: "invalid" }, 400);
    const paid = await env.ORDERS.get<Paid>(paidKey(payment), "json");
    if (!paid) return json({ status: "pending" });
    if (age(paid) > PAGE_WINDOW) return json({ status: "email" });
    const cookie = `ec_dl_${payment}`;
    const held = new RegExp(`(?:^|;\\s*)${cookie}=([0-9a-f]{32})`).exec(request.headers.get("cookie") ?? "")?.[1];
    const extra: Record<string, string> = {};
    if (paid.claim) {
      if (held !== paid.claim) return json({ status: "email" });
    } else {
      const claim = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
      await env.ORDERS.put(paidKey(payment), JSON.stringify({ ...paid, claim } satisfies Paid), { expirationTtl: KEEP });
      extra["set-cookie"] = `${cookie}=${claim}; Path=/api/download; Max-Age=86400; Secure; HttpOnly; SameSite=Lax`;
    }
    const files = await downloadLinks(env, payment, paid.product, paid);
    return json(Object.keys(files).length ? { status: "ready", files } : { status: "unavailable" }, 200, extra);
  }

  const lang = url.searchParams.get("lang") as Edition;
  const sig = url.searchParams.get("sig") ?? "";
  if (!PAYMENT.test(payment) || !EDITIONS.includes(lang) || !env.EMAIL_API_KEY || sig !== (await sign(env, payment))) {
    return page("رابط غير صالح", "<h1>🔒 رابط غير صالح</h1><p>هذا الرابط غير صحيح. استخدم الزر الموجود في إيميل الشكر.</p><p dir=\"ltr\">This link is not valid. Use the button in your thank-you email.</p>", 403);
  }
  const paid = await env.ORDERS.get<Paid>(paidKey(payment), "json");
  if (!paid || age(paid) > LINK_DAYS * DAY) {
    return page("انتهى الرابط", "<h1>⏰ انتهت صلاحية الرابط</h1><p>روابط التحميل تعمل ٣٠ يوماً بعد الشراء. راسلنا ونرسل لك نسختك من جديد.</p><p dir=\"ltr\">Download links work for 30 days after purchase. Message us and we'll send your copy again.</p>", 410);
  }
  if (!editionsFor(env, paid).includes(lang)) {
    return paid.editions || !BONUS.includes(lang)
      ? page("غير متاح", "<h1>🔒 هذا الملف ليس ضمن طلبك</h1><p>ملفات طلبك تتحمّل من الأزرار في إيميل الشكر.</p><p dir=\"ltr\">This file isn't part of your order. Your files download from the buttons in your thank-you email.</p>", 403)
      : page("غير متاح", "<h1>🔒 هذا الملف ليس ضمن طلبك</h1><p>كتاب فلافل VIP كان هدية مع الطلبات قبل انتهاء العرض. كتابك نفسه يتحمّل من الأزرار في إيميل الشكر.</p><p dir=\"ltr\">Falafel VIP came free with orders placed before the offer ended. Your book downloads from the buttons in your thank-you email.</p>", 403);
  }
  const manifest = await env.ORDERS.get<Manifest>(bookKey(paid.product, lang), "json");
  if (!manifest) {
    return page("قريباً", "<h1>⏳ الملف يُجهَّز</h1><p>هذه النسخة غير جاهزة بعد. حاول بعد قليل، أو راسلنا.</p><p dir=\"ltr\">This edition isn't ready yet. Try again shortly, or message us.</p>", 503);
  }
  const used = Number(await env.ORDERS.get(countKey(payment, lang))) || 0;
  if (used >= MAX_DOWNLOADS) {
    return page("اكتمل عدد التحميلات", "<h1>📥 اكتمل عدد التحميلات</h1><p>حمّلت هذه النسخة ١٠ مرات. احفظ الملف على جهازك، وإن احتجته من جديد راسلنا.</p><p dir=\"ltr\">This edition has been downloaded 10 times. Keep the file on your device, and message us if you need it again.</p>", 429);
  }

  const headers = {
    "content-type": "application/pdf",
    "content-disposition": `attachment; filename="${manifest.filename.replace(/[^A-Za-z0-9._-]/g, "")}"`,
    "cache-control": "private, no-store",
    "x-robots-tag": "noindex",
  };
  if (request.method === "HEAD") return new Response(null, { headers: { ...headers, "content-length": String(manifest.size) } });

  await env.ORDERS.put(countKey(payment, lang), String(used + 1), { expirationTtl: KEEP });
  console.log(JSON.stringify({ level: "info", event: "download", payment, lang, n: used + 1 }));

  // The pieces are streamed one after another into a body of known length,
  // so the phone shows real progress and nothing is held in memory.
  const { readable, writable } = new FixedLengthStream(manifest.size);
  const pump = async () => {
    for (let n = 0; n < manifest.chunks; n++) {
      const piece = await env.ORDERS.get(pieceKey(paid.product, lang, manifest.version, n), "stream");
      if (!piece) throw new Error(`missing piece ${n}`);
      await piece.pipeTo(writable, { preventClose: n < manifest.chunks - 1 });
    }
  };
  ctx.waitUntil(
    pump().catch(async (error) => {
      console.error(JSON.stringify({ level: "error", event: "download.failed", payment, lang, error: String(error) }));
      await writable.abort(error).catch(() => undefined);
    }),
  );
  return new Response(readable, { headers });
};
