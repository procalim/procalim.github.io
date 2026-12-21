// The on-screen lines of Falafel VIP N° 1 (Shrimp Falafel Boats) as transparent 1080x1920 PNGs, in the winners' style:
// small white text, centred, a little below the middle (line centre at y=1270), a soft shadow. node cards.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
const here = path.dirname(fileURLToPath(import.meta.url));
const F = 'file:///home/user/brewed-pages-online/content-studio/node_modules/@fontsource/';
// [file, first line, second line, first line is Arabic]
const cards = [
  ['card1', 'بطّل تقلي الفلافل', 'Stop frying your falafel', true],
  ['card2', 'فلافل بحياتك ما شفتها هيك', "Falafel like you've never seen", true],
  ['card3', 'قوارب فلافل بالجمبري', 'Shrimp falafel boats', true],
  ['card4', 'Falafel and shrimp? Yes.', 'فلافل وجمبري؟ أيوا.', false],
  ['card5', 'Ever seen shrimp and falafel together like this?', 'عمرك شفت جمبري وفلافل مع بعض هيك؟', false],
];
const css = `
@font-face{font-family:A;src:url('${F}tajawal/files/tajawal-arabic-500-normal.woff2')format('woff2')}
@font-face{font-family:E;src:url('${F}roboto-condensed/files/roboto-condensed-latin-500-normal.woff2')format('woff2')}
html,body{margin:0;width:1080px;height:1920px;background:transparent}
.box{position:absolute;left:90px;right:90px;top:1270px;transform:translateY(-50%);text-align:center;color:#fff;
 text-shadow:0 2px 6px rgba(0,0,0,.65),0 0 2px rgba(0,0,0,.5)}
.ar{font-family:A;font-size:44px;line-height:1.25;direction:rtl}
.en{font-family:E;font-size:42px;line-height:1.2;direction:ltr}`;
const b = await chromium.launch();
for (const [name, l1, l2, arFirst] of cards) {
  const a = arFirst ? `<div class="ar">${l1}</div><div class="en">${l2}</div>` : `<div class="en">${l1}</div><div class="ar">${l2}</div>`;
  const f = path.join(here, `_${name}.html`);
  fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="box">${a}</div></body></html>`);
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + f, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(here, `${name}.png`), omitBackground: true });
  await p.close(); fs.unlinkSync(f);
}
await b.close();
console.log('ok');
