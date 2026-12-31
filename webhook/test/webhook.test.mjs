/**
 * End-to-end check of the Worker, run locally with `npm test`.
 *
 * Starts the Worker under `wrangler dev` (local KV, local cron) with a
 * stand-in for Resend, then sends it webhooks signed exactly as Whop signs
 * them. Nothing leaves the machine: no real email is sent.
 */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { createHmac } from "node:crypto";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SECRET = "ws_test_secret_for_local_runs_only";
const WORKER = "http://127.0.0.1:8799";
const sent = [];
let resend, worker;

/** Whop's signing: Standard Webhooks, HMAC-SHA256 keyed with the literal secret bytes. */
const sign = (id, timestamp, body, secret = SECRET) =>
  "v1," + createHmac("sha256", Buffer.from(secret, "utf8")).update(`${id}.${timestamp}.${body}`).digest("base64");

const deliver = async (event, { secret, deliveryId = `msg_${Math.random().toString(36).slice(2)}` } = {}) => {
  const body = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000).toString();
  return fetch(WORKER, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "webhook-id": deliveryId,
      "webhook-timestamp": ts,
      "webhook-signature": sign(deliveryId, ts, body, secret),
    },
    body,
  });
};

/** Shaped like a real delivery: Whop nests the plan and the buyer. */
const payment = (id, plan, email = "buyer@example.com") => ({
  id: `msg_${id}`,
  type: "payment.succeeded",
  api_version: "v1",
  timestamp: new Date().toISOString(),
  data: {
    id,
    status: "paid",
    total: 0,
    plan: { id: plan, internal_notes: "", metadata: {} },
    user: { id: "user_test", username: "buyer", email, name: null },
    member: { id: "mber_test", phone: null },
    product: { id: "prod_test", route: "the-edible-codex-five-sauces" },
  },
});

/* A tiny stand-in for the Arabic edition, stored in two pieces the way the
   sync workflow stores the real one. No English edition is uploaded. */
const PIECES = ["%PDF-1.4 the edible ", "codex %%EOF"];
const BOOK = PIECES.join("");
const store = mkdtempSync(join(tmpdir(), "kv-"));
/* Falafel VIP comes with books paid in the next hour. pay_late1 is recorded
   as paid after that, so it gets the book alone. */
const HOUR = 60 * 60 * 1000;
const BONUS_ENDS = new Date(Date.now() + HOUR).toISOString();

