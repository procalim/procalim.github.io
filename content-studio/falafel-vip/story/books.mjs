// The two-books link story (22 Dec): every recipe in the books, Arabic and English together; room for the link sticker.
// node books.mjs  (text kept between y=250 and y=1600)
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const F = 'file:///home/user/brewed-pages-online/content-studio/node_modules/@fontsource/';
const img = (p) => 'file://' + path.resolve(here, p);
const html = `<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>
@font-face{font-family:T;font-weight:800;src:url('${F}tajawal/files/tajawal-arabic-800-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:500;src:url('${F}tajawal/files/tajawal-arabic-500-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:800;src:url('${F}tajawal/files/tajawal-latin-800-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:500;src:url('${F}tajawal/files/tajawal-latin-500-normal.woff2')format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:T,'Noto Color Emoji',sans-serif;color:#fff;direction:rtl;
 background:#0d0b09 url('${img('src-books-bg.jpg')}') center/cover}
.t{position:absolute;left:70px;right:70px;text-align:center;text-shadow:0 4px 24px rgba(0,0,0,.6)}
.big{font-weight:800;font-size:86px;line-height:1.15}
.mid{font-weight:800;font-size:52px;line-height:1.3}
.sm{font-weight:500;font-size:38px;line-height:1.35;opacity:.92}
.en{direction:ltr;font-weight:500;font-size:34px;opacity:.85;margin-top:12px}
.gold{color:#f2c46d}
.book{position:absolute;top:600px;height:540px;border-radius:10px;box-shadow:0 30px 70px rgba(0,0,0,.75),0 0 0 2px rgba(242,196,109,.35)}
.b1{left:130px;transform:rotate(-5deg)}
.b2{right:130px;transform:rotate(5deg)}
.plus{position:absolute;left:0;right:0;top:860px;text-align:center;font-weight:800;font-size:110px;color:#f2c46d;text-shadow:0 6px 30px rgba(0,0,0,.8)}
.price{display:inline-block;background:rgba(0,0,0,.55);border:2px solid rgba(242,196,109,.7);border-radius:28px;padding:16px 34px}
</style></head><body>
<div class="t" style="top:270px"><div class="big">كل الوصفات بالكتاب 📖</div><div class="mid">بالعربي والإنجليزي، <span class="gold">الاثنين مع بعض</span></div><div class="en">Every recipe in the books, Arabic &amp; English together</div></div>
<img class="book b1" src="${img('../offer/codex-book.jpg')}">
<img class="book b2" src="${img('src-vip-cover.jpg')}">
<div class="t" style="top:1200px"><div class="mid">395 وصفة + 28 وصفة فلافل VIP 🧆</div><div class="sm">PDF · تحميل فوري</div></div>
<div class="t" style="top:1350px"><div class="price mid">الكتابين بـ <span class="gold">24.99$</span> بدل <s style="opacity:.75">34.98$</s></div><div class="sm" style="margin-top:12px">العرض لحد 31 ديسمبر · الرابط تحت 👇</div></div>
</body></html>`;
const f = path.join(here, '_books.html'); fs.writeFileSync(f, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + f, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: path.join(here, 'story-books-link.jpg'), type: 'jpeg', quality: 90 });
await b.close(); fs.unlinkSync(f); console.log('ok');
