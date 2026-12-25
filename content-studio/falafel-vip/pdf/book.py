# Builds the buyers' Falafel VIP books, Arabic and English, 28 recipes with the owner's photos:
#   python3 book.py && node book-render.mjs
# The owner, 19 Dec 2026: «خلص امشي على 28 وصفة. ابني الكتاب وجهز لي العرض عشان نحطه بالواجهة قبل الفيديو».
# Same design as the working file and the main book (paper, gold, night; Amiri, Tajawal, Playfair, Inter), no prompts
# and no video plans. Each recipe: a full-bleed photo page, then its recipe page.
import html, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, ROOT)
import recipes as V  # noqa: E402
from build import FACES, CSS_BODY, FAM_AR, FAM_EN, ar, e, nut_vals  # noqa: E402

IMG_SRC = os.path.join(ROOT, 'images')
IMG = os.path.join(HERE, 'book-img')  # 1240 px copies, so the PDF stays small (A4 at 150 dpi)
HANDLE = '@chef_ahmet_salameh'

FIRST = 5  # recipe 1's photo page
STRIP = ['shrimp-falafel-boats', 'fish-tacos-falafel-shells', 'falafel-bowl-shawarma-fattoush', 'falafel-waffle-steak-egg']


# A second filling (V.ALT) gets its own photo page and recipe page right after its recipe, once its photo is in images/.
ALT = [r for r in V.ALT if os.path.exists(os.path.join(IMG_SRC, r['slug'] + '.jpg'))]


def with_alts():
    """The recipes in page order: each recipe, then its second filling."""
    return [x for r in V.R for x in [r] + [a for a in ALT if a['of'] == r['n']]]


def photo_page_no(r):
    return FIRST + 2 * [x['slug'] for x in with_alts()].index(r['slug'])


def number(r):
    return r['n'] if 'n' in r else r['of']


def second(lang, r):
    return '' if 'n' in r else (' · حشوة ثانية' if lang == 'ar' else ' · SECOND FILLING')


def prep_images():
    os.makedirs(IMG, exist_ok=True)
    for name in ['cover'] + [r['slug'] for r in with_alts()]:
        src, dst = os.path.join(IMG_SRC, name + '.jpg'), os.path.join(IMG, name + '.jpg')
        if not os.path.exists(dst) or os.path.getmtime(dst) < os.path.getmtime(src):
            subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-y', '-i', src, '-vf', 'scale=1240:-1', '-q:v', '4', dst], check=True)


def url(name):
    return 'file://' + os.path.join(IMG, name + '.jpg')


