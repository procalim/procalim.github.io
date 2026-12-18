# Builds the Falafel VIP working PDF (ideas, recipes, image prompts, video plan): python3 build.py && node render.mjs
# The owner, 18 Dec 2026: «اكتب لي جميع الريسيبيات وحط لي اياهم ملف PDF واعطيني البرومتس». Design: the book's own
# (paper, gold, night; Amiri, Tajawal, Playfair, Inter), with the falafel's herb green.
import html, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))
import recipes as V  # noqa: E402

FONTS = os.path.abspath(os.path.join(HERE, '..', '..', 'node_modules', '@fontsource'))
AR_DIGITS = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')
e = html.escape


def ar(s):
    return e(str(s)).translate(AR_DIGITS)


def font(family, path, weight, style='normal'):
    return (f"@font-face{{font-family:'{family}';src:url('file://{FONTS}/{path}') format('woff2');"
            f"font-weight:{weight};font-style:{style};}}")


FACES = ''.join([
    font('Playfair', 'playfair-display/files/playfair-display-latin-400-normal.woff2', 400),
    font('Playfair', 'playfair-display/files/playfair-display-latin-600-normal.woff2', 600),
    font('Playfair', 'playfair-display/files/playfair-display-latin-400-italic.woff2', 400, 'italic'),
    font('Amiri', 'amiri/files/amiri-arabic-400-normal.woff2', 400),
    font('Amiri', 'amiri/files/amiri-arabic-700-normal.woff2', 700),
    font('Inter', 'inter/files/inter-latin-400-normal.woff2', 400),
    font('Inter', 'inter/files/inter-latin-500-normal.woff2', 500),
    font('Inter', 'inter/files/inter-latin-600-normal.woff2', 600),
    font('Tajawal', 'tajawal/files/tajawal-arabic-400-normal.woff2', 400),
    font('Tajawal', 'tajawal/files/tajawal-arabic-500-normal.woff2', 500),
    font('Tajawal', 'tajawal/files/tajawal-arabic-700-normal.woff2', 700),
])

