// "What's this dish called?" story from a Falafel VIP page (22 Dec): the photo with its title cropped off, the macros
// sharp, the recipe blurred under a lock, a watermark, room for the question sticker. The source is the owner's
// screenshot of the book (1242x2688), kept out of git (paid content): SRC=<path> node guess-dish.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = 'file://' + (process.env.SRC || '');
const F = 'file:///home/user/brewed-pages-online/content-studio/node_modules/@fontsource/';
const K = 1000 / 1242;                       // the screenshot scaled to 1000 px wide
const crop = (y0, h) => `background-image:url('${SRC}');background-size:1000px auto;background-position:0 ${-y0 * K}px;height:${h}px`;
const wm = Array.from({ length: 14 }, (_, i) => `<div style="position:absolute;left:${(i % 2) * 260 - 200}px;top:${i * 60 - 80}px;white-space:nowrap">@chef_ahmet_salameh · FALAFEL VIP · @chef_ahmet_salameh · FALAFEL VIP</div>`).join('');
const html = `<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>
@font-face{font-family:T;font-weight:800;src:url('${F}tajawal/files/tajawal-arabic-800-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:800;src:url('${F}tajawal/files/tajawal-latin-800-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:500;src:url('${F}tajawal/files/tajawal-arabic-500-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:500;src:url('${F}tajawal/files/tajawal-latin-500-normal.woff2')format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:T,'Noto Color Emoji',sans-serif;color:#fff;direction:rtl;
 background:radial-gradient(ellipse at 50% 30%,#2a2118 0%,#0d0b09 70%)}
.t{position:absolute;left:60px;right:60px;text-align:center;text-shadow:0 4px 20px rgba(0,0,0,.7)}
.tag{display:inline-block;background:#f2c46d;color:#1a1208;font-weight:800;font-size:38px;padding:6px 24px;border-radius:40px;margin-bottom:16px}
.ar1{font-weight:800;font-size:66px;line-height:1.15}
.en1{direction:ltr;font-weight:800;font-size:52px;line-height:1.15;margin-top:6px}
.gold{color:#f2c46d}
.card{position:absolute;left:40px;width:1000px;border-radius:26px;overflow:hidden;box-shadow:0 25px 60px rgba(0,0,0,.7),0 0 0 2px rgba(242,196,109,.4)}
.wm{position:absolute;inset:0;transform:rotate(-24deg);font-weight:800;font-size:30px;color:rgba(255,255,255,.16);direction:ltr;pointer-events:none}
.blur{filter:blur(11px) saturate(.6);transform:scale(1.06)}
.lock{position:absolute;left:0;right:0;top:22px;text-align:center}
.lock .b{display:inline-block;background:rgba(10,8,6,.86);border:2px solid #f2c46d;border-radius:22px;padding:12px 26px;font-weight:800;font-size:34px;line-height:1.3}
.lock .en{direction:ltr;display:block;font-size:30px;margin-top:4px}
</style></head><body>
<div class="t" style="top:250px"><div class="tag">خمّن 🤔 GUESS</div><div class="ar1">شو اسم هالأكلة؟ <span class="gold">فلافل إيش؟</span></div><div class="en1">What's this one called? <span class="gold">Falafel what?</span></div></div>
<div class="card" style="top:500px;${crop(170, 640)}"><div class="wm">${wm}</div>
 <div style="position:absolute;right:22px;bottom:16px;direction:ltr;font-weight:800;font-size:26px;color:rgba(255,255,255,.75)">FALAFEL VIP · ediblecodex.com</div></div>
<div class="card" style="top:1160px;height:420px">
 <div style="${crop(1546, 72)};position:relative"></div>
 <div style="position:relative;height:348px;overflow:hidden"><div class="blur" style="${crop(1640, 348)}"></div>
  <div class="lock"><div class="b">🔒 الوصفة كاملة بالغرامات بكتاب Falafel VIP<div class="en">The full recipe, in grams, is in Falafel VIP</div></div></div></div>
</div>
</body></html>`;
const f = path.join(here, '_guess.html'); fs.writeFileSync(f, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + f, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: path.join(here, 'story-guess-dish.jpg'), type: 'jpeg', quality: 90 });
await b.close(); fs.unlinkSync(f); console.log('ok');
