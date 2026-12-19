// Renders the Falafel VIP covers from the books, then the offer banner and square: node render.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const here = path.dirname(fileURLToPath(import.meta.url));
const pdfDir = path.join(here, '..', 'pdf');
const browser = await chromium.launch();
for (const lang of ['ar', 'en']) {
  // the cover, from page one of the book, at 1240 x 1754
  const p = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 1240 / 794 });
  await p.goto('file://' + path.join(pdfDir, `book-${lang}.html`), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.locator('section.page').first().screenshot({ path: path.join(here, `falafel-vip-cover-${lang}.jpg`), type: 'jpeg', quality: 88 });
  await p.close();
}
for (const lang of ['ar', 'en']) {
  for (const [kind, w, h] of [['banner', 1600, 900], ['square', 1080, 1080]]) {
    const p = await browser.newPage({ viewport: { width: w, height: h } });
    await p.goto('file://' + path.join(here, `_${kind}-${lang}.html`), { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(here, `offer-${kind}-${lang}.jpg`), type: 'jpeg', quality: 90 });
    await p.close();
  }
}
await browser.close();
console.log('ok');