CSS_BODY = """
@page{size:A4;margin:0}
:root{--ink:#121214;--paper:#F7F3EA;--paper2:#EDE6D8;--gold:#C6A033;--gold-d:#9C7C22;--night:#0B0B0D;--muted:#6B6252;--herb:#3B6A33;--herb-l:#E3EBD9}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--paper)}
body{font-family:Inter,Tajawal,sans-serif;color:var(--ink);-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;page-break-after:always;background:var(--paper);display:flex;flex-direction:column}
.page:last-child{page-break-after:auto}
.rtl{direction:rtl;text-align:right;font-family:Tajawal,sans-serif}
.ltr{direction:ltr;text-align:left}
.folio{position:absolute;bottom:7mm;left:14mm;right:14mm;display:flex;justify-content:space-between;font:500 7pt Inter;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.folio .a{font-family:Tajawal;letter-spacing:0;text-transform:none;font-size:8pt}
/* cover */
.cover{background:var(--night);color:var(--paper);align-items:center;justify-content:center;text-align:center}
.cover .frame{position:absolute;inset:12mm;border:1px solid var(--gold)}
.cover .kicker{font:500 8pt Inter;letter-spacing:.42em;color:var(--gold);text-transform:uppercase}
.cover h1{font:400 68pt/1 Playfair;margin-top:8mm;letter-spacing:.02em}
.cover h1 b{font-weight:600;color:var(--gold)}
.cover .arh{font:700 40pt/1.3 Amiri;color:var(--gold);direction:rtl;margin-top:4mm}
.cover .sub{font:400 13pt Tajawal;direction:rtl;margin-top:9mm;color:var(--paper2)}
.cover .suben{font:italic 400 12pt Playfair;margin-top:2mm;color:var(--paper2)}
.cover .shapes{margin-top:14mm;font:500 11pt Tajawal;direction:rtl;color:var(--gold);letter-spacing:.02em}
.cover .work{margin-top:16mm;display:inline-block;border:1px solid var(--gold);padding:4mm 7mm;font:500 10pt Tajawal;direction:rtl;color:var(--paper)}
.cover .site{position:absolute;bottom:19mm;left:0;right:0;font:500 8pt Inter;letter-spacing:.32em;color:var(--gold);text-transform:uppercase}
/* text pages */
.inner{padding:16mm 15mm 16mm}
.inner h2{font:700 21pt/1.3 Amiri;color:var(--ink)}
.inner h2 small{display:block;font:italic 400 11pt Playfair;color:var(--muted);direction:ltr;text-align:right}
.inner .lead{font:400 10.5pt/1.75 Tajawal;color:var(--ink);margin-top:3mm}
.rule{height:1px;background:var(--gold);opacity:.7;margin:4mm 0}
table.idx{width:100%;border-collapse:collapse;margin-top:3mm;font:400 8.6pt/1.25 Tajawal}
table.idx th{font:700 8pt Tajawal;color:var(--muted);text-align:right;border-bottom:1px solid var(--gold);padding:1.3mm 1mm}
table.idx td{padding:1.15mm 1mm;border-bottom:1px solid #e2d9c6;vertical-align:middle}
table.idx td.n{font:700 9pt Inter;color:var(--herb);width:7mm}
table.idx td.en{font:400 7.6pt Inter;color:var(--muted);direction:ltr;text-align:left}
table.idx td.num{font:500 8.4pt Inter;direction:ltr;text-align:center;width:13mm}
.boxes{display:grid;grid-template-columns:1fr 1fr;gap:5mm;margin-top:5mm}
.box{background:#fff8ea;border:1px solid #e2d6bb;border-radius:3mm;padding:4mm 5mm;font:400 9.6pt/1.7 Tajawal}
.box h3{font:700 12pt Tajawal;color:var(--herb);margin-bottom:1.5mm}
.box.wide{grid-column:1/-1}
.box ul{padding-right:5mm}.box li{margin:.6mm 0}
.beatsbig{display:grid;grid-template-columns:repeat(4,1fr);gap:3mm;margin-top:3mm}
.beatsbig div{background:#fff;border:1px solid #e2d6bb;border-radius:2.5mm;padding:3mm;font:400 9pt/1.5 Tajawal}
.beatsbig b{display:block;font:700 10pt Inter;color:var(--gold-d);direction:ltr;text-align:right}
pre.cap{white-space:pre-wrap;unicode-bidi:plaintext;font:400 9.4pt/1.65 Tajawal;background:#fff;border:1px solid #e2d6bb;border-radius:2.5mm;padding:3mm 4mm}
/* recipe pages */
.rh{background:var(--night);color:var(--paper);padding:7mm 15mm 5.5mm;position:relative}
.rh .num{font:600 9pt Inter;letter-spacing:.3em;color:var(--gold)}
.rh h2{font:700 22pt/1.25 Amiri;margin-top:1mm}
.rh.ltr h2{font:400 21pt/1.2 Playfair}
.rh .alt{font:italic 400 11pt Playfair;color:var(--paper2);margin-top:.5mm}
.rh.ltr .alt{font:500 12pt Tajawal;font-style:normal;direction:rtl;text-align:left}
.rh .meta{margin-top:2mm;font:500 8.6pt Tajawal;color:var(--gold)}
.rh.ltr .meta{font:500 8pt Inter;letter-spacing:.04em}
.nut{display:grid;grid-template-columns:repeat(5,1fr);border-bottom:1px solid var(--gold);background:var(--herb-l)}
.nut div{text-align:center;padding:2.2mm 0 1.8mm;border-left:1px solid #cfdcc0}
.nut div:last-child{border-left:0}
.nut b{display:block;font:600 13pt Inter;color:var(--herb)}
.nut span{font:500 7.6pt Tajawal;color:var(--muted)}
.ltr .nut span,.nut.ltr span{font:500 7pt Inter;letter-spacing:.06em;text-transform:uppercase}
.body{display:grid;grid-template-columns:37% 1fr;gap:6mm;padding:5mm 15mm 0;flex:1;min-height:0}
.body h3{font:700 10.5pt Tajawal;color:var(--herb);border-bottom:1px solid #d9cfb9;padding-bottom:1mm;margin-bottom:2mm}
.ltr .body h3{font:600 8.4pt Inter;letter-spacing:.14em;text-transform:uppercase}
.ing ul{list-style:none}
.ing li{font:400 8.9pt/1.45 Tajawal;padding:.9mm 0;border-bottom:1px dotted #d9cfb9}
.ltr .ing li{font:400 8.3pt/1.4 Inter}
.ing li.base{font-weight:700;color:var(--herb)}
.steps ol{list-style:none;counter-reset:s}
.steps li{counter-increment:s;position:relative;font:400 9.3pt/1.62 Tajawal;padding-right:7mm;margin-bottom:2mm}
.steps li::before{content:counter(s,arabic-indic);position:absolute;right:0;top:.2mm;width:5mm;height:5mm;border-radius:50%;background:var(--herb);color:#fff;font:700 8pt/5mm Tajawal;text-align:center}
.ltr .steps li{font:400 8.6pt/1.55 Inter;padding-right:0;padding-left:7mm}
.ltr .steps li::before{content:counter(s);right:auto;left:0;font:600 7.5pt/5mm Inter}
.steps .pre{font:500 8.6pt/1.5 Tajawal;color:var(--muted);margin-bottom:2mm}
.ltr .steps .pre{font:italic 400 8.4pt Inter}
.video{margin:3mm 15mm 15mm;border:1px solid var(--gold);border-radius:3mm;padding:3mm 4mm;background:#fffaf0}
.video h4{font:700 10pt Tajawal;color:var(--gold-d)}
.video .hk{font:500 9pt/1.5 Tajawal;margin-top:1mm}
.video .hk b{color:var(--herb)}
.beats{display:grid;grid-template-columns:repeat(4,1fr);gap:1.5mm 2.5mm;margin-top:2mm}
.beats div{font:400 7.9pt/1.35 Tajawal;border-top:2px solid var(--herb-l);padding-top:1mm}
.beats div.ba{border-top-color:var(--gold)}
.beats b{display:block;font:600 7.4pt Inter;color:var(--gold-d);direction:ltr;text-align:right}
.prompt{margin:3mm 15mm 15mm;border:1px solid var(--herb);border-radius:3mm;padding:3mm 4mm;background:#f2f6ec}
.prompt h4{font:600 8pt Inter;letter-spacing:.14em;text-transform:uppercase;color:var(--herb)}
.prompt p{font:400 8pt/1.5 Inter;margin-top:1.5mm;color:#1d2a19}
.prompt p.hero{font-weight:500}
"""
CSS = FACES + CSS_BODY.replace('Tajawal', 'Tajawal,Inter')


