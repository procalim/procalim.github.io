# Builds Part Six's pages for both editions as HTML, in the book's own page design (measured from the books:
# 468 x 648 pt pages, Lora + Instrument Sans in English, Amiri + Tajawal in Arabic, the cream page, the gold labels,
# the chef's note box, the footer rule). Run in the Higgsfield sandbox: python3 build.py; node render.mjs.
# Writes en.html, ar.html (the divider and the 34 recipe pages) and over_en.html, over_ar.html (the new Part Six lines
# for the contents page and the new page number on the closing page, on a transparent page, stamped by assemble.py).
import html, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import part6_new, part6_reuse, part7_science

FS = 'file:///home/user/bk/node_modules/@fontsource'
AR_D = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')
e = html.escape
RECIPES = sorted(part6_reuse.reused() + part6_new.NEW + part6_new.SHAPES, key=lambda r: r['num'])
assert [r['num'] for r in RECIPES] == list(range(362, 396))
FIRST = {'en': 386, 'ar': 380}          # the page number Part Six's divider takes (the closing page moves after it)


def ff(fam, path, w, st='normal'):
    return f"@font-face{{font-family:'{fam}';src:url('{FS}/{path}') format('woff2');font-weight:{w};font-style:{st}}}"


FONTS = ''.join([
    ff('Lora', 'lora/files/lora-latin-400-normal.woff2', 400), ff('Lora', 'lora/files/lora-latin-700-normal.woff2', 700),
    ff('Lora', 'lora/files/lora-latin-400-italic.woff2', 400, 'italic'),
    ff('Lora', 'lora/files/lora-latin-ext-400-normal.woff2', 400),
    ff('Inst', 'instrument-sans/files/instrument-sans-latin-400-normal.woff2', 400),
    ff('Inst', 'instrument-sans/files/instrument-sans-latin-700-normal.woff2', 700),
    ff('Amiri', 'amiri/files/amiri-arabic-400-normal.woff2', 400), ff('Amiri', 'amiri/files/amiri-arabic-700-normal.woff2', 700),
    ff('Amiri', 'amiri/files/amiri-latin-400-normal.woff2', 400),
    ff('Taj', 'tajawal/files/tajawal-arabic-400-normal.woff2', 400), ff('Taj', 'tajawal/files/tajawal-arabic-700-normal.woff2', 700),
    ff('Taj', 'tajawal/files/tajawal-latin-400-normal.woff2', 400), ff('Taj', 'tajawal/files/tajawal-latin-700-normal.woff2', 700),
])

