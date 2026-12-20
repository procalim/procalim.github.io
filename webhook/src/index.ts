import { unwrapWebhook } from "@whop/sdk/helpers";
import { PRODUCTS, type Product } from "./products";
import { reviewEmail, thankYouEmail, type Email } from "./emails";
import { handleRatings } from "./ratings";
import { handleReviews } from "./reviews";
import { downloadLinks, handleDownloads, recordPaid } from "./downloads";
import { handleBooks } from "./books";
import { handleSubscribe } from "./subscribe";

/**
 * Whop payment webhook → order emails · رسائل الطلب من Whop
 *
 * On `payment.succeeded` — or `membership.activated`, for a free plan claimed
 * without a payment — for one of the plans in ./products, the buyer gets a
 * thank-you email at once, and a review request is queued for a few days
 * later. An hourly cron sends the review requests that have come due.
 *
 * Whop retries a delivery that does not answer 2xx, so the same payment can
 * arrive more than once. Each email is recorded under the payment ID before
 * the next delivery could repeat it, and Resend is also handed an
 * idempotency key per email, so a retry never sends a second copy.
 * Whop يعيد الإرسال عند الفشل، فكل رسالة مرتبطة برقم الدفع ولا تتكرر.
 */

export interface Env {
  ORDERS: KVNamespace;
  WHOP_WEBHOOK_SECRET: string;
  /**
   * Whop API key with the member:email:read permission. Needed only for
   * `membership.activated`, whose payload carries no email address.
   */
  WHOP_API_KEY?: string;
  /** Tests only: a stand-in for Whop's API. */
  WHOP_API_URL?: string;
  EMAIL_API_KEY: string;
  EMAIL_FROM: string;
  EMAIL_REPLY_TO?: string;
  REVIEW_DELAY_DAYS?: string;
  /** When Falafel VIP stops coming with the book (ISO time); see ./downloads. */
  BONUS_ENDS?: string;
  /** Tests only: send to a local stand-in instead of Resend. */
  RESEND_API_URL?: string;
  /** Tests only: a stand-in for the DNS lookup the sign-up box makes. */
  DNS_API_URL?: string;
}

/**
 * The fields read off a payment. The webhook nests them — `plan.id`,
 * `user.email` — where the REST API's payment has flat `plan_id` and
 * `customer_email`; both shapes are accepted, so the handler keeps working
 * whichever one a delivery carries.
 * Whop يرسل رقم الخطة والإيميل داخل plan و user؛ نقرأ الشكلين.
 */
type Payment = {
  id: string;
  plan_id?: string | null;
  plan?: { id?: string | null } | null;
  customer_email?: string | null;
  user?: { email?: string | null } | null;
};

const planOf = (payment: Payment) => payment.plan_id ?? payment.plan?.id ?? null;
const emailOf = (payment: Payment) => (payment.customer_email ?? payment.user?.email ?? "").trim() || null;
type Membership = { id: string; plan_id?: string | null; user_id?: string | null };
type WhopEvent = { id: string; type: string; data: Payment & Membership };
type PendingReview = { paymentId: string; email: string; planId: string };

const DAY = 24 * 60 * 60 * 1000;

/** Whop's webhook log expects JSON back and flags plain text as invalid. */
const reply = (result: string, status = 200) =>
  new Response(JSON.stringify({ result }), { status, headers: { "content-type": "application/json" } });

/** One JSON line per event, readable in `wrangler tail` and the Workers logs. */
const log = (level: "info" | "warn" | "error", event: string, fields: Record<string, unknown> = {}) =>
  console[level === "info" ? "log" : level](JSON.stringify({ level, event, ...fields }));

/** "a***@gmail.com" — enough to find a delivery, without writing addresses to logs. */
const maskEmail = (email: string) => email.replace(/^(.).*(@.*)$/, "$1***$2");

const sendEmail = async (env: Env, to: string, email: Email, idempotencyKey: string) => {
  const response = await fetch(`${env.RESEND_API_URL ?? "https://api.resend.com"}/emails`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.EMAIL_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": idempotencyKey,
    },
    body: JSON.stringify({
      from: env.EMAIL_FROM,
      to: [to],
      ...(env.EMAIL_REPLY_TO ? { reply_to: env.EMAIL_REPLY_TO } : {}),
      // Gmail and Yahoo trust mail that offers a one-click way out; without
      // it a new sending domain lands in spam far more often.
      // جوجل يثق أكثر بالرسائل التي تتيح إلغاء الاشتراك.
      ...(env.EMAIL_REPLY_TO
        ? { headers: { "List-Unsubscribe": `<mailto:${env.EMAIL_REPLY_TO}?subject=unsubscribe>` } }
        : {}),
      subject: email.subject,
      html: email.html,
      text: email.text,
    }),
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`Resend ${response.status}: ${body.slice(0, 300)}`);
  return (JSON.parse(body) as { id?: string }).id ?? null;
};

