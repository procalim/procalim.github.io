// Renders Part Six to PDF (run in the sandbox, in /home/user/bk): node render.mjs
// For each recipe page it takes the tallest photo the book uses (1.36:1, 2.17:1, 3.33:1) that leaves the text and the
// chef's note inside the page, as the book does; a page that still overflows is reported (then tightened).
import { chromium } from '/usr/local/lib/node_modules/playwright/index.mjs';
import fs from 'fs';
const here = process.cwd();
const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const report = {};
for (const lang of ['en', 'ar']) {
  const page = await browser.newPage({ viewport: { width: 624, height: 864 } });
  await page.goto('file://' + here + `/${lang}.html`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  report[lang] = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll('section.rp').forEach((s, i) => {
      const ph = s.querySelector('.ph'), box = s.querySelector('.box'), note = s.querySelector('.note');
      const key = s.dataset.photo;
      let chosen = null;
      const tries = ph ? [['t', ''], ['w', ''], ['w', 'wide'], ['s', ''], ['s', 'wide'], ['s', 'wide compact'], ['s', 'wide compact c2'], ['s', 'wide compact c2 c3']]
                       : [['', ''], ['', 'compact'], ['', 'compact c2'], ['', 'compact c2 c3']];
      for (const [v, mode] of tries) {
        s.classList.remove('wide', 'compact', 'c2', 'c3');
        mode.split(' ').filter(Boolean).forEach(c => s.classList.add(c));
        if (ph) {
          ph.className = 'ph ' + v;
          ph.style.backgroundImage = `url(photos/${key.replace(':', '_')}_${v}.jpg)`;
        }
        if (note.getBoundingClientRect().bottom <= box.getBoundingClientRect().bottom + 0.5) { chosen = (v || '-') + (mode ? '+' + mode.replace(/ /g, '+') : ''); break; }
      }
      if (chosen === null) chosen = 'OVERFLOW ' + Math.round(note.getBoundingClientRect().bottom - box.getBoundingClientRect().bottom);
      out.push([s.querySelector('.lab').textContent, chosen]);
    });
    return out;
  });
  await page.pdf({ path: `part6_${lang}.pdf`, printBackground: true, preferCSSPageSize: true });
  const ov = await browser.newPage();
  await ov.goto('file://' + here + `/over_${lang}.html`, { waitUntil: 'networkidle' });
  await ov.evaluate(() => document.fonts.ready);
  await ov.pdf({ path: `over_${lang}.pdf`, printBackground: true, preferCSSPageSize: true });
}
await browser.close();
fs.writeFileSync('render-report.json', JSON.stringify(report, null, 1));
for (const l of ['en', 'ar']) console.log(l, report[l].map(x => x[1]).join(' '), report[l].filter(x => x[1].startsWith('OVERFLOW')).map(x => x[0]));