CSS = FONTS + """
@page{size:468pt 648pt;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:transparent}
body{-webkit-print-color-adjust:exact;print-color-adjust:exact;color:#292929}
.page{width:468pt;height:648pt;position:relative;overflow:hidden;page-break-after:always;background:#FDFBF6}
.page:last-child{page-break-after:auto}
.clear{background:transparent}
.box{position:absolute;left:44.64pt;right:44.64pt;top:58pt;bottom:52pt;display:flex;flex-direction:column}
.lab{font:700 7.3pt/1.2 Inst,sans-serif;letter-spacing:.04em;color:#8B701A;padding:0 6pt;text-transform:uppercase}
.ttl{font:700 19.5pt/1.22 Lora,serif;color:#0B1B33;padding:0 6pt;margin-top:4pt}
.sub{font:italic 400 9.6pt/1.3 Lora,serif;color:#5D6674;padding:0 6pt;margin-top:3pt}
.ph{margin-top:5pt;width:100%;background:#1b1b1b center/cover no-repeat;flex:none}
.ph.t{height:278pt}.ph.w{height:174.5pt}.ph.s{height:113.6pt}
.cols{display:flex;margin-top:15pt;padding:0 6pt 0 0}
.ing{width:118pt;flex:none;padding-left:0}
.vr{width:1px;background:#E4DCCB;margin:0 13pt 0 21pt;flex:none}
.met{flex:1}
.h{font:700 6.6pt/1.2 Inst,sans-serif;letter-spacing:.03em;color:#8B701A;text-transform:uppercase;margin-bottom:7pt}
.ing .g{font:italic 400 8.4pt/1.3 Lora,serif;color:#6B6252;margin:6pt 0 2pt}
.ing .g:first-of-type{margin-top:0}
.ing li{list-style:none;font:400 9.1pt/1.42 Lora,serif;margin-bottom:4.2pt;padding-left:12pt;text-indent:-12pt}
.ing li:before{content:"—";color:#C9A227;margin-right:5pt}
.met li{list-style:none;font:400 9.1pt/1.5 Lora,serif;margin-bottom:7pt;text-align:justify;hyphens:auto}
.met li b{font:700 7.6pt Inst,sans-serif;color:#C9A227;margin-right:6pt}
.note{margin-top:16pt;background:#FBF4DF;border-left:1.6pt solid #C9A227;padding:9pt 12pt 10pt;flex:none}
.note .h{margin-bottom:4pt}
.note p{font:400 9.1pt/1.45 Lora,serif;color:#645731}
.ft{position:absolute;left:44.64pt;right:44.64pt;top:610.6pt;border-top:.6pt solid #DED5C2;height:14pt;display:flex;justify-content:space-between;align-items:flex-end;font:400 6pt/1 Inst,sans-serif;color:#656D7A}
.ft .n{color:#8B701A}
/* Arabic */
.ar{direction:rtl}
.ar .lab{font:700 7.6pt/1.2 Taj,sans-serif;letter-spacing:0}
.ar .ttl{font:700 21pt/1.3 Amiri,serif}
.ar .sub{font:400 10pt/1.45 Amiri,serif;font-style:normal}
.ar .cols{padding:0 0 0 6pt}
.ar .ing{width:124pt}
.ar .vr{margin:0 21pt 0 13pt}
.ar .h{font:700 7pt/1.2 Taj,sans-serif;letter-spacing:0}
.ar .ing .g{font:400 8.8pt/1.35 Amiri,serif}
.ar .ing li{font:400 9.2pt/1.55 Taj,sans-serif;padding-left:0;padding-right:12pt;text-indent:-12pt}
.ar .ing li:before{margin-right:0;margin-left:5pt}
.ar .met li{font:400 9.2pt/1.6 Taj,sans-serif;text-align:right}
.ar .met li b{font:700 7.8pt Taj,sans-serif;margin-right:0;margin-left:7pt}
.ar .note{border-left:0;border-right:1.6pt solid #C9A227}
.ar .note p{font:400 9.2pt/1.6 Taj,sans-serif}
.ar .ft{font:400 6.6pt/1 Taj,sans-serif}
/* fitting a long recipe on one page, as the book does: a wider ingredients column, then tighter type */
.wide .ing{width:150pt}.ar.wide .ing{width:156pt}
.compact .ing li{font-size:8.5pt;line-height:1.36;margin-bottom:2.6pt}.compact .ing .g{margin-top:4pt}
.compact .met li{font-size:8.6pt;line-height:1.44;margin-bottom:5pt}.compact .note p{font-size:8.6pt}
.compact .cols{margin-top:11pt}.compact .note{margin-top:11pt;padding:7pt 11pt 8pt}
.ar.compact .ing li{font-size:8.6pt;line-height:1.48}.ar.compact .met li{font-size:8.7pt;line-height:1.52}.ar.compact .note p{font-size:8.7pt}
.c2 .ing li{font-size:8.1pt}.c2 .met li{font-size:8.2pt;margin-bottom:4pt}.ar.c2 .ing li{font-size:8.2pt}.ar.c2 .met li{font-size:8.3pt}
.c3 .met li{line-height:1.36;margin-bottom:3pt}.c3 .ing li{line-height:1.3;margin-bottom:2pt}.c3 .note{margin-top:8pt}
/* Part Seven: the science pages */
.sci .keyp{margin-top:8pt;background:#0B1B33;padding:10pt 14pt 11pt;display:flex;align-items:center;gap:14pt;flex:none}
.sci .kn{font:700 34pt/1 Lora,serif;color:#D9B13B;white-space:nowrap}
.sci .kc{font:700 7pt/1.4 Inst,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#E9E1CC}
.sci .cols{margin-top:13pt}
.sci .why{width:212pt;flex:none}
.sci .why p{font:400 9.3pt/1.55 Lora,serif;text-align:justify;hyphens:auto}
.sci .vr{margin:0 13pt 0 15pt}
.sci .met li b{margin-right:5pt}
.sci .note p{font-size:8.7pt}
.ar.sci .kn{font:700 34pt/1.1 Amiri,serif}
.ar.sci .kc{font:700 8pt/1.5 Taj,sans-serif;letter-spacing:0}
.ar.sci .why{width:214pt}
.ar.sci .why p{font:400 9.2pt/1.7 Taj,sans-serif;text-align:right}
.ar.sci .vr{margin:0 15pt 0 13pt}
.sci.compact .why p{font-size:8.6pt;line-height:1.48}.ar.sci.compact .why p{font-size:8.7pt;line-height:1.6}
.sci.c2 .why p{font-size:8.2pt}.ar.sci.c2 .why p{font-size:8.3pt}
.cov{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;color:#EFE8D5}
.cov.en{font:italic 400 15.4pt/19.2pt Lora,serif}
.cov.ar{font:400 22.5pt/28.1pt Amiri,serif;direction:rtl}
/* the divider */
.dv{background:#0A0A0A}
.dv .frame{position:absolute;left:14pt;right:14pt;top:14pt;bottom:14pt;border:.8pt solid #B8932B}
.dv .k{position:absolute;top:125pt;left:0;right:0;text-align:center;font:700 7.3pt/1.2 Inst,sans-serif;letter-spacing:.06em;color:#C9A227}
.dv h1{position:absolute;top:150pt;left:40pt;right:40pt;text-align:center;font:700 27.7pt/1.2 Lora,serif;color:#FDFBF6}
.dv .d{position:absolute;top:236pt;left:50pt;right:50pt;text-align:center;font:italic 400 10.2pt/1.35 Lora,serif;color:#A29B8C}
.dv .im{position:absolute;left:61pt;right:61pt;top:290pt;height:231pt;background:center/cover no-repeat}
.ar.dv .k{font:700 7.6pt/1.2 Taj,sans-serif;letter-spacing:0}
.ar.dv h1{font:700 29pt/1.35 Amiri,serif}
.ar.dv .d{font:400 10.4pt/1.5 Amiri,serif}
/* the stamps on the contents page and the closing page */
.ov{position:absolute;white-space:nowrap}
.ov.hd{font:700 7pt/1 Inst,sans-serif;color:#8B701A;letter-spacing:.02em;text-transform:uppercase}
.ov.it{font:400 9.8pt/1 Lora,serif;color:#292929}
.ov.it i{font-style:normal;color:#C9A227}
.ar .ov.hd{font:700 7.9pt/1 Taj,sans-serif;letter-spacing:0}
.ar .ov.it{font:400 11pt/1 Amiri,serif}
.patch{position:absolute;background:#FDFBF6}
.ov.pn{font:400 6pt/1 Inst,sans-serif;color:#8B701A}
.ar .ov.pn{font:400 6.6pt/1 Taj,sans-serif}
"""

