/**
 * The Kitchen List sign-up box (/api/subscribe), end to end under
 * `wrangler dev`, with stand-ins for Resend and for the DNS lookup.
 *
 * An address counts as subscribed only once its owner clicks the link mailed
 * to it. Before that mail goes out: a typo of a big provider is offered a fix,
 * a malformed address is refused, and a domain that takes no mail is refused.
 * The same harness as webhook.test.mjs, on its own ports.
 */
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PORT = 8794;
const MOCK = 8795;
const WORKER = `http://127.0.0.1:${PORT}`;
const SITE = "https://ediblecodex.com";
const sent = [];
let mock, worker;

/* What the stand-in resolver answers, by domain; anything else has mail servers. */
const DNS = {
  "missing.example": { Status: 3 },
  "nomx.example": { Status: 0 },
  "nullmx.example": { Status: 0, Answer: [{ name: "nullmx.example", type: 15, data: "0 ." }] },
};

let ipCount = 0;
/** Each call comes from a new visitor unless `ip` is given. */
const subscribe = (body, { origin = SITE, ip = `198.51.100.${++ipCount}` } = {}) =>
  fetch(`${WORKER}/api/subscribe`, {
    method: "POST",
    headers: { "content-type": "application/json", origin, "cf-connecting-ip": ip },
    body: JSON.stringify(body),
  });

const confirm = (token, { origin = SITE } = {}) =>
  fetch(`${WORKER}/api/subscribe/confirm`, {
    method: "POST",
    headers: { "content-type": "application/json", origin },
    body: JSON.stringify({ token }),
  });

const tokenIn = (mail) => mail.html.match(/subscribe\/confirm\/\?token=([0-9a-f]{48})/)?.[1];