def folio(n, left='Falafel VIP · The Edible Codex', right_ar='فلافل VIP', en=False):
    if en:
        return f'<div class="folio"><span>{e(left)}</span><span>Page {n}</span></div>'
    return f'<div class="folio"><span>{e(left)}</span><span class="a">{right_ar} · {ar(n)}</span></div>'


FAM_AR = dict(boat='قارب', giant='فلافلة عملاقة', slab='لوح يتقطّع', stuffed='محشية', taco='تاكو', cup='كاسة', coat='قشرة',
              waffle='وافل', nest='عش', bowl='صحن بيتاكل', tart='تارت', scotch='ملفوفة', cone='كورنيه', roulade='رول',
              skewer='سيخ', crust='قاعدة بيتزا', bun='خبز برغر', chips='مثلثات', quiche='كيش', vegboat='خضار محشية',
              flatbread='رقاقة', reverse='بالقلب')
FAM_EN = dict(boat='boat', giant='giant', slab='slab', stuffed='stuffed', taco='taco shell', cup='cup', coat='crust',
              waffle='waffle', nest='nest', bowl='edible bowl', tart='tart', scotch='wrapped', cone='cone', roulade='roulade',
              skewer='skewer', crust='pizza crust', bun='bun', chips='chips', quiche='quiche', vegboat='stuffed vegetable',
              flatbread='flatbread', reverse='inside')