T = {
    'en': dict(part='Part Six', title='From the<br>Kitchen Films', line='The dishes from my videos, written for your kitchen.',
               ing='Ingredients', met='Method', note="Chef's Note", foot='THE EDIBLE CODEX', on='ON N°'),
    'ar': dict(part='الجزء السادس', title='من مطبخ الفيديوهات', line='أطباق فيديوهاتي، مكتوبة لمطبخك.',
               ing='المكوّنات', met='طريقة التحضير', note='ملاحظة الشيف', foot='ذا إديبل كودكس', on='على الوصفة رقم'),
}
T7 = {
    'en': dict(part='Part Seven', title='The Science<br>of the Kitchen', line='Why recipes work, and the myths that ruin them.',
               lab='Science', why='Why it happens', do='In your kitchen', book='In this book'),
    'ar': dict(part='الجزء السابع', title='علم المطبخ', line='لماذا تنجح الوصفات، والخرافات التي تُفسدها.',
               lab='علم', why='لماذا يحدث', do='في مطبخك', book='في هذا الكتاب'),
}


def num(n, lang, w=3):
    s = str(n).zfill(w)
    return s.translate(AR_D) if lang == 'ar' else s


def footer(lang, pg):
    t = T[lang]
    if lang == 'ar':
        return f'<div class="ft"><span>{t["foot"]}</span><span class="n">{num(pg, "ar", 1)}</span></div>'
    return f'<div class="ft"><span>{t["foot"]}</span><span class="n">{pg}</span></div>'


