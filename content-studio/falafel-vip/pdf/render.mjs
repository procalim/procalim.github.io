// Renders falafel-vip.html to the PDF, reports any page whose content runs past the page, and with --preview
// writes a PNG of every page: node render.mjs [--preview]
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, 'falafel-vip-working-file.pdf');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
await page.goto('file://' + path.join(here, 'falafel-vip.html'), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const over = await page.evaluate(() => [...document.querySelectorAll('section.page')].map((pg, i) => {
  const box = pg.getBoundingClientRect();
  const folio = pg.querySelector('.folio');
  const limit = folio ? folio.getBoundingClientRect().top - 2 : box.bottom;
  let low = 0;
  pg.querySelectorAll('li, p, .video, .prompt, table, .box, pre').forEach(el => {
    if (el.closest('.folio')) return;
    low = Math.max(low, el.getBoundingClientRect().bottom);
  });
  // the steps column must not run under the video or prompt box
  const side = pg.querySelector('.video, .prompt');
  let clash = 0;
  if (side) {
    const top = side.getBoundingClientRect().top;
    pg.querySelectorAll('.body li').forEach(li => { clash = Math.max(clash, li.getBoundingClientRect().bottom - top); });
  }
  const msgs = [];
  if (low > limit) msgs.push(`runs ${Math.round(low - limit)} px into the folio`);
  if (clash > 0) msgs.push(`body runs ${Math.round(clash)} px under the box`);
  return msgs.length ? `page ${i + 1}: ${msgs.join(', ')}` : null;
}).filter(Boolean));
console.log(over.length ? 'OVERFLOW\n' + over.join('\n') : 'no overflow');
await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
if (process.argv.includes('--preview')) {
  const dir = path.join(here, 'preview');
  fs.mkdirSync(dir, { recursive: true });
  const n = await page.locator('section.page').count();
  for (let i = 0; i < n; i++) {
    await page.locator('section.page').nth(i).screenshot({ path: path.join(dir, `p${String(i + 1).padStart(2, '0')}.png`) });
  }
}
await browser.close();
console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB');
