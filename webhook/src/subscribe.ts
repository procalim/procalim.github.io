/**
 * Kitchen List sign-ups · الاشتراك في قائمة المطبخ
 *
 *   POST /api/subscribe          { email, lang, path, keep? }
 *        → { status: "sent" | "already" }
 *        → { error: "invalid" | "typo" | "nomail" | "limit" | … , suggestion? }
 *   POST /api/subscribe/confirm  { token } → { status: "confirmed", email }
 *
 * No form can tell whether a mailbox exists, so an address counts only once
 * its owner clicks the link mailed to it (double opt-in). Before that mail is
 * sent, the address must be well formed, must not be a likely typo of a big
 * provider (gmial.com, hotmail.con…) unless the visitor says it is right
 * (`keep`), and its domain must publish mail servers (MX records).
 *
 * A confirmed address is kept under `subscriber:<email>` and the store inbox
 * is told about it, so the owner's list holds only addresses that work.
 * الإيميل لا يُحسب مشتركاً إلا بعد أن يضغط صاحبه رابط التأكيد. قبل الإرسال:
 * شكل صحيح، لا خطأ إملائي في gmail/hotmail…، ودومين يستقبل البريد.
 */
import { isSiteOrigin, json, sha256, visitorOf, type RatingsEnv } from "./ratings";

export interface SubscribeEnv extends RatingsEnv {
  EMAIL_REPLY_TO?: string;
  /** Tests only: a stand-in for Cloudflare's DNS-over-HTTPS resolver. */
  DNS_API_URL?: string;
}

type Send = (to: string, subject: string, html: string, text: string, key: string) => Promise<unknown>;
type Pending = { email: string; lang: "ar" | "en"; path: string; at: string; confirmedAt?: string };

const SITE = "https://ediblecodex.com";
const HOUR_S = 60 * 60;
const WEEK_S = 7 * 24 * HOUR_S;
/** Sign-up attempts one visitor may make in an hour. */
const PER_HOUR = 6;
/** One confirmation email per address per this many seconds. */
const RESEND_AFTER_S = 10 * 60;
const TOKEN = /^[0-9a-f]{48}$/;

/**
 * The big providers, by the first part of their domain. A near miss of one
 * of these names (gmial, hotmial, yaho…) or a broken ending on one of them
 * (gmail.con, hotmail.co, gmailcom) is almost always a typo. Names shorter
 * than five letters (live, aol, msn) are too close to real words to judge.
 * أسماء المزوّدين الكبار؛ الخطأ القريب منها غالباً خطأ إملائي.
 */
const MAIN: Record<string, string> = {
  gmail: "gmail.com",
  googlemail: "googlemail.com",
  hotmail: "hotmail.com",
  outlook: "outlook.com",
  yahoo: "yahoo.com",
  icloud: "icloud.com",
  protonmail: "protonmail.com",
};
/** These have one domain only; any other ending is a typo. */
const ONE_DOMAIN = new Set(["gmail", "googlemail", "icloud"]);
/** Real providers one letter away from a big one: never "corrected". */
const REAL = new Set(["ymail", "email", "mail", "gmx", "zmail", "hmail", "rocketmail", "yandex", "protonmail", "proton"]);
/** Endings typed for ".com" by mistake. */
const BAD_ENDING = new Set(["con", "cmo", "comm", "coom", "cpm", "vom", "xom", "ocm", "cim", "cm", "om", "co", "c", "clm", "comn", "con.sa", "con.jo"]);

/** Optimal string alignment distance (a swap of two letters counts as one). */
const distance = (a: string, b: string) => {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
};

/** The big provider a name was probably meant to be, or null. */
const nameOf = (name: string): string | null => {
  if (MAIN[name]) return name;
  if (REAL.has(name)) return null;
  for (const provider of Object.keys(MAIN)) {
    if (distance(name, provider) <= (provider.length >= 7 ? 2 : 1)) return provider;
  }
  return null;
};

/** The domain a typed domain was probably meant to be, or null when it looks right. */
export const typoOf = (domain: string): string | null => {
  const dot = domain.indexOf(".");
  if (dot < 0) {
    // "gmailcom", "hotmail": the dot or the whole ending is missing.
    const provider = nameOf(domain.replace(/(?:com|net)$/, ""));
    return provider ? MAIN[provider] : null;
  }
  const name = domain.slice(0, dot);
  const ending = domain.slice(dot + 1);
  const provider = nameOf(name);
  if (!provider) return null;
  if (ONE_DOMAIN.has(provider) || BAD_ENDING.has(ending)) return MAIN[provider] === domain ? null : MAIN[provider];
  // The name was mistyped but the ending is fine: hotmial.fr → hotmail.fr.
  return provider === name ? null : `${provider}.${ending}`;
};

