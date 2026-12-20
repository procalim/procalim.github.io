/**
 * Orders placed after the free Falafel VIP offer ended: each product gets
 * exactly its own books, on the thank-you page and in the email.
 *  - The Edible Codex alone: the cookbook, and not a word about Falafel VIP.
 *  - Falafel VIP alone: Falafel VIP, and no cookbook links.
 *  - The bundle: both books.
 * The same harness as webhook.test.mjs, on other ports, with the offer over.
 *
 * الطلبات بعد انتهاء عرض الهدية: كل منتج يصله كتابه فقط، في صفحة الشكر وفي الإيميل.
 */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn, execFileSync } from "node:child_process";
import { createHmac } from "node:crypto";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SECRET = "ws_test_secret_for_local_runs_only";
const PORT = 8796;
const MOCK = 8797;
const WORKER = `http://127.0.0.1:${PORT}`;
const SITE = "https://ediblecodex.com";
const sent = [];
let mock, worker;

const CODEX = "plan_em9IY2N3WR5Je";
const VIP = "plan_Vq8HAfkfsg2xZ";
const BUNDLE = "plan_xyiZjIGhtpcMN";
/* The offer ended an hour ago, so nothing comes free with the cookbook. */
const BONUS_ENDS = new Date(Date.now() - 60 * 60 * 1000).toISOString();

/* All four files are uploaded, so only the order decides what is offered. */
const FILES = {
  ar: "%PDF codex ar",
  en: "%PDF codex en",
  "falafel-ar": "%PDF falafel ar",
  "falafel-en": "%PDF falafel en",
};

const sign = (id, timestamp, body) =>
  "v1," + createHmac("sha256", Buffer.from(SECRET, "utf8")).update(`${id}.${timestamp}.${body}`).digest("base64");

const deliver = async (event) => {
  const body = JSON.stringify(event);
  const ts = Math.floor(Date.now() / 1000).toString();
  const id = `msg_${Math.random().toString(36).slice(2)}`;
  return fetch(WORKER, {
    method: "POST",
    headers: { "content-type": "application/json", "webhook-id": id, "webhook-timestamp": ts, "webhook-signature": sign(id, ts, body) },
    body,
  });
};

const payment = (id, plan, email) => ({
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
    product: { id: "prod_test", route: "the-edible-codex" },
  },
});

/** Buys `plan` and returns the thank-you email and the thank-you page's files. */
const order = async (id, plan) => {
  const before = sent.length;
  assert.equal((await deliver(payment(id, plan, `${id}@example.com`))).status, 200);
  const mail = sent.slice(before).find((m) => m.key === `thanks/${id}`);
  assert.ok(mail, "a thank-you email was sent");
  const page = await (await fetch(`${WORKER}/api/download?payment=${id}`)).json();
  assert.equal(page.status, "ready", JSON.stringify(page));
  return { mail, page };
};

/** The editions an email links to, in order. */
const linked = (html) => [...html.matchAll(/payment=\w+&amp;lang=([\w-]+)&amp;sig=/g)].map((m) => m[1]).filter((l, i, all) => all.indexOf(l) === i);
const fetchFile = (url) => fetch(url.replace(SITE, WORKER));

before(async () => {
  const store = mkdtempSync(join(tmpdir(), "kv-after-"));
  const seed = join(store, "seed.json");
  writeFileSync(seed, JSON.stringify(Object.entries(FILES).flatMap(([edition, text]) => [
    { key: `book:the-edible-codex:${edition}`, value: JSON.stringify({ version: "t1", chunks: 1, size: Buffer.byteLength(text), filename: `${edition}.pdf` }) },
    { key: `book:the-edible-codex:${edition}:t1:0`, value: text },
  ])));
  execFileSync("npx", ["wrangler", "kv", "bulk", "put", seed, "--binding", "ORDERS", "--local", "--persist-to", store],
    { stdio: "ignore", env: { ...process.env, WRANGLER_SEND_METRICS: "false" } });

  // Stands in for the email API: every message the Worker sends lands here.
  mock = createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      sent.push({ key: req.headers["idempotency-key"], ...JSON.parse(raw) });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ id: `email_${sent.length}` }));
    });
  }).listen(MOCK, "127.0.0.1");

  worker = spawn(
    "npx",
    ["wrangler", "dev", "--port", String(PORT), "--ip", "127.0.0.1", "--persist-to", store,
     "--var", `WHOP_WEBHOOK_SECRET:${SECRET}`, "--var", "EMAIL_API_KEY:re_test", "--var", "EMAIL_REPLY_TO:support@example.com",
     "--var", `RESEND_API_URL:http://127.0.0.1:${MOCK}`, "--var", `WHOP_API_URL:http://127.0.0.1:${MOCK}`,
     "--var", "WHOP_API_KEY:apik_test", "--var", `BONUS_ENDS:${BONUS_ENDS}`],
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
  mock?.close();
});

test("the cookbook alone, after the offer: the cookbook only, and no word of Falafel VIP", async () => {
  const { mail, page } = await order("pay_codexafter1", CODEX);
  assert.deepEqual(linked(mail.html), ["ar", "en"]);
  assert.deepEqual(Object.keys(page.files), ["ar", "en"]);
  for (const part of [mail.subject, mail.html, mail.text]) assert.doesNotMatch(part, /falafel|فلافل/i);
  assert.equal(await (await fetchFile(page.files.ar)).text(), FILES.ar);
  // A Falafel VIP link made up from the cookbook's is refused.
  const forged = await fetchFile(page.files.ar.replace("lang=ar", "lang=falafel-ar"));
  assert.equal(forged.status, 403);
});

test("Falafel VIP alone: Falafel VIP only, and no cookbook link", async () => {
  const { mail, page } = await order("pay_vipafter1", VIP);
  assert.deepEqual(linked(mail.html), ["falafel-ar", "falafel-en"]);
  assert.deepEqual(Object.keys(page.files), ["falafel-ar", "falafel-en"]);
  assert.match(mail.subject, /فلافل VIP/);
  assert.doesNotMatch(mail.html + mail.text, /٣٩٥|395/);
  assert.equal(await (await fetchFile(page.files["falafel-en"])).text(), FILES["falafel-en"]);
  const forged = await fetchFile(page.files["falafel-ar"].replace("lang=falafel-ar", "lang=ar"));
  assert.equal(forged.status, 403);
});

test("the bundle: both books, all four files", async () => {
  const { mail, page } = await order("pay_bundleafter1", BUNDLE);
  assert.deepEqual(linked(mail.html), ["ar", "en", "falafel-ar", "falafel-en"]);
  assert.deepEqual(Object.keys(page.files), ["ar", "en", "falafel-ar", "falafel-en"]);
  for (const [edition, text] of Object.entries(FILES)) assert.equal(await (await fetchFile(page.files[edition])).text(), text);
});

test("what each buyer reads in the subject line", () => {
  const subject = (id) => sent.find((m) => m.key === `thanks/${id}`).subject;
  console.log("  cookbook:", subject("pay_codexafter1"));
  console.log("  Falafel VIP:", subject("pay_vipafter1"));
  console.log("  bundle:", subject("pay_bundleafter1"));
});
