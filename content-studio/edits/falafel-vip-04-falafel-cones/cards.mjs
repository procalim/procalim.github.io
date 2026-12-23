// Falafel cones lines, the boats v3 style: bold white, black outline, box x 160-920, centre y=1270, balanced.
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import fs from 'fs';
const D = '/home/user/cones/';
const F = 'file:///home/user/box/fonts/node_modules/@fontsource/';
const cards = [
  ['card1', 'رح تمد إيدك تاخدها… ومش مقلية', 'You\'ll want to grab one. And it\'s not fried.', true],
  ['card2', 'فلافل بحياتك ما شفتها هيك', "Falafel like you've never seen", true],
  ['card3', 'كورنيه فلافل بسلطة الجمبري', 'Falafel cones with shrimp salad', true],
  ['card4', 'A cone? The cone is falafel.', 'كورنيه؟ الكورنيه نفسه فلافل.', false],
  ['card5', 'Ever seen shrimp in a falafel cone like this?', 'عمرك شفت جمبري جوّا كورنيه فلافل هيك؟', false],
];
const o = '#000';
const css = `
@font-face{font-family:A;font-weight:800;src:url('${F}tajawal/files/tajawal-arabic-800-normal.woff2')format('woff2')}
@font-face{font-family:E;font-weight:700;src:url('${F}roboto-condensed/files/roboto-condensed-latin-700-normal.woff2')format('woff2')}
html,body{margin:0;width:1080px;height:1920px;background:transparent}
.box{position:absolute;left:160px;width:760px;top:1270px;transform:translateY(-50%);text-align:center;color:#fff;text-wrap:balance;
 text-shadow:-2px -2px 0 ${o},2px -2px 0 ${o},-2px 2px 0 ${o},2px 2px 0 ${o},0 -2px 0 ${o},0 2px 0 ${o},-2px 0 0 ${o},2px 0 0 ${o},0 3px 8px rgba(0,0,0,.55)}
.ar{font-family:A;font-weight:800;font-size:41px;line-height:1.25;direction:rtl}
.en{font-family:E;font-weight:700;font-size:38px;line-height:1.2;direction:ltr}`;
const b = await chromium.launch();
for (const [name, l1, l2, arFirst] of cards) {
  const a = arFirst ? `<div class="ar">${l1}</div><div class="en">${l2}</div>` : `<div class="en">${l1}</div><div class="ar">${l2}</div>`;
  const f = D + `_${name}.html`;
  fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="box">${a}</div></body></html>`);
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + f, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: D + `${name}.png`, omitBackground: true });
  await p.close(); fs.unlinkSync(f);
}
await b.close(); console.log('ok');