/** Review keys sort by when they fall due, so the cron reads them in order. */
const reviewKey = (due: Date, paymentId: string) => `review:${due.toISOString()}:${paymentId}`;

/** One thank-you per person per product, whichever event reports it first. */
const personKey = (planId: string, email: string) => `sent:${planId}:${email.toLowerCase()}`;

const handlePayment = async (env: Env, payment: Payment): Promise<Response> => {
  const planId = planOf(payment);
  const product: Product | undefined = planId ? PRODUCTS[planId] : undefined;
  if (!product) {
    log("info", "payment.ignored", { payment: payment.id, plan: planId, reason: "plan not handled" });
    return reply("ignored");
  }
  // A paid book is recorded first, so the thank-you page can hand out its
  // download links even if the email below fails or comes late.
  // نسجّل الدفعة أولاً لتظهر روابط التحميل في صفحة الشكر فوراً.
  if (product.download) await recordPaid(env, payment.id, product.download, product.editions);
  const to = emailOf(payment);
  if (!to) {
    // A retry would carry the same empty field, so there is nothing to wait for.
    log("error", "payment.no_email", { payment: payment.id, plan: planId });
    return reply("no buyer email");
  }
  return sendThanks(env, payment.id, planId!, product, to);
};

/**
 * Someone claimed a plan without a payment — the free guide taken from its
 * Whop page sends `membership.activated`, never `payment.succeeded`. The
 * payload has no email, so it is looked up on the membership through
 * Whop's API.
 * الحصول على الدليل المجاني من صفحته على Whop لا يُنشئ دفعة؛ نقرأ الإيميل من
 * العضوية عبر واجهة Whop.
 */
const handleMembership = async (env: Env, membership: Membership): Promise<Response> => {
  const planId = membership.plan_id ?? null;
  const product: Product | undefined = planId ? PRODUCTS[planId] : undefined;
  // Paid plans are emailed from their payment; only a free claim has none.
  if (!product?.free) {
    log("info", "membership.ignored", { membership: membership.id, plan: planId, reason: "not a free plan" });
    return reply("ignored");
  }
  if (!env.WHOP_API_KEY) {
    log("warn", "membership.no_api_key", { membership: membership.id });
    return reply("no api key");
  }
  const query = new URLSearchParams({ plan_id: planId!, first: "20" });
  if (membership.user_id) query.set("user_id", membership.user_id);
  const response = await fetch(`${env.WHOP_API_URL ?? "https://api.whop.com/api/v1"}/memberships?${query}`, {
    headers: { Authorization: `Bearer ${env.WHOP_API_KEY}` },
  });
  if (!response.ok) {
    // Answer 500 so Whop retries the delivery.
    log("error", "membership.lookup_failed", { membership: membership.id, status: response.status });
    return reply("lookup failed", 500);
  }
  const list = (await response.json()) as { data?: { id: string; user?: { email?: string | null } | null }[] };
  const to = (list.data?.find((m) => m.id === membership.id)?.user?.email ?? "").trim() || null;
  if (!to) {
    log("error", "membership.no_email", { membership: membership.id, plan: planId });
    return reply("no member email");
  }
  return sendThanks(env, membership.id, planId!, product, to);
};

const sendThanks = async (env: Env, ref: string, planId: string, product: Product, to: string): Promise<Response> => {
  const payment = { id: ref };
  if ((await env.ORDERS.get(`thanks:${payment.id}`)) || (await env.ORDERS.get(personKey(planId, to)))) {
    log("info", "thanks.duplicate", { payment: payment.id });
    return reply("already sent");
  }

  let emailId: string | null;
  try {
    const downloads = product.download ? await downloadLinks(env, payment.id, product.download) : undefined;
    emailId = await sendEmail(env, to, thankYouEmail(product, payment.id, downloads), `thanks/${payment.id}`);
  } catch (error) {
    // Answer 500 so Whop retries; nothing was recorded, so the retry tries again.
    log("error", "thanks.failed", { payment: payment.id, to: maskEmail(to), error: String(error) });
    return reply("email failed", 500);
  }
  log("info", "thanks.sent", { payment: payment.id, plan: planId, to: maskEmail(to), emailId });

  const configured = Number(env.REVIEW_DELAY_DAYS);
  const days = env.REVIEW_DELAY_DAYS && Number.isFinite(configured) && configured >= 0 ? configured : 4;
  const due = new Date(Date.now() + days * DAY);
  const pending: PendingReview = { paymentId: payment.id, email: to, planId };
  await env.ORDERS.put(reviewKey(due, payment.id), JSON.stringify(pending));
  await env.ORDERS.put(`thanks:${payment.id}`, JSON.stringify({ sentAt: new Date().toISOString(), emailId }));
  await env.ORDERS.put(personKey(planId, to), payment.id);
  log("info", "review.scheduled", { payment: payment.id, due: due.toISOString() });

  return reply("ok");
};