def label(r, lang):
    if lang == 'ar':
        s = f'رقم {num(r["num"], "ar")}'
        if r.get('base') and r['num'] >= 388:
            s += ' · على ' + ' و'.join(f'الوصفة رقم {num(b, "ar")}' for b in r['base'])
        return s
    s = f'N° {r["num"]}'
    if r.get('base') and r['num'] >= 388:
        s += ' · on ' + ' & '.join(f'N° {num(b, "en")}' for b in r['base'])
    return s


def recipe_page(r, lang, pg):
    t = T[lang]; L = lang
    ings = []
    for g in r['groups']:
        gt = g[0] if L == 'en' else g[1]
        items = g[2] if L == 'en' else g[3]
        if gt:
            ings.append(f'<div class="g">{e(gt)}</div>')
        ings.append('<ul>' + ''.join(f'<li>{e(x)}</li>' for x in items) + '</ul>')
    steps = r['method_en'] if L == 'en' else r['method_ar']
    mets = ''.join(f'<li><b>{num(i + 1, L, 2)}</b>{e(s)}</li>' for i, s in enumerate(steps))
    return (f'<section class="page {"ar" if L == "ar" else "en"} rp" data-photo="{r["photo"]}"><div class="box">'
            f'<div class="lab">{e(label(r, L))}</div>'
            f'<div class="ttl">{e(r[L if L == "ar" else "en"])}</div>'
            f'<div class="sub">{e(r["line_" + L])}</div>'
            f'<div class="ph w"></div>'
            f'<div class="cols"><div class="ing"><div class="h">{t["ing"]}</div>{"".join(ings)}</div><div class="vr"></div>'
            f'<div class="met"><div class="h">{t["met"]}</div><ul>{mets}</ul></div></div>'
            f'<div class="note"><div class="h">{t["note"]}</div><p>{e(r["note_" + L])}</p></div>'
            f'</div>{footer(L, pg)}</section>')


def divider(lang):
    t = T[lang]
    return (f'<section class="page dv {"ar" if lang == "ar" else "en"}"><div class="frame"></div>'
            f'<div class="k">{t["part"].upper() if lang == "en" else t["part"]}</div><h1>{t["title"]}</h1>'
            f'<div class="d">{t["line"]}</div><div class="im" style="background-image:url(photos/divider.jpg)"></div></section>')


def ref_title(n, lang):
    if n == 'M08':
        return 'Main Dishes N° 08 Maqluba' if lang == 'en' else 'الأطباق الرئيسية رقم ٠٨ المقلوبة'
    if n in part7_science.BOOK:
        t = part7_science.BOOK[n][0 if lang == 'en' else 1]
    else:
        r = next(x for x in RECIPES if x['num'] == n); t = r['en'] if lang == 'en' else r['ar']
    return f'N° {num(n, "en")} {t}' if lang == 'en' else f'رقم {num(n, "ar")} {t}'


