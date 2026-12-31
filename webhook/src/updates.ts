/**
 * The updated book, sent to people who already bought it · النسخة الجديدة للمشترين
 *
 *   POST /api/books/update?t&sig   { "email": "…", "action": "check" | "preview" | "send", "books"?: "codex" | "falafel" | "both" }
 *
 * Behind the owner's signed link, like the uploads (./books), one address at
 * a time. `check` only says which books the address bought, and when. `preview` sends
 * that buyer's email to the store's own inbox. `send` sends it to the buyer,
 * once per round however often it is asked.
 *
 * Each buyer gets fresh links to the books they own, and nothing else: the
 * files come from their own order's record. `books` names them for someone
 * who bought before the store kept records, or with another address.
 * كل مشترٍ يصله رابط جديد لكتبه هو فقط، ومعه طلب تقييم. مرة واحدة لكل عنوان.
 */
import { BONUS, BOOK, downloadLinks, type DownloadsEnv, type Edition, editionsFor, recordUpdate } from "./downloads";
import { type Email, updateEmail } from "./emails";
import { PRODUCTS, type Product } from "./products";
import { json } from "./ratings";

/** This round of updated books. A later one needs a new name, or nobody gets it. */
const ROUND = "2027-01";
const YEAR = 365 * 24 * 60 * 60;
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;

/** One thank-you per person per product, whichever event reports it first. */
export const personKey = (planId: string, email: string) => `sent:${planId}:${email.toLowerCase()}`;

type Books = "codex" | "falafel" | "both";
/** Each choice of books, as the plan that sells exactly those. */
const PLANS: Record<Books, string> = {
  codex: "plan_em9IY2N3WR5Je",
  falafel: "plan_Vq8HAfkfsg2xZ",
  both: "plan_xyiZjIGhtpcMN",
};
const FILES: Record<Books, readonly Edition[]> = { codex: BOOK, falafel: BONUS, both: [...BOOK, ...BONUS] };

export interface UpdatesEnv extends DownloadsEnv {
  /** When Falafel VIP started coming with the cookbook, as an ISO time. */
  BONUS_STARTS?: string;
  EMAIL_REPLY_TO?: string;
}
type Send = (to: string, email: Email, key: string) => Promise<unknown>;
type Round = { payment: string; sentAt?: string };

/** One order as `check` shows it: the plan's books, when, and whether Falafel VIP came with it as the gift. */
type Order = { plan: Books; at: string | null; gift: boolean };
const has = (files: Iterable<Edition>, books: readonly Edition[]) => [...files].some((file) => books.includes(file));

/** The books an address bought, and the orders it bought them in. */
const bought = async (env: UpdatesEnv, email: string) => {
  const files = new Set<Edition>();
  const payments: string[] = [];
  const orders: Order[] = [];
  for (const [planId, product] of Object.entries(PRODUCTS)) {
    if (!product.download) continue;
    const payment = await env.ORDERS.get(personKey(planId, email));
    if (!payment) continue;
    payments.push(payment);
    // The order's record is kept for 60 days; the thank-you's date stays, and
    // says whether the cookbook came with Falafel VIP as the launch gift.
    const paid = await env.ORDERS.get<{ at: string; editions?: Edition[] }>(`paid:${payment}`, "json");
    const thanks = paid ? null : await env.ORDERS.get<{ sentAt: string }>(`thanks:${payment}`, "json");
    const known = paid?.at ?? thanks?.sentAt ?? null;
    const at = known ?? new Date().toISOString();
    const editions = paid?.editions ?? (product.editions ? [...product.editions] : undefined);
    // A cookbook bought before the gift existed is the cookbook alone.
    // كتاب اشتُري قبل بدء الهدية يصله الكتاب وحده.
    const early = !editions && Date.parse(at) < Date.parse(env.BONUS_STARTS ?? "");
    const owned = early ? BOOK : editionsFor(env, { at, editions });
    for (const file of owned) files.add(file);
    const plan = (Object.keys(PLANS) as Books[]).find((name) => PLANS[name] === planId);
    if (plan) orders.push({ plan, at: known, gift: plan === "codex" && has(owned, BONUS) });
  }
  const codex = has(files, BOOK);
  const falafel = has(files, BONUS);
  const books: Books | null = codex && falafel ? "both" : codex ? "codex" : falafel ? "falafel" : null;
  return { books, payments, orders };
};

export const handleUpdate = async (request: Request, env: UpdatesEnv, send: Send): Promise<Response> => {
  let body: { email?: unknown; action?: unknown; books?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "body" }, 400);
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const { action } = body;
  const named = typeof body.books === "string" && Object.hasOwn(PLANS, body.books) ? (body.books as Books) : undefined;
  if (!EMAIL.test(email) || (action !== "check" && action !== "preview" && action !== "send") || (body.books !== undefined && !named)) {
    return json({ error: "invalid" }, 400);
  }

  const key = `update:${ROUND}:${email}`;
  const round = await env.ORDERS.get<Round>(key, "json");
  const found = await bought(env, email);
  const books = named ?? found.books;
  if (action === "check") return json({ status: books ? "found" : "unknown", books, sentAt: round?.sentAt ?? null, orders: found.orders });
  if (!books) return json({ status: "unknown" }, 404);
  if (action === "send" && round?.sentAt) return json({ status: "already", sentAt: round.sentAt });
  if (action === "preview" && !env.EMAIL_REPLY_TO) return json({ error: "no store inbox" }, 503);

  const product: Product = PRODUCTS[PLANS[books]];
  // Bought as the two-book product, so it is that product they rate.
  const together = books === "both" && (found.orders.some((order) => order.plan === "both") || !found.orders.length);
  // The links hang on a new order number of their own, so they get their own
  // 30 days and 10 downloads. A send that failed is retried with the same one.
  const payment =
    (action === "send" && round?.payment) ||
    `pay_${[...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("")}`;
  if (action === "send") await env.ORDERS.put(key, JSON.stringify({ payment } satisfies Round), { expirationTtl: YEAR });
  const paid = await recordUpdate(env, payment, product.download!, FILES[books]);
  const links = await downloadLinks(env, payment, product.download!, paid);
  if (FILES[books].some((file) => !links[file])) return json({ error: "a book file is not uploaded" }, 503);

  try {
    await send(action === "send" ? email : env.EMAIL_REPLY_TO!, updateEmail(product, links, together), `update/${payment}`);
  } catch (error) {
    console.error(JSON.stringify({ level: "error", event: "update.failed", payment, error: String(error) }));
    return json({ error: "email failed" }, 502);
  }
  if (action === "send") {
    const sentAt = new Date().toISOString();
    await env.ORDERS.put(key, JSON.stringify({ payment, sentAt } satisfies Round), { expirationTtl: YEAR });
    // This email asks for the review, so a review request still queued is dropped.
    for (const order of found.payments) {
      if (!(await env.ORDERS.get(`reviewed:${order}`))) await env.ORDERS.put(`reviewed:${order}`, JSON.stringify({ sentAt, update: ROUND }));
    }
  }
  console.log(JSON.stringify({ level: "info", event: `update.${action}`, payment, books }));
  return json({ status: action === "send" ? "sent" : "preview", books });
};