before(async () => {
  const store = mkdtempSync(join(tmpdir(), "kv-subscribe-"));
  mock = createServer((req, res) => {
    if (req.method === "GET" && req.url.startsWith("/dns-query")) {
      const url = new URL(req.url, "http://x");
      const name = url.searchParams.get("name");
      assert.equal(url.searchParams.get("type"), "MX");
      res.writeHead(200, { "content-type": "application/dns-json" });
      res.end(JSON.stringify(DNS[name] ?? { Status: 0, Answer: [{ name, type: 15, data: `10 mx.${name}.` }] }));
      return;
    }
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
     "--var", "WHOP_WEBHOOK_SECRET:ws_unused", "--var", "EMAIL_API_KEY:re_test", "--var", "EMAIL_REPLY_TO:owner@example.com",
     "--var", `RESEND_API_URL:http://127.0.0.1:${MOCK}`, "--var", `DNS_API_URL:http://127.0.0.1:${MOCK}/dns-query`],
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

test("a likely typo of a big provider is offered its fix, and nothing is mailed", async () => {
  const cases = {
    "sara@gmial.com": "sara@gmail.com",
    "sara@gmail.con": "sara@gmail.com",
    "sara@gmail.co": "sara@gmail.com",
    "sara@gmailcom": "sara@gmail.com",
    "sara@hotmail.con": "sara@hotmail.com",
    "sara@hotmial.com": "sara@hotmail.com",
    "sara@hotmial.fr": "sara@hotmail.fr",
    "sara@outlok.com": "sara@outlook.com",
    "sara@yaho.com": "sara@yahoo.com",
    "sara@icloud.co": "sara@icloud.com",
    " Sara@GMIAL.com ": "sara@gmail.com",
  };
  for (const [typed, meant] of Object.entries(cases)) {
    const res = await subscribe({ email: typed });
    assert.equal(res.status, 422, typed);
    assert.deepEqual(await res.json(), { error: "typo", suggestion: meant }, typed);
  }
  assert.equal(sent.length, 0);
});

test("real providers near a big one are left alone", async () => {
  for (const email of ["a1@ymail.com", "a2@mail.com", "a3@hotmail.ca", "a4@yahoo.co.jp", "a5@outlook.sa", "a6@live.com", "a7@hotmail.co.uk", "a8@googlemail.com"]) {
    const res = await subscribe({ email });
    assert.equal(res.status, 200, email);
    assert.deepEqual(await res.json(), { status: "sent" }, email);
  }
  assert.equal(sent.length, 8);
  sent.length = 0;
});

test("an address the visitor says is right skips the typo check, not the mail check", async () => {
  const kept = await subscribe({ email: "real@gmial.com", keep: true });
  assert.deepEqual(await kept.json(), { status: "sent" });
  assert.deepEqual(sent.at(-1).to, ["real@gmial.com"]);
  sent.length = 0;
});

test("a malformed address is refused", async () => {
  for (const email of ["", "no-at-sign", "a@b", "a@b.c", "a..b@example.com", ".a@example.com", "a.@example.com", "a b@example.com", "a@@example.com", "a@exa_mple.com", 42]) {
    const res = await subscribe({ email });
    assert.equal(res.status, 422, String(email));
    assert.deepEqual(await res.json(), { error: "invalid" }, String(email));
  }
  assert.equal(sent.length, 0);
});

test("a domain that takes no mail is refused", async () => {
  for (const email of ["x@missing.example", "x@nomx.example", "x@nullmx.example"]) {
    const res = await subscribe({ email });
    assert.equal(res.status, 422, email);
    assert.deepEqual(await res.json(), { error: "nomail" }, email);
  }
  assert.equal(sent.length, 0);
});

test("only the site may post, and only by POST", async () => {
  assert.equal((await subscribe({ email: "a@example.com" }, { origin: "https://evil.example" })).status, 403);
  assert.equal((await fetch(`${WORKER}/api/subscribe`)).status, 405);
  assert.equal(sent.length, 0);
});

test("a good address gets one confirmation link, and counts only once it is clicked", async () => {
  const res = await subscribe({ email: "  Reader@Example.com ", lang: "ar", path: "/recipes/sushi-bake/" });
  assert.deepEqual(await res.json(), { status: "sent" });
  assert.equal(sent.length, 1);
  const mail = sent[0];
  assert.deepEqual(mail.to, ["reader@example.com"]);
  assert.match(mail.subject, /أكّد اشتراكك/);
  assert.match(mail.html, new RegExp(`${SITE}/subscribe/confirm/\\?token=[0-9a-f]{48}`));
  const token = tokenIn(mail);
  assert.ok(token);
  assert.ok(mail.text.includes(token));
  assert.equal(mail.key, `subscribe/${token}`);

  // Sent again right away: no second mail, so nobody can flood an inbox.
  assert.deepEqual(await (await subscribe({ email: "reader@example.com" })).json(), { status: "sent" });
  assert.equal(sent.length, 1);

  const done = await confirm(token);
  assert.equal(done.status, 200);
  assert.deepEqual(await done.json(), { status: "confirmed", email: "reader@example.com" });
  assert.equal(sent.length, 2);
  const notice = sent[1];
  assert.deepEqual(notice.to, ["owner@example.com"]);
  assert.match(notice.subject, /reader@example\.com/);
  assert.match(notice.html, /\/recipes\/sushi-bake\//);

  // A second click (or a mail scanner) confirms again but tells no one twice.
  assert.deepEqual(await (await confirm(token)).json(), { status: "confirmed", email: "reader@example.com" });
  assert.equal(sent.length, 2);

  // Signing up again once confirmed mails nothing.
  assert.deepEqual(await (await subscribe({ email: "reader@example.com" })).json(), { status: "already" });
  assert.equal(sent.length, 2);
  sent.length = 0;
});

test("the English box links to the English confirmation page", async () => {
  await subscribe({ email: "en-reader@example.com", lang: "en", path: "/en/recipes/pho/" });
  const mail = sent.at(-1);
  assert.match(mail.subject, /Confirm your Kitchen List/);
  assert.match(mail.html, new RegExp(`${SITE}/en/subscribe/confirm/\\?token=[0-9a-f]{48}`));
  assert.doesNotMatch(mail.html, /أكّد/);
  sent.length = 0;
});

test("a wrong or unknown token confirms nothing", async () => {
  assert.equal((await confirm("nope")).status, 400);
  const unknown = await confirm("a".repeat(48));
  assert.equal(unknown.status, 404);
  assert.deepEqual(await unknown.json(), { error: "expired" });
  assert.equal((await confirm("a".repeat(48), { origin: "https://evil.example" })).status, 403);
  assert.equal(sent.length, 0);
});

test("one visitor gets a handful of tries an hour", async () => {
  const ip = "203.0.113.99";
  for (let i = 0; i < 6; i++) {
    assert.equal((await subscribe({ email: `try${i}@example.com` }, { ip })).status, 200, `try ${i}`);
  }
  const blocked = await subscribe({ email: "try6@example.com" }, { ip });
  assert.equal(blocked.status, 429);
  assert.deepEqual(await blocked.json(), { error: "limit" });
  assert.equal(sent.length, 6);
});
