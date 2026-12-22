// The quiz story (22 Dec): an easy tap for followers, so Instagram puts the stories first in their tray.
// Guess the boats' views in 25 h (the answer: 1M). Arabic and English the same size. node quiz.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const F = 'file:///home/user/brewed-pages-online/content-studio/node_modules/@fontsource/';
const img = (p) => 'file://' + path.resolve(here, p);
const html = `<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>
@font-face{font-family:T;font-weight:800;src:url('${F}tajawal/files/tajawal-arabic-800-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:800;src:url('${F}tajawal/files/tajawal-latin-800-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:500;src:url('${F}tajawal/files/tajawal-arabic-500-normal.woff2')format('woff2')}
@font-face{font-family:T;font-weight:500;src:url('${F}tajawal/files/tajawal-latin-500-normal.woff2')format('woff2')}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;position:relative;font-family:T,'Noto Color Emoji',sans-serif;color:#fff;direction:rtl;background:#0d0b09}
.bg{position:absolute;inset:0;background:url('${img('../images/shrimp-falafel-boats.jpg')}') center 62%/cover}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.6) 30%,rgba(0,0,0,.15) 52%,rgba(0,0,0,.55) 100%)}
.t{position:absolute;left:60px;right:60px;text-align:center;text-shadow:0 4px 24px rgba(0,0,0,.7)}
.tag{display:inline-block;background:#f2c46d;color:#1a1208;font-weight:800;font-size:40px;padding:8px 26px;border-radius:40px;margin-bottom:22px}
.ar1{font-weight:800;font-size:70px;line-height:1.18}
.en1{direction:ltr;font-weight:800;font-size:54px;line-height:1.18;margin-top:10px}
.gold{color:#f2c46d}
.sm{font-weight:500;font-size:36px;opacity:.92;margin-top:16px}
</style></head><body><div class="bg"></div><div class="shade"></div>
<div class="t" style="top:260px"><div class="tag">خمّن 🤔 GUESS</div>
<div class="ar1">كم واحد شاف <span class="gold">قوارب الفلافل</span> بأول 25 ساعة؟</div>
<div class="en1">How many people watched the <span class="gold">falafel boats</span> in 25 hours?</div>
<div class="sm">الجواب بالستيكر 👇 · The answer is in the sticker 👇</div></div>
</body></html>`;
const f = path.join(here, '_quiz.html'); fs.writeFileSync(f, html);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.goto('file://' + f, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: path.join(here, 'story-quiz-views.jpg'), type: 'jpeg', quality: 90 });
await b.close(); fs.unlinkSync(f); console.log('ok');
