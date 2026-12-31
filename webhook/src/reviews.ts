/**
 * Book reviews · مراجعات الكتاب
 *
 *   GET  /api/reviews?product=<slug>   → { rating, reviews: [approved…] }
 *   POST /api/reviews                  { product, stars, name?, text? }
 *   GET  /api/reviews/moderate?id&sig  → a page with Approve / Reject buttons
 *   POST /api/reviews/moderate         id, sig, action — does it
 *
 * Stars count at once, like the recipe ratings (one vote per visitor). A
 * written review waits for the owner: it is emailed to the store inbox with
 * a signed link, and appears on the site only once approved. The link opens
 * a page with buttons rather than approving on its own, because mail
 * scanners open every link they see.
 * Someone who rates both books has their ratings and reviews moved to the
 * page that sells the two together (./both).
 * النجوم تُحسب فوراً؛ الرأي المكتوب لا يظهر قبل موافقة صاحب المتجر من الإيميل.
 */
import { publishReview, rateProduct } from "./both";
import { isSiteOrigin, json, sha256, SLUG, standing, visitorOf, type RatingsEnv } from "./ratings";

export interface ReviewsEnv extends RatingsEnv {
  /** Signs the moderation links. The Resend key is secret already, so no new secret is needed. */
  EMAIL_API_KEY: string;
  EMAIL_REPLY_TO?: string;
}

/** `visitor` is the reader as ./ratings knows them; `about` names the book, for a review shown on the two-book page. */
export type Review = { id: string; product: string; name: string; stars: number; text: string; date: string; visitor?: string; about?: string };
type Notify = (to: string, subject: string, html: string, text: string, key: string) => Promise<unknown>;

const SITE = "https://ediblecodex.com";
export const MAX_SHOWN = 50;
const YEAR = 365 * 24 * 60 * 60;
export const approvedKey = (product: string) => `reviews:approved:${product}`;
const pendingKey = (id: string) => `reviews:pending:${id}`;