PROT_AR = dict(shrimp='جمبري', chicken='دجاج', beef='لحمة', salmon='سلمون', white_fish='سمك أبيض', tuna='تونة', egg='بيض')
PROT_EN = dict(shrimp='shrimp', chicken='chicken', beef='beef', salmon='salmon', white_fish='white fish', tuna='tuna', egg='egg')

FIRST = 7  # the page where recipe 1 starts


def page_of(n):
    return FIRST + 2 * (n - 1)


def nut_vals(r):
    k, p, f, c, fi = V.nutrition(r)
    return int(round(k / 5) * 5), round(p), round(fi), round(f), round(c)


def cover():
    return f'''<section class="page cover"><div class="frame"></div>
<div class="kicker">The Edible Codex · Bonus Book</div>
<h1>FALAFEL <b>VIP</b></h1>
<div class="arh">فلافل VIP</div>
<div class="sub">{ar('30 وصفة فلافل صحية بالفرن، بأشكال ما حدا عملها')}</div>
<div class="suben">30 healthy baked falafel recipes, in shapes nobody has made</div>
<div class="shapes">قوارب · كاسات · تارت · تاكو · صحون بتنأكل · وافل · سوشي · كورنيه</div>
<div class="work">{ar('ملف العمل: الوصفة بالغرام، برومت الصورة، وخطة الفيديو لكل وصفة · 18 كانون الأول 2026')}</div>
<div class="site">ediblecodex.com</div></section>'''


def index_page():
    rows = []
    for r in V.R:
        k, p, fi, f, c = nut_vals(r)
        rows.append(f'<tr><td class="n">{r["n"]}</td><td>{ar(r["ar"])}</td><td class="en">{e(r["en"])}</td>'
                    f'<td>{ar(FAM_AR[r["family"]])}</td><td>{ar(PROT_AR[r["protein"]])}</td>'
                    f'<td class="num">{k}</td><td class="num">{p} g</td><td class="num">{page_of(r["n"])}</td></tr>')
    return f'''<section class="page"><div class="inner rtl">
<h2>الوصفات الثلاثين، بترتيب النشر<small>The 30 recipes, in posting order</small></h2>
<table class="idx"><tr><th>#</th><th>الوصفة</th><th></th><th>الشكل</th><th>البروتين</th><th>سعرات</th><th>بروتين</th><th>صفحة</th></tr>
{''.join(rows)}</table>
<p class="lead" style="font-size:8.6pt;color:var(--muted);margin-top:2.5mm">{ar('السعرات والبروتين للحصة الوحدة، محسوبة من الغرامات بقيم وزارة الزراعة الأمريكية (USDA). كلها 600 سعرة أو أقل، و25 غ بروتين أو أكتر.')}</p>
</div>{folio(2)}</section>'''