BOOK_CSS = """
.bleed{position:absolute;inset:0;background-size:cover;background-position:center}
.cov .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,13,.92) 0%,rgba(11,11,13,.55) 30%,rgba(11,11,13,0) 52%,rgba(11,11,13,0) 82%,rgba(11,11,13,.75) 100%)}
.cov .t{position:absolute;top:20mm;left:0;right:0;text-align:center;color:var(--paper)}
.cov .k{font:500 8pt Inter;letter-spacing:.42em;color:var(--gold);text-transform:uppercase}
.cov h1{font:400 60pt/1 Playfair;margin-top:6mm}
.cov h1 b{font-weight:600;color:var(--gold)}
.cov .a{font:700 34pt/1.3 Amiri,Tajawal;color:var(--gold);direction:rtl;margin-top:2mm}
.cov .s{font:500 13pt Tajawal,Inter;margin-top:5mm}
.cov .s.en{font:italic 400 13pt Playfair}
.cov .foot{position:absolute;bottom:12mm;left:0;right:0;text-align:center;font:500 8.5pt Inter;letter-spacing:.3em;color:var(--gold);text-transform:uppercase}
.cov .foot .fa{font:500 12pt Tajawal,Inter;letter-spacing:0;text-transform:none;color:var(--paper);margin-bottom:2mm}
.ph .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,11,13,0) 55%,rgba(11,11,13,.82) 88%,rgba(11,11,13,.92) 100%)}
.ph .cap{position:absolute;left:16mm;right:16mm;bottom:16mm;color:var(--paper)}
.ph .no{font:600 9pt Inter;letter-spacing:.32em;color:var(--gold)}
.ph h2{font:700 27pt/1.25 Amiri,Tajawal;margin-top:1.5mm}
.ph.ltr h2{font:400 26pt/1.15 Playfair}
.ph .sub{font:italic 400 12pt Playfair;color:var(--paper2);margin-top:1mm}
.ph.ltr .sub{font:500 12pt Tajawal,Inter;font-style:normal;direction:rtl;text-align:left}
.chips{display:flex;gap:2.5mm;margin-top:4mm;flex-wrap:wrap}
.ph.rtl .chips{justify-content:flex-start}
.chips span{border:1px solid rgba(198,160,51,.8);border-radius:20px;padding:1.2mm 3.5mm;font:500 9pt Tajawal,Inter;color:var(--paper)}
.ph.ltr .chips span{font:500 8.4pt Inter}
.ph .folio{color:rgba(247,243,234,.6)}
.rp .body{padding-top:7mm}
.rp .ing li{font-size:10pt;padding:1.2mm 0}
.rp .steps li{font-size:10.6pt;line-height:1.75;margin-bottom:3mm}
.rp.ltr .ing li{font-size:9.4pt}
.rp.ltr .steps li{font-size:9.8pt;line-height:1.65}
.rp .steps .pre{font-size:9.6pt}
.welcome .box{font-size:10.2pt}
.welcome.ltr .box,.welcome.ltr .lead{font-family:Inter;direction:ltr;text-align:left}
.welcome.ltr h2,.welcome.ltr h3{direction:ltr;text-align:left}
.welcome.ltr .box ul{padding-right:0;padding-left:5mm}
.ltr table.idx th{text-align:left}
.ltr table.idx{font-family:Inter}
.strip{position:absolute;left:15mm;right:15mm;bottom:17mm;display:grid;grid-template-columns:repeat(4,1fr);gap:3mm}
.strip div{aspect-ratio:4/5;background-size:cover;background-position:center;border-radius:2mm}
.ltr h2 small{direction:rtl!important;text-align:left!important;font:500 11pt Tajawal,Inter!important}
.end{background:var(--night);color:var(--paper);align-items:center;justify-content:center;text-align:center}
.end h2{font:700 30pt/1.3 Amiri,Tajawal;color:var(--gold)}
.end.ltr h2{font:400 30pt/1.2 Playfair}
.end p{font:400 12pt/1.9 Tajawal,Inter;margin-top:5mm;max-width:150mm;color:var(--paper2)}
.end.ltr p{font-family:Inter;font-size:11pt}
.end .h{font:600 15pt Inter;color:var(--gold);margin-top:8mm;letter-spacing:.04em}
"""