/** Plain text only: no tags, no control characters, single spaces. */
const clean = (value: unknown, max: number) =>
  typeof value === "string"
    ? value
        .replace(/[\u0000-\u001f\u007f<>]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, max)
    : "";

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const sign = async (env: ReviewsEnv, id: string) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`edible-codex-reviews:${env.EMAIL_API_KEY}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(id));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const page = (title: string, body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${escape(title)}</title></head>` +
      `<body style="margin:0;background:#0a0a0b;color:#f4efe4;font-family:Arial,sans-serif;padding:32px 20px;line-height:1.7">` +
      `<div style="max-width:520px;margin:0 auto">${body}</div></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );

const stars = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);

export const readApproved = async (env: RatingsEnv, product: string) =>
  (await env.ORDERS.get<Review[]>(approvedKey(product), "json")) ?? [];

export const handleReviews = async (request: Request, env: ReviewsEnv, notify: Notify): Promise<Response> => {
  const url = new URL(request.url);

  if (url.pathname.startsWith("/api/reviews/moderate")) return moderate(request, env, url);

  if (request.method === "GET") {
    const product = url.searchParams.get("product") ?? "";
    if (!SLUG.test(product)) return json({ error: "invalid" }, 400);
    const approved = await readApproved(env, product);
    return json(
      {
        rating: await standing(env, `product-${product}`),
        reviews: approved.map(({ name, stars, text, date, about }) => ({ name, stars, text, date, ...(about && { about }) })),
      },
      200,
      { "cache-control": "public, max-age=60" },
    );
  }
  if (request.method !== "POST") return json({ error: "method" }, 405);
  if (!isSiteOrigin(request)) return json({ error: "origin" }, 403);

  let body: { product?: unknown; stars?: unknown; name?: unknown; text?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "body" }, 400);
  }
  const product = typeof body.product === "string" ? body.product : "";
  const rating = Number(body.stars);
  const name = clean(body.name, 40);
  const text = clean(body.text, 800);
  if (!SLUG.test(product) || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return json({ error: "invalid" }, 400);
  }
  // A written review carries a name, so it can be shown and credited.
  if (text && (name.length < 2 || text.length < 5)) return json({ error: "name" }, 400);

  const visitor = await visitorOf(request);
  const vote = await rateProduct(env, product, rating, visitor);
  if ("error" in vote) return json({ error: vote.error }, vote.status);

  let pending = false;
  if (text) {
    // One written review per visitor per book; their stars can still change.
    const wroteKey = `reviews:wrote:${product}:${await sha256(`${product}:${visitor}`)}`;
    if (await env.ORDERS.get(wroteKey)) return json({ ...vote, pending: false, already: true });

    const review: Review = {
      id: crypto.randomUUID(),
      product,
      name,
      stars: rating,
      text,
      date: new Date().toISOString().slice(0, 10),
      visitor,
    };
    await env.ORDERS.put(pendingKey(review.id), JSON.stringify(review), { expirationTtl: YEAR });
    await env.ORDERS.put(wroteKey, review.id, { expirationTtl: YEAR });
    pending = true;

    if (env.EMAIL_REPLY_TO) {
      const link = `${SITE}/api/reviews/moderate?id=${review.id}&sig=${await sign(env, review.id)}`;
      const html =
        `<div style="font-family:Arial,sans-serif;line-height:1.7">` +
        `<p>رأي جديد على <strong>${escape(product)}</strong> بانتظار موافقتك:</p>` +
        `<p style="color:#C9A227;font-size:20px">${stars(rating)}</p>` +
        `<p><strong>${escape(name)}</strong></p><blockquote>${escape(text)}</blockquote>` +
        `<p><a href="${link}" style="background:#C9A227;color:#0a0a0b;padding:10px 18px;text-decoration:none;font-weight:bold">راجع الرأي ←</a></p>` +
        `<p style="color:#888;font-size:12px">A new review is waiting for your approval. Open the link to approve or reject it.</p></div>`;
      try {
        await notify(env.EMAIL_REPLY_TO, `⭐ رأي جديد بانتظار موافقتك · New review to approve`, html, `${stars(rating)} ${name}: ${text}\n\n${link}`, `review-moderate/${review.id}`);
      } catch (error) {
        // The review stays pending; a lost email must not lose it.
        console.error(JSON.stringify({ level: "error", event: "review.notify_failed", error: String(error) }));
      }
    }
  }

  return json({ ...vote, pending });
};

const moderate = async (request: Request, env: ReviewsEnv, url: URL): Promise<Response> => {
  const form = request.method === "POST" ? await request.formData() : null;
  const id = String(form?.get("id") ?? url.searchParams.get("id") ?? "");
  const sig = String(form?.get("sig") ?? url.searchParams.get("sig") ?? "");
  if (!/^[0-9a-f-]{36}$/.test(id) || !env.EMAIL_API_KEY || sig !== (await sign(env, id))) {
    return page("رابط غير صالح", "<p>هذا الرابط غير صالح.</p>", 403);
  }
  const review = await env.ORDERS.get<Review>(pendingKey(id), "json");
  if (!review) return page("تمّت المراجعة", "<p>هذا الرأي تمّت مراجعته مسبقاً، أو انتهت صلاحيته.</p>");

  if (request.method === "GET") {
    const button = (action: string, label: string, color: string) =>
      `<form method="post" style="display:inline-block;margin:0 0 0 10px"><input type="hidden" name="id" value="${id}"><input type="hidden" name="sig" value="${sig}"><input type="hidden" name="action" value="${action}">` +
      `<button style="background:${color};color:#0a0a0b;border:0;padding:12px 22px;font-size:16px;font-weight:bold;border-radius:3px">${label}</button></form>`;
    return page(
      "مراجعة رأي",
      `<p style="color:#C9A227;font-size:24px;margin:0">${stars(review.stars)}</p>` +
        `<p><strong>${escape(review.name)}</strong> · ${escape(review.date)}</p>` +
        `<p style="border-right:3px solid #C9A227;padding-right:12px">${escape(review.text)}</p>` +
        `<p>${button("approve", "✅ انشر الرأي", "#C9A227")}${button("reject", "🗑️ احذفه", "#bbbbbb")}</p>`,
    );
  }

  const action = String(form?.get("action") ?? "");
  if (action === "approve") {
    const placed = await publishReview(env, review);
    await env.ORDERS.delete(pendingKey(id));
    return page(
      "تم النشر",
      `<p>✅ تم نشر الرأي على الموقع. يظهر خلال دقيقة.</p>${placed.about ? "<p>⭐ نفس الشخص قيّم الكتابين، فصار رأيه على صفحة الكتابين مع بعض.</p>" : ""}`,
    );
  }
  if (action === "reject") {
    await env.ORDERS.delete(pendingKey(id));
    return page("تم الحذف", "<p>🗑️ تم حذف الرأي، ولن يظهر على الموقع. نجومه تبقى محسوبة.</p>");
  }
  return page("خطأ", "<p>طلب غير مفهوم.</p>", 400);
};