def science_page(sc, i, lang, pg):
    t = T7[lang]; L = lang; n = len(part7_science.SCI)
    grp = part7_science.G[sc['g']][0 if L == 'en' else 1]
    lab = (f'{t["lab"]} · {num(i, "en", 2)} / {n} · {grp}' if L == 'en'
           else f'{t["lab"]} · {num(i, "ar", 2)} / {num(n, "ar", 2)} · {grp}')
    key = sc['key'] if L == 'en' else sc['key'].translate(AR_D).replace('%', '٪').replace('min', 'دقيقة').replace('tsp', 'ملعقة صغيرة')
    key = KEY_AR.get(sc['key'], key) if L == 'ar' else key
    dos = ''.join(f'<li><b>{num(j + 1, L, 2)}</b>{e(d)}</li>' for j, d in enumerate(sc['do_' + L]))
    refs = ' · '.join(e(ref_title(r, L)) for r in sc['refs'])
    return (f'<section class="page {"ar" if L == "ar" else "en"} sci rp" data-photo="{PHOTO7[i - 1]}"><div class="box">'
            f'<div class="lab">{e(lab)}</div>'
            f'<div class="ttl">{e(sc[L])}</div>'
            f'<div class="sub">{e(sc["line_" + L])}</div>'
            f'<div class="ph w"></div>'
            f'<div class="keyp"><div class="kn">{e(key)}</div><div class="kc">{e(sc["key_" + L])}</div></div>'
            f'<div class="cols"><div class="why"><div class="h">{t["why"]}</div><p>{e(sc["why_" + L])}</p></div><div class="vr"></div>'
            f'<div class="met"><div class="h">{t["do"]}</div><ul>{dos}</ul></div></div>'
            f'<div class="note"><div class="h">{t["book"]}</div><p>{refs}</p></div>'
            f'</div>{footer(L, pg)}</section>')


# a photo from the videos for each science page, matched to its subject
PHOTO7 = ['steak', 'img:sweet-potato-steak-bites', 'ringbox', 'ribs', 'shawarma', 'skewers', 'lantern', 'smashed', 'nests',
          'loaded', 'pasta', 'volcano', 'tacos', 'img:falafel-cups-hummus-shawarma', 'rolls', 'ramen',
          'img:crispy-rice-tostadas-seared-tuna', 'img:potato-dill-flatbreads-tuna-egg', 'clam', 'img:chicken-crust-grid-pizza',
          'img:sweet-potato-flatbreads-chicken-pecan', 'hashbrown', 'cubes', 'chickpea', 'honey', 'panchoc', 'salad']
KEY_AR = {'0%': 'صفر', '40 min': '٤٠ دقيقة', '60°C': '٦٠°م', '70°C': '٧٠°م', 'mm': 'ملم', 'Knead': 'اعجن', 'Dry': 'جفّف',
          '¼ tsp': '¼ ملعقة', '175-190°C': '١٧٥–١٩٠°م', '57-77°C': '٥٧–٧٧°م', 'Space': 'مسافة', '10 min': '١٠ دقائق',
          'Oil': 'زيت', 'Lemon last': 'الليمون أخيراً', '+0.17°C': '+٠٫١٧°م', 'Cool': 'برّد', '62°C': '٦٢°م',
          'Low heat': 'نار هادئة', '5%': '٥٪', '27-32°C': '٢٧–٣٢°م', '4°C': '٤°م', 'Hot + cold': 'ساخن + بارد',
          '34°C': '٣٤°م', '36 h': '٣٦ ساعة', '260°C': '٢٦٠°م', 'Air': 'الهواء'}


def divider7(lang):
    t = T7[lang]
    return (f'<section class="page dv {"ar" if lang == "ar" else "en"}"><div class="frame"></div>'
            f'<div class="k">{t["part"].upper() if lang == "en" else t["part"]}</div><h1>{t["title"]}</h1>'
            f'<div class="d">{t["line"]}</div><div class="im" style="background-image:url(photos/divider7.jpg)"></div></section>')


