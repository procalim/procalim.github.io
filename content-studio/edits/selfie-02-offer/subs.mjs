// Selfie 02 English subtitles: one cue per spoken phrase, Roboto Condensed 700, 56 px, white with a black outline,
// numbers in yellow, box x 130-950, centre y=1400 (under his chin, above Instagram's caption area).
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import fs from 'fs';
const D = "/home/user/selfie/subs/";  // run in the Higgsfield sandbox: NODE_PATH=/usr/local/lib/node_modules node subs.mjs
const F = 'file:///home/user/box/fonts/node_modules/@fontsource/';
const cues = JSON.parse(fs.readFileSync(D + 'cues.json', 'utf8'));
const o = '#000';
const css = `
@font-face{font-family:E;font-weight:700;src:url('${F}roboto-condensed/files/roboto-condensed-latin-700-normal.woff2')format('woff2')}
html,body{margin:0;width:1080px;height:1920px;background:transparent}
.box{position:absolute;left:130px;width:820px;top:1400px;transform:translateY(-50%);text-align:center;color:#fff;text-wrap:balance;
 font-family:E;font-weight:700;font-size:56px;line-height:1.18;
 text-shadow:-3px -3px 0 ${o},3px -3px 0 ${o},-3px 3px 0 ${o},3px 3px 0 ${o},0 -3px 0 ${o},0 3px 0 ${o},-3px 0 0 ${o},3px 0 0 ${o},0 4px 10px rgba(0,0,0,.6)}
.n{color:#FFD23F}`;
const b = await chromium.launch();
for (const [i, c] of cues.entries()) {
  const html = c.text.replace(/\[(.+?)\]/g, '<span class="n">$1</span>');
  const f = D + `_c${i}.html`;
  fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body><div class="box">${html}</div></body></html>`);
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + f, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: D + `c${String(i).padStart(2, '0')}.png`, omitBackground: true });
  await p.close(); fs.unlinkSync(f);
}
await b.close(); console.log('ok', cues.length);