const LOCAL = /^[a-z0-9_%+-](?:[a-z0-9._%+-]{0,62}[a-z0-9_%+-])?$/;
const DOMAIN = /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/;

/** Well formed: one @, no spaces, no dot at either end or twice in a row. */
export const wellFormed = (email: string) => {
  if (email.length > 254) return false;
  const at = email.lastIndexOf("@");
  if (at < 1 || email.indexOf("@") !== at) return false;
  const local = email.slice(0, at);
  const domain = email.slice(at + 1);
  return LOCAL.test(local) && !local.includes("..") && DOMAIN.test(domain);
};

/**
 * True when the domain publishes mail servers. A null MX ("0 .") says it
 * takes no mail. When the resolver cannot be reached the answer is yes: the
 * confirmation email still decides.
 * يتحقق أن للدومين خوادم بريد (MX)؛ إن تعذّر السؤال نعتمد على إيميل التأكيد.
 */
const receivesMail = async (env: SubscribeEnv, domain: string) => {
  try {
    const url = `${env.DNS_API_URL ?? "https://cloudflare-dns.com/dns-query"}?name=${encodeURIComponent(domain)}&type=MX`;
    const response = await fetch(url, { headers: { accept: "application/dns-json" } });
    if (!response.ok) return true;
    const answer = (await response.json()) as { Status?: number; Answer?: { type?: number; data?: string }[] };
    if (answer.Status === 3) return false; // no such domain
    if (answer.Status !== 0) return true;
    const servers = (answer.Answer ?? []).filter((record) => record.type === 15);
    if (servers.length === 0) return false;
    return !servers.every((record) => /^\s*\d+\s+\.?\s*$/.test(record.data ?? ""));
  } catch {
    return true;
  }
};

const escape = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const cleanPath = (value: unknown) =>
  typeof value === "string" && /^\/[a-z0-9\-/]{0,200}$/.test(value) ? value : "/";

const randomToken = () => [...crypto.getRandomValues(new Uint8Array(24))].map((b) => b.toString(16).padStart(2, "0")).join("");

const subscriberKey = (email: string) => `subscriber:${email}`;
const tokenKey = (token: string) => `subscribe:token:${token}`;

const confirmEmail = (lang: "ar" | "en", link: string) => {
  const button = (label: string) =>
    `<p style="margin:0 0 18px"><a href="${link}" style="background:#C9A227;color:#0a0a0b;padding:13px 26px;text-decoration:none;font-weight:bold;display:inline-block;border-radius:3px">${label}</a></p>`;
  const ar =
    `<div dir="rtl" style="text-align:right">` +
    `<p style="margin:0 0 12px">مرحباً 👋</p>` +
    `<p style="margin:0 0 16px">شكراً لاشتراكك في قائمة المطبخ من <strong>The Edible Codex</strong>. اضغط الزر لتأكيد إيميلك، وبعدها توصلك الوصفات الجديدة والعروض الخاصة بالمشتركين.</p>` +
    button("أكّد اشتراكي ←") +
    `<p style="margin:0 0 18px;font-size:13px;color:#666">إذا ما طلبت الاشتراك، تجاهل هذا الإيميل ولن يصلك منا شيء.</p>` +
    `</div>`;
  const en =
    `<div dir="ltr" style="text-align:left">` +
    `<p style="margin:0 0 12px">Thanks for joining the Kitchen List from <strong>The Edible Codex</strong>. Confirm your email to get new recipes and subscriber-only offers.</p>` +
    button("Confirm my email →") +
    `<p style="margin:0;font-size:13px;color:#666">Didn't sign up? Ignore this email and you won't hear from us.</p>` +
    `</div>`;
  const html =
    `<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.8;color:#1a1a1a;max-width:560px;margin:0 auto;padding:8px">` +
    (lang === "en" ? en : `${ar}<hr style="border:0;border-top:1px solid #e5e5e5;margin:8px 0 18px">${en}`) +
    `</div>`;
  const text =
    lang === "en"
      ? `Confirm your Kitchen List sign-up: ${link}\n\nDidn't sign up? Ignore this email.`
      : `أكّد اشتراكك في قائمة المطبخ: ${link}\n\nإذا ما طلبت الاشتراك، تجاهل هذا الإيميل.\n\nConfirm your Kitchen List sign-up: ${link}`;
  const subject = lang === "en" ? "Confirm your Kitchen List sign-up 🍳" : "أكّد اشتراكك في قائمة المطبخ 🍳";
  return { subject, html, text };
};