def system_page():
    return f'''<section class="page"><div class="inner rtl">
<h2>كيف رتّبنا الأفكار<small>How the ideas were built</small></h2>
<p class="lead">{ar('الفيديوهين اللي ضربوا (فلافل محشية بشاورما الدجاج: 374,973 مشاهدة و11,004 شير، وكاسات فلافل التندرلوين: 214,033 مشاهدة و7,588 شير) ما نجحوا بالكابشن، لأنو باقي ريلز نفس الأسبوعين بنفس الكابشن ما وصلت 27 ألف. نجحوا لأنهم جمعوا أكلة كل العرب بشكل ما حدا شافه، مع أكلة تانية الناس بتحبها، وكلها صحية بالفرن.')}</p>
<div class="boxes">
<div class="box wide"><h3>المعادلة</h3>{ar('فلافل (الأكلة اللي بيعرفها كل عربي) + شكل جديد (قارب، كاسة، تارت، تاكو، صحن بيتاكل…) + بروتين مشهور خفيف (جمبري، شاورما، طاووق، ستيك، سلمون، تونة، بيض) + شي طازة (سالسا، فتوش، لبن، أفوكادو).')}</div>
<div class="box"><h3>شرط الصحة لكل حصة</h3><ul>
<li>{ar('بالفرن أو الإير فراير، ولا وصفة مقلية.')}</li><li>{ar('600 سعرة أو أقل.')}</li><li>{ar('25 غ بروتين أو أكتر.')}</li>
<li>{ar('لبن يوناني خالي الدسم بدل المايونيز والكريمة.')}</li><li>{ar('جبنة خفيفة وبكمية قليلة، بشهادة حلال.')}</li></ul></div>
<div class="box"><h3>ترتيب النشر</h3><ul>
<li>{ar('ولا مرة نفس البروتين مرتين ورا بعض.')}</li><li>{ar('ولا مرة نفس الشكل مرتين ورا بعض.')}</li>
<li>{ar('فيديو فلافل واحد باليوم، مش أكتر: كاسات الشاورما نزلت بعد التندرلوين بـ5 ساعات وجابت 21 مشاهدة.')}</li>
<li>{ar('الأوقات اللي ضربت: 11 الصبح و8:24 المسا بتوقيت عمّان.')}</li></ul></div>
<div class="box"><h3>معيار الوصفة</h3><ul>
<li>{ar('كل مكوّن بالغرام، والمعالق بين قوسين للكميات الصغيرة.')}</li>
<li>{ar('حرارة الفرن عادي ومروحة، وسماكة وقياس كل شكل.')}</li>
<li>{ar('قرمشة مقابل شي كريمي بكل طبق.')}</li>
<li>{ar('حرارة الأمان بالنص: الدجاج 74°، اللحمة المفرومة 71°، السمك والجمبري 63°، الستيك 63° وراحة 3 دقائق، أطباق البيض 71°.')}</li></ul></div>
<div class="box"><h3>حلال</h3>{ar('لحمة ودجاج حلال، وكل الأجبان بشهادة حلال (بدون منفحة حيوانية إلا إذا مشهود لها)، وولا مكوّن فيه كحول: لا خل نبيذ، ولا خردل ديجون، ولا ميرين، ولا فانيلا سايلة.')}</div>
<div class="box wide" style="background:#f2f6ec;border-color:var(--herb)"><h3>قبل ما يوصل للمشترين</h3>{ar('الوصفات جديدة: الكميات نقطة البداية لتجربتك بالمطبخ، والسعرات تقدير محسوب مش تحليل مخبري. جرّب كل وصفة، صحّح الكمية أو الوقت إذا لزم، وبعد موافقتك بتدخل الكتاب.')}</div>
</div></div>{folio(3)}</section>'''


