// Tomorrow's teaser stories (1080x1920): node build.mjs (src-boats-blur.jpg: images/shrimp-falafel-boats.jpg, gblur 110 then 60; src-boats-peek.jpg: its crop 320x320 at 930,1400, the crust and sesame only)  (Playwright, local fonts; text kept between y=250 and y=1600)
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const fs_ = 'file:///home/user/brewed-pages-online/content-studio/node_modules/@fontsource/tajawal/files/';
const img = (p) => 'file://' + path.resolve(here, p);
const css = `
@font-face{font-family:T;src:url('${fs_}tajawal-arabic-800-normal.woff2')format('woff2');font-weight:800}
@font-face{font-family:T;src:url('${fs_}tajawal-arabic-500-normal.woff2')format('woff2');font-weight:500}
@font-face{font-family:T;src:url('${fs_}tajawal-latin-800-normal.woff2')format('woff2');font-weight:800}
@font-face{font-family:T;src:url('${fs_}tajawal-latin-500-normal.woff2')format('woff2');font-weight:500}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;background:#0d0b09;font-family:T,'Noto Color Emoji',sans-serif;color:#fff;direction:rtl;position:relative}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.05) 30%,rgba(0,0,0,.05) 62%,rgba(0,0,0,.7) 100%)}
.t{position:absolute;left:70px;right:70px;text-align:center;text-shadow:0 4px 24px rgba(0,0,0,.6)}
.big{font-weight:800;font-size:92px;line-height:1.15}
.mid{font-weight:800;font-size:64px;line-height:1.2}
.sm{font-weight:500;font-size:40px;line-height:1.3;opacity:.92}
.en{direction:ltr;font-weight:500;font-size:36px;opacity:.85;margin-top:14px}
.gold{color:#f2c46d}
.half{position:absolute;left:0;right:0;height:960px;background-size:cover;background-position:center}
.lab{position:absolute;right:60px;font-weight:800;font-size:46px;background:rgba(0,0,0,.55);padding:12px 26px;border-radius:18px}
.q{position:absolute;left:50%;transform:translateX(-50%);font-weight:800;font-size:520px;line-height:1;color:#f2c46d;text-shadow:0 10px 60px rgba(0,0,0,.7)}
.peek{position:absolute;left:360px;top:600px;width:360px;height:360px;border-radius:50%;background-size:cover;border:6px solid #f2c46d;box-shadow:0 12px 60px rgba(0,0,0,.7)}
.badge{position:absolute;left:640px;top:560px;width:120px;height:120px;border-radius:50%;background:#f2c46d;color:#1a1208;font-weight:800;font-size:90px;line-height:120px;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.5)}
.slot{position:absolute;left:150px;right:150px;top:1120px;height:330px;border:5px dashed rgba(255,255,255,.75);border-radius:44px;display:flex;align-items:center;justify-content:center;font-weight:500;font-size:38px;opacity:.9}
`;
const page = (body) => `<!doctype html><html lang="ar"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;
const frames = {
  'story-1-teaser': page(`
    <div class="half" style="top:0;background-image:url('${img('src-tenderloin.jpg')}')"></div>
    <div class="half" style="top:960px;background-image:url('${img('src-shawarma.jpg')}')"></div>
    <div class="shade"></div>
    <div class="t" style="top:270px"><div class="big">شفت هدول؟ 🧆</div></div>
    <div class="lab" style="top:800px">فلافل التندرلوين</div>
    <div class="lab" style="top:1000px">المحشية بالشاورما</div>
    <div class="t" style="top:1390px"><div class="mid">بكرة في شكل <span class="gold">جديد</span>…</div><div class="en">Tomorrow: a brand-new falafel shape</div></div>`),
  'story-2-question': page(`
    <div class="bg" style="background-image:url('${img('src-boats-blur.jpg')}')"></div><div class="bg" style="background:rgba(0,0,0,.3)"></div>
    <div class="t" style="top:290px"><div class="mid">فلافل بكرة بشكل</div><div class="mid gold">ما شفته بحياتك 👀</div><div class="en">Tomorrow's falafel: a shape you've never seen</div></div>
    <div class="peek" style="background-image:url('${img('src-boats-peek.jpg')}')"></div>
    <div class="badge">؟</div>
    <div class="t" style="top:1010px"><div class="sm">تلميح صغير…</div></div>`),
  'story-3-answer': page(`
    <div class="bg" style="background-image:url('${img('../images/shrimp-falafel-boats.jpg')}')"></div>
    <div class="shade"></div>
    <div class="t" style="top:280px"><div class="sm">الجواب:</div><div class="big">قوارب فلافل</div><div class="big gold">بالجمبري 🍤</div></div>
    <div class="t" style="top:1380px"><div class="mid">مين خمّنها صح؟ 🧆</div><div class="en">Shrimp Falafel Boats. Who guessed it?</div></div>`),
};
const browser = await chromium.launch();
for (const [name, html] of Object.entries(frames)) {
  const f = path.join(here, `_${name}.html`); fs.writeFileSync(f, html);
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + f, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(here, `${name}.jpg`), type: 'jpeg', quality: 90 });
  await p.close(); fs.unlinkSync(f);
}
await browser.close();
console.log('ok');
