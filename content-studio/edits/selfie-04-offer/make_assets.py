# Selfie 04, the English subtitles (the owner, 25 Dec: «حط الترانزليت ... زي بوب انيميشنز وحركات وصور ... ستوري سفاح»).
# Builds every overlay as a PNG (captions, book covers, dish polaroids, stickers), the SFX track and timeline.json.
# render.py (run where the Genjutsu video is) only moves these PNGs, so it needs no fonts.
# No numbers on the covers (the owner: «الأرقام حاول أنك تشيلها»): the recipe counts and the old "bonus book" line are painted out.
# Usage: python3 make_assets.py  (writes ./assets/)
import json, math, os, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
CS = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(HERE, 'assets'); os.makedirs(OUT, exist_ok=True)
INTER = '/usr/share/fonts/opentype/inter/Inter-%s.otf'
TAJ = os.path.join(CS, 'node_modules/@fontsource/tajawal/files/tajawal-arabic-900-normal.woff')
GOLD, RED, WHITE, BLACK = (255, 200, 61), (255, 59, 48), (255, 255, 255), (0, 0, 0)
FPS = 24

def font(w, size): return ImageFont.truetype(INTER % w, size)

def shadowed(img, blur=14, off=(0, 10), alpha=0.55, pad=40):
    W, H = img.size
    c = Image.new('RGBA', (W + 2 * pad, H + 2 * pad), (0, 0, 0, 0))
    a = img.getchannel('A').point(lambda v: int(v * alpha))
    sh = Image.new('RGBA', img.size, (0, 0, 0, 255)); sh.putalpha(a)
    c.alpha_composite(sh, (pad + off[0], pad + off[1]))
    c = c.filter(ImageFilter.GaussianBlur(blur))
    c.alpha_composite(img, (pad, pad))
    return c

def rounded(img, r):
    m = Image.new('L', img.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, *img.size), r, fill=255)
    img = img.convert('RGBA'); img.putalpha(m); return img

# ---------- captions ----------
# (start s, end s, words, {word index: colour}); timings from large-v3 word stamps on the Genjutsu result
CAPS = [
    (0.00, 0.98, "DON'T BUY", {0: RED}),
    (0.98, 1.42, "MY BOOKS.", {1: GOLD}),
    (1.42, 1.84, "SERIOUSLY.", {0: GOLD}),
    (1.84, 2.64, "BECAUSE YOU'LL COOK", {2: GOLD}),
    (2.64, 3.58, "TWO RECIPES", {0: GOLD}),
    (3.58, 4.18, "AND YOUR FAMILY", {2: GOLD}),
    (4.18, 4.98, "WILL ASK FOR A THIRD", {4: GOLD}),
    (4.98, 6.04, "AND YOU'LL NEVER ASK", {2: RED}),
    (6.04, 6.82, "\u201cWHAT DO WE COOK", {3: GOLD}),
    (6.82, 7.28, "TODAY?\u201d", {0: GOLD}),
    (7.28, 8.04, "A BOOK", {1: GOLD}),
    (8.04, 8.76, "FULL OF", {}),
    (8.76, 9.78, "HALAL RECIPES", {0: GOLD}),
    (9.78, 10.26, "AND A BOOK OF", {}),
    (10.26, 11.24, "OVEN-BAKED FALAFEL", {1: GOLD}),
    (11.24, 12.04, "IN SHAPES", {1: GOLD}),
    (12.04, 12.72, "NOBODY HAS MADE", {0: GOLD}),
    (12.72, 13.14, "ARABIC", {0: GOLD}),
    (13.14, 13.80, "& ENGLISH", {1: GOLD}),
    (13.80, 14.32, "AND THE OFFER", {2: GOLD}),
    (14.32, 14.78, "ON BOTH BOOKS", {1: GOLD}),
    (14.78, 15.24, "ONLY UNTIL", {0: GOLD}),
    (15.24, 16.10, "THE LAST DAY OF THE YEAR", {1: GOLD, 2: GOLD}),
    (16.10, 17.44, "AND DON'T OPEN", {1: RED}),
    (17.44, 17.90, "THE LINK", {1: GOLD}),
    (17.90, 99.0, "IN MY BIO.", {2: GOLD}),
]