def video_page():
    beats = [('0–1', 'قبل: الحمص المنقوع والأعشاب بالمحضّرة، والسطر على الشاشة'), ('1–2', 'الخلطة الخضرا مع الطحينة والبهارات'),
             ('2–4', 'الشكل الجديد بيتشكّل (القارب، الكاسة، التارت…)'), ('4–5', 'طالع من الفرن ذهبي، ونقرة قرمشة'),
             ('5–6', 'البروتين بيطش بالمقلاة أو بيطلع من الفرن'), ('6–7.5', 'الحشوة الأولى'), ('7.5–9', 'الحشوة التانية'),
             ('9–11', 'بعد: الطبق كامل والقضمة')]
    bb = ''.join(f'<div><b>{t} s</b>{ar(x)}</div>' for t, x in beats)
    cap = ('حضّر معي [اسم الأكلة]! 🧆🔥😍\nMake [dish name] with me! 🧆🔥😍\n#asmrmukbang #foodie #mukbang #eatwithme #asmreating\n'
           'كل وصفات الفلافل الصحية بكتاب Falafel VIP، هدية مع كتابي، بالرابط بالبايو 📖🔗\n'
           'All the healthy falafel recipes are in Falafel VIP, free with my cookbook. Link in bio 📖🔗')
    return f'''<section class="page"><div class="inner rtl">
<h2>الفيديو: قبل ← بعد، متل الفيديوهين اللي ضربوا<small>The video: before → after, the winners' way</small></h2>
<p class="lead">{ar('كل فيديو 10–11 ثانية بنفس الترتيب. «قبل» هو الحمص والأعشاب بالمحضّرة، و«بعد» هو الطبق الكامل والقضمة. الطبق الكامل ما بيبيّن قبل آخر ربع.')}</p>
<div class="beatsbig">{bb}</div>
<div class="boxes">
<div class="box"><h3>السطر على الشاشة</h3>{ar('6 كلمات أو أقل، عربي فوق وإنجليزي تحت، فوق أول لقطة، من عائلة «فلافل بحياتك ما شفتها هيك». كل وصفة إلها سطرها بصفحتها.')}</div>
<div class="box"><h3>الصوت</h3>{ar('صوت المحضّرة بأول ثانية، والقرمشة لما تنكسر الفلافل، والطشّة لما ينزل البروتين بالمقلاة. موسيقى مرخّصة متل الفيديوهين الناجحين.')}</div>
<div class="box wide"><h3>الكابشن، نفس صيغة الفيديوهين الناجحين</h3><pre class="cap">{e(cap)}</pre></div>
<div class="box wide" style="background:#f2f6ec;border-color:var(--herb)"><h3>أول فيديو: الليلة</h3>{ar('الوصفة 1، قوارب فلافل بالجمبري، خطوة بخطوة: الصور من البرومتات بهالملف، وبعدها برومت الفيديو على نفس اللقطات الثمانية.')}</div>
</div></div>{folio(4)}</section>'''


def base_pages():
    ing_ar = ''.join(f'<li>{ar(i["ar"])}</li>' for i in V.BASE['ing'])
    ing_en = ''.join(f'<li>{e(i["en"])}</li>' for i in V.BASE['ing'])
    st_ar = ''.join(f'<li>{ar(s)}</li>' for s in V.BASE['steps_ar'])
    st_en = ''.join(f'<li>{e(s)}</li>' for s in V.BASE['steps_en'])
    k, p, fi = V.PER_G[0] * 100, V.PER_G[1] * 100, V.PER_G[4] * 100
    nut_ar = (f'<div class="nut"><div><b>{round(k)}</b><span>سعرة / ١٠٠ غ</span></div><div><b>{p:.1f}</b><span>بروتين غ</span></div>'
              f'<div><b>{fi:.1f}</b><span>ألياف غ</span></div><div><b>{round(V.PER_G[3]*100)}</b><span>دهون غ</span></div>'
              f'<div><b>{round(V.PER_G[2]*100)}</b><span>كربوهيدرات غ</span></div></div>')
    nut_en = (f'<div class="nut ltr"><div><b>{round(k)}</b><span>kcal / 100 g</span></div><div><b>{p:.1f}</b><span>protein g</span></div>'
              f'<div><b>{fi:.1f}</b><span>fibre g</span></div><div><b>{round(V.PER_G[3]*100)}</b><span>fat g</span></div>'
              f'<div><b>{round(V.PER_G[2]*100)}</b><span>carbs g</span></div></div>')
    a = f'''<section class="page rtl" dir="rtl"><header class="rh"><div class="num">الأساس</div><h2>{ar(V.BASE["ar"])}</h2>
<div class="alt">{e(V.BASE["en"])}</div><div class="meta">{ar(V.BASE["makes_ar"])}</div></header>{nut_ar}
<div class="body"><div class="ing"><h3>المكوّنات</h3><ul>{ing_ar}</ul></div><div class="steps"><h3>الطريقة</h3><ol>{st_ar}</ol>
<p class="pre" style="margin-top:2mm">{ar(V.BASE["store_ar"])}</p></div></div>{folio(5)}</section>'''
    b = f'''<section class="page ltr" dir="ltr"><header class="rh ltr"><div class="num">THE BASE</div><h2>{e(V.BASE["en"])}</h2>
<div class="alt">{ar(V.BASE["ar"])}</div><div class="meta">{e(V.BASE["makes_en"])}</div></header>{nut_en}
<div class="body"><div class="ing"><h3>Ingredients</h3><ul>{ing_en}</ul></div><div class="steps"><h3>Method</h3><ol>{st_en}</ol>
<p class="pre" style="margin-top:2mm">{e(V.BASE["store_en"])}</p></div></div>{folio(6, en=True)}</section>'''
    return a + b


