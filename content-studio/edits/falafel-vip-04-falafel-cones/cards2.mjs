// Falafel cones v2 lines (24 Dec): the boats system. The owner: «انت ليش بتعطي الجواب؟ يعني راح تمد ايدك تاخدها،
// كورنيه فلافل بسلطة الاعشاب بعدين الجمبري، يعني نفس النظام اللي احنا كنا شغالين عليه». So no «ومش مقلية» in line one,
// the shrimp comes after the name, as «Falafel and shrimp? Yes.» came after «Shrimp falafel boats».
// The boats v3 font exactly: Tajawal 800 41 px, Roboto Condensed 700 38 px, white, 2 px black outline, box x 160-920, y=1270.
// Run in the Higgsfield sandbox: NODE_PATH=/usr/local/lib/node_modules node cards2.mjs
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import fs from 'fs';
const D = '/home/user/cones/v2/';
const F = 'file:///home/user/box/fonts/node_modules/@fontsource/';
const cards = [
  ['card1', 'رح تمد إيدك تاخدها', "You'll want to grab one.", true],
  ['card2', 'كورنيه فلافل بسلطة الأعشاب', 'Falafel cones with herb salad', true],
  ['card3', 'فلافل وجمبري؟ أيوا.', 'Falafel and shrimp? Yes.', true],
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
fs.mkdirSync(D, { recursive: true });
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