def doc(lang, body):
    return (f'<!doctype html><html lang="{lang}"><head><meta charset="utf-8"><style>{CSS}</style></head>'
            f'<body>{body}</body></html>')


def overlay(lang, closing_pg):
    # page 1: the contents page's new lines; page 2: the closing page's new number over a patch of the page colour
    if lang == 'en':
        hd = '<div class="ov hd" style="left:50.64pt;top:391.6pt">Part Six — From the Kitchen Films</div>'
        it = ('<div class="ov it" style="left:50.64pt;top:407.4pt"><i>—</i> Recipes 362–387 · new dishes from the videos</div>'
              '<div class="ov it" style="left:50.64pt;top:424.4pt"><i>—</i> Recipes 388–395 · the shapes, on recipes in this book</div>')
        p2 = ('<div class="patch" style="left:395pt;top:613pt;width:30pt;height:13pt"></div>'
              f'<div class="ov pn" style="right:44.64pt;top:616.4pt">{closing_pg}</div>')
        cls = 'en'
    else:
        hd = '<div class="ov hd" style="right:44.3pt;top:430pt">الجزء السادس — من مطبخ الفيديوهات</div>'
        it = ('<div class="ov it" style="right:44.3pt;top:448pt"><i>—</i> الوصفات ٣٦٢–٣٨٧ · أطباق جديدة من الفيديوهات</div>'
              '<div class="ov it" style="right:44.3pt;top:466.8pt"><i>—</i> الوصفات ٣٨٨–٣٩٥ · الأشكال، على وصفات في هذا الكتاب</div>')
        p2 = ('<div class="patch" style="left:43pt;top:612pt;width:30pt;height:12pt"></div>'
              f'<div class="ov pn" style="left:45pt;top:614.6pt">{num(closing_pg, "ar", 1)}</div>')
        cls = 'ar'
    if lang == 'en':
        hd += '<div class="ov hd" style="left:50.64pt;top:451.6pt">Part Seven — The Science of the Kitchen</div>'
        it += '<div class="ov it" style="left:50.64pt;top:467.4pt"><i>—</i> 27 pages · why recipes work, and the myths that ruin them</div>'
        p3 = ('<div class="patch" style="left:180pt;top:493pt;width:108pt;height:28pt;background:#0B0A0B"></div>'
              '<div class="cov en" style="top:497.71pt">395 Recipes</div>')
    else:
        hd += '<div class="ov hd" style="right:44.3pt;top:500.5pt">الجزء السابع — علم المطبخ</div>'
        it += '<div class="ov it" style="right:44.3pt;top:518.5pt"><i>—</i> ٢٧ صفحة · لماذا تنجح الوصفات، والخرافات التي تُفسدها</div>'
        p3 = ('<div class="patch" style="left:190pt;top:467pt;width:88pt;height:37pt;background:#0A0A0B"></div>'
              '<div class="cov ar" style="top:471.75pt">٣٩٥ وصفة</div>')
    return doc(lang, f'<section class="page clear {cls}">{hd}{it}</section><section class="page clear {cls}">{p2}</section>'
                     f'<section class="page clear {cls}">{p3}</section>')


if __name__ == '__main__':
    out = {}
    for lang in ('en', 'ar'):
        pg = FIRST[lang]
        body = [divider(lang)]
        for r in RECIPES:
            pg += 1
            body.append(recipe_page(r, lang, pg))
        pg += 1; d7 = pg
        body.append(divider7(lang))
        for i, sc in enumerate(part7_science.SCI, 1):
            pg += 1
            body.append(science_page(sc, i, lang, pg))
        open(os.path.join(HERE, f'{lang}.html'), 'w').write(doc(lang, ''.join(body)))
        open(os.path.join(HERE, f'over_{lang}.html'), 'w').write(overlay(lang, pg + 1))
        out[lang] = dict(divider=FIRST[lang], divider7=d7, last=pg, closing=pg + 1, pages=len(body))
    json.dump(out, open(os.path.join(HERE, 'pages.json'), 'w'))
    print(out)