const readBody = async (request: Request) => {
  try {
    return (await request.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
};

export const handleSubscribe = async (request: Request, env: SubscribeEnv, send: Send): Promise<Response> => {
  if (request.method !== "POST") return json({ error: "method" }, 405);
  if (!isSiteOrigin(request)) return json({ error: "origin" }, 403);
  const { pathname } = new URL(request.url);
  if (pathname === "/api/subscribe/confirm" || pathname === "/api/subscribe/confirm/") return confirm(request, env, send);
  if (pathname !== "/api/subscribe" && pathname !== "/api/subscribe/") return json({ error: "not found" }, 404);

  const body = await readBody(request);
  if (!body) return json({ error: "body" }, 400);
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const lang = body.lang === "en" ? "en" : "ar";
  const path = cleanPath(body.path);

  // Typos first: "name@gmailcom" is not well formed, but its fix is plain.
  const at = email.lastIndexOf("@");
  const domain = at > 0 ? email.slice(at + 1) : "";
  if (domain && body.keep !== true) {
    const meant = typoOf(domain);
    if (meant) return json({ error: "typo", suggestion: `${email.slice(0, at)}@${meant}` }, 422);
  }
  if (!wellFormed(email)) return json({ error: "invalid" }, 422);

  // Enough tries from one visitor in an hour.
  const visitor = await visitorOf(request);
  const triesKey = `subscribe:tries:${visitor}`;
  const tries = Number((await env.ORDERS.get(triesKey)) ?? 0);
  if (tries >= PER_HOUR) return json({ error: "limit" }, 429);
  await env.ORDERS.put(triesKey, String(tries + 1), { expirationTtl: HOUR_S });

  if (!(await receivesMail(env, domain))) return json({ error: "nomail" }, 422);
  if (await env.ORDERS.get(subscriberKey(email))) return json({ status: "already" });

  // One confirmation mail per address every few minutes, however often the
  // form is sent: nobody can flood an inbox through this box.
  const waitKey = `subscribe:wait:${await sha256(email)}`;
  if (await env.ORDERS.get(waitKey)) return json({ status: "sent" });

  const token = randomToken();
  const pending: Pending = { email, lang, path, at: new Date().toISOString() };
  await env.ORDERS.put(tokenKey(token), JSON.stringify(pending), { expirationTtl: WEEK_S });
  await env.ORDERS.put(waitKey, "1", { expirationTtl: RESEND_AFTER_S });

  const link = `${SITE}${lang === "en" ? "/en" : ""}/subscribe/confirm/?token=${token}`;
  const mail = confirmEmail(lang, link);
  try {
    await send(email, mail.subject, mail.html, mail.text, `subscribe/${token}`);
  } catch (error) {
    await env.ORDERS.delete(waitKey);
    console.error(JSON.stringify({ level: "error", event: "subscribe.send_failed", error: String(error) }));
    return json({ error: "send" }, 502);
  }
  return json({ status: "sent" });
};

const confirm = async (request: Request, env: SubscribeEnv, send: Send): Promise<Response> => {
  const body = await readBody(request);
  const token = typeof body?.token === "string" ? body.token : "";
  if (!TOKEN.test(token)) return json({ error: "invalid" }, 400);
  const pending = await env.ORDERS.get<Pending>(tokenKey(token), "json");
  if (!pending) return json({ error: "expired" }, 404);
  // A second click (or a mail scanner after the owner) changes nothing.
  if (pending.confirmedAt) return json({ status: "confirmed", email: pending.email });

  const confirmedAt = new Date().toISOString();
  const record = { ...pending, confirmedAt };
  await env.ORDERS.put(subscriberKey(pending.email), JSON.stringify(record));
  await env.ORDERS.put(tokenKey(token), JSON.stringify(record), { expirationTtl: WEEK_S });

  if (env.EMAIL_REPLY_TO) {
    const html =
      `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8;text-align:right">` +
      `<p>✅ مشترك جديد أكّد إيميله في قائمة المطبخ:</p>` +
      `<p style="font-size:18px"><strong dir="ltr">${escape(pending.email)}</strong></p>` +
      `<p style="color:#666;font-size:13px">اشترك من الصفحة: <span dir="ltr">${escape(pending.path)}</span> · اللغة: ${pending.lang === "en" ? "إنجليزي" : "عربي"}</p>` +
      `<p style="color:#888;font-size:12px" dir="ltr">A new Kitchen List subscriber confirmed their email.</p></div>`;
    try {
      await send(
        env.EMAIL_REPLY_TO,
        `✅ مشترك جديد: ${pending.email}`,
        html,
        `مشترك جديد أكّد إيميله: ${pending.email}\nالصفحة: ${pending.path}`,
        `subscriber/${token}`,
      );
    } catch (error) {
      // The subscriber is kept either way; a lost notice must not lose them.
      console.error(JSON.stringify({ level: "error", event: "subscribe.notify_failed", error: String(error) }));
    }
  }
  return json({ status: "confirmed", email: pending.email });
};