before(async () => {
  const seed = join(store, "seed.json");
  writeFileSync(seed, JSON.stringify([
    { key: "book:the-edible-codex:ar", value: JSON.stringify({ version: "t1", chunks: 2, size: Buffer.byteLength(BOOK), filename: "The-Edible-Codex-Arabic.pdf" }) },
    { key: "book:the-edible-codex:ar:t1:0", value: PIECES[0] },
    { key: "book:the-edible-codex:ar:t1:1", value: PIECES[1] },
    // Bought the cookbook before Falafel VIP came with it as a gift.
    { key: "sent:plan_em9IY2N3WR5Je:before@example.com", value: "pay_before1" },
    { key: "paid:pay_before1", value: JSON.stringify({ product: "the-edible-codex", at: "2026-12-16T09:00:00.000Z" }) },
    { key: "paid:pay_late1", value: JSON.stringify({ product: "the-edible-codex", at: new Date(Date.now() + 2 * HOUR).toISOString() }) },
  ]));
  execFileSync("npx", ["wrangler", "kv", "bulk", "put", seed, "--binding", "ORDERS", "--local", "--persist-to", store],
    { stdio: "ignore", env: { ...process.env, WRANGLER_SEND_METRICS: "false" } });

  resend = createServer((req, res) => {
    // Also stands in for Whop's API: the membership list with its member's email.
    if (req.method === "GET" && req.url.startsWith("/memberships")) {
      res.writeHead(req.headers.authorization === "Bearer apik_test" ? 200 : 401, { "content-type": "application/json" });
      res.end(JSON.stringify({ data: [{ id: "mem_free1", user: { id: "user_free", email: "claimer@example.com" } }] }));
      return;
    }
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      sent.push({ key: req.headers["idempotency-key"], auth: req.headers.authorization, ...JSON.parse(raw) });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ id: `email_${sent.length}` }));
    });
  }).listen(8798, "127.0.0.1");

  worker = spawn(
    "npx",
    ["wrangler", "dev", "--port", "8799", "--ip", "127.0.0.1", "--test-scheduled", "--persist-to", store,
     "--var", `WHOP_WEBHOOK_SECRET:${SECRET}`, "--var", "EMAIL_API_KEY:re_test", "--var", "EMAIL_REPLY_TO:support@example.com",
     "--var", "RESEND_API_URL:http://127.0.0.1:8798",
     "--var", "WHOP_API_URL:http://127.0.0.1:8798", "--var", "WHOP_API_KEY:apik_test", "--var", "REVIEW_DELAY_DAYS:0",
     "--var", `BONUS_ENDS:${BONUS_ENDS}`],
    // Its own process group, so stopping it also stops the runtime it starts.
    { stdio: ["ignore", "pipe", "pipe"], detached: true, env: { ...process.env, WRANGLER_SEND_METRICS: "false" } },
  );
  worker.logs = "";
  worker.stdout.on("data", (d) => (worker.logs += d));
  worker.stderr.on("data", (d) => (worker.logs += d));
  for (let i = 0; i < 120; i++) {
    try { if ((await fetch(WORKER)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error("wrangler dev did not start:\n" + worker.logs);
});

after(() => {
  if (worker?.pid) {
    try { process.kill(-worker.pid, "SIGTERM"); } catch {}
  }
  resend?.close();
});

test("a forged signature is refused and sends nothing", async () => {
  const res = await deliver(payment("pay_forged", "plan_yC2EH8kuwf8pi"), { secret: "ws_wrong" });
  assert.equal(res.status, 401);
  assert.equal(sent.length, 0);
});

test("payment.succeeded for the free guide sends the thank-you at once", async () => {
  const res = await deliver(payment("pay_free1", "plan_yC2EH8kuwf8pi"));
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { result: "ok" });
  assert.equal(sent.length, 1);
  const mail = sent[0];
  assert.deepEqual(mail.to, ["buyer@example.com"]);
  assert.equal(mail.from, "The Edible Codex <hello@ediblecodex.com>");
  assert.equal(mail.reply_to, "support@example.com");
  assert.equal(mail.auth, "Bearer re_test");
  assert.equal(mail.key, "thanks/pay_free1");
  assert.match(mail.subject, /طلبك جاهز/);
  assert.match(mail.html, /https:\/\/whop\.com\/the-edible-codex-five-sauces/);
  assert.doesNotMatch(mail.html, /the-edible-codex-cookbook/);
});

test("a retried delivery of the same payment sends nothing more", async () => {
  const res = await deliver(payment("pay_free1", "plan_yC2EH8kuwf8pi"));
  assert.equal(res.status, 200);
  assert.equal(sent.length, 1);
});

test("the cookbook emails download links for the uploaded editions, not Whop", async () => {
  await deliver(payment("pay_book1", "plan_em9IY2N3WR5Je", "reader@example.com"));
  assert.equal(sent.length, 2);
  assert.match(sent[1].html, /https:\/\/ediblecodex\.com\/api\/download\/file\?payment=pay_book1&amp;lang=ar&amp;sig=[0-9a-f]{64}/);
  assert.doesNotMatch(sent[1].html, /lang=en/);
  assert.doesNotMatch(sent[1].html, /whop\.com\/the-edible-codex-cookbook/);
  assert.match(sent[1].text, /حمّل الكتاب بالعربي: https:\/\/ediblecodex\.com\/api\/download\/file/);
  assert.deepEqual(sent[1].to, ["reader@example.com"]);
});

test("the flat REST shape (plan_id, customer_email) works too", async () => {
  const flat = { ...payment("pay_flat1", "x"), data: { id: "pay_flat1", plan_id: "plan_em9IY2N3WR5Je", customer_email: "flat@example.com" } };
  const res = await deliver(flat);
  assert.deepEqual(await res.json(), { result: "ok" });
  assert.deepEqual(sent.at(-1).to, ["flat@example.com"]);
  sent.pop(); // keep the counts below about the main flow
});

test("other plans and other events are acknowledged and ignored", async () => {
  assert.equal((await deliver(payment("pay_other", "plan_somethingelse"))).status, 200);
  assert.equal((await deliver({ ...payment("pay_x", "plan_yC2EH8kuwf8pi"), type: "payment.failed" })).status, 200);
  assert.equal(sent.length, 2);
});

test("the cron sends each due review request once", async () => {
  await fetch(`${WORKER}/__scheduled?cron=17+*+*+*+*`);
  await new Promise((r) => setTimeout(r, 1500));
  const reviews = sent.filter((m) => m.key?.startsWith("review/"));
  assert.deepEqual(reviews.map((m) => m.key).sort(), ["review/pay_book1", "review/pay_flat1", "review/pay_free1"]);
  assert.match(reviews.find((m) => m.key === "review/pay_free1").subject, /وش رأيك/);
  assert.match(reviews.find((m) => m.key === "review/pay_free1").html, /the-edible-codex-five-sauces/);
  // The book is reviewed on the site, where the stars count on Google.
  const book = reviews.find((m) => m.key === "review/pay_book1");
  assert.match(book.html, /https:\/\/ediblecodex\.com\/shop\/the-edible-codex\/\?rate=5#reviews/);
  assert.match(book.html, /https:\/\/ediblecodex\.com\/en\/shop\/the-edible-codex\/#reviews/);
  assert.doesNotMatch(book.html, /whop\.com/);

  await fetch(`${WORKER}/__scheduled?cron=17+*+*+*+*`);
  await new Promise((r) => setTimeout(r, 1500));
  assert.equal(sent.filter((m) => m.key?.startsWith("review/")).length, 3);
});

test("every send was logged", () => {
  for (const event of ["thanks.sent", "thanks.duplicate", "review.scheduled", "review.sent", "webhook.rejected"]) {
    assert.ok(worker.logs.includes(`"event":"${event}"`), `missing log ${event}`);
  }
  assert.ok(!worker.logs.includes("buyer@example.com"), "full addresses must not reach the logs");
});

/** A free claim from the product page: a membership, no payment, no email in the payload. */
const activated = (id, plan) => ({
  id: `msg_${id}`,
  type: "membership.activated",
  api_version: "v1",
  timestamp: new Date().toISOString(),
  data: { id, plan_id: plan, user_id: "user_free", product_id: "prod_test", status: "active" },
});

test("a free claim without a payment is emailed once, looked up through Whop", async () => {
  const before = sent.length;
  const res = await deliver(activated("mem_free1", "plan_yC2EH8kuwf8pi"));
  assert.equal(res.status, 200);
  const mail = sent.slice(before).filter((m) => m.to?.[0] === "claimer@example.com");
  assert.equal(mail.length, 1);
  assert.equal(mail[0].key, "thanks/mem_free1");

  // The same person reported again as a payment gets nothing new.
  await deliver(payment("pay_free_dup", "plan_yC2EH8kuwf8pi", "claimer@example.com"));
  assert.equal(sent.slice(before).filter((m) => m.to?.[0] === "claimer@example.com" && /^thanks/.test(m.key)).length, 1);
});

test("a paid plan's membership is left to its payment", async () => {
  const before = sent.length;
  const res = await deliver(activated("mem_paid1", "plan_em9IY2N3WR5Je"));
  assert.equal(res.status, 200);
  assert.equal(sent.length, before);
});

/* ── Recipe ratings · تقييمات الوصفات ── */

const SITE = "https://ediblecodex.com";
const rate = (recipe, stars, { origin = SITE, ip = "203.0.113.7" } = {}) =>
  fetch(`${WORKER}/api/ratings`, {
    method: "POST",
    headers: { "content-type": "application/json", origin, "cf-connecting-ip": ip },
    body: JSON.stringify({ recipe, stars }),
  });

test("ratings start empty and count one vote per visitor", async () => {
  assert.deepEqual(await (await fetch(`${WORKER}/api/ratings`)).json(), {});

  let res = await rate("bagels", 5);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { recipe: "bagels", yours: 5, count: 1, average: 5 });

  // The same visitor changes their mind: still one vote.
  res = await rate("bagels", 3);
  assert.deepEqual(await res.json(), { recipe: "bagels", yours: 3, count: 1, average: 3 });

  // A second visitor adds a vote.
  res = await rate("bagels", 4, { ip: "198.51.100.9" });
  assert.deepEqual(await res.json(), { recipe: "bagels", yours: 4, count: 2, average: 3.5 });

  assert.deepEqual(await (await fetch(`${WORKER}/api/ratings`)).json(), { bagels: { count: 2, average: 3.5 } });
});

test("ratings refuse other sites, bad stars and bad recipe names", async () => {
  assert.equal((await rate("pho", 5, { origin: "https://evil.example" })).status, 403);
  assert.equal((await rate("pho", 6)).status, 400);
  assert.equal((await rate("pho", 0)).status, 400);
  assert.equal((await rate("../etc", 5)).status, 400);
  assert.deepEqual(Object.keys(await (await fetch(`${WORKER}/api/ratings`)).json()), ["bagels"]);
});

test("other /api paths are not the Whop webhook", async () => {
  const res = await fetch(`${WORKER}/api/other`, { method: "POST" });
  assert.equal(res.status, 404);
  assert.equal(sent.filter((m) => /other/.test(m.key ?? "")).length, 0);
});

/* ── Book reviews · مراجعات الكتاب ── */

const review = (body, { origin = SITE, ip = "203.0.113.50" } = {}) =>
  fetch(`${WORKER}/api/reviews`, {
    method: "POST",
    headers: { "content-type": "application/json", origin, "cf-connecting-ip": ip },
    body: JSON.stringify(body),
  });

test("stars count at once; a written review waits for approval by email", async () => {
  const before = sent.length;
  let res = await review({ product: "the-edible-codex", stars: 5, name: "Sara", text: "Every recipe worked <b>first</b> time." });
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { yours: 5, count: 1, average: 5, pending: true });

  // Shown: the rating, but no review until it is approved.
  let shown = await (await fetch(`${WORKER}/api/reviews?product=the-edible-codex`)).json();
  assert.deepEqual(shown, { rating: { count: 1, average: 5 }, reviews: [] });

  // The owner is emailed a signed link; tags are stripped from the text.
  const mail = sent.slice(before).find((m) => /^review-moderate\//.test(m.key));
  assert.ok(mail, "moderation email sent");
  assert.deepEqual(mail.to, ["support@example.com"]);
  const link = mail.text.match(/https:\/\/ediblecodex\.com(\/api\/reviews\/moderate\?[^\s]+)/)[1];
  assert.doesNotMatch(mail.html, /<b>first/);

  // Opening the link only shows buttons; nothing is published yet.
  const view = await fetch(`${WORKER}${link}`);
  assert.equal(view.status, 200);
  assert.match(await view.text(), /name="action" value="approve"/);
  shown = await (await fetch(`${WORKER}/api/reviews?product=the-edible-codex`)).json();
  assert.equal(shown.reviews.length, 0);

  // A forged signature is refused.
  const params = new URL(`https://x${link}`).searchParams;
  const forged = await fetch(`${WORKER}/api/reviews/moderate`, {
    method: "POST",
    body: new URLSearchParams({ id: params.get("id"), sig: "0".repeat(64), action: "approve" }),
  });
  assert.equal(forged.status, 403);

  // Approving publishes it.
  const ok = await fetch(`${WORKER}/api/reviews/moderate`, {
    method: "POST",
    body: new URLSearchParams({ id: params.get("id"), sig: params.get("sig"), action: "approve" }),
  });
  assert.equal(ok.status, 200);
  shown = await (await fetch(`${WORKER}/api/reviews?product=the-edible-codex`)).json();
  assert.equal(shown.reviews.length, 1);
  assert.equal(shown.reviews[0].name, "Sara");
  assert.equal(shown.reviews[0].text, "Every recipe worked b first /b time.");
});

test("reviews refuse other sites, missing names and a second written review", async () => {
  assert.equal((await review({ product: "the-edible-codex", stars: 5 }, { origin: "https://evil.example" })).status, 403);
  assert.equal((await review({ product: "the-edible-codex", stars: 4, text: "No name given here" }, { ip: "198.51.100.77" })).status, 400);
  // Stars alone need no name.
  const starsOnly = await review({ product: "the-edible-codex", stars: 4 }, { ip: "198.51.100.77" });
  assert.deepEqual(await starsOnly.json(), { yours: 4, count: 2, average: 4.5, pending: false });
  // The first visitor writes again: refused, their stars still update.
  const again = await (await review({ product: "the-edible-codex", stars: 4, name: "Sara", text: "Second review attempt" })).json();
  assert.equal(again.already, true);
  assert.equal(again.count, 2);
});

/* ── One reader, both books · قارئ واحد قيّم الكتابين ── */

const BOTH = "the-edible-codex-falafel-vip";
const shownOn = async (product) => (await fetch(`${WORKER}/api/reviews?product=${product}`)).json();
const send = async (...args) => (await review(...args)).json();
/** Presses the owner's button in the newest approval email. */
const approveLatest = async () => {
  const mail = sent.filter((m) => /^review-moderate\//.test(m.key)).at(-1);
  const params = new URL(mail.text.match(/https:\/\/\S+/)[0]).searchParams;
  const res = await fetch(`${WORKER}/api/reviews/moderate`, {
    method: "POST",
    body: new URLSearchParams({ id: params.get("id"), sig: params.get("sig"), action: "approve" }),
  });
  return res.text();
};

test("a reader who rates both books counts once, on the two-book page", async () => {
  const codex = (await shownOn("the-edible-codex")).rating;
  const ip = "198.51.100.10";
  assert.equal((await send({ product: "the-edible-codex", stars: 5, name: "Noor", text: "The chicken pages are great." }, { ip })).moved, undefined);
  await approveLatest();
  assert.equal((await shownOn("the-edible-codex")).rating.count, codex.count + 1);

  // The second book: both ratings leave the single books, and count as one.
  const second = await send({ product: "falafel-vip", stars: 4, name: "Noor", text: "The boats came out crisp." }, { ip });
  assert.deepEqual(second, { yours: 4, moved: true, pending: true });
  assert.deepEqual((await shownOn("the-edible-codex")).rating, codex);
  assert.ok(!(await shownOn("the-edible-codex")).reviews.some((r) => r.name === "Noor"));
  assert.deepEqual((await shownOn("falafel-vip")), { rating: null, reviews: [] });
  let both = await shownOn(BOTH);
  assert.deepEqual(both.rating, { count: 1, average: 4.5 });
  assert.deepEqual(both.reviews.map((r) => [r.name, r.stars, r.about]), [["Noor", 5, "the-edible-codex"]]);

  // Their second review joins the first there, once approved.
  assert.match(await approveLatest(), /صفحة الكتابين/);
  both = await shownOn(BOTH);
  assert.deepEqual(both.rating, { count: 1, average: 4.5 });
  assert.deepEqual(both.reviews.map((r) => [r.stars, r.about]), [[4, "falafel-vip"], [5, "the-edible-codex"]]);
  assert.ok(both.reviews.every((r) => !("visitor" in r)), "who the visitor is stays in the store");

  // Changing their mind changes that one rating, and adds none.
  assert.equal((await send({ product: "falafel-vip", stars: 5 }, { ip })).moved, true);
  assert.deepEqual((await shownOn(BOTH)).rating, { count: 1, average: 5 });
  assert.equal((await shownOn("falafel-vip")).rating, null);
  await send({ product: BOTH, stars: 4 }, { ip });
  assert.deepEqual((await shownOn(BOTH)).rating, { count: 1, average: 4 });
});

test("the same name on both books moves too, from another phone; a different name stays", async () => {
  const codex = (await shownOn("the-edible-codex")).rating;
  const both = (await shownOn(BOTH)).rating.count;
  await send({ product: "falafel-vip", stars: 5, name: "Huda K", text: "Made the cups twice." }, { ip: "198.51.100.20" });
  assert.doesNotMatch(await approveLatest(), /صفحة الكتابين/);
  await send({ product: "falafel-vip", stars: 3, name: "Omar", text: "Good, a bit salty." }, { ip: "198.51.100.21" });
  await approveLatest();
  await send({ product: "the-edible-codex", stars: 5, name: " huda k ", text: "Breakfast is my favourite." }, { ip: "198.51.100.22" });
  assert.match(await approveLatest(), /صفحة الكتابين/);

  assert.deepEqual((await shownOn("the-edible-codex")).rating, codex);
  const falafel = await shownOn("falafel-vip");
  assert.deepEqual(falafel.rating, { count: 1, average: 3 });
  assert.deepEqual(falafel.reviews.map((r) => r.name), ["Omar"]);
  const now = await shownOn(BOTH);
  assert.equal(now.rating.count, both + 1);
  assert.deepEqual(now.reviews.slice(0, 2).map((r) => [r.name.toLowerCase(), r.about]), [["huda k", "the-edible-codex"], ["huda k", "falafel-vip"]]);
});

/* ── Book downloads · تحميل الكتاب ── */

/* The buyer's browser: it keeps the cookie the Worker sets for each payment. */
const jar = {};
const linksFor = async (id, { browser = jar } = {}) => {
  const res = await fetch(`${WORKER}/api/download?payment=${id}`, { headers: browser[id] ? { cookie: browser[id] } : {} });
  const set = res.headers.get("set-cookie");
  if (set) browser[id] = set.split(";")[0];
  return res.json();
};

test("the thank-you page waits for the payment, then gets signed links", async () => {
  assert.deepEqual(await linksFor("pay_notyet"), { status: "pending" });
  assert.equal((await fetch(`${WORKER}/api/download?payment=../etc`)).status, 400);
  const ready = await linksFor("pay_book1");
  assert.equal(ready.status, "ready");
  assert.deepEqual(Object.keys(ready.files), ["ar"]);
  assert.match(ready.files.ar, /^https:\/\/ediblecodex\.com\/api\/download\/file\?payment=pay_book1&lang=ar&sig=[0-9a-f]{64}$/);
  // The free guide is not a download.
  assert.deepEqual(await linksFor("pay_free1"), { status: "pending" });
});

test("a shared thank-you address gives nothing to another browser", async () => {
  assert.match(jar.pay_book1, /^ec_dl_pay_book1=[0-9a-f]{32}$/);
  assert.deepEqual(await linksFor("pay_book1", { browser: {} }), { status: "email" });
  assert.deepEqual(await linksFor("pay_book1", { browser: { pay_book1: "ec_dl_pay_book1=" + "0".repeat(32) } }), { status: "email" });
  // The buyer's own browser still gets them.
  assert.equal((await linksFor("pay_book1")).status, "ready");
});

test("a signed link downloads the whole file, joined from its pieces", async () => {
  const { files } = await linksFor("pay_book1");
  const res = await fetch(files.ar.replace("https://ediblecodex.com", WORKER));
  assert.equal(res.status, 200);
  assert.equal(res.headers.get("content-type"), "application/pdf");
  assert.match(res.headers.get("content-disposition"), /attachment; filename="The-Edible-Codex-Arabic.pdf"/);
  assert.equal(await res.text(), BOOK);
});

test("forged, other-payment and missing-edition links are refused", async () => {
  const { files } = await linksFor("pay_book1");
  const local = files.ar.replace("https://ediblecodex.com", WORKER);
  assert.equal((await fetch(local.replace(/sig=[0-9a-f]+/, "sig=" + "0".repeat(64)))).status, 403);
  assert.equal((await fetch(local.replace("payment=pay_book1", "payment=pay_other1"))).status, 403);
  assert.equal((await fetch(local.replace("lang=ar", "lang=fr"))).status, 403);
  assert.equal((await fetch(local.replace("lang=ar", "lang=en"))).status, 503);
});

test("each edition stops after ten downloads", async () => {
  const { files } = await linksFor("pay_book1");
  const local = files.ar.replace("https://ediblecodex.com", WORKER);
  // One download happened in the test above.
  for (let i = 0; i < 9; i++) assert.equal((await fetch(local)).status, 200);
  const res = await fetch(local);
  assert.equal(res.status, 429);
  assert.match(await res.text(), /١٠ مرات/);
});

/* ── Uploading the book files · رفع ملفات الكتاب ── */

let uploadQuery;

test("the upload page emails the owner a signed link, once per ten minutes", async () => {
  const open = await fetch(`${WORKER}/api/books`);
  assert.equal(open.status, 200);
  assert.match(await open.text(), /أرسل لي رابط الرفع/);

  const before = sent.length;
  assert.equal((await fetch(`${WORKER}/api/books/link`, { method: "POST" })).status, 200);
  assert.equal(sent.length, before + 1);
  const mail = sent.at(-1);
  assert.deepEqual(mail.to, ["support@example.com"]);
  const link = mail.text.match(/https:\/\/ediblecodex\.com\/api\/books\?t=\d{13}&sig=[0-9a-f]{64}/)[0];
  uploadQuery = link.split("?")[1];

  await fetch(`${WORKER}/api/books/link`, { method: "POST" });
  assert.equal(sent.length, before + 1);

  const form = await fetch(link.replace("https://ediblecodex.com", WORKER));
  assert.match(await form.text(), /⬆️ ارفع/);
});

test("uploads need the signed link and whole files", async () => {
  const forged = uploadQuery.replace(/sig=[0-9a-f]+/, "sig=" + "0".repeat(64));
  assert.equal((await fetch(`${WORKER}/api/books/piece?${forged}&lang=en&version=v1xy&n=0`, { method: "PUT", body: "x" })).status, 403);
  assert.equal((await fetch(`${WORKER}/api/books/piece?${uploadQuery}&lang=fr&version=v1xy&n=0`, { method: "PUT", body: "x" })).status, 400);
  await fetch(`${WORKER}/api/books/piece?${uploadQuery}&lang=en&version=v1xy&n=0`, { method: "PUT", body: "%PDF-" });
  assert.equal((await fetch(`${WORKER}/api/books/finish?${uploadQuery}&lang=en&version=v1xy&chunks=2&size=5`, { method: "POST" })).status, 409);
  assert.equal((await fetch(`${WORKER}/api/books/finish?${uploadQuery}&lang=en&version=v1xy&chunks=1&size=9`, { method: "POST" })).status, 409);
});

const upload = async (lang, pieces) => {
  const version = "v" + Math.random().toString(36).slice(2, 10);
  for (const [n, piece] of pieces.entries()) {
    const res = await fetch(`${WORKER}/api/books/piece?${uploadQuery}&lang=${lang}&version=${version}&n=${n}`, { method: "PUT", body: piece });
    assert.equal(res.status, 200);
  }
  const size = pieces.reduce((s, p) => s + Buffer.byteLength(p), 0);
  const res = await fetch(`${WORKER}/api/books/finish?${uploadQuery}&lang=${lang}&version=${version}&chunks=${pieces.length}&size=${size}`, { method: "POST" });
  assert.equal(res.status, 200);
};

test("an uploaded edition is offered and downloads whole; a new upload replaces it", async () => {
  await upload("en", ["%PDF-1.7 english ", "edition %%EOF"]);
  const { files } = await linksFor("pay_book1");
  assert.deepEqual(Object.keys(files).sort(), ["ar", "en"]);
  const en = await fetch(files.en.replace("https://ediblecodex.com", WORKER));
  assert.match(en.headers.get("content-disposition"), /The-Edible-Codex-English\.pdf/);
  assert.equal(await en.text(), "%PDF-1.7 english edition %%EOF");

  await upload("en", ["%PDF-1.7 second edition %%EOF"]);
  const again = await fetch(files.en.replace("https://ediblecodex.com", WORKER));
  assert.equal(await again.text(), "%PDF-1.7 second edition %%EOF");
});

/* ── Falafel VIP, the bonus book · كتاب فلافل VIP الهدية ── */

test("the Worker, the site's countdown and llms.txt end the offer at the same moment", () => {
  const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
  const worker = read("../wrangler.toml").match(/^BONUS_ENDS = "([^"]+)"$/m)?.[1];
  const site = read("../../src/data/offer.ts").match(/export const OFFER_ENDS = "([^"]+)";/)?.[1];
  assert.ok(worker && Number.isFinite(Date.parse(worker)), "BONUS_ENDS is a valid time");
  assert.equal(site, worker);
  assert.match(read("../../public/llms.txt"), new RegExp(`Falafel VIP, free with the book until ${worker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}:`));
});

test("both books together cost the same on the site, in llms.txt and in the order email", () => {
  const read = (file) => readFileSync(new URL(file, import.meta.url), "utf8");
  const own = read("../../src/data/products.ts").split('slug: "the-edible-codex-falafel-vip"')[1].split("slug:")[0];
  const price = own.match(/\n    price: ([\d.]+),/)?.[1];
  assert.ok(price, "the bundle has a price");
  assert.ok(read("../../public/llms.txt").includes(`Falafel VIP ($${price})]`));
  assert.ok(read("../src/products.ts").split("plan_xyiZjIGhtpcMN")[1].includes(`en: "$${price}"`));
  // An end, when it has one, is a real moment; llms.txt then names it too.
  const ends = read("../../src/data/offer.ts").match(/export const BUNDLE_ENDS = "([^"]*)";/)?.[1];
  if (ends) {
    assert.ok(Number.isFinite(Date.parse(ends)), "BUNDLE_ENDS is a valid time");
    assert.ok(read("../../public/llms.txt").includes(ends));
  }
});

