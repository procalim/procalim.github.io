/**
 * Uploading the book files · رفع ملفات الكتاب
 *
 *   GET  /api/books                         → page: ask for an upload link
 *   POST /api/books/link                    → emails the owner a link, valid 1 hour
 *   GET  /api/books?t&sig                   → page: what is uploaded, and the upload form
 *   PUT  /api/books/piece?t&sig&lang&version&n   one piece of a PDF (≤ 25 MB)
 *   POST /api/books/finish?t&sig&lang&version&chunks&size   switches downloads to it
 *   POST /api/books/update?t&sig            → emails one buyer their updated book (./updates)
 *
 * Four files: the book in Arabic and English, and Falafel VIP in Arabic and
 * English.
 * Only the owner can upload: the form opens from a signed link that goes to
 * the store inbox (EMAIL_REPLY_TO) and expires after an hour. The phone cuts
 * each PDF into 20 MB pieces, because one stored value cannot pass 25 MB;
 * the Worker keeps them in ORDERS, where ./downloads serves them to buyers.
 * The site and its public repository never hold the files.
 * صفحة خاصة لصاحب المتجر: رابط موقّع يصل إلى بريده، يرفع منه ملفّي الكتاب.
 */
import { bookKey, type Edition, EDITIONS } from "./downloads";
import { json } from "./ratings";
import { handleUpdate } from "./updates";

export interface BooksEnv {
  ORDERS: KVNamespace;
  EMAIL_API_KEY: string;
  EMAIL_REPLY_TO?: string;
  BONUS_ENDS?: string;
}

type Notify = (to: string, subject: string, html: string, text: string, key: string) => Promise<unknown>;
type Manifest = { version: string; chunks: number; size: number; filename: string };

const SITE = "https://ediblecodex.com";
const PRODUCT = "the-edible-codex";
const HOUR = 60 * 60 * 1000;
const MAX_PIECE = 25 * 1024 * 1024;
const FILENAMES: Record<Edition, string> = {
  ar: "The-Edible-Codex-Arabic.pdf",
  en: "The-Edible-Codex-English.pdf",
  "falafel-ar": "Falafel-VIP-Arabic.pdf",
  "falafel-en": "Falafel-VIP-English.pdf",
};
const NAMES: Record<Edition, string> = {
  ar: "📕 النسخة العربية",
  en: "📗 النسخة الإنجليزية",
  "falafel-ar": "🧆 فلافل VIP بالعربي",
  "falafel-en": "🧆 فلافل VIP بالإنجليزي",
};
const pieceKey = (lang: Edition, version: string, n: number) => `book:${PRODUCT}:${lang}:${version}:${n}`;

