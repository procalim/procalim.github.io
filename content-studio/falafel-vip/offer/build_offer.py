# The storefront offer images for Falafel VIP, Arabic and English: python3 build_offer.py && node render.mjs
# The owner, 19 Dec 2026: «ابني الكتاب وجهز لي العرض عشان نحطه بالواجهة قبل الفيديو»; on 18 Dec: «نحط انه الكتاب بدل مطبخ
# محترف في جيبك نحط كتاب PDF 395 وصفة مع VIP فلافل المختص بالهيلثي»; «نكتب ملف تسويقي احصل على 30 وصفة فلافل صحية VIP»
# (28 since 19 Dec). Outputs: a 1600x900 banner, a 1080x1080 square and the Falafel VIP cover, in each language.
import os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
sys.path.insert(0, os.path.join(ROOT, 'pdf'))
from build import FACES  # noqa: E402

COVER = {lang: 'file://' + os.path.join(HERE, f'falafel-vip-cover-{lang}.jpg') for lang in ('ar', 'en')}
CODEX = 'file://' + os.path.join(HERE, 'codex-book.jpg')
FOOD = 'file://' + os.path.join(ROOT, 'pdf', 'book-img', 'shrimp-falafel-boats.jpg')
AR_D = str.maketrans('0123456789', '٠١٢٣٤٥٦٧٨٩')

COPY = dict(
    ar=dict(dir='rtl', badge='جديد · هدية مع الكتاب', h1='احصل على ٢٨ وصفة فلافل صحية <b>VIP</b>',
            sub='كتاب PDF بـ٣٩٥ وصفة حلال، ومعه كتاب Falafel VIP هدية.',
            pts=['كلها بالفرن، ولا وصفة مقلية', 'كل حصة ٦٠٠ سعرة أو أقل، و٢٥ غ بروتين أو أكتر', 'عربي وإنجليزي · PDF · تحميل فوري'],
            price='١٤٫٩٩ دولار للكتابين', gift='هدية', pdf='PDF'),
    en=dict(dir='ltr', badge='New · free with the book', h1='Get 28 healthy falafel recipes, <b>VIP</b>',
            sub='A 395-recipe halal PDF cookbook, with Falafel VIP free inside.',
            pts=['All baked, not one recipe fried', '600 kcal or less and 25 g protein or more per serving', 'Arabic and English · PDF · instant download'],
            price='$14.99 for both books', gift='FREE', pdf='PDF'),
)

CSS = FACES + """
*{box-sizing:border-box;margin:0;padding:0}
body{background:#0B0B0D;color:#F7F3EA;font-family:Tajawal,Inter,sans-serif;overflow:hidden}
.stage{position:relative;overflow:hidden;background:radial-gradient(120% 90% at 30% 50%,#1b1d17 0%,#0B0B0D 62%)}
.food{position:absolute;inset:0;background-size:cover;background-position:center;opacity:.16;filter:blur(2px) saturate(1.1)}
.veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,11,13,.2),rgba(11,11,13,.85))}
.rtl .veil{background:linear-gradient(270deg,rgba(11,11,13,.2),rgba(11,11,13,.85))}
.books{position:absolute;perspective:1600px}
.bk{position:absolute;box-shadow:0 30px 60px rgba(0,0,0,.6),0 0 0 1px rgba(198,160,51,.35);background-size:cover;background-position:center;border-radius:3px}
.bk.codex{transform:rotateY(18deg) rotateZ(-2deg)}
.bk.vip{transform:rotateY(-14deg) rotateZ(2deg)}
.plus{position:absolute;font:600 56px Inter;color:#C6A033}
.ribbon{position:absolute;background:#C6A033;color:#0B0B0D;font:800 26px Tajawal,Inter;padding:8px 22px;border-radius:30px;box-shadow:0 8px 20px rgba(0,0,0,.4);letter-spacing:.02em}
.txt{position:absolute}
.badge{display:inline-block;border:1px solid #C6A033;color:#C6A033;border-radius:30px;padding:7px 18px;font:600 22px Tajawal,Inter}
h1{font:700 64px/1.18 Tajawal,Inter;margin-top:22px}
h1 b{color:#C6A033;font-family:Playfair,serif;font-weight:600}
.sub{font:400 27px/1.5 Tajawal,Inter;color:#E8E0CF;margin-top:16px}
ul{list-style:none;margin-top:22px}
li{font:500 24px/1.5 Tajawal,Inter;margin:8px 0;display:flex;gap:12px;align-items:flex-start}
li::before{content:'';flex:none;width:12px;height:12px;border-radius:50%;background:#3B6A33;box-shadow:0 0 0 3px rgba(59,106,51,.35);margin-top:12px}
.price{margin-top:26px;display:flex;gap:16px;align-items:center}
.price b{font:700 36px Inter,Tajawal;color:#F7F3EA}
.pdf{background:#F7F3EA;color:#0B0B0D;font:800 20px Inter;padding:6px 14px;border-radius:6px;letter-spacing:.08em}
.site{position:absolute;bottom:26px;font:500 16px Inter;letter-spacing:.3em;color:#C6A033;text-transform:uppercase}
"""