test("Falafel VIP uploads as two more files and comes with books paid before the offer ends", async () => {
  const form = await (await fetch(`${WORKER}/api/books?${uploadQuery}`)).text();
  assert.match(form, /id="falafel-ar"/);
  assert.match(form, /id="falafel-en"/);
  assert.match(form, /\["ar","en","falafel-ar","falafel-en"\]/);
  await upload("falafel-ar", ["%PDF-1.7 falafel ", "vip ar %%EOF"]);
  await upload("falafel-en", ["%PDF-1.7 falafel vip en %%EOF"]);

  const { files } = await linksFor("pay_book1");
  assert.deepEqual(Object.keys(files), ["ar", "en", "falafel-ar", "falafel-en"]);
  assert.match(files["falafel-ar"], /^https:\/\/ediblecodex\.com\/api\/download\/file\?payment=pay_book1&lang=falafel-ar&sig=[0-9a-f]{64}$/);
  const res = await fetch(files["falafel-ar"].replace("https://ediblecodex.com", WORKER));
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-disposition"), /attachment; filename="Falafel-VIP-Arabic\.pdf"/);
  assert.equal(await res.text(), "%PDF-1.7 falafel vip ar %%EOF");
});

test("a book paid after the offer ends gets the book alone, and a made-up bonus link is refused", async () => {
  const late = await linksFor("pay_late1");
  assert.equal(late.status, "ready");
  assert.deepEqual(Object.keys(late.files), ["ar", "en"]);
  const bonus = late.files.ar.replace("https://ediblecodex.com", WORKER).replace("lang=ar", "lang=falafel-ar");
  const res = await fetch(bonus);
  assert.equal(res.status, 403);
  assert.match(await res.text(), /Falafel VIP came free with orders placed before the offer ended/);
  // The book itself still downloads.
  assert.equal((await fetch(late.files.ar.replace("https://ediblecodex.com", WORKER))).status, 200);
});

