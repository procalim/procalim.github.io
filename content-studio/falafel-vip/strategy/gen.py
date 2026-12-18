import sys, base64, html
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)) + '/..'); os.chdir(os.path.dirname(os.path.abspath(__file__)))
import recipes as R
e = html.escape
b64 = lambda f: 'data:image/jpeg;base64,' + base64.b64encode(open(f, 'rb').read()).decode()
byn = {r['n']: r for r in R.R}
AR = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')
def cards():
    out = []
    for i, n in enumerate(R.ORDER, 1):
        r = byn[n]
        steps = ['الحمص والبقدونس والكزبرة بالمحضّرة', 'الخلطة الخضرا مع الطحينة والبهارات', r['shape'], r['bake']] + r['fill'] + [r['end'].replace(' (الختام)', '').replace('(الختام)', '').strip()]
        times = ['٠–١ ث', '١–٢ ث', '٢–٤ ث', '٤–٥ ث', '٥–٦ ث', '٦–٧.٥ ث', '٧.٥–٩ ث', '٩–١١ ث']
        li = ''.join(f'<li><b>{t}</b><span>{e(s)}</span></li>' for t, s in zip(times, steps))
        out.append(f'''<article class="idea"><header><span class="no">{str(i).translate(AR)}</span><div><h3>{e(r['ar'])}</h3><p class="en">{e(r['en'])}</p></div><span class="sc">{str(r['score']).translate(AR)}/١٠</span></header>
<p class="hook"><span>على الشاشة</span>«{e(r['hook'])}»</p><p class="send"><span>ليش بيبعتوها</span>{e(r['send'])}</p><ol class="shots">{li}</ol>
<p class="cap"><span>الكابشن</span>حضّر معي {e(r['ar'])}! 🧆🔥😍<br><bdi dir="ltr">Make {e(r['en'])} with me! 🧆🔥😍</bdi></p></article>''')
    return '\n'.join(out)