def recipe_pages(r):
    n = r['n']
    k, p, fi, f, c = nut_vals(r)
    pg = page_of(n)
    base_ar = f'{r["mix"]} غ عجينة الفلافل الأساسية (صفحة 5)، مع سمسمها وزيتها'
    base_en = f'{r["mix"]} g base falafel mix (page 6), with its sesame and oil'
    ing_ar = f'<li class="base">{ar(base_ar)}</li>' + ''.join(f'<li>{ar(i["ar"])}</li>' for i in r['ing'])
    ing_en = f'<li class="base">{e(base_en)}</li>' + ''.join(f'<li>{e(i["en"])}</li>' for i in r['ing'])
    st_ar = ''.join(f'<li>{ar(s)}</li>' for s in r['steps_ar'])
    st_en = ''.join(f'<li>{e(s)}</li>' for s in r['steps_en'])
    meta_ar = f'{r["makes_ar"]} · {r["serves"]} حصص · الشكل: {FAM_AR[r["family"]]} · البروتين: {PROT_AR[r["protein"]]}'
    meta_en = f'{r["makes_en"]} · serves {r["serves"]} · shape: {FAM_EN[r["family"]]} · protein: {PROT_EN[r["protein"]]}'
    beats = [(t, x) for t, x, _ in V.BEATS] + list(zip(V.TIMES, [r['shape'], r['bake']] + r['fill'] + [r['end']]))
    bt = ''.join(f'<div class="{"ba" if i in (0, 7) else ""}"><b>{t} s</b>{ar(("بعد: " if i == 7 else "") + x)}</div>'
                 for i, (t, x) in enumerate(beats))
    nut_ar = (f'<div class="nut"><div><b>{k}</b><span>سعرة للحصة</span></div><div><b>{p}</b><span>بروتين غ</span></div>'
              f'<div><b>{fi}</b><span>ألياف غ</span></div><div><b>{f}</b><span>دهون غ</span></div><div><b>{c}</b><span>كربوهيدرات غ</span></div></div>')
    nut_en = (f'<div class="nut ltr"><div><b>{k}</b><span>kcal / serving</span></div><div><b>{p}</b><span>protein g</span></div>'
              f'<div><b>{fi}</b><span>fibre g</span></div><div><b>{f}</b><span>fat g</span></div><div><b>{c}</b><span>carbs g</span></div></div>')
    a = f'''<section class="page rtl" dir="rtl" data-n="{n}"><header class="rh"><div class="num"><span dir="ltr">N° {ar(n)}</span></div><h2>{ar(r["ar"])}</h2>
<div class="alt">{e(r["en"])}</div><div class="meta">{ar(meta_ar)}</div></header>{nut_ar}
<div class="body"><div class="ing"><h3>المكوّنات</h3><ul>{ing_ar}</ul></div>
<div class="steps"><h3>الطريقة</h3><p class="pre">{ar("قبل: حضّر العجينة الأساسية (صفحة 5) وبرّدها 30 دقيقة.")}</p><ol>{st_ar}</ol></div></div>
<div class="video"><h4>{ar("الفيديو: قبل ← بعد (11 ثانية)")}</h4>
<p class="hk">على الشاشة: <b>«{ar(r["hook"])}»</b> <bdi dir="ltr">({e(r["hook_en"])})</bdi></p><p class="hk">ليش بيبعتوها: {ar(r["send"])}</p><div class="beats">{bt}</div></div>
{folio(pg)}</section>'''
    b = f'''<section class="page ltr" dir="ltr" data-n="{n}"><header class="rh ltr"><div class="num">N° {n}</div><h2>{e(r["en"])}</h2>
<div class="alt">{ar(r["ar"])}</div><div class="meta">{e(meta_en)}</div></header>{nut_en}
<div class="body"><div class="ing"><h3>Ingredients</h3><ul>{ing_en}</ul></div>
<div class="steps"><h3>Method</h3><p class="pre">First: make the base mix (page 6) and chill it 30 minutes.</p><ol>{st_en}</ol></div></div>
<div class="prompt"><h4>Image prompt · Nano Banana Pro · 4:5 · 2K</h4><p class="hero">{e(r["hero"])}</p><p>{e(V.STYLE)}</p></div>
{folio(pg + 1, en=True)}</section>'''
    return a + b