const sign = async (env: BooksEnv, expires: string) => {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`edible-codex-books:${env.EMAIL_API_KEY}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(`upload:${expires}`));
  return [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const allowed = async (env: BooksEnv, url: URL) => {
  const t = url.searchParams.get("t") ?? "";
  const sig = url.searchParams.get("sig") ?? "";
  const expires = Number(t);
  return Boolean(env.EMAIL_API_KEY) && /^\d{13}$/.test(t) && expires > Date.now() && expires - Date.now() <= HOUR && sig === (await sign(env, t));
};

const page = (body: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>رفع ملفات الكتاب</title></head>` +
      `<body style="margin:0;background:#050505;color:#f4efe4;font-family:Arial,sans-serif;padding:36px 18px;line-height:1.8">` +
      `<div style="max-width:520px;margin:0 auto">${body}</div></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );

const gold = "background:#C9A227;color:#0a0a0b;border:0;padding:14px 22px;font-size:16px;font-weight:bold;border-radius:3px;width:100%";

const status = async (env: BooksEnv) => {
  const rows = [];
  for (const lang of EDITIONS) {
    const m = await env.ORDERS.get<Manifest>(bookKey(PRODUCT, lang), "json");
    rows.push(
      `<li>${NAMES[lang]}: ${m ? `✅ مرفوعة (${(m.size / 1048576).toFixed(1)} MB)` : "⏳ غير مرفوعة بعد"}</li>`,
    );
  }
  return `<ul style="padding-right:18px">${rows.join("")}</ul>`;
};

export const handleBooks = async (request: Request, env: BooksEnv, notify: Notify): Promise<Response> => {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/$/, "");

  if (path === "/api/books/link" && request.method === "POST") {
    if (!env.EMAIL_REPLY_TO || !env.EMAIL_API_KEY) return page("<p>البريد غير مُعدّ.</p>", 503);
    // One email per ten minutes, however often the button is pressed.
    if (await env.ORDERS.get("books:link")) {
      return page("<h1>📧 الرابط في بريدك</h1><p>أرسلنا الرابط قبل قليل. افتح بريد المتجر واضغط عليه.</p>");
    }
    await env.ORDERS.put("books:link", "1", { expirationTtl: 600 });
    const t = String(Date.now() + HOUR);
    const link = `${SITE}/api/books?t=${t}&sig=${await sign(env, t)}`;
    const html =
      `<div dir="rtl" style="font-family:Arial,sans-serif;line-height:1.8">` +
      `<p>رابط رفع ملفات الكتاب (يعمل ساعة واحدة):</p>` +
      `<p><a href="${link}" style="background:#C9A227;color:#0a0a0b;padding:12px 20px;text-decoration:none;font-weight:bold">📤 افتح صفحة الرفع</a></p>` +
      `<p style="color:#888;font-size:12px">إن لم تطلب هذا الرابط، تجاهل الرسالة. Upload link for the book files, valid for one hour.</p></div>`;
    try {
      await notify(env.EMAIL_REPLY_TO, "📤 رابط رفع ملفات الكتاب · Book upload link", html, `رابط رفع ملفات الكتاب (ساعة واحدة):\n${link}`, `books-link/${t}`);
    } catch {
      await env.ORDERS.delete("books:link");
      return page("<p>تعذّر إرسال الإيميل. حاول بعد قليل.</p>", 502);
    }
    return page("<h1>📧 أرسلنا الرابط إلى بريد المتجر</h1><p>افتح الإيميل «رابط رفع ملفات الكتاب» واضغط الزر. الرابط يعمل ساعة واحدة.</p>");
  }

  if (path === "/api/books" && request.method === "GET") {
    if (!(await allowed(env, url))) {
      return page(
        `<h1>📤 رفع ملفات الكتاب</h1><p>هذه الصفحة لصاحب المتجر فقط. اضغط الزر ويصلك رابط الرفع على بريد المتجر.</p>` +
          `<form method="post" action="/api/books/link"><button style="${gold}">📧 أرسل لي رابط الرفع</button></form>`,
      );
    }
    const q = `t=${url.searchParams.get("t")}&sig=${url.searchParams.get("sig")}`;
    return page(
      `<h1>📤 رفع ملفات الكتاب</h1>${await status(env)}` +
        `<p>اختر ملف PDF لكل نسخة تريد تحديثها، ثم اضغط «ارفع». ابقَ على الصفحة حتى تظهر ✅.</p>` +
        EDITIONS.map(
          (lang) =>
            `<label style="display:block;margin:18px 0 6px;font-weight:bold">${NAMES[lang]}</label><input id="${lang}" type="file" accept="application/pdf,.pdf" style="width:100%;color:#f4efe4">`,
        ).join("") +
        `<p style="margin-top:24px"><button id="go" style="${gold}">⬆️ ارفع</button></p><pre id="log" style="white-space:pre-wrap;font-size:14px;color:#C9A227"></pre>` +
        `<script>
const Q=${JSON.stringify(q)}, P=20*1024*1024, log=document.getElementById("log");
const say=(m)=>{log.textContent+=m+"\\n"};
async function send(lang,file){
  const head=String.fromCharCode(...new Uint8Array(await file.slice(0,5).arrayBuffer()));
  if(head!=="%PDF-") throw new Error(lang+": هذا ليس ملف PDF");
  const version=Date.now().toString(36), chunks=Math.ceil(file.size/P);
  for(let n=0;n<chunks;n++){
    say(lang+": جزء "+(n+1)+" من "+chunks+" …");
    const r=await fetch("/api/books/piece?"+Q+"&lang="+lang+"&version="+version+"&n="+n,{method:"PUT",body:file.slice(n*P,(n+1)*P)});
    if(!r.ok) throw new Error(lang+": "+(await r.text()));
  }
  const r=await fetch("/api/books/finish?"+Q+"&lang="+lang+"&version="+version+"&chunks="+chunks+"&size="+file.size,{method:"POST"});
  if(!r.ok) throw new Error(lang+": "+(await r.text()));
  say("✅ "+lang+": تم الرفع ("+(file.size/1048576).toFixed(1)+" MB)");
}
document.getElementById("go").onclick=async(e)=>{
  e.target.disabled=true; log.textContent="";
  try{
    let any=false;
    for(const lang of ${JSON.stringify(EDITIONS)}){const f=document.getElementById(lang).files[0]; if(f){any=true; await send(lang,f);}}
    say(any?"🎉 انتهى. المشترون يحمّلون النسخة الجديدة من الآن.":"اختر ملفاً أولاً.");
  }catch(err){ say("❌ "+err.message+" — حاول مرة أخرى."); }
  e.target.disabled=false;
};
</script>`,
    );
  }

  if (path === "/api/books/update" && request.method === "POST") {
    if (!(await allowed(env, url))) return json({ error: "link expired — ask for a new one" }, 403);
    return handleUpdate(request, env, (to, email, key) => notify(to, email.subject, email.html, email.text, key));
  }

  if (path === "/api/books/piece" || path === "/api/books/finish") {
    if (!(await allowed(env, url))) return json({ error: "link expired — ask for a new one" }, 403);
    const lang = url.searchParams.get("lang") as Edition;
    const version = url.searchParams.get("version") ?? "";
    if (!EDITIONS.includes(lang) || !/^[a-z0-9]{4,16}$/.test(version)) return json({ error: "invalid" }, 400);

    if (path === "/api/books/piece" && request.method === "PUT") {
      const n = Number(url.searchParams.get("n"));
      if (!Number.isInteger(n) || n < 0 || n > 19) return json({ error: "invalid" }, 400);
      const body = await request.arrayBuffer();
      if (!body.byteLength || body.byteLength > MAX_PIECE) return json({ error: "piece too large" }, 413);
      await env.ORDERS.put(pieceKey(lang, version, n), body, { metadata: { size: body.byteLength } });
      return json({ ok: true });
    }

    if (path === "/api/books/finish" && request.method === "POST") {
      const chunks = Number(url.searchParams.get("chunks"));
      const size = Number(url.searchParams.get("size"));
      if (!Number.isInteger(chunks) || chunks < 1 || chunks > 20 || !Number.isInteger(size) || size < 1) {
        return json({ error: "invalid" }, 400);
      }
      // Every piece is there and they add up to the whole file.
      let total = 0;
      for (let n = 0; n < chunks; n++) {
        const { value, metadata } = await env.ORDERS.getWithMetadata<{ size: number }>(pieceKey(lang, version, n), "stream");
        if (!value) return json({ error: `piece ${n} missing` }, 409);
        await value.cancel();
        total += metadata?.size ?? 0;
      }
      if (total !== size) return json({ error: "size mismatch" }, 409);

      const old = await env.ORDERS.get<Manifest>(bookKey(PRODUCT, lang), "json");
      const manifest: Manifest = { version, chunks, size, filename: FILENAMES[lang] };
      await env.ORDERS.put(bookKey(PRODUCT, lang), JSON.stringify(manifest));
      if (old && old.version !== version) {
        for (let n = 0; n < old.chunks; n++) await env.ORDERS.delete(pieceKey(lang, old.version, n));
      }
      console.log(JSON.stringify({ level: "info", event: "books.uploaded", lang, size, chunks }));
      return json({ ok: true, ...manifest });
    }
  }

  return json({ error: "not found" }, 404);
};
