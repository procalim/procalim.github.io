// The two-books link story (22 Dec): every recipe in the books, Arabic and English together; room for the link sticker.
// v2: every line in English too, as large as the Arabic (the owner: orders came from Spain and the US).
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
.t{position:absolute;left:60px;right:60px;text-align:center;text-shadow:0 4px 24px rgba(0,0,0,.65)}
.ar1{font-weight:800;font-size:74px;line-height:1.15}
.en1{direction:ltr;font-weight:800;font-size:62px;line-height:1.15;margin-top:6px}
.ar2{font-weight:800;font-size:44px;line-height:1.3}
.en2{direction:ltr;font-weight:800;font-size:44px;line-height:1.25}
.sm{font-weight:500;font-size:36px;line-height:1.35;opacity:.92}
.gold{color:#f2c46d}
.book{position:absolute;top:610px;height:450px;border-radius:10px;box-shadow:0 30px 70px rgba(0,0,0,.75),0 0 0 2px rgba(242,196,109,.35)}
.b1{left:190px;transform:rotate(-5deg)}
.b2{right:190px;transform:rotate(5deg)}
.price{display:inline-block;background:rgba(0,0,0,.55);border:2px solid rgba(242,196,109,.7);border-radius:28px;padding:14px 34px}
</style></head><body>
<div class="t" style="top:255px"><div class="ar1">كل الوصفات بالكتاب 📖</div><div class="en1">Every recipe is in the books</div><div class="ar2" style="margin-top:14px">بالعربي والإنجليزي، <span class="gold">الاثنين مع بعض</span></div><div class="en2">In <span class="gold">Arabic &amp; English</span>, both together</div></div>
<img class="book b1" src="${img('../offer/codex-book.jpg')}">
<img class="book b2" src="${img('src-vip-cover.jpg')}">
<div class="t" style="top:1110px"><div class="ar2">395 وصفة + 28 وصفة فلافل VIP 🧆</div><div class="en2">395 recipes + 28 Falafel VIP recipes</div><div class="sm">PDF · تحميل فوري · Instant download</div></div>
<div class="t" style="top:1350px"><div class="price"><div class="ar2">الكتابين بـ <span class="gold">24.99$</span> بدل <s style="opacity:.75">34.98$</s></div><div class="en2">Both books <span class="gold">$24.99</span> <s style="opacity:.75">$34.98</s></div></div><div class="sm" style="margin-top:12px">لحد 31 ديسمبر · Until Dec 31 · 👇</div></div>
</body></html>`;
const f = path.join(here, '_books.html'); fs.writeFileSync(f, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + f, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: path.join(here, 'story-books-link.jpg'), type: 'jpeg', quality: 90 });
await b.close(); fs.unlinkSync(f); console.log('ok');