T = dict(
    ar=dict(
        dir='rtl', cls='rtl', side='ar', other='en',
        kicker='The Edible Codex · VIP Edition', sub='28 وصفة فلافل صحية بالفرن، بأشكال ما حدا عملها',
        foot='من مطبخ <bdi dir="ltr">The Edible Codex</bdi>',
        w_title='أهلاً فيك بنادي الـVIP', w_small='Welcome to the VIP club',
        w_lead=('بهالكتاب جمعت أكلة كل العرب، الفلافل، بأشكال ما حدا عملها قبل: قوارب، كاسات، تارت، '
                'تاكو، صحون بتنأكل، وافل، وسوشي. وكل وصفة فيها بروتين حقيقي، ومخبوزة بالفرن بدون ولا نقطة قلي.'),
        boxes=[('ليش صحية', ['بالفرن أو الإير فراير، ولا وصفة مقلية.', 'كل حصة 600 سعرة أو أقل.', 'كل حصة فيها 25 غ بروتين أو أكتر.',
                            'لبن يوناني خالي الدسم بدل المايونيز والكريمة.', 'جبنة خفيفة، بكمية قليلة.']),
               ('كيف تستعمله', ['ابدأ بالعجينة الأساسية (صفحة 4): هي أساس كل الوصفات.', 'كل مكوّن بالغرام، مع حرارة الفرن العادي والمروحة.',
                                'الخلطة النيّة بتنجمّد لشهر: اعمل دفعة وخبّيها.', 'السعرات والبروتين للحصة الوحدة، تقدير محسوب من المكوّنات.']),
               ('حلال', ['لحمة ودجاج حلال.', 'كل الأجبان بشهادة حلال.', 'ولا مكوّن فيه كحول.']),
               ('شاركني طبقك', ['صوّر طبقك وحطّني تاغ: ' + HANDLE, 'وصفات جديدة كل يوم على إنستغرام.'])],
        c_title='الوصفات', c_small='The recipes', c_head=['#', 'الوصفة', 'سعرات', 'بروتين', 'صفحة'],
        c_note='السعرات والبروتين للحصة الوحدة.',
        base_no='الأساس', ing='المكوّنات', method='الطريقة', per='سعرة للحصة', per100='سعرة / ١٠٠ غ',
        prot='بروتين غ', fib='ألياف غ', fat='دهون غ', carb='كربوهيدرات غ',
        pre='قبل: حضّر العجينة الأساسية (صفحة 4) وبرّدها 30 دقيقة.',
        serves='{s} حصص', kcal='{k} سعرة', protein='{p} غ بروتين', baked='بالفرن',
        end_t='شكراً إنك معي', end_p=('جرّب، صوّر، وابعتلي رأيك. وإذا حبّيت تكمّل، كتابي الأساسي The Edible Codex '
                                       'فيه 395 وصفة حلال بالعربي والإنجليزي.'),
    ),
    en=dict(
        dir='ltr', cls='ltr', side='en', other='ar',
        kicker='The Edible Codex · VIP Edition', sub='28 healthy baked falafel recipes, in shapes nobody has made',
        foot='From the kitchen of The Edible Codex',
        w_title='Welcome to the VIP club', w_small='أهلاً فيك بنادي الـVIP',
        w_lead=('This book takes the food every Arab knows, falafel, into shapes nobody '
                'has made before: boats, cups, tarts, tacos, edible bowls, waffles and sushi. Every recipe carries real '
                'protein, and every one is baked, with not a drop of frying.'),
        boxes=[('Why it is healthy', ['Oven or air fryer: not one recipe is fried.', '600 kcal or less per serving.',
                                      '25 g of protein or more per serving.', 'Fat-free Greek yoghurt instead of mayonnaise and cream.',
                                      'Light cheese, in small amounts.']),
               ('How to use it', ['Start with the base mix (page 4): every recipe is built on it.',
                                  'Every ingredient in grams, with conventional and fan oven temperatures.',
                                  'The raw mix freezes for a month: make a batch and keep it.',
                                  'Calories and protein are per serving, estimated from the ingredients.']),
               ('Halal', ['Halal meat and chicken.', 'Every cheese halal-certified.', 'No ingredient with alcohol.']),
               ('Share your plate', ['Take a photo and tag me: ' + HANDLE, 'New recipes every day on Instagram.'])],
        c_title='The recipes', c_small='الوصفات', c_head=['#', 'Recipe', 'kcal', 'Protein', 'Page'],
        c_note='Calories and protein per serving.',
        base_no='THE BASE', ing='Ingredients', method='Method', per='kcal / serving', per100='kcal / 100 g',
        prot='protein g', fib='fibre g', fat='fat g', carb='carbs g',
        pre='First: make the base mix (page 4) and chill it 30 minutes.',
        serves='serves {s}', kcal='{k} kcal', protein='{p} g protein', baked='baked',
        end_t='Thank you for cooking with me', end_p=('Cook, take a photo, and tell me how it went. And if you want more, my main book, '
                                                     'The Edible Codex, holds 395 halal recipes in Arabic and English.'),
    ),
)


def txt(lang, s):
    return ar(s) if lang == 'ar' else e(s)


def folio(lang, n, light=False):
    if lang == 'ar':
        return f'<div class="folio"><span>Falafel VIP · The Edible Codex</span><span class="a">فلافل VIP · {ar(n)}</span></div>'
    return f'<div class="folio"><span>Falafel VIP · The Edible Codex</span><span>{n}</span></div>'