page = f'''<title>استراتيجية الفلافل</title>
<meta name="claude:search" content="صفحة استراتيجية محتوى بالعربي لحساب طبخ: تحليل ريلزين فلافل نجحوا وأرقامهم، قاعدة تصوير ثابتة من ٨ لقطات، و٣٠ فكرة فيديو فلافل بأشكال جديدة مع الخطوات والكابشن وترتيب النشر. بطاقات على خلفية لون الطحينة وصورتين للفلافل. خطة محتوى، تقويم نشر، بنك أفكار ريلز.">
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;600&family=Readex+Pro:wght@500;700&display=swap" rel="stylesheet">
<style>
:root{{color-scheme:light dark;--bg:light-dark(#f5eddc,#141512);--ink:light-dark(#1f1b14,#f1e9d8);--mut:light-dark(#6a5f4c,#b3a88f);--card:light-dark(#fffaf0,#1e201b);--line:light-dark(#e3d6bd,#33352e);--green:light-dark(#3b6a33,#8fbf6a);--gold:light-dark(#b7791a,#e2ad4c);--slate:#1b1c19}}
:root[data-theme=light]{{color-scheme:light}}:root[data-theme=dark]{{color-scheme:dark}}
*{{box-sizing:border-box;min-width:0}}
body{{background:var(--bg);color:var(--ink);font:16px/1.65 "IBM Plex Sans Arabic",Tahoma,sans-serif;overflow-x:clip;margin:0}}
h1,h2,h3{{font-family:"Readex Pro","IBM Plex Sans Arabic",sans-serif;line-height:1.15;margin:0}}
.band{{padding-block:clamp(28px,4vw,64px);padding-left:max(5vw,16px,env(safe-area-inset-left,0px));padding-right:max(5vw,16px,env(safe-area-inset-right,0px))}}
.wrap{{max-width:1180px;margin:0 auto}}
.hero{{background:var(--slate);color:#f3ead7}}
.hero .wrap{{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:clamp(20px,4vw,48px);align-items:center}}
.hero h1{{font-size:clamp(32px,5vw,50px);font-weight:700}}
.hero p.lead{{font-size:18px;color:#d9cdb3;margin:14px 0 22px}}
.figs{{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px}}
.figs div{{border-top:3px solid #e2ad4c;padding-top:8px}}.figs b{{display:block;font:700 26px "Readex Pro",sans-serif;color:#fff}}.figs span{{font-size:14px;color:#cfc3a8}}
.pics{{display:grid;grid-template-columns:1fr 1fr;gap:12px}}
.pics figure{{margin:0}}.pics img{{width:100%;aspect-ratio:9/16;object-fit:cover;border-radius:14px;display:block}}
.pics figcaption{{font-size:14px;color:#d9cdb3;margin-top:8px;line-height:1.45}}.pics figcaption b{{color:#fff;display:block;font-size:15px}}
h2{{font-size:clamp(26px,3.4vw,36px);margin-bottom:18px}}
.why{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;counter-reset:w}}
.why div{{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px}}
.why h3{{font-size:19px;color:var(--green);margin-bottom:6px}}
.cmp{{margin-top:22px;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:18px}}
.bar{{display:grid;grid-template-columns:minmax(120px,190px) 1fr auto;gap:10px;align-items:center;font-size:15px;margin:7px 0}}
.bar i{{display:block;height:14px;border-radius:7px;background:var(--line)}}.bar i.hot{{background:var(--gold)}}
.bar span:last-child{{font-variant-numeric:tabular-nums;color:var(--mut)}}
.steps{{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;padding:0;list-style:none}}
.steps li{{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px}}.steps b{{display:block;color:var(--gold);font-family:"Readex Pro",sans-serif}}
.rules{{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;margin-top:18px}}
.rules div{{border-inline-start:4px solid var(--green);padding:4px 14px}}
.rules h3{{font-size:18px;margin-bottom:4px}}
pre{{unicode-bidi:plaintext;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px;white-space:pre-wrap;font:15px/1.6 "IBM Plex Sans Arabic",sans-serif;overflow-x:auto}}
.ideas{{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:16px}}
.idea{{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px}}
.idea header{{display:flex;gap:12px;align-items:flex-start}}.idea header>div{{flex:1}}
.no{{flex:none;width:40px;height:40px;border-radius:50%;background:var(--green);color:#fff;display:grid;place-items:center;font:700 17px "Readex Pro",sans-serif}}
.idea h3{{font-size:19px}}.en{{margin:2px 0 0;color:var(--mut);font-size:14px;direction:ltr;text-align:right}}
.sc{{flex:none;font:700 15px "Readex Pro",sans-serif;color:var(--gold)}}
.idea p{{margin:10px 0 0;font-size:15px}}.idea p span{{display:block;font-size:13px;color:var(--mut)}}
.hook{{font:600 17px "IBM Plex Sans Arabic",sans-serif}}
.shots{{list-style:none;padding:0;margin:12px 0 0;border-top:1px solid var(--line)}}
.shots li{{display:grid;grid-template-columns:64px 1fr;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);font-size:14.5px}}.shots b{{color:var(--green);font-weight:600;font-size:13px}}
.cap{{font-size:14px!important}}
.next ol{{padding-inline-start:22px}}.next li{{margin:8px 0}}
.scroll{{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}}.scroll a{{color:#f3ead7;font-size:14px;border:1px solid #4a4b43;border-radius:20px;padding:6px 12px;text-decoration:none}}
@media(max-width:760px){{.hero .wrap{{grid-template-columns:1fr}}.bar{{grid-template-columns:110px 1fr auto}}}}
</style>
<div dir="rtl" lang="ar">
<section class="band hero" style="margin-top:calc(-1*env(safe-area-inset-top,0px));padding-top:calc(env(safe-area-inset-top,0px) + 3rem)"><div class="wrap">
<div><h1>ريلزين فلافل جابوا ٥٨٩ ألف مشاهدة بأسبوع، والباقي ما وصل ٢٧ ألف</h1>
<p class="lead">الفلافل هي الصيغة. الخطة: ٣٠ فيديو فلافل جاي بنفس الطريقة، كل واحد بشكل جديد، وكل وصفاتهم بكتاب Falafel VIP هدية مع الكتاب.</p>
<div class="figs"><div><b>٥٨٩,٠٠٦</b><span>مشاهدة</span></div><div><b>١٨,٥٩٢</b><span>شير</span></div><div><b>١٤,٦٥٠</b><span>حفظ</span></div><div><b>٢,٦٤٨</b><span>متابع جديد</span></div><div><b>١٠</b><span>مبيعات</span></div></div>
<nav class="scroll"><a href="#why">ليش نجحت</a><a href="#rule">القاعدة</a><a href="#ideas">الـ٣٠ فكرة</a><a href="#next">الجاي</a></nav></div>
<div class="pics"><figure><img src="{b64('shawarma.jpg')}" alt="كاسات فلافل محشية شاورما دجاج"><figcaption><b>فلافل محشية بشاورما الدجاج</b>١٧ ديسمبر، ٨:٢٤ المسا: ٣٧٤,٩٧٣ مشاهدة، ١١,٠٠٤ شير، ٨,٢١٧ حفظ</figcaption></figure>
<figure><img src="{b64('tender.jpg')}" alt="كاسة فلافل بالحمص"><figcaption><b>كاسات فلافل التندرلوين</b>١٣ ديسمبر، ١١ الصبح: ٢١٤,٠٣٣ مشاهدة، ٧,٥٨٨ شير، ٦,٤٣٣ حفظ</figcaption></figure></div>
</div></section>
<section class="band" id="why"><div class="wrap"><h2>ليش نجحت</h2>
<div class="why">
<div><h3>أكلة كل العرب، بشكل ما حدا شافه</h3>الفلافل معروفة لكل واحد، والكاسة جديدة. «فلافل بحياتك ما شفتها هيك» بيوقّف الإصبع لأنو المألوف صار غريب.</div>
<div><h3>أكلتين بيحبوهم بقضمة</h3>فلافل مع شاورما، وفلافل مع ستيك. هاد اللي بيخلّي الناس تبعتها: ١١,٠٠٤ و٧,٥٨٨ شير، يعني ٣ شير تقريباً من كل ١٠٠ مشاهدة.</div>
<div><h3>هيلثي، بالفرن، بلا قلي</h3>وصفة الناس بدها ترجعلها: ٨,٢١٧ و٦,٤٣٣ حفظ، وباقي ريلزك آخر ٣ أسابيع ما عدّى ولا واحد ١٣٥ حفظ.</div>
<div><h3>ترتيب لقطات مجرّب</h3>نفس ترتيب ريما (كاساتها ٣.٥ مليون وتارتاتها ٢.٥٩ مليون): المحضّرة، الخلطة، التشكيل، الفرن، الحشوة، الختام. ١٠–١٢ ثانية.</div>
</div>
<div class="cmp"><h3 style="font-size:18px;margin-bottom:8px">نفس شكل «حضّر معي» ونفس الكابشن، بنفس الأسبوعين</h3>
<div class="bar"><span>فلافل بالشاورما</span><i class="hot" style="width:100%"></i><span>٣٧٤,٩٧٣</span></div>
<div class="bar"><span>فلافل التندرلوين</span><i class="hot" style="width:57%"></i><span>٢١٤,٠٣٣</span></div>
<div class="bar"><span>أعشاش البطاطا</span><i style="width:7%"></i><span>٢٦,٣٠٨</span></div>
<div class="bar"><span>ساندويش الباذنجان</span><i style="width:3%"></i><span>١١,١٩٢</span></div>
<div class="bar"><span>معكرونة الدجاج</span><i style="width:1.1%"></i><span>٤,٠١٥</span></div>
<div class="bar"><span>برغر الباذنجان</span><i style="width:0.8%"></i><span>٢,٦٩٤</span></div>
<div class="bar"><span>كرنش راب البطاطا</span><i style="width:0.5%"></i><span>١,٦٢٥</span></div>
<div class="bar"><span>كاسات فلافل بالشاورما</span><i style="width:0.3%"></i><span>٢١</span></div>
<p style="color:var(--mut);font-size:14px;margin:8px 0 0">المصدر: إنستغرام، ١٨ ديسمبر. آخر سطر فلافل كمان، بس نزلت بنفس يوم التندرلوين. المبيعات والمتابعين من شاشاتك.</p></div>
</div></section>
<section class="band" id="rule" style="background:var(--card)"><div class="wrap"><h2>القاعدة: نفس الطريقة بكل فيديو</h2>
<ol class="steps"><li><b>٠–١ ث</b>الحمص والأعشاب بالمحضّرة</li><li><b>١–٢ ث</b>الخلطة الخضرا مع الطحينة والبهارات</li><li><b>٢–٤ ث</b>التشكيل: الشكل الجديد</li><li><b>٤–٥ ث</b>طالعة من الفرن ذهبية</li><li><b>٥–٩ ث</b>الحشوة بثلاث لقطات</li><li><b>٩–١١ ث</b>الختام: صوص، قصّ، أو قضمة</li></ol>
<div class="rules">
<div><h3>سطر واحد على الشاشة</h3>من عائلة «فلافل بحياتك ما شفتها هيك»: ٦ كلمات أو أقل، عربي فوق وإنجليزي تحت، فوق أول لقطة.</div>
<div><h3>كل فيديو شكل جديد</h3>كاسة، محشية، مفرودة، ملفوفة: ما في نوعين ورا بعض من نفس الفئة. الترتيب تحت مرتّب هيك.</div>
<div><h3>فيديو فلافل واحد باليوم، مش أكتر</h3>الرابحين نزلوا ١١ الصبح و٨:٢٤ المسا بتوقيت عمّان. وكاسات الشاورما نزلت بعد التندرلوين بـ٥ ساعات بنفس اليوم وجابت ٢١ مشاهدة.</div>
<div><h3>كل ٧ فيديوهات منقرأ</h3>أي شكل بيجيب أقل من نص شير الرابحين (أقل من ١.٥ من كل ١٠٠) بيطلع من الخطة، والشكل اللي بيكسّر بيرجع بحشوة تانية.</div>
<div><h3>البيع</h3>Falafel VIP هدية مع الكتاب. كل فيديو بيقول وين: بالكابشن وبالبايو وعلى واجهة الموقع.</div>
</div>
<h3 style="font-size:18px;margin:22px 0 8px">الكابشن، نفس صيغة الرابحين</h3>
<pre>حضّر معي [اسم الأكلة]! 🧆🔥😍
Make [dish name] with me! 🧆🔥😍
#asmrmukbang #foodie #mukbang #eatwithme #asmreating
كل وصفات الفلافل بكتاب Falafel VIP، هدية مع كتابي، بالرابط بالبايو 📖🔗
All falafel recipes in Falafel VIP, free with my cookbook. Link in bio 📖🔗</pre>
</div></section>
<section class="band" id="ideas"><div class="wrap"><h2>الـ٣٠ فكرة بترتيب النشر</h2>
<p style="color:var(--mut);margin:-8px 0 18px">كلها بالفرن، حلال، ٦٠٠ سعرة أو أقل و٢٥ غ بروتين أو أكتر للحصة. العلامة من ١٠ حسب مختبر الأفكار. وصفاتها بالغرام بكتاب Falafel VIP.</p>
<div class="ideas">{cards()}</div></div></section>
<section class="band next" id="next" style="background:var(--card)"><div class="wrap"><h2>الجاي</h2><ol>
<li><b>الصور:</b> ٣٠ برومت جاهزين لنانو بنانا، واحد لكل وصفة، بنفس شكل الرابحين.</li>
<li><b>كتاب Falafel VIP:</b> العجينة الأساسية، الألوان الثلاثة، و٣٠ وصفة بالعربي والإنجليزي، مع السعرات والبروتين التقديرية.</li>
<li><b>الموقع:</b> Falafel VIP هدية مع الكتاب على الواجهة، تقليب صفحات الكتاب، وكلمة PDF واضحة.</li>
<li><b>الفيديوهات:</b> نبلش من الفكرة ١ و٢، وبرومت الفيديو لكل وحدة على مرجع ريما.</li></ol></div></section>
</div>'''
open('falafel-strategy.html', 'w').write(page)
print(len(page))
