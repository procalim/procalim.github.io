// The on-screen lines of Falafel VIP N° 1 (Shrimp Falafel Boats) as transparent 1080x1920 PNGs, in the winners' style:
// bold white text with a thin black outline (the owner: «مودرن بلود اوتلاين»), centred a little below the middle
// (line centre at y=1270). v2 (21 Dec): bolder and outlined. v3: smaller, the box x 160-920 so no line reaches the
// like/comment column on the right (the owner: «الكلام بيجي عند اللايك وعند التعليق»), long lines balanced. node cards.mjs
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
@font-face{font-family:A;font-weight:800;src:url('${F}tajawal/files/tajawal-arabic-800-normal.woff2')format('woff2')}
@font-face{font-family:E;font-weight:700;src:url('${F}roboto-condensed/files/roboto-condensed-latin-700-normal.woff2')format('woff2')}
html,body{margin:0;width:1080px;height:1920px;background:transparent}
.box{position:absolute;left:160px;width:760px;top:1270px;transform:translateY(-50%);text-align:center;color:#fff;text-wrap:balance;
 text-shadow:-2px -2px 0 #000,2px -2px 0 #000,-2px 2px 0 #000,2px 2px 0 #000,0 -2px 0 #000,0 2px 0 #000,-2px 0 0 #000,2px 0 0 #000,0 3px 8px rgba(0,0,0,.55)}
.ar{font-family:A;font-weight:800;font-size:41px;line-height:1.25;direction:rtl}
.en{font-family:E;font-weight:700;font-size:38px;line-height:1.2;direction:ltr}`;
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