def nut(lang, vals, base=False):
    t = T[lang]
    k, p, fi, f, c = vals
    labels = [t['per100'] if base else t['per'], t['prot'], t['fib'], t['fat'], t['carb']]
    cls = 'nut' if lang == 'ar' else 'nut ltr'
    return f'<div class="{cls}">' + ''.join(f'<div><b>{v}</b><span>{lab}</span></div>' for v, lab in zip([k, p, fi, f, c], labels)) + '</div>'


def cover(lang):
    t = T[lang]
    sub_cls = 's' if lang == 'ar' else 's en'
    return f'''<section class="page cov"><div class="bleed" style="background-image:url('{url("cover")}')"></div><div class="shade"></div>
<div class="t"><div class="k">{t["kicker"]}</div><h1>FALAFEL <b>VIP</b></h1><div class="a">فلافل VIP</div>
<div class="{sub_cls}" dir="{t["dir"]}">{txt(lang, t["sub"])}</div></div>
<div class="foot"><div class="fa" dir="{t["dir"]}">{t["foot"]}</div><div>ediblecodex.com</div></div></section>'''


def welcome(lang):
    t = T[lang]
    strip = ''.join(f'<div style="background-image:url({url(s)})"></div>' for s in STRIP)
    boxes = ''.join(f'<div class="box"><h3>{txt(lang, h)}</h3><ul>' + ''.join(f'<li>{txt(lang, x)}</li>' for x in items) + '</ul></div>'
                    for h, items in t['boxes'])
    return f'''<section class="page welcome {t["cls"]}" dir="{t["dir"]}"><div class="inner {t["cls"]}">
<h2>{txt(lang, t["w_title"])}<small>{txt(lang, t["w_small"])}</small></h2>
<p class="lead">{txt(lang, t["w_lead"])}</p><div class="rule"></div><div class="boxes">{boxes.replace(HANDLE, '<bdi dir="ltr">' + HANDLE + '</bdi>')}</div></div>
<div class="strip">{strip}</div>{folio(lang, 2)}</section>'''


def contents(lang):
    t = T[lang]
    rows = []
    for r in with_alts():
        k, p, *_ = nut_vals(r)
        name = ar(r['ar']) if lang == 'ar' else e(r['en'])
        rows.append(f'<tr><td class="n">{r.get("n", "")}</td><td>{name}</td><td class="num">{k}</td><td class="num">{p} g</td>'
                    f'<td class="num">{photo_page_no(r)}</td></tr>')
    head = ''.join(f'<th>{h}</th>' for h in t['c_head'])
    return f'''<section class="page {t["cls"]}" dir="{t["dir"]}"><div class="inner {t["cls"]}">
<h2>{txt(lang, t["c_title"])}<small>{txt(lang, t["c_small"])}</small></h2>
<table class="idx" style="font-size:9.4pt"><tr>{head}</tr>{"".join(rows)}</table>
<p class="lead" style="font-size:8.8pt;color:var(--muted);margin-top:2.5mm">{txt(lang, t["c_note"])}</p></div>{folio(lang, 3)}</section>'''


def base_page(lang):
    t = T[lang]
    B = V.BASE
    k, p, fi = V.PER_G[0] * 100, V.PER_G[1] * 100, V.PER_G[4] * 100
    vals = [round(k), f'{p:.1f}', f'{fi:.1f}', round(V.PER_G[2] * 100), round(V.PER_G[3] * 100)]
    ing = ''.join(f'<li>{txt(lang, i[lang])}</li>' for i in B['ing'])
    steps = ''.join(f'<li>{txt(lang, s)}</li>' for s in B['steps_' + lang])
    title, alt = (ar(B['ar']), e(B['en'])) if lang == 'ar' else (e(B['en']), ar(B['ar']))
    rh = 'rh' if lang == 'ar' else 'rh ltr'
    return f'''<section class="page rp {t["cls"]}" dir="{t["dir"]}"><header class="{rh}"><div class="num">{t["base_no"]}</div><h2>{title}</h2>
<div class="alt">{alt}</div><div class="meta">{txt(lang, B["makes_" + lang])}</div></header>{nut(lang, vals, base=True)}
<div class="body"><div class="ing"><h3>{t["ing"]}</h3><ul>{ing}</ul></div><div class="steps"><h3>{t["method"]}</h3><ol>{steps}</ol>
<p class="pre" style="margin-top:2mm">{txt(lang, B["store_" + lang])}</p></div></div>{folio(lang, 4)}</section>'''