def caption_png(text, colours, maxw=880):
    words = text.split()
    for size in range(108, 60, -4):
        f = font('Black', size); sp = f.getlength(' ')
        wl = [f.getlength(w) for w in words]
        if sum(wl) + sp * (len(words) - 1) <= maxw:
            lines = [list(range(len(words)))]; break
        best = None
        for k in range(1, len(words)):
            a = sum(wl[:k]) + sp * (k - 1); b = sum(wl[k:]) + sp * (len(words) - k - 1)
            if max(a, b) <= maxw and (best is None or max(a, b) < best[0]): best = (max(a, b), k)
        if best and size <= 96:
            lines = [list(range(best[1])), list(range(best[1], len(words)))]; break
    lh = int(size * 1.08); stroke = max(8, size // 10)
    W = maxw + 2 * stroke + 40; H = lh * len(lines) + 2 * stroke + 30
    img = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(img)
    for li, idx in enumerate(lines):
        lw = sum(wl[i] for i in idx) + sp * (len(idx) - 1); x = (W - lw) / 2; y = stroke + 10 + li * lh
        for i in idx:
            d.text((x, y), words[i], font=f, fill=colours.get(i, WHITE), stroke_width=stroke, stroke_fill=BLACK)
            x += wl[i] + sp
    return shadowed(img.crop(img.getbbox()), blur=10, off=(0, 8), alpha=0.6, pad=30)

# ---------- covers ----------
def paint_rows(a, y0, y1):
    top, bot = a[y0 - 1].astype(float), a[y1 + 1].astype(float)
    for y in range(y0, y1 + 1):
        t = (y - y0 + 1) / (y1 - y0 + 2); a[y] = (top * (1 - t) + bot * t).astype(np.uint8)

def book(img, w):
    img = img.resize((w, round(img.height * w / img.width)), Image.LANCZOS).convert('RGBA')
    d = ImageDraw.Draw(img, 'RGBA')
    for i in range(14):  # spine light on the left edge
        d.line((i, 0, i, img.height), fill=(255, 255, 255, int(70 * (1 - i / 14) ** 2)))
    d.line((15, 0, 15, img.height), fill=(0, 0, 0, 90), width=2)
    return shadowed(rounded(img, 8), blur=16, off=(6, 14), alpha=0.6)

a = np.array(Image.open(os.path.join(CS, 'falafel-vip/offer/codex-book.jpg')).convert('RGB'))
paint_rows(a, 886, 930)                                    # "395 Recipes"
book(Image.fromarray(a), 330).save(f'{OUT}/cover_codex.png')
a = np.array(Image.open(os.path.join(CS, 'falafel-vip/story/src-vip-cover.jpg')).convert('RGB'))
paint_rows(a, 112, 143); paint_rows(a, 420, 467)            # "THE EDIBLE CODEX · BONUS BOOK", the Arabic line with ٢٨
book(Image.fromarray(a), 330).save(f'{OUT}/cover_vip.png')

# ---------- dish polaroids ----------
def polaroid(name, label, w=300):
    src = Image.open(os.path.join(CS, 'falafel-vip/images', name)).convert('RGB')
    s = min(src.width, src.height) - 160; x0 = (src.width - s) // 2; y0 = src.height - s - 40
    ph = src.crop((x0, y0, x0 + s, y0 + s)).resize((w, w), Image.LANCZOS)
    b, bb = 16, 70
    card = Image.new('RGBA', (w + 2 * b, w + b + bb), (250, 248, 242, 255)); card.paste(ph, (b, b))
    f = font('ExtraBold', 30); d = ImageDraw.Draw(card)
    d.text(((card.width - f.getlength(label)) / 2, w + b + 16), label, font=f, fill=(35, 35, 35))
    return shadowed(rounded(card, 6), blur=16, off=(5, 14), alpha=0.55)

for key, (fn, lab) in {'boats': ('shrimp-falafel-boats.jpg', 'Falafel Boats'),
                       'nests': ('falafel-nests-eggs-spinach.jpg', 'Falafel Nests'),
                       'tarts': ('falafel-tarts-shish-tawook.jpg', 'Falafel Tarts'),
                       'waffle': ('falafel-waffle-steak-egg.jpg', 'Falafel Waffle'),
                       'giant': ('giant-stuffed-falafel-shawarma.jpg', 'Stuffed Falafel Cake'),
                       'scotch': ('falafel-scotch-eggs.jpg', 'Falafel Scotch Eggs')}.items():
    polaroid(fn, lab).save(f'{OUT}/pol_{key}.png')

# ---------- stickers ----------
def no_sign(d=300, wdt=26):
    im = Image.new('RGBA', (d, d), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.ellipse((wdt // 2, wdt // 2, d - wdt // 2, d - wdt // 2), outline=RED + (235,), width=wdt)
    r = d / 2 - wdt; c = d / 2; k = r * math.cos(math.radians(45))
    g.line((c - k, c - k, c + k, c + k), fill=RED + (235,), width=wdt)
    return shadowed(im, blur=8, off=(0, 6), alpha=0.5)
no_sign().save(f'{OUT}/st_no.png')

def seal(d=220):
    im = Image.new('RGBA', (d, d), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.ellipse((0, 0, d, d), fill=GOLD + (255,)); g.ellipse((12, 12, d - 12, d - 12), fill=(18, 18, 18, 255))
    g.ellipse((20, 20, d - 20, d - 20), outline=GOLD + (255,), width=3)
    f = font('Black', 40); t = 'HALAL'; g.text(((d - f.getlength(t)) / 2, d / 2 + 4), t, font=f, fill=GOLD)
    c = d / 2; g.line((c - 24, c - 22, c - 7, c - 6, c + 26, c - 40), fill=WHITE, width=10, joint='curve')
    return shadowed(im, blur=10, off=(0, 8), alpha=0.6)
seal().save(f'{OUT}/st_halal.png')

def pill(text, fill, fg, fnt, pad=(34, 18), border=None, r=None):
    tw = fnt.getlength(text); bb = fnt.getbbox(text); th = bb[3] - bb[1]
    W, H = int(tw + 2 * pad[0]), int(th + 2 * pad[1] + 8)
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.rounded_rectangle((0, 0, W - 1, H - 1), r or H // 2, fill=fill, outline=border, width=5 if border else 0)
    g.text(((W - tw) / 2, (H - th) / 2 - bb[1]), text, font=fnt, fill=fg)
    return im
shadowed(pill('BAKED, NOT FRIED', (255, 122, 26, 255), BLACK, font('Black', 38)), blur=10, off=(0, 8)).save(f'{OUT}/st_baked.png')
shadowed(pill('\u0639\u0631\u0628\u064a', (14, 14, 14, 255), GOLD, ImageFont.truetype(TAJ, 74, layout_engine=ImageFont.Layout.RAQM), pad=(48, 16), border=GOLD), blur=10, off=(0, 8)).save(f'{OUT}/st_ar.png')
shadowed(pill('ENGLISH', (14, 14, 14, 255), WHITE, font('Black', 60), pad=(44, 22), border=GOLD), blur=10, off=(0, 8)).save(f'{OUT}/st_en.png')

def bubble():
    W, H, tail = 560, 190, 50
    im = Image.new('RGBA', (W, H + tail), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.rounded_rectangle((0, 0, W, H), 46, fill=WHITE); g.polygon([(70, H - 4), (150, H - 4), (60, H + tail)], fill=WHITE)
    f = font('Black', 54)
    for i, t in enumerate(['What do we', 'cook today?']):
        g.text(((W - f.getlength(t)) / 2, 26 + i * 70), t, font=f, fill=(20, 20, 20))
    return shadowed(im, blur=12, off=(0, 10), alpha=0.5)
bubble().save(f'{OUT}/st_bubble.png')

def strike():  # same canvas as the bubble so they share a centre
    b = Image.open(f'{OUT}/st_bubble.png'); im = Image.new('RGBA', b.size, (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    p = 40; g.line((p + 40, p + 150, p + 520, p + 40), fill=RED + (255,), width=22)
    return im
strike().save(f'{OUT}/st_strike.png')

def calendar(W=270, H=300):
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(im)
    g.rounded_rectangle((0, 14, W, H), 30, fill=WHITE); g.rounded_rectangle((0, 14, W, 104), 30, fill=RED)
    g.rectangle((0, 74, W, 104), fill=RED)
    for x in (70, W - 70): g.rounded_rectangle((x - 10, 0, x + 10, 44), 8, fill=(40, 40, 40))
    f = font('Black', 56); g.text(((W - f.getlength('DEC')) / 2, 26), 'DEC', font=f, fill=WHITE)
    f = font('Black', 150); bb = f.getbbox('31'); g.text(((W - (bb[2] - bb[0])) / 2 - bb[0], 116 - bb[1] + 18), '31', font=f, fill=(20, 20, 20))
    return shadowed(im, blur=14, off=(0, 12), alpha=0.6)
calendar().save(f'{OUT}/st_calendar.png')

def link_pill():
    f = font('Black', 62); t = 'LINK IN BIO'; tw = f.getlength(t); W, H = int(tw + 200), 150
    im = Image.new('RGBA', (W + 80, H + 80), (0, 0, 0, 0))
    glow = Image.new('RGBA', im.size, (0, 0, 0, 0)); ImageDraw.Draw(glow).rounded_rectangle((30, 30, W + 50, H + 50), H // 2, fill=GOLD + (200,))
    im.alpha_composite(glow.filter(ImageFilter.GaussianBlur(18)))
    g = ImageDraw.Draw(im); x0, y0 = 40, 40
    g.rounded_rectangle((x0, y0, x0 + W, y0 + H), H // 2, fill=WHITE)
    cx, cy = x0 + 82, y0 + H / 2  # chain: two rounded links at 45 degrees
    link = Image.new('RGBA', (120, 120), (0, 0, 0, 0)); lg = ImageDraw.Draw(link)
    lg.rounded_rectangle((8, 38, 70, 82), 22, outline=BLACK, width=11); lg.rounded_rectangle((50, 38, 112, 82), 22, outline=BLACK, width=11)
    link = link.rotate(45, resample=Image.BICUBIC); im.alpha_composite(link, (int(cx - 60), int(cy - 60)))
    bb = f.getbbox(t); g.text((x0 + 150, cy - (bb[3] - bb[1]) / 2 - bb[1]), t, font=f, fill=BLACK)
    return im
link_pill().save(f'{OUT}/st_link.png')

ring = Image.new('RGBA', (220, 220), (0, 0, 0, 0)); ImageDraw.Draw(ring).ellipse((8, 8, 212, 212), outline=WHITE + (255,), width=12)
ring.save(f'{OUT}/st_ring.png')

caps = []
for i, (t0, t1, text, col) in enumerate(CAPS):
    caption_png(text, col).save(f'{OUT}/cap_{i:02d}.png'); caps.append({'png': f'cap_{i:02d}.png', 't0': t0, 't1': t1})

# ---------- the sticker timeline (canvas 1080x1920; the face spans x 140-820, eyes at y about 790, mouth 1125) ----------
L, R, C = (230, 500), (850, 500), (540, 400)
def ev(png, xy, rot, t0, t1, inn='pop', **k): return dict(png=png, x=xy[0], y=xy[1], rot=rot, t0=t0, t1=t1, inn=inn, **k)
ST = [
    ev('cover_codex.png', L, -8, 0.98, 1.84), ev('cover_vip.png', R, 8, 1.06, 1.84),
    ev('st_no.png', L, 0, 1.20, 1.84, 'stamp', sfx='thump'), ev('st_no.png', R, 0, 1.30, 1.84, 'stamp', sfx='thump'),
    ev('pol_boats.png', L, -7, 2.64, 4.98), ev('pol_nests.png', R, 7, 2.84, 4.98),
    ev('pol_tarts.png', C, -3, 4.18, 4.98, scale=0.85),
    ev('st_bubble.png', (430, 480), -4, 6.04, 7.28), ev('st_strike.png', (430, 480), -4, 6.50, 7.28, 'wipe', sfx='thump'),
    ev('cover_codex.png', L, -8, 7.28, 11.24), ev('st_halal.png', (150, 700), -12, 8.76, 11.24, 'stamp', sfx='thump'),
    ev('cover_vip.png', R, 8, 9.78, 11.24), ev('st_baked.png', (850, 740), 5, 10.30, 11.24, 'stamp', sfx='thump'),
    ev('pol_waffle.png', L, -7, 11.24, 12.72), ev('pol_giant.png', R, 7, 11.45, 12.72),
    ev('pol_scotch.png', C, 3, 11.70, 12.72, scale=0.85),
    ev('st_ar.png', (250, 520), -5, 12.72, 13.80), ev('st_en.png', (830, 520), 5, 13.14, 13.80),
    ev('cover_codex.png', L, -8, 13.80, 16.10), ev('cover_vip.png', R, 8, 13.95, 16.10),
    ev('st_calendar.png', (540, 420), 4, 14.78, 16.10, shake=15.24),
    ev('st_link.png', (540, 440), -2, 17.44, 99.0, pulse=17.90, sfx='ding'),
    ev('st_ring.png', (790, 440), 0, 18.30, 18.80, 'ripple', sfx='none'), ev('st_ring.png', (790, 440), 0, 19.20, 19.70, 'ripple', sfx='none'),
]
# zoom punches on the picture (start s, zoom); anchored on his face
ZOOM = [(0.0, 1.0), (1.42, 1.10), (1.84, 1.0), (4.98, 1.07), (7.28, 1.0), (11.24, 1.06), (13.80, 1.0), (16.10, 1.08), (17.44, 1.0)]
json.dump({'fps': FPS, 'w': 1080, 'h': 1920, 'cap_xy': [540, 1480], 'zoom_anchor': [0.45, 0.44], 'zoom': ZOOM,
           'caps': caps, 'stickers': ST}, open(f'{OUT}/timeline.json', 'w'), indent=1)

# ---------- SFX track (48 kHz stereo, 20.1 s): a pop per sticker, a thump per stamp, a whoosh per exit, a ding on the link ----------
SR = 48000; N = int(20.1 * SR); trk = np.zeros(N)
rng = np.random.default_rng(7)
def put(sig, t):
    i = int(t * SR); n = min(len(sig), N - i)
    if n > 0: trk[i:i + n] += sig[:n]
def env(n, k): return np.exp(-np.arange(n) / (k * SR))
def pop(f0=900, f1=260, dur=0.07, amp=0.16):
    n = int(dur * SR); ph = 2 * np.pi * np.cumsum(np.geomspace(f0, f1, n)) / SR
    return amp * np.sin(ph) * env(n, 0.018)
def thump(amp=0.26):
    n = int(0.16 * SR); ph = 2 * np.pi * np.cumsum(np.geomspace(160, 55, n)) / SR
    click = np.zeros(n); click[:240] = rng.standard_normal(240) * env(240, 0.001) * 0.5
    return amp * (np.sin(ph) * env(n, 0.05) + click)
def whoosh(amp=0.07, dur=0.22):
    n = int(dur * SR); x = rng.standard_normal(n); y = np.zeros(n); a = 0.0
    for i in range(n):  # one-pole low-pass sweeping open then closed
        c = 0.05 + 0.35 * math.sin(math.pi * i / n); a += c * (x[i] - a); y[i] = a
    return amp * y * np.sin(np.pi * np.arange(n) / n) / (np.abs(y).max() + 1e-9)
def ding(amp=0.12):
    n = int(0.6 * SR); t = np.arange(n) / SR
    return amp * (np.sin(2 * np.pi * 1318.5 * t) + 0.6 * np.sin(2 * np.pi * 1975.5 * t)) * env(n, 0.16)
outs = set()
for e in ST:
    s = e.get('sfx', 'pop')
    if s == 'pop': put(pop(f0=rng.uniform(820, 1000)), e['t0'])
    elif s == 'thump': put(thump(), e['t0'])
    elif s == 'ding': put(pop(), e['t0']); put(ding(), e['t0'] + 0.05)
    if e['t1'] < 20 and e['inn'] != 'ripple': outs.add(round(e['t1'], 2))
for t in sorted(outs): put(whoosh(), t - 0.04)
st = (np.clip(np.stack([trk, trk], 1), -1, 1) * 32767).astype(np.int16)
w = wave.open(f'{OUT}/sfx.wav', 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(st.tobytes()); w.close()
print('assets:', len(os.listdir(OUT)))
