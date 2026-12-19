// Renders book-ar.html and book-en.html to the buyers' PDFs in ../book/, checks that no text runs past its page,
// and with --preview writes a PNG of chosen pages: node book-render.mjs [--preview]
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(here, '..', 'book');
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
for (const lang of ['ar', 'en']) {
  const page = await browser.newPage({ viewport: { width: 794, height: 1123 } });
  await page.goto('file://' + path.join(here, `book-${lang}.html`), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('section.page')].map((pg, i) => {
    const folio = pg.querySelector('.folio');
    if (!folio) return null;
    const limit = folio.getBoundingClientRect().top - 2;
    let low = 0;
    pg.querySelectorAll('li, p, table, .box, .cap').forEach(el => { if (!el.closest('.folio')) low = Math.max(low, el.getBoundingClientRect().bottom); });
    return low > limit ? `page ${i + 1}: ${Math.round(low - limit)} px into the folio` : null;
  }).filter(Boolean));
  console.log(lang, over.length ? 'OVERFLOW ' + over.join('; ') : 'no overflow');
  const out = path.join(outDir, `Falafel-VIP-${lang.toUpperCase()}.pdf`);
  await page.pdf({ path: out, printBackground: true, preferCSSPageSize: true });
  console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(2), 'MB');
  if (process.argv.includes('--preview')) {
    const dir = path.join(here, 'preview-book');
    fs.mkdirSync(dir, { recursive: true });
    const n = await page.locator('section.page').count();
    for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 52, 53, n - 1]) {
      if (i < n) await page.locator('section.page').nth(i).screenshot({ path: path.join(dir, `${lang}-p${String(i + 1).padStart(2, '0')}.png`) });
    }
  }
  await page.close();
}
await browser.close();