test("the thank-you email carries the Falafel VIP links under the book's", async () => {
  const before = sent.length;
  const res = await deliver(payment("pay_book2", "plan_em9IY2N3WR5Je", "second@example.com"));
  assert.equal(res.status, 200);
  const mail = sent.slice(before).find((m) => m.key === "thanks/pay_book2");
  assert.ok(mail);
  assert.match(mail.html, /payment=pay_book2&amp;lang=falafel-ar&amp;sig=[0-9a-f]{64}/);
  assert.match(mail.html, /payment=pay_book2&amp;lang=falafel-en&amp;sig=[0-9a-f]{64}/);
  assert.match(mail.html, /تحميل فلافل VIP بالعربي/);
  assert.match(mail.html, /Download Falafel VIP \(English\)/);
  assert.ok(mail.html.indexOf("lang=en&amp;") < mail.html.indexOf("lang=falafel-ar"), "the book's buttons come first");
  assert.match(mail.text, /Falafel VIP, Arabic \(gift\): https:\/\/ediblecodex\.com\/api\/download\/file\?payment=pay_book2&lang=falafel-ar&sig=/);
});

/* ── Falafel VIP alone, and the bundle · فلافل VIP وحده، والباقة ── */

test("Falafel VIP bought alone gets its two files only, and a made-up book link is refused", async () => {
  const before = sent.length;
  assert.equal((await deliver(payment("pay_vip1", "plan_Vq8HAfkfsg2xZ", "vip@example.com"))).status, 200);
  const mail = sent.slice(before).find((m) => m.key === "thanks/pay_vip1");
  assert.ok(mail);
  assert.match(mail.subject, /فلافل VIP/);
  assert.match(mail.html, /payment=pay_vip1&amp;lang=falafel-ar&amp;sig=[0-9a-f]{64}/);
  assert.match(mail.html, /payment=pay_vip1&amp;lang=falafel-en&amp;sig=[0-9a-f]{64}/);
  assert.doesNotMatch(mail.html, /lang=ar&amp;|lang=en&amp;/);
  assert.doesNotMatch(mail.html, /هديتك|Your gift|افتح المحتوى/);
  assert.match(mail.html, /brand\/email\/falafel-vip\.jpg/);
  assert.match(mail.html, /١٩٫٩٩ دولار/);
  assert.doesNotMatch(mail.text, /\(gift\)|\(هدية\)/);

  const { status, files } = await linksFor("pay_vip1");
  assert.equal(status, "ready");
  assert.deepEqual(Object.keys(files), ["falafel-ar", "falafel-en"]);
  const vip = await fetch(files["falafel-en"].replace("https://ediblecodex.com", WORKER));
  assert.equal(vip.status, 200);
  assert.equal(await vip.text(), "%PDF-1.7 falafel vip en %%EOF");
  const book = await fetch(files["falafel-ar"].replace("https://ediblecodex.com", WORKER).replace("lang=falafel-ar", "lang=ar"));
  assert.equal(book.status, 403);
  assert.match(await book.text(), /This file isn't part of your order/);
});

test("the bundle gets all four files, with Falafel VIP as its second book rather than a gift", async () => {
  const before = sent.length;
  assert.equal((await deliver(payment("pay_bundle1", "plan_xyiZjIGhtpcMN", "both@example.com"))).status, 200);
  const mail = sent.slice(before).find((m) => m.key === "thanks/pay_bundle1");
  assert.ok(mail);
  for (const lang of ["ar", "en", "falafel-ar", "falafel-en"]) {
    assert.match(mail.html, new RegExp(`payment=pay_bundle1&amp;lang=${lang}&amp;sig=[0-9a-f]{64}`));
  }
  assert.match(mail.html, /وكتابك الثاني: Falafel VIP/);
  assert.match(mail.html, /And your second book: Falafel VIP/);
  assert.doesNotMatch(mail.html, /هديتك|Your gift/);
  assert.match(mail.html, /كتبك جاهزة للتحميل/);
  assert.match(mail.html, /٢٩٫٩٩ دولار/);
  assert.ok(mail.html.indexOf("lang=en&amp;") < mail.html.indexOf("lang=falafel-ar"), "the cookbook's buttons come first");
  assert.match(mail.text, /Falafel VIP, Arabic: https:\/\/ediblecodex\.com\/api\/download\/file\?payment=pay_bundle1&lang=falafel-ar&sig=/);

  const { files } = await linksFor("pay_bundle1");
  assert.deepEqual(Object.keys(files), ["ar", "en", "falafel-ar", "falafel-en"]);
  assert.equal((await fetch(files.ar.replace("https://ediblecodex.com", WORKER))).status, 200);
  assert.equal((await fetch(files["falafel-ar"].replace("https://ediblecodex.com", WORKER))).status, 200);
});

test("each new product is reviewed on its own shop page", async () => {
  await fetch(`${WORKER}/__scheduled?cron=17+*+*+*+*`);
  await new Promise((r) => setTimeout(r, 1500));
  const review = (id) => sent.find((m) => m.key === `review/${id}`);
  assert.match(review("pay_vip1").html, /https:\/\/ediblecodex\.com\/shop\/falafel-vip\/\?rate=5#reviews/);
  assert.match(review("pay_bundle1").html, /https:\/\/ediblecodex\.com\/en\/shop\/the-edible-codex-falafel-vip\/#reviews/);
  assert.doesNotMatch(review("pay_vip1").html, /shop\/the-edible-codex\//);
});

/* ── The updated book for people who already bought it · النسخة الجديدة للمشترين ── */

const update = async (body, query = uploadQuery) => {
  const res = await fetch(`${WORKER}/api/books/update?${query}`, { method: "POST", body: JSON.stringify(body) });
  return { status: res.status, body: await res.json() };
};
const filesIn = (mail) => [...new Set([...mail.html.matchAll(/&amp;lang=([a-z-]+)&amp;sig=/g)].map((m) => m[1]))];

test("only the owner's signed link can send updated books, and checking an address sends nothing", async () => {
  const before = sent.length;
  const forged = uploadQuery.replace(/sig=[0-9a-f]+/, "sig=" + "0".repeat(64));
  assert.equal((await update({ email: "vip@example.com", action: "send", books: "both" }, forged)).status, 403);
  assert.equal((await update({ email: "not an address", action: "check" })).status, 400);
  assert.equal((await update({ email: "both@example.com", action: "delete" })).status, 400);
  assert.equal((await update({ email: "both@example.com", action: "send", books: "all" })).status, 400);
  const { orders, ...found } = (await update({ email: " Both@Example.com ", action: "check" })).body;
  assert.deepEqual(found, { status: "found", books: "both", sentAt: null });
  assert.deepEqual(orders.map(({ plan, gift }) => ({ plan, gift })), [{ plan: "both", gift: false }]);
  assert.ok(Date.parse(orders[0].at) <= Date.now());
  assert.deepEqual((await update({ email: "stranger@example.com", action: "check" })).body, { status: "unknown", books: null, sentAt: null, orders: [] });
  assert.equal((await update({ email: "stranger@example.com", action: "send" })).status, 404);
  assert.equal(sent.length, before);
});

test("a preview goes to the store's inbox, then the buyer gets their books once, with links that work", async () => {
  let before = sent.length;
  assert.deepEqual((await update({ email: "both@example.com", action: "preview" })).body, { status: "preview", books: "both" });
  assert.deepEqual(sent.at(-1).to, ["support@example.com"]);
  assert.equal((await update({ email: "both@example.com", action: "send" })).body.status, "sent");
  assert.equal(sent.length, before + 2);
  const mail = sent.at(-1);
  assert.deepEqual(mail.to, ["both@example.com"]);
  assert.deepEqual(filesIn(mail), ["ar", "en", "falafel-ar", "falafel-en"]);
  // Bought as one product, rated as one product.
  assert.match(mail.html, /\/shop\/the-edible-codex-falafel-vip\/\?rate=5#reviews/);
  assert.match(mail.html, /\/en\/shop\/the-edible-codex-falafel-vip\/#write-review/);
  assert.doesNotMatch(mail.html, /shop\/(the-edible-codex|falafel-vip)\//);
  assert.doesNotMatch(mail.html, /هدية|gift/i);

  const link = mail.text.match(/https:\/\/ediblecodex\.com(\/api\/download\/file\?payment=(pay_[a-f0-9]+)&lang=en&sig=[0-9a-f]+)/);
  assert.equal((await fetch(WORKER + link[1])).status, 200);
  assert.deepEqual(await (await fetch(`${WORKER}/api/download?payment=${link[2]}`)).json(), { status: "email" }, "the order number alone gives no links");

  before = sent.length;
  assert.equal((await update({ email: "BOTH@example.com", action: "send" })).body.status, "already");
  assert.equal(sent.length, before);
});

test("each buyer is sent only the books they own", async () => {
  await deliver(payment("pay_updvip", "plan_Vq8HAfkfsg2xZ", "onlyvip@example.com"));
  assert.equal((await update({ email: "onlyvip@example.com", action: "send" })).body.books, "falafel");
  assert.deepEqual(filesIn(sent.at(-1)), ["falafel-ar", "falafel-en"]);
  assert.doesNotMatch(sent.at(-1).html, /shop\/the-edible-codex\/\?rate/);
  // Their queued review request is dropped: this email asked already.
  const before = sent.length;
  await fetch(`${WORKER}/__scheduled?cron=17+*+*+*+*`);
  await new Promise((r) => setTimeout(r, 1500));
  assert.ok(!sent.slice(before).some((m) => m.key === "review/pay_updvip"));

  // Bought before the store kept records: the owner names the book.
  assert.equal((await update({ email: "early@example.com", action: "send", books: "codex" })).body.books, "codex");
  assert.deepEqual(filesIn(sent.at(-1)), ["ar", "en"]);
  assert.deepEqual(sent.at(-1).to, ["early@example.com"]);
  // Bought while Falafel VIP came with the cookbook: both.
  await deliver(payment("pay_updgift", "plan_em9IY2N3WR5Je", "gifted@example.com"));
  const gifted = (await update({ email: "gifted@example.com", action: "check" })).body;
  assert.equal(gifted.books, "both");
  assert.equal(gifted.orders[0].gift, true);
  await update({ email: "gifted@example.com", action: "preview" });
  assert.match(sent.at(-1).html, /\/shop\/the-edible-codex\/\?rate=5#reviews/);
  assert.match(sent.at(-1).html, /\/en\/shop\/falafel-vip\/\?rate=1#reviews/);
  // Bought before the gift started: the cookbook alone, and no word of the other book.
  const early = (await update({ email: "before@example.com", action: "check" })).body;
  assert.deepEqual(early, { status: "found", books: "codex", sentAt: null, orders: [{ plan: "codex", at: "2026-12-16T09:00:00.000Z", gift: false }] });
  assert.equal((await update({ email: "before@example.com", action: "send" })).body.books, "codex");
  assert.deepEqual(filesIn(sent.at(-1)), ["ar", "en"]);
  assert.doesNotMatch(sent.at(-1).html, /falafel|فلافل/i);
});
