// The after-payment page as a buyer sees it (3 Dec 2026): /checkout/complete with the download API answered "ready",
// so the real «كتابك جاهز للتحميل» box renders without a purchase; the test payment number is hidden.
const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(); const c = await b.newContext({ ...devices['iPhone 13'], locale: 'ar' }); const p = await c.newPage(); await p.setViewportSize({ width: 390, height: 900 });
  await p.route('**/api/download**', r => r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ status: 'ready', files: { ar: '#ar', en: '#en' } }) }));
  await p.goto('https://ediblecodex.com/checkout/complete?status=succeeded&payment=pay_demo&product=the-edible-codex', { waitUntil: 'networkidle', timeout: 45000 }); await p.waitForTimeout(3000);
  await p.evaluate(() => { for (const e of document.querySelectorAll('p,span,div')) if (e.children.length < 3 && (e.innerText||'').trim().startsWith('رقم العملية')) e.style.visibility='hidden'; }); await p.screenshot({ path: 'a5-done.png' });
  await b.close();
})();
