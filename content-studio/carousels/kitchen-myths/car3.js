// Carousel 2 (3 Dec 2026): «تعلمناها من أمهاتنا… وطلعت غلط». The book-story carousel's look (car2.js): cinematic grade,
// grain, a progress bar, Cairo 900, gold #D9B13B; every slide ends on a pull line to the next.
const { chromium } = require('playwright');
const fs = require('fs');
// [key, mode, img, bgpos, title, gold, fine, pull]
const S = [
 ['m1','photo','m1.jpg','50% 0%','<span style="font-size:46px;color:#D9B13B;font-weight:700">٥ أشياء بالمطبخ</span><br>تعلمناها من أمهاتنا…<br><span class="gold">وطلعت غلط</span>','','','← كمّل'],
 ['m2','photo','m2.jpg','50% 40%','بتنقع الدجاج بالليمون<br>من الليل؟','الليمون ما بيطرّي اللحمة…<br>بيخلي وجهها متل العجين','ساعات مش أيام. بس اللبن بيقدر يبات.','والتانية بكل بيت، كل يوم ←'],
 ['m3','photo','m3.jpg','50% 40%','بتحط الخبز بالتلاجة<br>عشان ما ينشف؟','التلاجة أسرع مكان بيقسى فيه الخبز','خليه برّا يومين، والباقي بالفريزر.','والتالتة بتخرب الحمّص ←'],
 ['m4','photo','m4.jpg','85% 75%;background-size:140%','بتعصر ليمون على الحمص<br>وهو بيغلي؟','الحامض بيخلي الحمص قاسي مهما غلي','الليمون آخر شي. ورشة بيكنج صودا بتنعّمه.','والرابعة حتى المطاعم بتحكيها ←'],
 ['m5','photo','m5.jpg','50% 82%;background-size:165%;filter:contrast(1.1) saturate(.9) brightness(1.15)','بتحمّر اللحمة عشان<br>"تحبس العصارة"؟','التحمير ما بيحبس ولا نقطة','بيعطيك قشرة ونكهة، وبس.','والخامسة أغربهم ←'],
 ['m6','photo','m6.jpg','50% 40%','بتملّح اللحمة<br>وبتستنى عشر دقايق؟','هاد أسوأ وقت للملح','ملّح قبل المقلاة على طول… أو قبلها بـ٤٠ دقيقة.','بس استنى ←'],
 ['m7','photo','m7.jpg','50% 40%','أمهاتنا <span class="gold">ما غلطوا.</span>','<span style="color:#fff">ما حدا قلّهم "ليش"…<br>طبخوا بالحب.</span>','','← كمّل'],
 ['m8','book','m8.jpg','','فحطيت الـ"ليش" بكتابي','٢٧ صفحة علم المطبخ، جنب ٣٩٥ وصفة حلال','عربي وإنجليزي • استرجاع ٣٠ يوم','← كمّل'],
 ['m9','cta','m9.jpg','50% 0%','ابعتها لأمك…<br><span class="gold">بس بلطف</span>','','',''],
];
const N = S.length;
const css = `html,body{margin:0;width:1080px;height:1350px;overflow:hidden;font-family:'Cairo',sans-serif;background:#060606}
.bg{position:absolute;inset:0;background-repeat:no-repeat;background-size:cover;filter:contrast(1.12) saturate(.82) brightness(.78)}
.vig{position:absolute;inset:0;background:radial-gradient(ellipse 75% 65% at 50% 40%,rgba(0,0,0,0) 35%,rgba(0,0,0,.78) 100%)}
.grad{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 38%,rgba(0,0,0,.86) 66%,rgba(0,0,0,.97) 100%)}
.grain{position:absolute;inset:0;opacity:.13;mix-blend-mode:overlay;background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")}
.prog{position:absolute;top:34px;left:60px;right:60px;display:flex;gap:10px;direction:rtl}
.prog i{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.22)}
.prog i.on{background:#D9B13B}
.low{position:absolute;left:60px;right:60px;bottom:118px;text-align:center}
.t{color:#fff;font-weight:900;font-size:78px;line-height:1.24;text-shadow:0 6px 30px rgba(0,0,0,.9)}
.gold{color:#D9B13B}
.s{margin-top:18px;color:#D9B13B;font-weight:900;font-size:46px;line-height:1.45;text-shadow:0 3px 16px rgba(0,0,0,.95)}
.f{margin-top:10px;color:#E9E1CC;font-weight:700;font-size:38px;line-height:1.45;text-shadow:0 3px 14px rgba(0,0,0,.95)}
.pull{position:absolute;bottom:44px;left:0;right:0;text-align:center;color:rgba(255,255,255,.72);font-weight:700;font-size:34px}
.book{position:absolute;left:50%;top:110px;transform:translateX(-50%) rotate(-2deg);height:760px;border-radius:6px;box-shadow:0 40px 120px rgba(217,177,59,.18),0 30px 80px rgba(0,0,0,.9),0 0 0 2px rgba(217,177,59,.35)}
.bookt{position:absolute;left:60px;right:60px;top:925px;text-align:center}
.box{margin:30px auto 0;max-width:860px;padding:24px 28px;border:3px solid #D9B13B;border-radius:26px;background:rgba(0,0,0,.6);color:#fff;font-weight:700;font-size:44px;line-height:1.45}
.box b{color:#D9B13B;font-weight:900}`;
const prog = i => `<div class="prog">${Array.from({length:N},(_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>`;
const page = ([k,mode,img,pos,t,s,f,pull], i) => {
 const pl = pull ? `<div class="pull">${pull}</div>` : '';
 const txt = `<div class="t">${t}</div>${s?`<div class="s">${s}</div>`:''}${f?`<div class="f">${f}</div>`:''}`;
 let body = '';
 if (mode==='photo') body = `<div class="bg" style="background-image:url('${img}');background-position:${pos}"></div><div class="grad"></div><div class="vig"></div><div class="grain"></div>${prog(i)}<div class="low">${txt}</div>${pl}`;
 if (mode==='book') body = `<div class="vig" style="background:radial-gradient(ellipse 70% 55% at 50% 38%,#1d170b 0%,#060606 75%)"></div><div class="grain"></div>${prog(i)}<img class="book" src="${img}"><div class="bookt">${txt.replace('class="t"','class="t" style="font-size:72px"')}</div>${pl}`;
 if (mode==='cta') body = `<div class="bg" style="background-image:url('${img}');background-position:${pos};filter:contrast(1.1) saturate(.9) brightness(.6)"></div><div class="grad"></div><div class="vig"></div><div class="grain"></div>${prog(i)}<div class="low" style="bottom:60px"><div class="t" style="font-size:84px">${t}</div><div class="box">اكتب <b>«كتاب»</b> تحت البوست<br>وببعتلك ٣ وصفات منه ببلاش</div><div class="f" style="margin-top:22px;color:#D9B13B;font-weight:900;font-size:42px">وتابعني، الجاية أغرب</div></div>`;
 return `<!doctype html><html dir="rtl"><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Cairo:wght@700;900&display=block" rel="stylesheet"><style>${css}</style></head><body>${body}<script>document.fonts.ready.then(()=>document.body.dataset.ok=1)</script></body></html>`; };
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
 for (const [i,it] of S.entries()) { fs.writeFileSync(`${it[0]}.html`, page(it,i));
  await p.goto(`file://${process.cwd()}/${it[0]}.html`, { waitUntil: 'networkidle' });
  await p.waitForFunction(() => document.body.dataset.ok === '1');
  await p.screenshot({ path: `slide-${it[0]}.jpg`, type: 'jpeg', quality: 93 }); }
 await b.close(); })();