def last_page():
    n = FIRST + 60
    return f'''<section class="page"><div class="inner rtl">
<h2>صورة الغلاف والخطوة الجاية<small>The cover image and what comes next</small></h2>
<div class="boxes">
<div class="box wide ltr" style="direction:ltr;text-align:left;font-family:Inter;font-size:8.6pt;line-height:1.55"><h3 style="font-family:Inter;font-size:9pt;letter-spacing:.12em;text-transform:uppercase">Cover prompt · Nano Banana Pro · 4:5 · 2K</h3>{e(V.COVER_PROMPT)}</div>
<div class="box wide"><h3>بالترتيب</h3><ul>
<li>{ar('1. ولّد الـ30 صورة والغلاف على نانو بنانا برو (4:5، 2K)، وارفعهم على هيجسفيلد أو ابعتهم هون.')}</li>
<li>{ar('2. افحص كل صورة: ولا قنينة أو كاسة ممكن تنقرا مشروب، والفلافل خضرا من جوّا وذهبية من برّا.')}</li>
<li>{ar('3. جرّب الوصفات بمطبخك، وقلّي أي تعديل بالكمية أو الوقت.')}</li>
<li>{ar('4. ببني كتاب Falafel VIP للمشترين بالصور (بدون البرومتات وخطة الفيديو).')}</li>
<li>{ar('5. الموقع: الكتاب بملف التحميل مع الكتاب الأساسي، وعلى الواجهة: «احصل على 30 وصفة فلافل صحية VIP»، وكلمة PDF واضحة.')}</li>
<li>{ar('6. الفيديوهات: واحد باليوم بالترتيب، أولهم الليلة (الوصفة 1).')}</li></ul></div>
</div></div>{folio(n)}</section>'''


def build():
    pages = [cover(), index_page(), system_page(), video_page(), base_pages()] + [recipe_pages(r) for r in V.R] + [last_page()]
    doc = f'<!doctype html><html><head><meta charset="utf-8"><title>Falafel VIP</title><style>{CSS}</style></head><body>{"".join(pages)}</body></html>'
    out = os.path.join(HERE, 'falafel-vip.html')
    open(out, 'w').write(doc)
    print('wrote', out, len(doc))


if __name__ == '__main__':
    bad = V.check()
    assert not bad, bad
    build()
