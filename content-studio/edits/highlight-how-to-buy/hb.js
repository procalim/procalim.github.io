// The «كيف تشتري» highlight (3 Dec 2026): six stories, 1080x1920, the highlight stories' look (story/s-k*.html): dark
// radial ground, a gold-edged card, white title, gold line. Cards are real phone captures of ediblecodex.com
// (iPhone 13, Arabic), cropped to the step. Plus the highlight icon.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const sh = 'cd /home/user/buy && ';
(async () => {
  const b = await chromium.launch();
  // 1. the book page, top
  const c = await b.newContext({ ...devices['iPhone 13'], locale: 'ar' }); const p = await c.newPage();
  await p.goto('https://ediblecodex.com/shop/the-edible-codex/', { waitUntil: 'networkidle', timeout: 45000 }); await p.waitForTimeout(2000);
  await p.screenshot({ path: 'b1-page.png' });
  await c.close();
  const S = [
    ['h0', 'a0-home.png', 0, '', 'كيف تشتري الكتاب؟', '٤ خطوات بس', null],
    ['h1', 'b1-page.png', 0, '١', 'اضغط الرابط بهالستوري', 'بيفتحلك صفحة الكتاب على موقعي', null],
    ['h2', 'a1-buy.png', 800, '٢', 'اضغط «اشترِ الآن»', 'الدفع جوّا نفس الصفحة، ما بتطلع من الموقع', [30, 525, 640, 112]],
    ['h3', 'a2-checkout.png', 0, '٣', 'اكتب إيميلك وادفع', '<span dir="ltr">$14.99</span> مرة وحدة • بالبطاقة أو باللي بيطلعلك', null],
    ['h4', 'a5-done.png', 700, '٤', 'حمّل الكتاب', 'صفحة التحميل بتفتح فوراً بعد الدفع<br>عربي وإنجليزي، والروابط بتوصلك عالإيميل كمان', [75, 690, 550, 205]],
    ['h5', 'on-screen.jpg', -1, '', 'وإذا ما عجبك؟', 'بترجعلك مصاريك خلال ٣٠ يوم<br>وإذا علقت بأي خطوة، ابعتلي رسالة', null],
  ];
  const css = `html,body{margin:0;width:1080px;height:1920px;overflow:hidden;font-family:'Cairo',sans-serif;background:radial-gradient(ellipse 80% 60% at 50% 35%,#1c1810 0%,#0B0B0C 70%)}
.card{position:absolute;left:190px;top:250px;width:700px;height:1047px;border-radius:26px;overflow:hidden;background-size:100% auto;background-repeat:no-repeat;box-shadow:0 30px 80px rgba(0,0,0,.85),0 0 0 3px rgba(217,177,59,.55)}
.ring{position:absolute;border:7px solid #D9B13B;border-radius:18px;box-shadow:0 0 30px rgba(217,177,59,.8),inset 0 0 18px rgba(217,177,59,.4)}
.badge{position:absolute;left:150px;top:205px;width:120px;height:120px;border-radius:50%;background:#D9B13B;color:#0B0B0C;font-weight:900;font-size:76px;line-height:120px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.7)}
.ctext{position:absolute;top:1345px;left:50px;right:50px;text-align:center}
.ct{color:#fff;font-weight:900;font-size:78px;line-height:1.25}
.cs{margin-top:14px;color:#D9B13B;font-weight:700;font-size:46px;line-height:1.45}
.title{position:absolute;left:50px;right:50px;top:1360px;text-align:center}
.tt{color:#fff;font-weight:900;font-size:110px;line-height:1.15}
.book{position:absolute;left:50%;top:300px;transform:translateX(-50%);width:820px;border-radius:14px;box-shadow:0 30px 80px rgba(0,0,0,.85),0 0 0 2px rgba(217,177,59,.35)}`;
  const page = ([k, img, y0, n, t, s, ring]) => {
    let body = '';
    if (y0 === -1) body = `<img class="book" src="${img}"><div class="ctext" style="top:1330px"><div class="ct" style="font-size:92px">${t}</div><div class="cs" style="font-size:50px">${s}</div></div>`;
    else {
      const pos = `background-image:url('${img}');background-position:0 ${-Math.round(y0 * 700 / 1170)}px`;
      body = `<div class="card" style="${pos}"></div>` +
        (ring ? `<div class="ring" style="left:${190 + ring[0]}px;top:${250 + ring[1]}px;width:${ring[2]}px;height:${ring[3]}px"></div>` : '') +
        (n ? `<div class="badge">${n}</div>` : '') +
        (k === 'h0' ? `<div class="title"><div class="tt">${t}</div><div class="cs" style="font-size:58px;margin-top:20px">${s}</div></div>`
                    : `<div class="ctext"><div class="ct">${t}</div><div class="cs">${s}</div></div>`);
    }
    return `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&display=block" rel="stylesheet"><style>${css}</style></head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.ok=1)</script></body></html>`;
  };
  const q = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const it of S) {
    fs.writeFileSync(`${it[0]}.html`, page(it));
    await q.goto(`file://${process.cwd()}/${it[0]}.html`, { waitUntil: 'networkidle' });
    await q.waitForFunction(() => document.body.dataset.ok === '1');
    await q.screenshot({ path: `story-${it[0]}.jpg`, type: 'jpeg', quality: 92 });
  }
  // the highlight icon: a gold line bag holding the book's crest lines, on the dark ground (IG shows the centre circle)
  fs.writeFileSync('icon.html', `<!doctype html><html><body style="margin:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 50%,#1c1810 0%,#0B0B0C 45%)">
<svg width="1080" height="1920" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#D9B13B" stroke-width="22" stroke-linecap="round" stroke-linejoin="round">
<path d="M370 830 h340 l30 420 h-400 z"/><path d="M450 830 v-40 a90 90 0 0 1 180 0 v40"/>
<path d="M540 1000 q-50 -34 -105 -12 v150 q55 -22 105 12 q50 -34 105 -12 v-150 q-55 -22 -105 12 z M540 1000 v150" stroke-width="16"/></g></svg></body></html>`);
  await q.goto(`file://${process.cwd()}/icon.html`); await q.screenshot({ path: 'icon-buy.jpg', type: 'jpeg', quality: 95 });
  await b.close();
})();