def page(lang, w, h, kind):
    c = COPY[lang]
    rtl = lang == 'ar'
    pts = ''.join(f'<li>{p}</li>' for p in c['pts'])
    if kind == 'banner':
        bw, bh = 300, 420
        books_side = 'left:70px' if rtl else 'right:70px'
        txt_side = 'right:80px' if rtl else 'left:80px'
        books = f'''<div class="books" style="{books_side};top:0;width:720px;height:{h}px">
<div class="bk codex" style="width:{bw}px;height:{bh}px;left:40px;top:262px;background-image:url('{CODEX}')"></div>
<div class="plus" style="left:338px;top:437px">+</div>
<div class="bk vip" style="width:{bw+20}px;height:{bh+28}px;left:385px;top:232px;background-image:url('{COVER[lang]}')"></div>
<div class="ribbon" style="left:{'565' if rtl else '560'}px;top:202px">{c['gift']}</div></div>'''
        txt = f'''<div class="txt" dir="{c['dir']}" style="{txt_side};top:225px;width:720px">
<span class="badge">{c['badge']}</span><h1>{c['h1']}</h1><p class="sub">{c['sub']}</p><ul>{pts}</ul>
<div class="price"><b>{c['price']}</b><span class="pdf">{c['pdf']}</span></div></div>'''
        site = f'<div class="site" style="{txt_side}">ediblecodex.com</div>'
    else:  # square
        bw, bh = 250, 350
        books = f'''<div class="books" style="left:0;right:0;top:0;height:470px">
<div class="bk codex" style="width:{bw}px;height:{bh}px;left:255px;top:95px;background-image:url('{CODEX}')"></div>
<div class="plus" style="left:520px;top:230px">+</div>
<div class="bk vip" style="width:{bw+16}px;height:{bh+22}px;left:565px;top:80px;background-image:url('{COVER[lang]}')"></div>
<div class="ribbon" style="left:720px;top:55px">{c['gift']}</div></div>'''
        txt = f'''<div class="txt" dir="{c['dir']}" style="left:80px;right:80px;top:515px;text-align:center">
<h1 style="font-size:54px;margin-top:0">{c['h1']}</h1><p class="sub" style="font-size:25px">{c['sub']}</p>
<ul style="display:inline-block;text-align:start">{pts}</ul>
<div class="price" style="justify-content:center"><b>{c['price']}</b><span class="pdf">{c['pdf']}</span></div></div>'''
        site = '<div class="site" style="left:0;right:0;text-align:center">ediblecodex.com</div>'
    cls = 'rtl' if rtl else 'ltr'
    return (f'<!doctype html><html><head><meta charset="utf-8"><style>{CSS}</style></head><body>'
            f'<div class="stage {cls}" style="width:{w}px;height:{h}px"><div class="food" style="background-image:url(\'{FOOD}\')"></div>'
            f'<div class="veil"></div>{books}{txt}{site}</div></body></html>')


if __name__ == '__main__':
    for lang in ('ar', 'en'):
        for kind, (w, h) in (('banner', (1600, 900)), ('square', (1080, 1080))):
            open(os.path.join(HERE, f'_{kind}-{lang}.html'), 'w').write(page(lang, w, h, kind))
    print('ok')