/** Sends every review request that has come due. Failures stay queued for the next run. */
export const sendDueReviews = async (env: Env, now = new Date()) => {
  const results = { sent: 0, failed: 0, skipped: 0 };
  let cursor: string | undefined;
  do {
    const page = await env.ORDERS.list({ prefix: "review:", cursor });
    for (const { name } of page.keys) {
      const dueAt = name.slice("review:".length, name.lastIndexOf(":"));
      if (new Date(dueAt) > now) return results; // keys are in due order; the rest are later
      const pending = await env.ORDERS.get<PendingReview>(name, "json");
      if (!pending) continue;

      if (await env.ORDERS.get(`reviewed:${pending.paymentId}`)) {
        await env.ORDERS.delete(name);
        results.skipped += 1;
        continue;
      }
      const product = PRODUCTS[pending.planId];
      if (!product) {
        await env.ORDERS.delete(name);
        results.skipped += 1;
        continue;
      }
      try {
        const emailId = await sendEmail(env, pending.email, reviewEmail(product), `review/${pending.paymentId}`);
        await env.ORDERS.put(`reviewed:${pending.paymentId}`, JSON.stringify({ sentAt: now.toISOString(), emailId }));
        await env.ORDERS.delete(name);
        log("info", "review.sent", { payment: pending.paymentId, to: maskEmail(pending.email), emailId });
        results.sent += 1;
      } catch (error) {
        log("error", "review.failed", { payment: pending.paymentId, to: maskEmail(pending.email), error: String(error) });
        results.failed += 1;
      }
    }
    cursor = page.list_complete ? undefined : page.cursor;
  } while (cursor);
  return results;
};

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    // The site's recipe ratings, routed here from ediblecodex.com/api/*.
    // تقييمات الوصفات تصل هنا من مسار ‎/api‎ على الموقع.
    const { pathname } = new URL(request.url);
    if (pathname === "/api/ratings" || pathname === "/api/ratings/") return handleRatings(request, env);
    if (pathname.startsWith("/api/reviews")) {
      return handleReviews(request, env, (to, subject, html, text, key) => sendEmail(env, to, { subject, html, text }, key));
    }
    if (pathname === "/api/download" || pathname.startsWith("/api/download/")) return handleDownloads(request, env, ctx);
    if (pathname === "/api/books" || pathname.startsWith("/api/books/")) {
      return handleBooks(request, env, (to, subject, html, text, key) => sendEmail(env, to, { subject, html, text }, key));
    }
    // Kitchen List sign-ups: counted only once the address is confirmed.
    // الاشتراك في قائمة المطبخ: لا يُحسب قبل تأكيد الإيميل.
    if (pathname === "/api/subscribe" || pathname.startsWith("/api/subscribe/")) {
      return handleSubscribe(request, env, (to, subject, html, text, key) => sendEmail(env, to, { subject, html, text }, key));
    }
    if (pathname.startsWith("/api/")) return reply("not found", 404);

    if (request.method !== "POST") return new Response("Edible Codex webhook", { status: 200 });

    const body = await request.text();
    let event: WhopEvent;
    try {
      event = unwrapWebhook<WhopEvent>(body, {
        headers: Object.fromEntries(request.headers),
        key: env.WHOP_WEBHOOK_SECRET,
      });
    } catch (error) {
      log("warn", "webhook.rejected", { error: String(error) });
      return reply("invalid signature", 401);
    }

    if (event.type === "payment.succeeded") return handlePayment(env, event.data);
    if (event.type === "membership.activated") return handleMembership(env, event.data);
    log("info", "webhook.ignored", { type: event.type, webhook: event.id });
    return reply("ignored");
  },

  async scheduled(_controller: ScheduledController, env: Env): Promise<void> {
    const results = await sendDueReviews(env);
    log("info", "review.cron", results);
  },
} satisfies ExportedHandler<Env>;