def photo_page(lang, r):
    t = T[lang]
    k, p, *_ = nut_vals(r)
    title, sub = (ar(r['ar']), e(r['en'])) if lang == 'ar' else (e(r['en']), ar(r['ar']))
    chips = [t['kcal'].format(k=k), t['protein'].format(p=p), t['baked'], t['serves'].format(s=r['serves'])]
    chips = ''.join(f'<span>{txt(lang, c)}</span>' for c in chips)
    no = f'<span dir="ltr">N° {ar(number(r)) if lang == "ar" else number(r)}</span>{second(lang, r)}'
    return f'''<section class="page ph {t["cls"]}" dir="{t["dir"]}"><div class="bleed" style="background-image:url('{url(r["slug"])}')"></div><div class="shade"></div>
<div class="cap"><div class="no">{no}</div><h2>{title}</h2><div class="sub">{sub}</div><div class="chips">{chips}</div></div>
{folio(lang, photo_page_no(r))}</section>'''


def recipe_page(lang, r):
    t = T[lang]
    vals = nut_vals(r)
    base = (f'{r["mix"]} غ عجينة الفلافل الأساسية (صفحة 4)، مع سمسمها وزيتها' if lang == 'ar'
            else f'{r["mix"]} g base falafel mix (page 4), with its sesame and oil')
    ing = f'<li class="base">{txt(lang, base)}</li>' + ''.join(f'<li>{txt(lang, i[lang])}</li>' for i in r['ing'])
    steps = ''.join(f'<li>{txt(lang, s)}</li>' for s in r['steps_' + lang])
    title, alt = (ar(r['ar']), e(r['en'])) if lang == 'ar' else (e(r['en']), ar(r['ar']))
    meta = f'{r["makes_" + lang]} · ' + t['serves'].format(s=r['serves'])
    rh = 'rh' if lang == 'ar' else 'rh ltr'
    no = f'<span dir="ltr">N° {ar(number(r)) if lang == "ar" else number(r)}</span>{second(lang, r)}'
    return f'''<section class="page rp {t["cls"]}" dir="{t["dir"]}"><header class="{rh}"><div class="num">{no}</div><h2>{title}</h2>
<div class="alt">{alt}</div><div class="meta">{txt(lang, meta)}</div></header>{nut(lang, vals)}
<div class="body"><div class="ing"><h3>{t["ing"]}</h3><ul>{ing}</ul></div>
<div class="steps"><h3>{t["method"]}</h3><p class="pre">{txt(lang, t["pre"])}</p><ol>{steps}</ol></div></div>
{folio(lang, photo_page_no(r) + 1)}</section>'''


def end_page(lang):
    t = T[lang]
    return f'''<section class="page end {t["cls"]}" dir="{t["dir"]}"><h2>{txt(lang, t["end_t"])}</h2><p>{txt(lang, t["end_p"])}</p>
<div class="h" dir="ltr">{HANDLE}</div><div class="h" dir="ltr" style="margin-top:2mm;font-size:11pt">ediblecodex.com</div></section>'''


def build(lang):
    pages = [cover(lang), welcome(lang), contents(lang), base_page(lang)]
    for r in with_alts():
        pages += [photo_page(lang, r), recipe_page(lang, r)]
    pages.append(end_page(lang))
    css = FACES + CSS_BODY.replace('Tajawal', 'Tajawal,Inter') + BOOK_CSS
    doc = (f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><title>Falafel VIP</title>'
           f'<style>{css}</style></head><body>{"".join(pages)}</body></html>')
    out = os.path.join(HERE, f'book-{lang}.html')
    open(out, 'w').write(doc)
    print('wrote', out, len(pages), 'pages')


if __name__ == '__main__':
    assert not V.check()
    prep_images()
    build('ar')
    build('en')
