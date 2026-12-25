# Falafel VIP: 30 healthy baked falafel recipes, the data for the PDF, the image prompts and the 30 reels.
# The owner, 18 Dec 2026: «بدنا الفلافل تكون هيلثي زي الفكرة الفيديوهين ... قوارب صحية بالشرمب وهكذا ... بدنا نعمل الكتاب
# قبل ما تعمل الفكرة ... جهزهم بملف PDF مع الريسيبيز دقيق جدا ... وكل وصفة بتعطيني البرومتس تاعها»; the 30 ideas approved:
# «امور تمام. الافكار بتخوص ... طبق الفكرة، اكتب لي جميع الريسيبيات وحط لي اياهم ملف PDF واعطيني البرومتس».
# Evidence (Instagram API, 18 Dec): Chicken Shawarma-Stuffed Falafel 374,973 views, 11,004 shares, 8,217 saves;
# Falafel Tenderloin Cups 214,033 views, 7,588 shares, 6,433 saves; the other reels of those weeks at most 26,308 views.
#
# The idea system: falafel (the identity food) + a new shape + a famous lean protein dish + something fresh.
# Health rule per serving: baked or air-fried, never fried; 600 kcal or less; 25 g protein or more; light cheese only.
# Order: never the same protein or the same shape twice in a row.
# Recipe standard (from the chef-assistant skill, lyndonkl/claude on GitHub): grams for everything, oven temperature
# conventional and fan, thickness and size of every shape, a texture contrast in every dish (crisp shell, creamy sauce),
# the safe internal temperature for every protein (FoodSafety.gov: poultry 74°C, minced meat 71°C, fish and shrimp 63°C,
# whole beef 63°C with a 3-minute rest, egg dishes 71°C).
# Nutrition is calculated from the gram amounts with USDA values per 100 g (NUT below); it is an estimate, not a lab test.
# The recipes are new: the owner tests them in his kitchen before the book goes to buyers. Halal: halal meat and chicken,
# halal-certified cheese (no animal rennet unless certified), no alcohol in any ingredient.

# kcal, protein, fat, carbohydrate, fibre per 100 g (USDA FoodData Central, rounded)
NUT = dict(
    chickpea_dry=(378, 20.5, 6.0, 63.0, 12.2), parsley=(36, 3.0, 0.8, 6.3, 3.3), coriander=(23, 2.1, 0.5, 3.7, 2.8),
    onion=(40, 1.1, 0.1, 9.3, 1.7), garlic=(149, 6.4, 0.5, 33.1, 2.1), tahini=(595, 17.0, 53.8, 21.2, 9.3),
    egg_white=(52, 10.9, 0.2, 0.7, 0), chickpea_flour=(387, 22.4, 6.7, 57.8, 10.8), spice=(330, 14, 15, 45, 25),
    salt=(0, 0, 0, 0, 0), water=(0, 0, 0, 0, 0), baking_powder=(53, 0, 0, 28, 0.2), sesame=(573, 17.7, 49.7, 23.5, 11.8),
    olive_oil=(884, 0, 100, 0, 0), shrimp=(85, 20.1, 0.5, 0, 0), chicken=(120, 22.5, 2.6, 0, 0),
    beef5=(137, 21.4, 5.0, 0, 0), steak=(150, 21.0, 7.0, 0, 0), salmon=(208, 20.4, 13.4, 0, 0),
    white_fish=(82, 17.8, 0.7, 0, 0), tuna_fresh=(109, 24.4, 0.5, 0, 0), tuna_can=(116, 25.5, 0.8, 0, 0),
    egg=(143, 12.6, 9.5, 0.7, 0), yogurt0=(59, 10.2, 0.4, 3.6, 0), mozz_light=(254, 24.3, 15.9, 2.8, 0),
    feta=(264, 14.2, 21.3, 4.1, 0), parmesan=(392, 35.8, 25.8, 3.2, 0), cottage=(72, 12.4, 1.0, 2.7, 0),
    avocado=(160, 2.0, 14.7, 8.5, 6.7), tomato=(18, 0.9, 0.2, 3.9, 1.2), cucumber=(15, 0.7, 0.1, 3.6, 0.5),
    lettuce=(17, 1.2, 0.3, 3.3, 2.1), rocket=(25, 2.6, 0.7, 3.7, 1.6), cabbage=(31, 1.4, 0.2, 7.4, 2.1),
    carrot=(41, 0.9, 0.2, 9.6, 2.8), pepper=(31, 1.0, 0.3, 6.0, 2.1), zucchini=(17, 1.2, 0.3, 3.1, 1.0),
    spinach=(23, 2.9, 0.4, 3.6, 2.2), mushroom=(22, 3.1, 0.3, 3.3, 1.0), lemon=(22, 0.4, 0.2, 6.9, 0.3),
    pomegranate=(83, 1.7, 1.2, 18.7, 4.0), pom_molasses=(300, 0, 0, 75, 0), mango=(60, 0.8, 0.4, 15.0, 1.6),
    corn=(86, 3.3, 1.4, 19.0, 2.0), celery=(16, 0.7, 0.2, 3.0, 1.6), radish=(16, 0.7, 0.1, 3.4, 1.6),
    mint=(70, 3.8, 0.9, 14.9, 8.0), dill=(43, 3.5, 1.1, 7.0, 2.1), chilli=(40, 1.9, 0.4, 8.8, 1.5),
    olives=(115, 0.8, 10.7, 6.3, 3.2), pine_nuts=(673, 13.7, 68.4, 13.1, 3.7), capers=(23, 2.4, 0.9, 4.9, 3.2),
    edamame=(121, 11.9, 5.2, 8.9, 5.2), black_beans=(132, 8.9, 0.5, 23.7, 8.7), passata=(32, 1.6, 0.3, 7.3, 1.9),
    tomato_paste=(82, 4.3, 0.5, 18.9, 4.1), nori=(35, 5.8, 0.3, 5.1, 0.3), spring_onion=(32, 1.8, 0.2, 7.3, 2.6),
    pickles=(12, 0.3, 0.2, 2.3, 1.0), chilli_paste=(90, 2.0, 1.0, 18.0, 2.0),
    beet=(44, 1.7, 0.2, 10.0, 2.0), almonds=(579, 21.2, 49.9, 21.6, 12.5),
)


def I(key, g, ar, en):
    assert key in NUT, key
    return dict(key=key, g=g, ar=ar, en=en)


BASE_G = 780  # raw mix from one batch, before the sesame and the oil
BASE = dict(
    ar='عجينة الفلافل الأساسية بالفرن', en='The Base: Baked Falafel Mix',
    makes_ar='حوالي 780 غ خلطة: 8 قوارب أو 10 كاسات أو 12 كرة محشية',
    makes_en='About 780 g of mix: 8 boats, 10 cups or 12 stuffed balls',
    ing=[
        I('chickpea_dry', 250, '250 غ حمص حب ناشف (بيصير حوالي 550 غ بعد النقع)', '250 g dried chickpeas (about 550 g after soaking)'),
        I('onion', 80, '80 غ بصل أحمر (نص بصلة وسط)، مقطع أرباع', '80 g red onion (½ medium), quartered'),
        I('garlic', 8, '2 فص ثوم كبار (8 غ)', '2 large garlic cloves (8 g)'),
        I('parsley', 30, '30 غ بقدونس، الورق والعروق الطرية', '30 g parsley, leaves and tender stems'),
        I('coriander', 20, '20 غ كزبرة خضرا، الورق والعروق الطرية', '20 g coriander, leaves and tender stems'),
        I('tahini', 15, '15 غ طحينة (1 ملعقة كبيرة)', '15 g tahini (1 tbsp)'),
        I('egg_white', 33, 'بياض بيضة واحدة (33 غ)', '1 egg white (33 g)'),
        I('chickpea_flour', 30, '30 غ طحين حمص (3 ملاعق كبيرة)', '30 g chickpea flour (3 tbsp)'),
        I('spice', 4, '2 غ كمون مطحون + 2 غ كزبرة ناشفة مطحونة (ملعقة صغيرة من كل وحدة)', '2 g ground cumin + 2 g ground coriander (1 tsp each)'),
        I('salt', 6, '6 غ ملح (ملعقة صغيرة)', '6 g salt (1 tsp)'),
        I('baking_powder', 2, '2 غ بيكنج باودر (نص ملعقة صغيرة)', '2 g baking powder (½ tsp)'),
        I('sesame', 9, '9 غ سمسم (ملعقة كبيرة) للوجه', '9 g sesame seeds (1 tbsp), for the top'),
        I('olive_oil', 14, '14 غ زيت زيتون (ملعقة كبيرة) للدهن أو بالبخاخ', '14 g olive oil (1 tbsp), brushed or sprayed'),
    ],
    steps_ar=[
        'انقع الحمص الناشف بلتر ونص مي باردة 18–24 ساعة بالتلاجة، لحد ما يتضاعف حجمه وتنكسر الحبة بين الأصابع. ممنوع تسلقه وممنوع المعلّب: الحمص المسلوق بيخلّي الفلافل تتفتت بالفرن.',
        'صفّي الحمص، وافرده على فوطة نظيفة 10 دقائق ونشّفه منيح. المي الزايدة هي أكبر سبب لتفتت الفلافل المخبوزة.',
        'بالمحضّرة: الحمص والبصل والثوم، 15–20 ضغطة قصيرة (ثانية كل ضغطة) لحد ما يصير الحمص حبيبات بحجم حبة البرغل. اكشط الجوانب مرة بالنص.',
        'ضيف البقدونس والكزبرة، و8–10 ضغطات كمان لحد ما تصير الخلطة خضرا ومنقّطة، وإذا عصرت حفنة بإيدك بتمسك.',
        'انقل الخلطة لوعاء، وضيف الطحينة وبياض البيض وطحين الحمص والكمون والكزبرة الناشفة والملح والبيكنج باودر. اخلط بإيدك 30 ثانية بس.',
        'غطّي الوعاء وبرّد الخلطة 30 دقيقة بالتلاجة، بتصير أسهل بالتشكيل وبتمسك بالفرن.',
        'اختبار قبل التشكيل: اعمل كرة 30 غ واضغطها بين كفّيك. إذا تشققت، زيد 10 غ طحين حمص وملعقة كبيرة مي. إذا لزقت بالإيد، زيد 10 غ طحين حمص.',
        'الخَبز دايماً بفرن مسخّن على 200° (180° مروحة)، على الرف الوسط، وعلى ورق زبدة. الفلافل جاهزة لما يصير لونها ذهبي غامق، وتطلع صوت قرمشة لما تنقر عليها، ويكون قلبها ناشف ومستوي مش عجيني.',
    ],
    steps_en=[
        'Soak the dried chickpeas in 1.5 litres of cold water for 18-24 hours in the fridge, until doubled in size and they break between two fingers. Never boil them and never use tinned: cooked chickpeas make baked falafel fall apart.',
        'Drain the chickpeas, spread them on a clean towel for 10 minutes and dry them well. Extra water is the main reason baked falafel crumbles.',
        'In the processor: chickpeas, onion and garlic, 15-20 short one-second pulses, until the chickpeas look like coarse bulgur. Scrape down the sides once.',
        'Add the parsley and coriander and pulse 8-10 more times, until the mix is green-flecked and a squeezed handful holds together.',
        'Tip into a bowl and add the tahini, egg white, chickpea flour, cumin, ground coriander, salt and baking powder. Mix by hand for 30 seconds only.',
        'Cover and chill for 30 minutes; the mix shapes more easily and holds in the oven.',
        'Test before shaping: roll a 30 g ball and press it between your palms. If it cracks, add 10 g chickpea flour and 1 tbsp water. If it sticks to your hands, add 10 g chickpea flour.',
        'Always bake in an oven heated to 200°C (180°C fan), on the middle shelf, on baking paper. The falafel is done when it is deep golden, sounds crisp when tapped, and the inside is dry and cooked, not pasty.',
    ],
    store_ar='الخلطة النيّة بتعيش 24 ساعة بالتلاجة. الأشكال النيّة بتتجمّد لشهر على صينية وبعدين بكيس، وبتنخبز من الفريزر مباشرة مع 5 دقائق زيادة.',
    store_en='The raw mix keeps 24 hours in the fridge. Raw shapes freeze for a month (on a tray, then in a bag) and bake straight from frozen with 5 extra minutes.',
)

STYLE = ('Editorial cookbook food photography, vertical 4:5 frame. 100 mm macro lens at f/4, camera about 40 degrees '
         'above the table, crisp focus on the front piece with a soft creamy background. Soft warm daylight from a window '
         'on the left, gentle natural shadows, a faint wisp of steam. Matte dark charcoal stone surface, a sand-coloured '
         'linen napkin and small ceramic bowls of tahini and chopped parsley softly out of focus behind. The falafel has a '
         'deep golden-brown, crisp, slightly craggy crust dotted with toasted sesame seeds, and wherever it is cut or broken '
         'a bright herb-green, coarse interior. Fresh and appetising, true-to-life colours and textures, moist but never '
         'greasy. The falafel never looks like bread, pita, tortilla or a bun: no smooth crust, no airy crumb, no flour '
         'dusting. No text, no logos, no hands, no people, no cutlery, no bottles or drinking glasses.')

COVER_PROMPT = ('Cookbook cover photograph, vertical 4:5, shot from directly above. On a matte dark charcoal stone '
                'surface, an abundant but orderly spread of baked falafel creations filling the lower two thirds: '
                'boat-shaped falafel shells filled with pink seared shrimp and avocado salsa, fluted falafel tarts with '
                'flaked salmon and dill yoghurt, crisp falafel cups with sliced chicken and romaine, a square falafel '
                'waffle with a fried egg, a falafel bowl of poke with seared tuna, small bowls of tahini, lemon halves '
                'and fresh parsley between them. Every falafel deep golden and sesame-studded, one broken to show the '
                'bright herb-green inside. The top third is clean dark stone left empty for the title. Soft warm '
                'daylight from the left, rich true colours. No text, no logos, no hands, no cutlery, no bottles or glasses.')

# The video for every recipe, on the two falafel winners (references/falafel-winners/README.md, the owner's permanent
# reference since 19 Dec): the finished shape first, the filling, then the making, and the shaping that loops back to
# frame one. About 11 s; the four text lines go on in the edit.
def video_beats(r):
    return [('0–0.5', 'بعد: ' + r['bake'] + '، فاضية على ورق الزبدة'),
            ('0.5–1', 'إيد بالكفوف السودا بترفع وحدة لقدّام الكاميرا'),
            ('1–2', r['fill'][0]),
            ('2–3.5', r['fill'][1]),
            ('3.5–5.5', r['fill'][2] + '، وخيط الصوص بلقطة سريعة'),
            ('5.5–7.5', 'قبل: الحمص والبصل والأعشاب بتنزل بالمحضّرة'),
            ('7.5–9.5', 'الخلطة الخضرا: طحينة وبهارات وطحين، والإيد بتعجن'),
            ('9.5–11', r['shape'] + '، سمسم وزيت، وبترجع لأول لقطة')]


R = []


def add(**k):
    R.append(k)


add(n=1, slug='shrimp-falafel-boats', ar='قوارب فلافل بالجمبري', en='Shrimp Falafel Boats', family='boat', protein='shrimp',
    hook='الفلافل صارت قارب', hook_en='Falafel turned into a boat',
    send='ابعتها لصاحبتك اللي بتعمل دايت وبتحب الجمبري',
    shape='كرة خلطة بتنفرد قارب، والمعلقة بتحفر النص', bake='القوارب ذهبية طالعة من الفرن',
    fill=['الجمبري بيطش بالمقلاة', 'صوص اللبن والسالسا جوّا القارب', 'الجمبري فوق وعصرة ليمون'], end='القضمة بصوت القرمشة',
    serves=4, makes_ar='8 قوارب', makes_en='8 boats', mix=760,
    ing=[I('shrimp', 400, '400 غ جمبري كبير نيّ، مقشّر ومنظّف (حوالي 20 حبة)', '400 g large raw shrimp, peeled and deveined (about 20)'),
         I('olive_oil', 10, '10 غ زيت زيتون (2 ملعقة صغيرة) للجمبري', '10 g olive oil (2 tsp) for the shrimp'),
         I('garlic', 8, '2 فص ثوم مبشور (8 غ)', '2 garlic cloves, grated (8 g)'),
         I('spice', 3, 'نص ملعقة صغيرة بابريكا مدخنة + نص ملعقة صغيرة كمون', '½ tsp smoked paprika + ½ tsp cumin'),
         I('lemon', 20, '20 غ عصير ليمون (ملعقة ونص كبيرة) للجمبري', '20 g lemon juice (1½ tbsp) for the shrimp'),
         I('parsley', 10, '10 غ بقدونس مفروم', '10 g parsley, chopped'),
         I('avocado', 150, 'حبة أفوكادو (150 غ لب)، مكعبات 5 مم', '1 avocado (150 g flesh), 5 mm dice'),
         I('tomato', 200, '200 غ بندورة بدون بذر، مكعبات 5 مم', '200 g tomato, seeded, 5 mm dice'),
         I('onion', 40, '40 غ بصل أحمر مفروم ناعم', '40 g red onion, finely chopped'),
         I('coriander', 10, '10 غ كزبرة خضرا مفرومة', '10 g coriander, chopped'),
         I('lemon', 15, '15 غ عصير ليمون (ملعقة كبيرة) للسالسا', '15 g lemon juice (1 tbsp) for the salsa'),
         I('yogurt0', 160, '160 غ لبن يوناني خالي الدسم', '160 g fat-free Greek yoghurt'),
         I('garlic', 4, 'فص ثوم صغير مبشور (4 غ) للصوص', '1 small garlic clove, grated (4 g), for the sauce'),
         I('lemon', 10, '10 غ عصير ليمون للصوص', '10 g lemon juice for the sauce'),
         I('salt', 3, 'حوالي 3 غ ملح للوصفة كلها', 'About 3 g salt for the whole recipe')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة)، وبطّن صينيتين بورق زبدة.',
              'قسّم 760 غ من الخلطة 8 قطع، 95 غ للقطعة. شكّل كل قطعة قارب طوله 13 سم وعرضه 6 سم وارتفاعه 2.5 سم. احفر بالطول بظهر معلقة مبلولة، وخلّي الجدران والقاع بسماكة 1 سم، واقرص الطرفين ليصيروا مدببين.',
              'رشّ السمسم وادهن بالزيت، واخبز 22–25 دقيقة لحد ما يصير اللون ذهبي غامق. بعد 12 دقيقة، إذا انتفخ الحفر، اضغطه بالمعلقة مرة تانية.',
              'وقت الخَبز: تبّل الجمبري بالثوم والبابريكا والكمون ورشة ملح. سخّن الزيت بمقلاة على نار عالية لحد ما يلمع، ورصّ الجمبري طبقة وحدة، دقيقة ونص لدقيقتين كل جهة، لحد ما يصير وردي ومش شفاف (63° من جوّا). شيله عن النار وضيف الليمون والبقدونس.',
              'السالسا: اخلط الأفوكادو والبندورة والبصل والكزبرة مع الليمون ورشة ملح بلطف.',
              'الصوص: اخفق اللبن مع الثوم والليمون والملح.',
              'عبّي قبل التقديم مباشرة: معلقة كبيرة صوص بقاع كل قارب، معلقتين سالسا، 2–3 حبات جمبري، وخيط صوص فوقهم. قدّمها خلال 10 دقائق لتضل مقرمشة.'],
    steps_en=['Heat the oven to 200°C (180°C fan) and line two trays with baking paper.',
              'Divide 760 g of the mix into 8 pieces of 95 g. Shape each into a boat 13 cm long, 6 cm wide and 2.5 cm high. Press a hollow down its length with the back of a wet spoon, leaving 1 cm walls and base, and pinch both ends into points.',
              'Sprinkle with the sesame, brush with the oil and bake 22-25 minutes until deep golden. If the hollows puff up, press them down again with the spoon after 12 minutes.',
              'Meanwhile toss the shrimp with the garlic, paprika, cumin and a pinch of salt. Heat the oil in a pan over high heat until it shimmers and lay the shrimp in one layer, 1½-2 minutes a side, until pink and opaque (63°C inside). Off the heat add the lemon juice and parsley.',
              'Salsa: fold the avocado, tomato, onion and coriander gently with the lemon juice and a pinch of salt.',
              'Sauce: whisk the yoghurt with the garlic, lemon juice and salt.',
              'Fill just before serving: 1 tbsp sauce in each boat, 2 tbsp salsa, 2-3 shrimp and a line of sauce on top. Serve within 10 minutes, while the boats are crisp.'],
    hero=('Four boat-shaped baked falafel shells, 13 cm long with pointed ends, laid diagonally across the frame. Each is '
          'filled with a spoon of white garlic yoghurt, a bright salsa of diced avocado, tomato and red onion, and three '
          'glossy pan-seared pink shrimp with lightly charred edges, finished with chopped parsley and a small lemon '
          'wedge. The front boat has one bite taken from its end, showing the crisp golden wall and the green inside.'))

add(n=2, slug='giant-stuffed-falafel-shawarma', ar='فلافلة عملاقة محشية شاورما', en='Giant Falafel Stuffed with Chicken Shawarma',
    family='giant', protein='chicken',
    hook='أكبر فلافلة بحياتك', hook_en='The biggest falafel of your life',
    send='ابعتها لأبوك اللي بيقول الفلافل ما بتشبّع',
    shape='نص الخلطة بقالب كيك، الشاورما والجبنة بالنص، والغطا بيتسكّر', bake='قرص فلافل ذهبي بحجم كيكة',
    fill=['السكينة بتقطع شقفة', 'الشقفة بتنرفع والجبنة بتمطّ', 'خيط طحينة وبقدونس'], end='القضمة من الشقفة',
    serves=6, makes_ar='فلافلة وحدة 20 سم، 6 شقف', makes_en='One 20 cm falafel, 6 wedges', mix=780,
    ing=[I('chicken', 600, '600 غ صدر دجاج حلال، شرايح عرضها 1 سم', '600 g halal chicken breast, in 1 cm strips'),
         I('yogurt0', 50, '50 غ لبن يوناني خالي الدسم للتتبيلة', '50 g fat-free Greek yoghurt for the marinade'),
         I('spice', 8, '8 غ بهار شاورما (2 ملعقة صغيرة)', '8 g shawarma spice (2 tsp)'),
         I('garlic', 8, '2 فص ثوم مبشور (8 غ)', '2 garlic cloves, grated (8 g)'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('olive_oil', 10, '10 غ زيت زيتون (2 ملعقة صغيرة)', '10 g olive oil (2 tsp)'),
         I('onion', 100, '100 غ بصل شرايح', '100 g onion, sliced'),
         I('mozz_light', 120, '120 غ موزاريلا قليلة الدسم بشهادة حلال، مقطّعة بالإيد', '120 g light mozzarella (halal-certified), torn'),
         I('tahini', 30, '30 غ طحينة (2 ملعقة كبيرة) للصوص', '30 g tahini (2 tbsp) for the sauce'),
         I('lemon', 20, '20 غ عصير ليمون للصوص', '20 g lemon juice for the sauce'),
         I('yogurt0', 120, '120 غ لبن يوناني خالي الدسم للصوص', '120 g fat-free Greek yoghurt for the sauce'),
         I('water', 30, '30 غ مي باردة', '30 g cold water'),
         I('parsley', 15, '15 غ بقدونس مفروم', '15 g parsley, chopped'),
         I('pickles', 60, '60 غ لفت مخلل للتقديم', '60 g pickled turnip, to serve'),
         I('salt', 4, 'حوالي 4 غ ملح للوصفة كلها', 'About 4 g salt for the whole recipe')],
    steps_ar=['تبّل الدجاج باللبن وبهار الشاورما والثوم والليمون والملح، وخليه 30 دقيقة (لحد 12 ساعة بالتلاجة).',
              'سخّن الزيت بمقلاة كبيرة على نار عالية، وحمّر الدجاج مع البصل على دفعتين، 6–7 دقائق، لحد ما يتحمّر ويوصل 74° من جوّا. افرده على صحن ليبرد 15 دقيقة: الحشوة السخنة بتطرّي الخلطة.',
              'سخّن الفرن على 190° (170° مروحة). بطّن قاع قالب كيك 20 سم بفك، بورق زبدة، وادهن جوانبه بشوية من الزيت.',
              'اكبس 470 غ من الخلطة على القاع وعلى الجوانب لارتفاع 4 سم، بسماكة 1 سم. حط الدجاج والموزاريلا بالنص، وخلّي 1 سم فاضي على الأطراف.',
              'افرد الـ310 غ الباقية بين ورقتين زبدة لدائرة 20 سم، وحطها غطا، واقرص الأطراف لتتسكّر. رشّ السمسم وادهن بالزيت.',
              'اخبزها 40–45 دقيقة لحد ما يصير لونها ذهبي غامق، ويقرا ميزان الحرارة بالنص 74°. ريّحها 10 دقائق، فكّ القالب، وقطّعها 6 شقف متل الكيكة.',
              'الصوص: اخفق الطحينة والليمون واللبن والمي والملح لحد ما يصير سايل. رشّه فوق الشقف مع البقدونس، وقدّم اللفت جنبها.'],
    steps_en=['Toss the chicken with the yoghurt, shawarma spice, garlic, lemon juice and salt and leave 30 minutes (up to 12 hours in the fridge).',
              'Heat the oil in a large pan over high heat and brown the chicken with the onion in two batches, 6-7 minutes, until 74°C inside. Spread on a plate to cool for 15 minutes: a hot filling makes the mix soggy.',
              'Heat the oven to 190°C (170°C fan). Line the base of a 20 cm springform tin with paper and brush the sides with a little of the oil.',
              'Press 470 g of the mix over the base and 4 cm up the sides, 1 cm thick. Fill with the chicken and the mozzarella, leaving a 1 cm border.',
              'Press the remaining 310 g between two sheets of paper into a 20 cm round, lay it on top and pinch the edges to seal. Sprinkle the sesame and brush with oil.',
              'Bake 40-45 minutes until deep golden and a thermometer in the centre reads 74°C. Rest 10 minutes, unclip and cut into 6 wedges like a cake.',
              'Sauce: whisk the tahini, lemon juice, yoghurt, water and salt until pourable. Drizzle over the wedges with the parsley; serve the pickled turnip alongside.'],
    hero=('A whole cake-sized baked falafel, 20 cm across and 6 cm tall, with a golden sesame top, on the stone. One wedge '
          'has been cut and pulled out towards the camera, revealing a 1 cm herb-green falafel wall around juicy chicken '
          'shawarma strips and a soft stretch of melted mozzarella. Tahini sauce zig-zags over the wedge, chopped parsley, '
          'and a small bowl of bright pink pickled turnip at the side.'))

add(n=3, slug='salmon-falafel-sushi-squares', ar='سوشي فلافل بالسلمون', en='Falafel Sushi Squares with Salmon',
    family='slab', protein='salmon',
    hook='سوشي… بس فلافل', hook_en='Sushi… but falafel',
    send='ابعتها لصاحبتك المدمنة سوشي',
    shape='الخلطة بتنفرد بصينية مربعة وبتنملّس', bake='لوح فلافل ذهبي طالع من الفرن',
    fill=['السلمون بيتحمّر', 'لبن حار وأفوكادو وخيار', 'سمسم ونوري'], end='السكين بتقطع مربعات، وقضمة',
    serves=4, makes_ar='16 مربع (5 سم)', makes_en='16 squares (5 cm)', mix=390,
    ing=[I('salmon', 360, '360 غ فيليه سلمون بدون جلد، مكعبات 2 سم', '360 g skinless salmon fillet, in 2 cm cubes'),
         I('lemon', 10, '10 غ عصير ليمون للسلمون', '10 g lemon juice for the salmon'),
         I('yogurt0', 100, '100 غ لبن يوناني خالي الدسم', '100 g fat-free Greek yoghurt'),
         I('chilli_paste', 10, '10 غ معجون فلفل حار (2 ملعقة صغيرة)', '10 g chilli paste (2 tsp)'),
         I('lemon', 10, '10 غ عصير ليمون للصوص', '10 g lemon juice for the sauce'),
         I('avocado', 120, '120 غ أفوكادو، شرايح رقيقة', '120 g avocado, thinly sliced'),
         I('cucumber', 150, '150 غ خيار، أعواد رفيعة', '150 g cucumber, in matchsticks'),
         I('edamame', 120, '120 غ إدامامي مقشّر مسلوق', '120 g shelled edamame, cooked'),
         I('spring_onion', 20, '20 غ بصل أخضر شرايح رفيعة', '20 g spring onion, thinly sliced'),
         I('sesame', 6, '6 غ سمسم أبيض وأسود', '6 g white and black sesame seeds'),
         I('nori', 3, 'ورقة نوري (3 غ)، شرايط 5 مم بالمقص', '1 nori sheet (3 g), cut into 5 mm strips with scissors'),
         I('salt', 2, 'رشة ملح وفلفل حار ناشف', 'A pinch of salt and chilli flakes')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). بطّن قالب مربع 20 سم بورق زبدة طالع من الجانبين.',
              'اكبس 390 غ من الخلطة بالقالب بسماكة متساوية 8 مم، وملّسها بمعلقة مبلولة. رشّ السمسم وادهن بالزيت، واخبزها 20–22 دقيقة لحد ما تتحمّر وتصير قاسية. بردها 10 دقائق بالقالب.',
              'افرد مكعبات السلمون على صينية عليها ورق، ملّحها، واخبزها بنفس الفرن 8–10 دقائق لحد ما توصل 63°. اعصر عليها الليمون.',
              'اللبن الحار: اخلط اللبن مع معجون الفلفل والليمون والملح.',
              'طلّع اللوح من القالب بالورق، وافرد عليه اللبن الحار طبقة رقيقة، ورتّب السلمون والأفوكادو والخيار والإدامامي، وبعدين البصل الأخضر والسمسم وشرايط النوري.',
              'قصّه 16 مربع بسكين حادة مبلولة: اضغط لتحت ضغطة وحدة، بدون ما تنشر. بيتقدّم بنفس اليوم.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Line a 20 cm square tin with baking paper, leaving it overhanging.',
              'Press 390 g of the mix evenly into the tin, 8 mm thick, and smooth it with a wet spoon. Sprinkle the sesame, brush with oil and bake 20-22 minutes until golden and firm. Cool 10 minutes in the tin.',
              'Spread the salmon cubes on a lined tray, season with salt and bake in the same oven 8-10 minutes, to 63°C. Squeeze over the lemon juice.',
              'Spicy yoghurt: mix the yoghurt with the chilli paste, lemon juice and salt.',
              'Lift the slab out by the paper, spread a thin layer of spicy yoghurt and arrange the salmon, avocado, cucumber and edamame, then the spring onion, sesame and nori strips.',
              'Cut into 16 squares with a sharp wet knife: one straight press down, no sawing. Serve the same day.'],
    hero=('Sixteen neat 5 cm squares cut from a thin, crisp 8 mm baked falafel slab (thin like a cracker, not a thick cake), set in a grid on the stone, each topped with a swipe of '
          'pale orange spicy yoghurt, glossy roasted salmon cubes, a thin fan of avocado, cucumber matchsticks, bright '
          'green edamame, black and white sesame and thin strips of nori. One square is lifted at an angle in front, '
          'showing its 8 mm crisp golden base with the green inside.'))

add(n=4, slug='kibbeh-style-falafel-beef', ar='فلافل محشية لحمة على طريقة الكبة', en='Kibbeh-Style Falafel Stuffed with Lean Beef',
    family='stuffed', protein='beef',
    hook='فلافل وكبة بنفس القضمة', hook_en='Falafel and kibbeh in one bite',
    send='ابعتها لستّك اللي كبّتها أطيب كبة',
    shape='الإصبع بيفتح الكرة متل الكبة، وبتنحشى لحمة', bake='أقراص مدببة ذهبية من الفرن',
    fill=['وحدة بتنقسم بالنص', 'اللحمة والصنوبر جوّا', 'تغميسة باللبن والخيار'], end='القضمة',
    serves=4, makes_ar='12 حبة', makes_en='12 pieces', mix=780,
    ing=[I('beef5', 300, '300 غ لحمة بقر حلال مفرومة قليلة الدهن (5%)', '300 g lean minced halal beef (5% fat)'),
         I('onion', 100, '100 غ بصل مفروم ناعم', '100 g onion, finely chopped'),
         I('olive_oil', 5, '5 غ زيت زيتون (ملعقة صغيرة)', '5 g olive oil (1 tsp)'),
         I('spice', 3, 'ملعقة صغيرة سبع بهارات (3 غ)', '1 tsp seven spices (3 g)'),
         I('pine_nuts', 20, '20 غ صنوبر محمّص بمقلاة ناشفة', '20 g pine nuts, toasted in a dry pan'),
         I('yogurt0', 250, '250 غ لبن يوناني خالي الدسم', '250 g fat-free Greek yoghurt'),
         I('cucumber', 150, '150 غ خيار مبشور ومعصور', '150 g cucumber, grated and squeezed'),
         I('mint', 5, '5 غ نعنع أخضر مفروم (أو ملعقة صغيرة ناشف)', '5 g fresh mint, chopped (or 1 tsp dried)'),
         I('garlic', 3, 'نص فص ثوم مبشور (3 غ)', '½ garlic clove, grated (3 g)'),
         I('salt', 4, 'حوالي 4 غ ملح للوصفة كلها', 'About 4 g salt for the whole recipe')],
    steps_ar=['الحشوة: سخّن الزيت على نار وسط، وطرّي البصل 5 دقائق. ضيف اللحمة وعلّي النار، 6–7 دقائق وانت عم تفرّطها، لحد ما يروح اللون الزهري (71°). ضيف السبع بهارات والملح والصنوبر. بردها كلياً (30 دقيقة): الحشوة الدافية بتشقّق الفلافل.',
              'سخّن الفرن على 200° (180° مروحة) وبطّن صينية بورق زبدة.',
              'بإيدين مبلولين: كوّر 65 غ من الخلطة، دخّل سبابتك بالنص ولفّ الكرة حوالين إصبعك لتنفتح قشرة سماكتها 7–8 مم.',
              'عبّيها بمعلقة كبيرة مليانة حشوة (حوالي 30 غ)، سكّر الفتحة بالقرص، ودحرجها بين كفّيك لشكل الكبة بطرفين مدببين.',
              'رصّها على الصينية، رشّ السمسم وادهن بالزيت، واخبزها 24–26 دقيقة، وقلّبها بعد 13 دقيقة، لحد ما تتحمّر من كل الجهات.',
              'اللبن: اخلط الخيار المعصور مع اللبن والنعنع والثوم والملح. قدّم الكبة سخنة معه.'],
    steps_en=['Filling: heat the oil over medium heat and soften the onion 5 minutes. Add the beef, raise the heat and cook 6-7 minutes, breaking it up, until no pink remains (71°C). Add the seven spices, salt and pine nuts. Cool completely (30 minutes): a warm filling cracks the shells.',
              'Heat the oven to 200°C (180°C fan) and line a tray with baking paper.',
              'With wet hands roll 65 g of the mix into a ball, push your index finger into the centre and turn the ball around it to open a shell 7-8 mm thick.',
              'Fill with 1 heaped tbsp of filling (about 30 g), pinch the opening shut and roll between your palms into a kibbeh shape with pointed ends.',
              'Lay them on the tray, sprinkle the sesame, brush with oil and bake 24-26 minutes, turning after 13, until golden all over.',
              'Yoghurt: mix the squeezed cucumber with the yoghurt, mint, garlic and salt. Serve the kibbeh hot with it.'],
    hero=('Ten kibbeh-shaped baked falafel with pointed ends, deep golden and sesame-studded, piled on a white stoneware '
          'plate. One at the front is broken in half, showing a thin herb-green falafel shell around spiced minced beef '
          'and toasted pine nuts. A bowl of thick cucumber-mint yoghurt beside it, a few mint leaves and a pinch of sumac.'))

add(n=5, slug='fish-tacos-falafel-shells', ar='تاكو فلافل بالسمك', en='Fish Tacos in Falafel Shells', family='taco', protein='white_fish',
    hook='التاكو صار فلافل', hook_en='The taco turned falafel',
    send='ابعتها لصاحبك اللي بيطلب تاكو كل ويكند',
    shape='دوائر رقيقة بتتعلّق على شبك الفرن', bake='قشور تاكو مقرمشة',
    fill=['السمك بيتحمّر', 'سلطة الملفوف', 'سالسا المانجا'], end='القضمة بصوت قرمشة',
    serves=4, makes_ar='8 تاكو', makes_en='8 tacos', mix=560,
    ing=[I('white_fish', 500, '500 غ فيليه سمك أبيض بدون جلد (هامور أو قد أو دنيس)', '500 g skinless white fish fillet (hammour, cod or sea bream)'),
         I('spice', 4, 'ملعقة صغيرة كمون + ملعقة صغيرة بابريكا + نص ملعقة صغيرة ثوم بودرة', '1 tsp cumin + 1 tsp paprika + ½ tsp garlic powder'),
         I('olive_oil', 10, '10 غ زيت زيتون (2 ملعقة صغيرة)', '10 g olive oil (2 tsp)'),
         I('lemon', 20, '20 غ عصير ليمون للسمك', '20 g lemon juice for the fish'),
         I('cabbage', 200, '200 غ ملفوف أحمر مفروم رفيع', '200 g red cabbage, finely shredded'),
         I('carrot', 100, '100 غ جزر مبشور', '100 g carrot, grated'),
         I('yogurt0', 120, '120 غ لبن يوناني خالي الدسم', '120 g fat-free Greek yoghurt'),
         I('lemon', 15, '15 غ عصير ليمون للسلطة', '15 g lemon juice for the slaw'),
         I('coriander', 10, '10 غ كزبرة خضرا', '10 g coriander'),
         I('mango', 150, '150 غ مانجا مكعبات 5 مم', '150 g mango, 5 mm dice'),
         I('onion', 30, '30 غ بصل أحمر مفروم ناعم', '30 g red onion, finely chopped'),
         I('chilli', 5, 'نص فلفلة خضرا حارة مفرومة (5 غ)', '½ green chilli, chopped (5 g)'),
         I('salt', 4, 'حوالي 4 غ ملح للوصفة كلها', 'About 4 g salt for the whole recipe')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). لكل قشرة: حط 70 غ خلطة بين ورقتين زبدة وافردها بالشوبك لدائرة 15 سم بسماكة 3 مم. شيل الورقة الفوقانية، رشّ السمسم وادهن بالزيت.',
              'اخبزها مفرودة 10 دقائق (بتتماسك وبتضل بتنطوي). اسحب كل وحدة عن الورق وعلّقها على قضيبين من شبك الفرن، والأطراف لتحت، واخبزها 8–10 دقائق كمان لحد ما تقرمش وتمسك شكل U. بردها على الشبك 5 دقائق.',
              'السلطة: اخلط الملفوف والجزر مع اللبن والليمون والكزبرة والملح. السالسا: اخلط المانجا والبصل والفلفل ورشة ملح.',
              'السمك: قطّعه 8 أصابع، وافركه بالبهارات والملح والزيت. بمقلاة غير لاصقة سخنة، دقيقتين لـ3 دقائق كل جهة لحد ما يتفتّت ويوصل 63°. اعصر عليه الليمون.',
              'العبّي: سلطة، إصبع سمك، سالسا. بتتقدّم فوراً: القشرة بتطرى بعد 10 دقائق.'],
    steps_en=['Heat the oven to 200°C (180°C fan). For each shell put 70 g of mix between two sheets of baking paper and roll it into a 15 cm round, 3 mm thick. Peel off the top sheet, sprinkle sesame and brush with oil.',
              'Bake flat for 10 minutes (set but still bendable). Slide each one off its paper and hang it over two bars of the oven rack, edges down; bake 8-10 more minutes until crisp and holding a U shape. Cool on the rack 5 minutes.',
              'Slaw: toss the cabbage and carrot with the yoghurt, lemon juice, coriander and salt. Salsa: mix the mango, onion, chilli and a pinch of salt.',
              'Fish: cut into 8 fingers and rub with the spices, salt and oil. In a hot non-stick pan, 2-3 minutes a side until it flakes and reads 63°C. Squeeze over the lemon juice.',
              'Fill: slaw, a fish finger, salsa. Serve at once: the shells soften after 10 minutes.'],
    hero=('Four crisp U-shaped taco shells made of baked falafel, golden and sesame-flecked, standing in a row. Each holds '
          'shredded purple cabbage and carrot slaw, a golden spice-crusted white fish finger, bright diced mango salsa and '
          'coriander leaves. Lemon wedges at the side; the nearest shell is cracked at its rim, showing the thin green interior.'))

add(n=6, slug='falafel-cups-chicken-caesar', ar='كاسات فلافل بسلطة سيزر الدجاج', en='Falafel Cups with Chicken Caesar', family='cup', protein='chicken',
    hook='سيزر جوّا كاسة فلافل', hook_en='Caesar inside a falafel cup',
    send='ابعتها لزميلك اللي بيطلب سيزر كل يوم',
    shape='الكاسة بتنكبس بصينية المافن', bake='كاسات ذهبية بتطلع من الصينية',
    fill=['الخس بصوص السيزر', 'شرايح الدجاج', 'بارميزان وفلفل أسود'], end='القضمة',
    serves=4, makes_ar='8 كاسات', makes_en='8 cups', mix=600,
    ing=[I('chicken', 450, '450 غ صدر دجاج حلال (2 صدر)', '450 g halal chicken breast (2 breasts)'),
         I('olive_oil', 8, '8 غ زيت زيتون', '8 g olive oil'),
         I('lettuce', 200, '200 غ خس روماني مفروم 1 سم', '200 g romaine, chopped 1 cm'),
         I('tomato', 150, '150 غ بندورة كرزية، أنصاف', '150 g cherry tomatoes, halved'),
         I('yogurt0', 150, '150 غ لبن يوناني خالي الدسم', '150 g fat-free Greek yoghurt'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('garlic', 4, 'فص ثوم مبشور (4 غ)', '1 garlic clove, grated (4 g)'),
         I('parmesan', 30, '30 غ بارميزان مبشور بشهادة حلال', '30 g grated parmesan (halal-certified)'),
         I('parmesan', 10, '10 غ بارميزان رقائق للوجه', '10 g parmesan shavings, to finish'),
         I('water', 20, '20 غ مي', '20 g water'),
         I('spice', 2, 'فلفل أسود مطحون طازة', 'Freshly ground black pepper'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). ادهن 8 عيون من صينية مافن عادية (7 سم) بشوية زيت.',
              'حط 75 غ خلطة بكل عين، واكبسها بكاسة صغيرة مغطوسة بطحين الحمص لتصير كاسة جدرانها 7–8 مم لحد الحافة. رشّ السمسم على الحواف.',
              'اخبز 18 دقيقة، فكّها بسكين صغيرة، اقلبها على الصينية، واخبزها 5 دقائق كمان لتقرمش من تحت.',
              'الدجاج: ملّح وفلفل، وحمّره بالزيت على نار وسط عالية 5–6 دقائق كل جهة لحد 74°. ريّحه 5 دقائق وقطّعه شرايح رقيقة.',
              'الصوص: اخفق اللبن والليمون والثوم و30 غ بارميزان مبشور والفلفل والملح والمي لحد ما يغطي ضهر المعلقة.',
              'اخلط الخس مع نص الصوص. عبّي الكاسات، وفوقها الدجاج والبندورة وباقي الصوص ورقائق البارميزان والفلفل الأسود.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Brush 8 holes of a standard muffin tin (7 cm) with a little oil.',
              'Put 75 g of mix in each hole and press it with a small glass dipped in chickpea flour into a cup with 7-8 mm walls up to the rim. Sprinkle sesame on the rims.',
              'Bake 18 minutes, loosen with a small knife, turn them out upside down onto the tray and bake 5 more minutes to crisp the bottoms.',
              'Chicken: salt and pepper, then sear in the oil over medium-high heat 5-6 minutes a side, to 74°C. Rest 5 minutes and slice thinly.',
              'Dressing: whisk the yoghurt, lemon juice, garlic, the 30 g grated parmesan, pepper, salt and water until it coats the back of a spoon.',
              'Toss the romaine with half the dressing. Fill the cups and top with the chicken, tomatoes, the rest of the dressing, the parmesan shavings and black pepper.'],
    hero=('Eight round baked falafel cups with crisp ridged rims on the stone, each overflowing with chopped romaine in a '
          'creamy white yoghurt Caesar dressing, sliced golden-seared chicken breast fanned on top, halved cherry tomatoes, '
          'thin parmesan shavings and cracked black pepper. One cup in front is split open to show its green interior.'))

add(n=7, slug='falafel-crusted-shrimp', ar='جمبري بقشرة فلافل', en='Falafel-Crusted Shrimp', family='coat', protein='shrimp',
    hook='الجمبري لبس الفلافل', hook_en='The shrimp put on falafel',
    send='ابعتها لأخوك اللي بيحب الجمبري المقلي',
    shape='الجمبري بينغمس وبيتغطى بفتات الفلافل', bake='جمبري ذهبي على الشبك',
    fill=['صوص اللبن بالشبت', 'عصرة ليمون', 'سلطة جنبه'], end='تغميسة وقضمة بقرمشة',
    serves=4, makes_ar='24 حبة', makes_en='24 pieces', mix=300,
    ing=[I('shrimp', 600, '600 غ جمبري جامبو نيّ مقشّر مع الذيل (24 حبة)', '600 g raw jumbo shrimp, peeled, tails on (24)'),
         I('chickpea_flour', 30, '30 غ طحين حمص', '30 g chickpea flour'),
         I('egg_white', 66, 'بياض 2 بيضة (66 غ)، مخفوق', '2 egg whites (66 g), beaten'),
         I('olive_oil', 10, '10 غ زيت زيتون بالبخاخ', '10 g olive oil, sprayed'),
         I('yogurt0', 200, '200 غ لبن يوناني خالي الدسم', '200 g fat-free Greek yoghurt'),
         I('lemon', 15, '15 غ عصير ليمون للصوص', '15 g lemon juice for the dip'),
         I('garlic', 4, 'فص ثوم مبشور (4 غ)', '1 garlic clove, grated (4 g)'),
         I('dill', 5, '5 غ شبت مفروم', '5 g dill, chopped'),
         I('cucumber', 200, '200 غ خيار مكعبات 1 سم', '200 g cucumber, 1 cm dice'),
         I('tomato', 200, '200 غ بندورة مكعبات 1 سم', '200 g tomato, 1 cm dice'),
         I('onion', 50, '50 غ بصل أحمر', '50 g red onion'),
         I('parsley', 20, '20 غ بقدونس', '20 g parsley'),
         I('lemon', 20, '20 غ عصير ليمون للسلطة', '20 g lemon juice for the salad'),
         I('olive_oil', 10, '10 غ زيت زيتون للسلطة', '10 g olive oil for the salad'),
         I('salt', 4, 'حوالي 4 غ ملح للوصفة كلها', 'About 4 g salt for the whole recipe')],
    steps_ar=['سخّن الفرن على 220° (200° مروحة). حط شبك مدهون بالزيت فوق صينية عليها ورق.',
              'بالمحضّرة: 300 غ خلطة مع 30 غ طحين حمص، 10 ضغطات قصيرة لحد ما تصير فتات ناعم ورطب.',
              'نشّف الجمبري منيح وملّحه خفيف. اغمس كل حبة ببياض البيض، واكبسها بالفتات لطبقة 3–4 مم، وخلّي الذيل مكشوف.',
              'رصّها على الشبك بعيدة عن بعض 1 سم، بخّ الزيت، واخبزها 12–14 دقيقة لحد ما تتحمّر والجمبري يصير وردي ومش شفاف (63°). بلا تقليب.',
              'الصوص: اخلط اللبن والليمون والثوم والشبت والملح.',
              'السلطة: الخيار والبندورة والبصل والبقدونس مع الليمون والزيت والملح. قدّم الجمبري طالع من الفرن.'],
    steps_en=['Heat the oven to 220°C (200°C fan). Set an oiled wire rack over a lined tray.',
              'In the processor, pulse 300 g of mix with 30 g chickpea flour 10 times into fine, damp crumbs.',
              'Pat the shrimp very dry and salt lightly. Dip each in the egg white, then press it into the crumbs to a 3-4 mm coat, leaving the tail bare.',
              'Lay them on the rack 1 cm apart, spray with oil and bake 12-14 minutes, until golden and the shrimp are pink and opaque (63°C). No turning.',
              'Dip: mix the yoghurt, lemon juice, garlic, dill and salt.',
              'Salad: cucumber, tomato, onion and parsley with the lemon juice, oil and salt. Serve the shrimp straight from the oven.'],
    hero=('Fourteen jumbo shrimp in a craggy green-gold falafel crust, tails bare and pink, piled on the stone beside a bowl '
          'of thick dill-garlic yoghurt. One shrimp in front has a bite taken, showing white-pink flesh inside the crisp '
          'herb-green crust. Lemon wedges and a small fresh cucumber-tomato salad behind.'))

add(n=8, slug='falafel-waffle-steak-egg', ar='وافل فلافل بالستيك والبيض', en='Falafel Waffles with Steak and Egg', family='waffle', protein='beef',
    hook='الفلافل صارت وافل', hook_en='Falafel turned waffle',
    send='ابعتها لصاحبك اللي فطوره ستيك وبيض',
    shape='الخلطة بماكينة الوافل وبتتسكّر', bake='وافل ذهبي بيطلع من الماكينة',
    fill=['الستيك بيتقطّع', 'البيضة فوق', 'طحينة خضرا'], end='صفار البيضة بيسيل على الستيك',
    serves=4, makes_ar='4 وافل', makes_en='4 waffles', mix=480,
    ing=[I('steak', 400, '400 غ ستيك بقر حلال (سيرلوين أو فيليه) سماكة 2 سم، منظّف من الدهن', '400 g halal beef steak (sirloin or tenderloin), 2 cm thick, trimmed'),
         I('olive_oil', 13, '13 غ زيت زيتون (8 للماكينة و5 للستيك)', '13 g olive oil (8 for the iron, 5 for the steak)'),
         I('egg', 200, '4 بيضات (200 غ)', '4 eggs (200 g)'),
         I('rocket', 60, '60 غ جرجير', '60 g rocket'),
         I('tomato', 200, '200 غ بندورة كرزية', '200 g cherry tomatoes'),
         I('tahini', 20, '20 غ طحينة', '20 g tahini'),
         I('parsley', 20, '20 غ بقدونس', '20 g parsley'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('water', 40, '40 غ مي', '40 g water'),
         I('garlic', 3, 'نص فص ثوم', '½ garlic clove'),
         I('spice', 2, 'فلفل أسود', 'Black pepper'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن ماكينة الوافل على حرارة وسط عالية، وادهنها بالزيت.',
              'حط 120 غ خلطة بكل وافل، افردها للأطراف وسكّر. اتركها 6–8 دقائق لحد ما تتحمّر وتنفك لحالها؛ لا تفتح قبل 6 دقائق. خليها دافية على شبك بفرن 100°.',
              'الستيك: طلّعه من التلاجة قبل 20 دقيقة، ملّح وفلفل وادهن بالزيت. بمقلاة سخنة لحد الدخان، دقيقتين ونص لـ3 دقائق كل جهة (سماكة 2 سم) لحد 63° بالنص. ريّحه 3–5 دقائق وقطّعه شرايح رقيقة عكس الألياف.',
              'البيض: بمقلاة غير لاصقة على نار وسط، مغطاية، 3 دقائق (البياض مستوي والصفار طري).',
              'الطحينة الخضرا: اخلط بالخلاط الطحينة والبقدونس والليمون والمي والثوم والملح لحد ما تنعم.',
              'الترتيب: وافل، جرجير، ستيك، بيضة، بندورة، وطحينة خضرا فوق.'],
    steps_en=['Heat the waffle iron to medium-high and brush it with oil.',
              'Spread 120 g of mix per waffle to the edges and close. Cook 6-8 minutes until deep golden and it releases on its own; do not open before 6 minutes. Keep warm on a rack in a 100°C oven.',
              'Steak: out of the fridge 20 minutes ahead, salt, pepper and oil. In a smoking-hot pan, 2½-3 minutes a side for 2 cm thickness, to 63°C in the centre. Rest 3-5 minutes and slice thinly across the grain.',
              'Eggs: in a non-stick pan over medium heat, covered, 3 minutes (whites set, yolks soft).',
              'Green tahini: blend the tahini, parsley, lemon juice, water, garlic and salt until smooth.',
              'Build: waffle, rocket, steak, egg, tomatoes, green tahini on top.'],
    hero=('A thick square falafel waffle with deep golden grid pockets and a torn corner showing the green inside, on the '
          'stone. On top: peppery rocket, thin slices of seared beef with a rosy centre, a fried egg with a glossy runny '
          'yolk just starting to spill, halved cherry tomatoes and a drizzle of bright green tahini sauce.'))

add(n=9, slug='falafel-nests-eggs-spinach', ar='عش فلافل بالبيض والسبانخ', en='Falafel Nests with Eggs and Spinach', family='nest', protein='egg',
    hook='بيضة بعش فلافل', hook_en='An egg in a falafel nest',
    send='ابعتها لأمك، فطور الجمعة الجديد',
    shape='العش بيتشكّل بحافة عالية', bake='العش طالع من الفرن وبتنكسر فيه بيضة',
    fill=['سبانخ وفيتا', 'البيضة بتنخبز', 'فلفل حلبي ولبن'], end='الصفار بيسيل',
    serves=4, makes_ar='8 أعشاش', makes_en='8 nests', mix=720,
    ing=[I('egg', 400, '8 بيضات صغار (حوالي 50 غ للبيضة)', '8 small eggs (about 50 g each)'),
         I('spinach', 200, '200 غ سبانخ طازة', '200 g fresh spinach'),
         I('garlic', 4, 'فص ثوم شرايح (4 غ)', '1 garlic clove, sliced (4 g)'),
         I('feta', 60, '60 غ جبنة فيتا بشهادة حلال، مفتتة', '60 g feta (halal-certified), crumbled'),
         I('yogurt0', 200, '200 غ لبن يوناني خالي الدسم للتقديم', '200 g fat-free Greek yoghurt, to serve'),
         I('spice', 2, 'نص ملعقة صغيرة فلفل حلبي', '½ tsp Aleppo pepper'),
         I('tomato', 150, '150 غ بندورة كرزية', '150 g cherry tomatoes'),
         I('parsley', 10, '10 غ بقدونس', '10 g parsley'),
         I('salt', 2, 'رشة ملح', 'A pinch of salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة) وبطّن صينية بورق زبدة.',
              'السبانخ: بمقلاة ناشفة مع الثوم، دقيقتين لحد ما تذبل. اعصرها من المي وافرمها.',
              'لكل عش: اكبس 90 غ خلطة على الورق لدائرة 10 سم (القاع 6 مم)، وارفع بأصابعك حافة 2 سم حوالين الدائرة، وخلّي بالنص حفرة 6 سم. رشّ السمسم وادهن بالزيت، واخبز 14 دقيقة.',
              'طلّع الصينية: بكل حفرة سبانخ وفيتا، واكسر بيضة (إذا البيض كبير، كبّ شوية من البياض).',
              'رجّعها 9–11 دقيقة لحد ما يستوي البياض ويضل الصفار طري (13–14 دقيقة إذا بدك الصفار مستوي).',
              'قدّمها مع اللبن ورشة الفلفل الحلبي والبندورة والبقدونس.'],
    steps_en=['Heat the oven to 200°C (180°C fan) and line a tray with baking paper.',
              'Spinach: wilt it with the garlic in a dry pan for 2 minutes. Squeeze out the water and chop.',
              'For each nest press 90 g of mix onto the paper into a 10 cm round (6 mm base) and pinch up a 2 cm wall around the edge, leaving a 6 cm well. Sprinkle sesame, brush with oil and bake 14 minutes.',
              'Take out the tray: spinach and feta into each well, then crack in an egg (with large eggs, tip off a little of the white).',
              'Bake 9-11 more minutes, until the whites are set and the yolks soft (13-14 minutes for set yolks).',
              'Serve with the yoghurt, the Aleppo pepper, tomatoes and parsley.'],
    hero=('Six round falafel nests with crisp golden sesame rims on a dark baking tray, each cradling a baked egg with a '
          'glossy sunny yolk on a bed of dark green spinach and white crumbled feta, dusted with red Aleppo pepper and '
          'parsley. A bowl of thick yoghurt with Aleppo pepper and a few cherry tomatoes at the side.'))

add(n=10, slug='falafel-bowl-tuna-poke', ar='صحن فلافل بيتاكل مع بوكي التونة', en='Edible Falafel Bowl with Tuna Poke', family='bowl', protein='tuna',
    hook='الصحن نفسه بيتاكل', hook_en='You eat the bowl too',
    send='ابعتها لصاحبتك اللي بتطلب بوكي بول كل أسبوع',
    shape='الخلطة بتنكبس على ظهر وعاء', bake='صحن فلافل كامل بيطلع عن الوعاء',
    fill=['التونة بالسمسم بتتحمّر', 'مانجا وأفوكادو وإدامامي', 'شرايح التونة فوق'], end='شقفة من الصحن بتنكسر وبتتغمّس',
    serves=2, makes_ar='صحنين', makes_en='2 bowls', mix=280,
    ing=[I('tuna_fresh', 260, '260 غ ستيك تونة طازة صالح للأكل نصف مستوي (من سمّاك موثوق)', '260 g fresh tuna steak, fit for eating seared rare (from a trusted fishmonger)'),
         I('sesame', 6, '6 غ سمسم للتونة', '6 g sesame seeds for the tuna'),
         I('olive_oil', 4, '4 غ زيت زيتون', '4 g olive oil'),
         I('edamame', 80, '80 غ إدامامي مقشّر مسلوق', '80 g shelled edamame, cooked'),
         I('cucumber', 150, '150 غ خيار مكعبات', '150 g cucumber, diced'),
         I('mango', 100, '100 غ مانجا مكعبات', '100 g mango, diced'),
         I('avocado', 60, '60 غ أفوكادو شرايح', '60 g avocado, sliced'),
         I('cabbage', 80, '80 غ ملفوف أحمر مفروم رفيع', '80 g red cabbage, finely shredded'),
         I('spring_onion', 15, '15 غ بصل أخضر', '15 g spring onion'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('spice', 3, '3 غ زنجبيل طازة مبشور', '3 g fresh ginger, grated'),
         I('chilli', 3, 'رشة فلفل حار', 'A little fresh chilli'),
         I('salt', 2, 'رشة ملح', 'A pinch of salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). اقلب وعائين بيتحملوا الفرن (14 سم) على صينية، لفّهم بورق ألمنيوم، وادهنهم بالزيت.',
              'اكبس 140 غ خلطة على ضهر كل وعاء بسماكة متساوية 5–6 مم، من فوق لتحت، ووقّف قبل الحافة بـ1 سم. رشّ السمسم.',
              'اخبز 22 دقيقة. شيل الوعاء والألمنيوم، واقلب صحن الفلافل على قاعه، واخبزه 5 دقائق كمان ليقرمش من جوّا. بردهم 5 دقائق.',
              'التونة: ملّحها واكبسها بالسمسم من كل الجهات. بمقلاة سخنة لحد الدخان مع الزيت، 45–60 ثانية كل جهة (بتضل حمرا بالنص). إذا التونة مش صالحة للأكل نيّة، دقيقتين كل جهة لحد 63°. قطّعها شرايح 1 سم.',
              'الصوص: الليمون والزنجبيل والفلفل والملح.',
              'عبّي الصحن أقسام: ملفوف، خيار، إدامامي، مانجا، أفوكادو، والتونة بالنص. بصل أخضر وصوص.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Turn two 14 cm ovenproof bowls upside down on a tray, wrap them in foil and brush with oil.',
              'Press 140 g of mix over each bowl in an even 5-6 mm layer, from the top down, stopping 1 cm above the rim. Sprinkle sesame.',
              'Bake 22 minutes. Lift off the bowls and foil, turn the falafel bowls upright and bake 5 more minutes to crisp the inside. Cool 5 minutes.',
              'Tuna: salt it and press the sesame onto all sides. In a smoking pan with the oil, 45-60 seconds a side (it stays red in the middle). If the tuna is not fit to eat raw, 2 minutes a side to 63°C. Slice 1 cm thick.',
              'Dressing: the lemon juice, ginger, chilli and salt.',
              'Fill each bowl in sections: cabbage, cucumber, edamame, mango, avocado and the tuna in the middle. Spring onion and dressing.'],
    hero=('A deep golden bowl made entirely of baked falafel, 14 cm wide with a crisp rippled rim, on the stone. It is filled '
          'poke-style in neat sections: sesame-crusted seared tuna slices with deep red centres, cubed mango, cucumber, '
          'bright edamame, shredded purple cabbage, a fan of avocado and spring onion. A piece of the rim lies broken '
          'beside it, showing the green interior.'))

add(n=11, slug='falafel-tarts-shish-tawook', ar='تارت فلافل بشيش طاووق', en='Falafel Tarts with Shish Tawook', family='tart', protein='chicken',
    hook='طاووق بتارت فلافل', hook_en='Shish tawook in a falafel tart',
    send='ابعتها لصاحبك اللي ما بيطلب غير طاووق',
    shape='الخلطة بتنكبس بقالب تارت مموّج', bake='تارتات ذهبية بتطلع من القوالب',
    fill=['الطاووق محمّر عالسيخ', 'صوص الثوم', 'مخلل وبندورة وسماق'], end='القضمة',
    serves=4, makes_ar='4 تارتات (10 سم)', makes_en='4 tarts (10 cm)', mix=440,
    ing=[I('chicken', 500, '500 غ صدر دجاج حلال، مكعبات 2.5 سم', '500 g halal chicken breast, in 2.5 cm cubes'),
         I('yogurt0', 60, '60 غ لبن يوناني خالي الدسم للتتبيلة', '60 g fat-free Greek yoghurt for the marinade'),
         I('tomato_paste', 15, '15 غ معجون بندورة (ملعقة كبيرة)', '15 g tomato paste (1 tbsp)'),
         I('garlic', 8, '2 فص ثوم مبشور (8 غ)', '2 garlic cloves, grated (8 g)'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('spice', 3, 'ملعقة صغيرة بابريكا + رشة فلفل أبيض وهيل', '1 tsp paprika + a pinch of white pepper and cardamom'),
         I('olive_oil', 10, '10 غ زيت زيتون', '10 g olive oil'),
         I('yogurt0', 120, '120 غ لبن يوناني خالي الدسم لصوص الثوم', '120 g fat-free Greek yoghurt for the garlic sauce'),
         I('garlic', 6, 'فص ونص ثوم مبشور (6 غ)', '1½ garlic cloves, grated (6 g)'),
         I('lemon', 10, '10 غ عصير ليمون للصوص', '10 g lemon juice for the sauce'),
         I('pickles', 80, '80 غ خيار مخلل شرايح', '80 g pickled cucumber, sliced'),
         I('tomato', 150, '150 غ بندورة مكعبات', '150 g tomato, diced'),
         I('parsley', 15, '15 غ بقدونس', '15 g parsley'),
         I('spice', 2, 'ملعقة صغيرة سماق', '1 tsp sumac'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['تبّل الدجاج باللبن ومعجون البندورة والثوم والليمون والبابريكا والفلفل والهيل والزيت والملح: ساعة على الأقل و12 ساعة بالأكثر بالتلاجة.',
              'سخّن الفرن على 200° (180° مروحة). ادهن 4 قوالب تارت 10 سم بقاع بينفك. اكبس 110 غ خلطة بكل قالب: القاع 6 مم والجوانب المموجة 1.5 سم. رشّ السمسم وادهن بالزيت.',
              'اخبزها 20–22 دقيقة، طلّعها من القوالب، ورجّعها 3 دقائق بدون قوالب.',
              'علّي الفرن لـ230°. شكّ الدجاج على 4 أسياخ، وحطهم على شبك فوق صينية، 12–15 دقيقة مع تقليبة، لحد ما يتحمّر من الأطراف ويوصل 74°.',
              'صوص الثوم: اللبن والثوم والليمون والملح.',
              'عبّي: معلقتين صوص، الطاووق، المخلل، البندورة، البقدونس، ورشة سماق.'],
    steps_en=['Marinate the chicken with the yoghurt, tomato paste, garlic, lemon juice, paprika, white pepper, cardamom, oil and salt: at least 1 hour, at most 12, in the fridge.',
              'Heat the oven to 200°C (180°C fan). Brush four 10 cm loose-bottomed tart tins with oil. Press 110 g of mix into each: 6 mm base, 1.5 cm up the fluted sides. Sprinkle sesame and brush with oil.',
              'Bake 20-22 minutes, unmould and bake 3 more minutes out of the tins.',
              'Raise the oven to 230°C. Thread the chicken onto 4 skewers and cook on a rack over a tray 12-15 minutes, turning once, until charred at the edges and 74°C.',
              'Garlic sauce: the yoghurt, garlic, lemon juice and salt.',
              'Fill: 2 tbsp sauce, the tawook, pickles, tomato, parsley and a pinch of sumac.'],
    hero=('Four 10 cm falafel tarts with fluted golden edges on the stone, each filled with a layer of white garlic yoghurt, '
          'charred orange-red shish tawook chicken cubes, thin pickle slices, diced tomato, parsley and a dusting of deep '
          'red sumac. One tart is cut in half at the front, showing the crisp green tart wall.'))

add(n=12, slug='falafel-scotch-eggs', ar='بيض مخبّى بقلب الفلافل', en='Falafel Scotch Eggs', family='scotch', protein='egg',
    hook='بيضة مخبّاية جوّا الفلافل', hook_en='An egg hiding inside the falafel',
    send='ابعتها لأختك، لانش بوكس ولادها الجديد',
    shape='البيضة بتنلف بالخلطة وبتتدحرج بالسمسم', bake='كرات ذهبية من الفرن',
    fill=['السكين بتقسمها نصين', 'الصفار البرتقالي بيبيّن', 'تغميسة طحينة'], end='القضمة',
    serves=4, makes_ar='8 بيضات', makes_en='8 eggs', mix=720,
    ing=[I('egg', 400, '8 بيضات وسط (50 غ للبيضة)', '8 medium eggs (50 g each)'),
         I('chickpea_flour', 10, '10 غ طحين حمص للتغبير', '10 g chickpea flour, for dusting'),
         I('yogurt0', 150, '150 غ لبن يوناني خالي الدسم', '150 g fat-free Greek yoghurt'),
         I('tahini', 15, '15 غ طحينة', '15 g tahini'),
         I('lemon', 10, '10 غ عصير ليمون', '10 g lemon juice'),
         I('rocket', 60, '60 غ جرجير', '60 g rocket'),
         I('tomato', 200, '200 غ بندورة كرزية', '200 g cherry tomatoes'),
         I('cucumber', 150, '150 غ خيار', '150 g cucumber'),
         I('lemon', 10, '10 غ عصير ليمون للسلطة', '10 g lemon juice for the salad'),
         I('olive_oil', 8, '8 غ زيت زيتون للسلطة', '8 g olive oil for the salad'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['غلّي مي، ونزّل البيض بالمعلقة، واتركه على نار هادية 6 دقائق ونص (صفار كريمي) أو 8 دقائق (صفار مستوي). انقله لمي وتلج 10 دقائق، وقشّره.',
              'سخّن الفرن على 200° (180° مروحة) وبطّن صينية. غبّر البيض بطحين الحمص: بيساعد الخلطة تمسك.',
              'بإيد مبلولة: افرد 90 غ خلطة على كفّك لدائرة 11 سم، حط البيضة بالنص، لفّها وسكّرها، وملّسها لطبقة متساوية 8–9 مم بدون شقوق. دحرجها بالسمسم.',
              'بخّ الزيت واخبزها 22–25 دقيقة، وقلّبها بعد 12 دقيقة، لحد ما تتحمّر.',
              'التغميسة: اللبن والطحينة والليمون والملح. السلطة: الجرجير والبندورة والخيار مع الليمون والزيت والملح.',
              'ريّحها 3 دقائق وقسّمها نصين بسكين حادة.'],
    steps_en=['Bring water to the boil, lower in the eggs with a spoon and simmer 6½ minutes (jammy yolks) or 8 minutes (set yolks). Move to iced water for 10 minutes, then peel.',
              'Heat the oven to 200°C (180°C fan) and line a tray. Dust the eggs with the chickpea flour: it helps the mix grip.',
              'With a wet hand flatten 90 g of mix on your palm into an 11 cm round, set an egg in the middle, wrap and seal it, and smooth to an even 8-9 mm coat with no cracks. Roll in sesame.',
              'Spray with oil and bake 22-25 minutes, turning after 12, until golden.',
              'Dip: the yoghurt, tahini, lemon juice and salt. Salad: rocket, tomatoes and cucumber with the lemon juice, oil and salt.',
              'Rest 3 minutes and halve with a sharp knife.'],
    hero=('Five round falafel Scotch eggs, sesame-crusted and deep golden, on the stone. Two are cut in half facing the '
          'camera, each showing a thin bright-green falafel layer around a firm white and a jammy orange yolk. A small bowl '
          'of tahini-yoghurt dip, rocket leaves and halved cherry tomatoes around them.'))

add(n=13, slug='falafel-tarts-salmon-dill', ar='تارت فلافل بالسلمون والشبت', en='Falafel Tarts with Salmon and Dill', family='tart', protein='salmon',
    hook='تارت فلافل… بالسلمون', hook_en='A falafel tart… with salmon',
    send='ابعتها لصاحبتك اللي بتعزم صحباتها',
    shape='التارت بيتشكّل بالقالب', bake='التارت طالع ذهبي',
    fill=['لبن الشبت', 'قطع السلمون', 'شرايح الخيار والبصل المخلل'], end='القضمة',
    serves=4, makes_ar='4 تارتات (10 سم)', makes_en='4 tarts (10 cm)', mix=440,
    ing=[I('salmon', 400, '400 غ فيليه سلمون بدون جلد', '400 g skinless salmon fillet'),
         I('lemon', 20, 'برش وعصير ليمونة (20 غ عصير)', 'Zest and juice of 1 lemon (20 g juice)'),
         I('yogurt0', 160, '160 غ لبن يوناني خالي الدسم', '160 g fat-free Greek yoghurt'),
         I('dill', 10, '10 غ شبت مفروم', '10 g dill, chopped'),
         I('garlic', 3, 'نص فص ثوم مبشور', '½ garlic clove, grated'),
         I('cucumber', 120, '120 غ خيار شرايح طويلة بالمقشرة', '120 g cucumber, shaved into ribbons'),
         I('onion', 40, '40 غ بصل أحمر شرايح رقيقة', '40 g red onion, thinly sliced'),
         I('lemon', 15, '15 غ عصير ليمون للبصل', '15 g lemon juice for the onion'),
         I('capers', 15, '15 غ قبار (كبر) مصفّى', '15 g capers, drained'),
         I('spice', 1, 'فلفل أسود', 'Black pepper'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['التارتات متل الوصفة 11: فرن 200° (180° مروحة)، 110 غ خلطة بكل قالب 10 سم، 20–22 دقيقة، و3 دقائق بدون قوالب.',
              'السلمون: على ورق زبدة، ملح وفلفل وبرش الليمون، 12–14 دقيقة على 200° لحد 63°. بردّه 5 دقائق وفرّطه قطع كبار.',
              'البصل المخلل: شرايح البصل مع 15 غ ليمون ورشة ملح، 10 دقائق.',
              'لبن الشبت: اللبن والشبت والثوم وعصير الليمون والملح.',
              'عبّي: لبن الشبت، قطع السلمون، شرايط الخيار متموجة، البصل المخلل، القبار، وشبت.'],
    steps_en=['Make the tarts as in recipe 11: oven 200°C (180°C fan), 110 g of mix per 10 cm tin, 20-22 minutes, then 3 minutes out of the tins.',
              'Salmon: on baking paper with salt, pepper and the lemon zest, 12-14 minutes at 200°C, to 63°C. Cool 5 minutes and break into large flakes.',
              'Quick-pickled onion: the onion slices with the 15 g lemon juice and a pinch of salt, 10 minutes.',
              'Dill yoghurt: the yoghurt, dill, garlic, lemon juice and salt.',
              'Fill: dill yoghurt, salmon flakes, cucumber ribbons in waves, pickled onion, capers and dill.'],
    hero=('Four 10 cm falafel tarts with fluted golden edges, each filled with a smooth layer of white dill yoghurt, large '
          'flakes of pink oven-baked salmon, thin cucumber ribbons folded in waves, pink quick-pickled red onion, capers '
          'and feathery dill. One tart is cut open, showing crisp green walls; lemon wedges nearby.'))

add(n=14, slug='falafel-cones-shrimp-salad', ar='كورنيه فلافل بسلطة الجمبري', en='Falafel Cones with Shrimp Salad', family='cone', protein='shrimp',
    hook='كورنيه… بس فلافل', hook_en='A cone… but falafel',
    send='ابعتها لصاحبك اللي بيحب أكل الشارع',
    shape='الخلطة بتنلف على قمع', bake='أقماع ذهبية بتطلع عن القمع',
    fill=['ورقة خس جوّا', 'سلطة الجمبري', 'حبة جمبري فوق'], end='القضمة من فوق',
    serves=4, makes_ar='8 أقماع', makes_en='8 cones', mix=480,
    ing=[I('shrimp', 500, '500 غ جمبري وسط نيّ مقشّر', '500 g medium raw shrimp, peeled'),
         I('yogurt0', 120, '120 غ لبن يوناني خالي الدسم', '120 g fat-free Greek yoghurt'),
         I('lemon', 15, '15 غ عصير ليمون', '15 g lemon juice'),
         I('celery', 80, '80 غ كرفس مكعبات صغار', '80 g celery, finely diced'),
         I('pepper', 100, '100 غ فليفلة حمرا مكعبات صغار', '100 g red pepper, finely diced'),
         I('avocado', 100, '100 غ أفوكادو مكعبات صغار', '100 g avocado, finely diced'),
         I('dill', 10, '10 غ شبت أو ثوم معمّر', '10 g dill or chives'),
         I('spice', 1, 'رشة بابريكا', 'A pinch of paprika'),
         I('lettuce', 60, '60 غ ورق خس صغير', '60 g small lettuce leaves'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). اعمل 8 أقماع من ورق ألمنيوم مدبّل (طول 12 سم، فتحة 6 سم)، أو استعمل قوالب كورنيه معدن، وادهنها بالزيت.',
              'اكبس 60 غ خلطة حوالين كل قمع بسماكة 5–6 مم، من الرأس لحد 5 مم قبل الفتحة. حطها على جنبها على صينية عليها ورق، ورشّ السمسم.',
              'اخبز 15 دقيقة، اسحب الألمنيوم بلفّة هادية، ورجّعها على جنبها 5–7 دقائق لحد ما تقرمش. بردها على شبك.',
              'الجمبري: بمي مملحة على نار هادية، دقيقتين لـ3 دقائق لحد ما يصير وردي ومش شفاف (63°). مي وتلج دقيقتين، نشّفه. خلّي 8 حبات كاملة وقطّع الباقي 1 سم.',
              'السلطة: الجمبري المقطّع مع اللبن والليمون والكرفس والفليفلة والأفوكادو والشبت والبابريكا والملح.',
              'بطّن كل قمع بورقة خس، عبّي، وحط حبة جمبري كاملة ورشة بابريكا. بتتقدّم خلال 15 دقيقة.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Make 8 cones from double foil (12 cm long, 6 cm opening) or use metal cream-horn moulds, and brush them with oil.',
              'Press 60 g of mix around each cone 5-6 mm thick, from the tip to 5 mm short of the opening. Lay them on their sides on a lined tray and sprinkle sesame.',
              'Bake 15 minutes, twist the foil out gently and bake 5-7 more minutes on their sides until crisp. Cool on a rack.',
              'Shrimp: simmer in salted water 2-3 minutes until pink and opaque (63°C). Iced water 2 minutes, then pat dry. Keep 8 whole and cut the rest into 1 cm pieces.',
              'Salad: the chopped shrimp with the yoghurt, lemon juice, celery, pepper, avocado, dill, paprika and salt.',
              'Line each cone with a lettuce leaf, fill, and top with a whole shrimp and a pinch of paprika. Serve within 15 minutes.'],
    hero=('Five golden falafel cones standing upright in a rustic wooden cone stand, each filled high with a creamy shrimp '
          'salad of pink shrimp, finely diced red pepper, celery and avocado in lemon yoghurt, topped with a whole curled '
          'shrimp, a dusting of paprika and chives, a frill of lettuce peeking from the rim. One cone lies on the stone '
          'with a bite taken, showing the crisp green wall.'))

add(n=15, slug='chicken-roulade-falafel-heart', ar='صدر دجاج قلبه فلافل', en='Chicken Breast with a Falafel Heart', family='roulade', protein='chicken',
    hook='صدر دجاج قلبه فلافل', hook_en='Chicken breast with a falafel heart',
    send='ابعتها لصاحبك اللي ملّ من صدر الدجاج',
    shape='الدجاج بينفرد، الفلافل والسبانخ، وبيتلف رول', bake='الرول بيتحمّر وبيطلع من الفرن',
    fill=['بيتقطّع حلزونات', 'صوص الفليفلة', 'الحلزون من قريب'], end='القضمة',
    serves=4, makes_ar='4 رولات', makes_en='4 rolls', mix=240,
    ing=[I('chicken', 680, '4 صدور دجاج حلال (170 غ للصدر)', '4 halal chicken breasts (170 g each)'),
         I('spinach', 100, '100 غ سبانخ طازة', '100 g fresh spinach'),
         I('olive_oil', 10, '10 غ زيت زيتون', '10 g olive oil'),
         I('spice', 3, 'ملعقة صغيرة بابريكا + نص ملعقة صغيرة كمون + فلفل أسود', '1 tsp paprika + ½ tsp cumin + black pepper'),
         I('pepper', 300, '300 غ فليفلة حمرا (2 حبة)', '300 g red peppers (2)'),
         I('yogurt0', 80, '80 غ لبن يوناني خالي الدسم', '80 g fat-free Greek yoghurt'),
         I('garlic', 4, 'فص ثوم (4 غ)', '1 garlic clove (4 g)'),
         I('lemon', 10, '10 غ عصير ليمون للصوص', '10 g lemon juice for the sauce'),
         I('tomato', 150, '150 غ بندورة', '150 g tomato'),
         I('cucumber', 150, '150 غ خيار', '150 g cucumber'),
         I('parsley', 10, '10 غ بقدونس', '10 g parsley'),
         I('lemon', 10, '10 غ عصير ليمون للسلطة', '10 g lemon juice for the salad'),
         I('salt', 5, 'حوالي 5 غ ملح', 'About 5 g salt')],
    steps_ar=['الصوص أول: اشوي الفليفلة على 230° 25 دقيقة لحد ما يسود جلدها، غطّيها 10 دقائق وقشّرها، واخلطها بالخلاط مع اللبن والثوم والليمون ورشة كمون وملح. نزّل الفرن لـ200° (180° مروحة).',
              'افتح كل صدر من النص متل الكتاب، غطّيه بورق زبدة ودقّه لسماكة متساوية 1 سم.',
              'السبانخ: دقيقة بمقلاة ناشفة، اعصرها من المي.',
              'تبّل الدجاج من الجهتين. افرد 60 غ خلطة طبقة 5 مم، واترك 2 سم فاضي على الطرف البعيد، والسبانخ فوقها. لفّه رول مشدود من الجهة الطويلة، واربطه بخيط كل 3 سم أو بعودين خشب.',
              'بمقلاة بتدخل الفرن، سخّن الزيت على نار وسط عالية، وحمّر الرولات من جهة اللحام دقيقتين، وبعدين من كل الجهات 4 دقائق.',
              'دخّلها الفرن 18–22 دقيقة لحد ما يقرا ميزان الحرارة 74° بلحم الدجاج (مش بالحشوة). ريّحها 5 دقائق، شيل الخيط، وقطّعها حلزونات 2 سم.',
              'السلطة: البندورة والخيار والبقدونس مع الليمون والملح. قدّم الحلزونات على الصوص.'],
    steps_en=['Sauce first: roast the peppers at 230°C for 25 minutes until blackened, cover 10 minutes, peel, and blend with the yoghurt, garlic, lemon juice, a pinch of cumin and salt. Lower the oven to 200°C (180°C fan).',
              'Open each breast like a book, cover with baking paper and pound to an even 1 cm.',
              'Spinach: 1 minute in a dry pan, then squeeze out the water.',
              'Season the chicken on both sides. Spread 60 g of mix in a 5 mm layer, leaving 2 cm free at the far edge, and lay the spinach on top. Roll up tightly from the long side and tie with string every 3 cm or secure with 2 cocktail sticks.',
              'In an ovenproof pan heat the oil over medium-high heat and brown the rolls seam-side down for 2 minutes, then all over for 4 minutes.',
              'Roast 18-22 minutes until a thermometer reads 74°C in the chicken (not the filling). Rest 5 minutes, remove the string and slice into 2 cm spirals.',
              'Salad: tomato, cucumber and parsley with the lemon juice and salt. Serve the spirals on the sauce.'],
    hero=('A roasted stuffed chicken breast sliced into thick 2 cm spirals, fanned on the stone over a smear of smoky red '
          'pepper sauce. Each slice shows a swirl of white juicy chicken around a green falafel and dark spinach centre, '
          'with golden seared edges. Parsley leaves and a pinch of chilli flakes; a small chopped salad behind.'))

add(n=16, slug='falafel-kofta-skewers', ar='أسياخ فلافل وكفتة', en='Falafel and Kofta Skewers', family='skewer', protein='beef',
    hook='فلافل وكفتة على سيخ واحد', hook_en='Falafel and kofta on one skewer',
    send='ابعتها لأبو العيلة اللي بيحب المشاوي',
    shape='فلافل وكفتة وخضرا بتنشكّ عالسيخ', bake='الأسياخ محمّرة من الفرن',
    fill=['سيخ بيتنزّل عالصحن', 'صوص الطحينة', 'سماق وبقدونس'], end='قضمة فلافل وكفتة سوا',
    serves=4, makes_ar='8 أسياخ', makes_en='8 skewers', mix=400,
    ing=[I('beef5', 500, '500 غ لحمة بقر حلال مفرومة قليلة الدهن (5%)', '500 g lean minced halal beef (5% fat)'),
         I('onion', 80, '80 غ بصل مبشور ومعصور', '80 g onion, grated and squeezed'),
         I('parsley', 20, '20 غ بقدونس مفروم ناعم', '20 g parsley, finely chopped'),
         I('spice', 4, 'ملعقة صغيرة ونص سبع بهارات', '1½ tsp seven spices'),
         I('tomato', 200, '16 حبة بندورة كرزية (200 غ)', '16 cherry tomatoes (200 g)'),
         I('onion', 100, '100 غ بصل أحمر بتلات', '100 g red onion, in petals'),
         I('pepper', 150, '150 غ فليفلة خضرا مربعات 3 سم', '150 g green pepper, in 3 cm squares'),
         I('olive_oil', 8, '8 غ زيت زيتون بالبخاخ', '8 g olive oil, sprayed'),
         I('tahini', 30, '30 غ طحينة', '30 g tahini'),
         I('yogurt0', 100, '100 غ لبن يوناني خالي الدسم', '100 g fat-free Greek yoghurt'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('garlic', 3, 'نص فص ثوم', '½ garlic clove'),
         I('water', 30, '30 غ مي', '30 g water'),
         I('spice', 2, 'سماق للوجه', 'Sumac, to finish'),
         I('salt', 5, 'حوالي 5 غ ملح', 'About 5 g salt')],
    steps_ar=['انقع 8 أسياخ خشب 30 دقيقة. سخّن الفرن على 220° (200° مروحة)، وحط شبك مدهون فوق صينية عليها ورق.',
              'الكفتة: اللحمة والبصل المعصور والبقدونس والسبع بهارات والملح، اعجنهم دقيقة، واعمل 8 أصابع طولها 7 سم.',
              'كوّر 16 حبة فلافل، 25 غ للحبة.',
              'بكل سيخ: فلافل، بندورة، كفتة، بصل، فليفلة، بندورة، فلافل.',
              'بخّ الزيت واخبزها 18–20 دقيقة، قلّبها بعد 10، لحد ما الكفتة توصل 71° والفلافل تتحمّر.',
              'الصوص: الطحينة واللبن والليمون والثوم والمي والملح. رشّ السماق والبقدونس فوق الأسياخ.'],
    steps_en=['Soak 8 wooden skewers for 30 minutes. Heat the oven to 220°C (200°C fan) and set an oiled rack over a lined tray.',
              'Kofta: knead the beef, squeezed onion, parsley, seven spices and salt for 1 minute and shape 8 fingers 7 cm long.',
              'Roll 16 falafel balls of 25 g.',
              'On each skewer: falafel, tomato, kofta, onion, pepper, tomato, falafel.',
              'Spray with oil and bake 18-20 minutes, turning after 10, until the kofta reaches 71°C and the falafel is golden.',
              'Sauce: the tahini, yoghurt, lemon juice, garlic, water and salt. Finish the skewers with sumac and parsley.'],
    hero=('Six long skewers laid diagonally on the stone, alternating crisp golden falafel balls, charred cylinders of beef '
          'kofta, blistered cherry tomatoes, red onion petals and green pepper squares, with light grill marks. A small bowl '
          'of tahini-yoghurt sauce and a scatter of parsley and deep red sumac.'))

add(n=17, slug='shakshuka-falafel-cups', ar='كاسات فلافل بالشكشوكة', en='Shakshuka Falafel Cups', family='cup', protein='egg',
    hook='شكشوكة بكاسة فلافل', hook_en='Shakshuka in a falafel cup',
    send='ابعتها لصاحبك اللي بيعمل شكشوكة كل صبحية',
    shape='كاسات كبار بتنكبس', bake='الكاسات طالعة من الفرن',
    fill=['الصلصة بتنصب', 'البيضة بتنكسر جوّا', 'فيتا وكزبرة'], end='الصفار بيسيل',
    serves=3, makes_ar='6 كاسات كبار', makes_en='6 large cups', mix=540,
    ing=[I('egg', 300, '6 بيضات وسط (50 غ للبيضة)', '6 medium eggs (50 g each)'),
         I('passata', 300, '300 غ بندورة مهروسة (باساتا) أو مقطعة معلبة', '300 g passata or chopped tinned tomatoes'),
         I('pepper', 120, '120 غ فليفلة حمرا مكعبات', '120 g red pepper, diced'),
         I('onion', 80, '80 غ بصل مفروم', '80 g onion, chopped'),
         I('garlic', 6, 'فص ونص ثوم (6 غ)', '1½ garlic cloves (6 g)'),
         I('olive_oil', 8, '8 غ زيت زيتون', '8 g olive oil'),
         I('spice', 3, 'ملعقة صغيرة كمون + نص ملعقة صغيرة بابريكا + رشة فلفل حار', '1 tsp cumin + ½ tsp paprika + a pinch of chilli'),
         I('feta', 40, '40 غ فيتا بشهادة حلال', '40 g feta (halal-certified)'),
         I('coriander', 8, '8 غ كزبرة خضرا', '8 g coriander'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). ادهن 6 عيون من صينية مافن كبيرة (جامبو، 9 سم).',
              'حط 90 غ خلطة بكل عين واكبسها بكاسة لكاسة جدرانها 7 مم. رشّ السمسم واخبز 16 دقيقة.',
              'الصلصة: بالزيت، البصل والفليفلة 6 دقائق، الثوم والبهارات دقيقة، البندورة والملح، واتركها 12–15 دقيقة لحد ما تتسمّك (المعلقة بتترك خط).',
              'والكاسات بالصينية: 3 معالق (50 غ) صلصة بكل وحدة، اعمل حفرة صغيرة، واكسر بيضة.',
              'اخبز 10–12 دقيقة لحد ما يستوي البياض والصفار يضل طري. طلّعها بسكين صغيرة.',
              'فوقها الفيتا والكزبرة ورشة كمون.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Oil 6 holes of a jumbo muffin tin (9 cm).',
              'Put 90 g of mix in each hole and press with a glass into a cup with 7 mm walls. Sprinkle sesame and bake 16 minutes.',
              'Sauce: in the oil, onion and pepper 6 minutes, garlic and spices 1 minute, then the tomatoes and salt; simmer 12-15 minutes until thick (a spoon leaves a trail).',
              'With the cups still in the tin: 3 tbsp (50 g) sauce in each, make a small dip and crack in an egg.',
              'Bake 10-12 minutes until the whites are set and the yolks soft. Lift out with a small knife.',
              'Finish with the feta, coriander and a pinch of cumin.'],
    hero=('Six jumbo falafel cups with crisp golden rims on a dark baking tray, each holding thick red shakshuka sauce with '
          'a baked egg on top, the white just set and the yolk glossy, crumbled white feta, coriander leaves and a dusting '
          'of cumin. One cup on a small plate in front is cut open, the yolk running into the sauce.'))

add(n=18, slug='falafel-crusted-white-fish', ar='سمك بقشرة فلافل', en='Falafel-Crusted White Fish', family='coat', protein='white_fish',
    hook='سمك… بقشرة فلافل', hook_en='Fish… in a falafel crust',
    send='ابعتها لأمك، سمكة الجمعة صارت هيك',
    shape='فتات الفلافل بينكبس فوق الفيليه', bake='السمك طالع بقشرة ذهبية',
    fill=['الخضار المشوية', 'صوص الطحينة', 'بقدونس'], end='القشرة بتنكسر والسمك بيتفتّت',
    serves=4, makes_ar='4 قطع', makes_en='4 fillets', mix=240,
    ing=[I('white_fish', 640, '4 قطع فيليه سمك أبيض سميكة (160 غ للقطعة)', '4 thick white fish fillets (160 g each)'),
         I('chickpea_flour', 20, '20 غ طحين حمص', '20 g chickpea flour'),
         I('egg_white', 33, 'بياض بيضة (33 غ)', '1 egg white (33 g)'),
         I('zucchini', 300, '300 غ كوسا أنصاف دوائر 1 سم', '300 g courgette, 1 cm half-moons'),
         I('tomato', 200, '200 غ بندورة كرزية', '200 g cherry tomatoes'),
         I('onion', 100, '100 غ بصل أحمر أرباع', '100 g red onion, in wedges'),
         I('olive_oil', 10, '10 غ زيت زيتون', '10 g olive oil'),
         I('tahini', 30, '30 غ طحينة', '30 g tahini'),
         I('lemon', 25, '25 غ عصير ليمون', '25 g lemon juice'),
         I('water', 40, '40 غ مي', '40 g water'),
         I('garlic', 3, 'نص فص ثوم', '½ garlic clove'),
         I('parsley', 10, '10 غ بقدونس', '10 g parsley'),
         I('spice', 2, 'كمون وفلفل أسود', 'Cumin and black pepper'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن الفرن على 220° (200° مروحة). الكوسا والبندورة والبصل مع الزيت والملح على صينية عليها ورق، 10 دقائق.',
              'بالمحضّرة: 240 غ خلطة مع 20 غ طحين حمص، 8–10 ضغطات لفتات ناعم ورطب.',
              'نشّف السمك، ملّحه، ادهن وجهه ببياض البيض، واكبس فوقه 65 غ فتات لطبقة 5 مم.',
              'زيح الخضار عالجنب وحط السمك بالصينية، بخّ الزيت على القشرة، واخبز 12–15 دقيقة لحد ما تتحمّر القشرة والسمك يوصل 63° ويتفتّت.',
              'الصوص: الطحينة والليمون والمي والثوم والملح لحد ما ينعم، وبعدين البقدونس.'],
    steps_en=['Heat the oven to 220°C (200°C fan). Toss the courgette, tomatoes and onion with the oil and salt on a lined tray and roast 10 minutes.',
              'In the processor pulse 240 g of mix with 20 g chickpea flour 8-10 times into fine, damp crumbs.',
              'Pat the fish dry, salt it, brush the top with egg white and press 65 g of crumbs on top in a 5 mm layer.',
              'Push the vegetables aside, set the fish on the tray, spray the crust with oil and bake 12-15 minutes until the crust is golden and the fish reaches 63°C and flakes.',
              'Sauce: whisk the tahini, lemon juice, water, garlic and salt until smooth, then add the parsley.'],
    hero=('A thick white fish fillet with a craggy golden-green falafel crust on top, resting on roasted courgette '
          'half-moons, blistered cherry tomatoes and red onion on the stone. One corner of the fillet is flaked open, '
          'showing moist white flakes under the 5 mm crisp crust. A drizzle of tahini-lemon sauce and parsley.'))

add(n=19, slug='falafel-crust-pizza-chicken', ar='بيتزا قاعدتها فلافل بالدجاج والخضار', en='Falafel-Crust Pizza with Chicken and Vegetables',
    family='crust', protein='chicken',
    hook='بيتزا قاعدتها فلافل', hook_en='Pizza on a falafel crust',
    send='ابعتها لصاحبك اللي بيقول ما في بيتزا صحية',
    shape='الخلطة بتنفرد دائرة كبيرة', bake='القاعدة ذهبية من الفرن',
    fill=['الصلصة والجبنة', 'الدجاج والخضار', 'الجبنة بتذوب'], end='الشقفة بتنرفع',
    serves=4, makes_ar='بيتزا 26 سم، 8 شقف', makes_en='One 26 cm pizza, 8 slices', mix=520,
    ing=[I('chicken', 350, '350 غ صدر دجاج حلال', '350 g halal chicken breast'),
         I('olive_oil', 5, '5 غ زيت زيتون للدجاج', '5 g olive oil for the chicken'),
         I('passata', 150, '150 غ بندورة مهروسة (باساتا)', '150 g passata'),
         I('garlic', 3, 'نص فص ثوم مبشور', '½ garlic clove, grated'),
         I('spice', 2, 'ملعقة صغيرة زعتر أو أوريغانو ناشف', "1 tsp dried za'atar or oregano"),
         I('mozz_light', 100, '100 غ موزاريلا قليلة الدسم بشهادة حلال، مبشورة', '100 g light mozzarella (halal-certified), grated'),
         I('mushroom', 120, '120 غ فطر شرايح', '120 g mushrooms, sliced'),
         I('pepper', 100, '100 غ فليفلة ملونة شرايح', '100 g sweet pepper, sliced'),
         I('onion', 50, '50 غ بصل أحمر شرايح رقيقة', '50 g red onion, thinly sliced'),
         I('olives', 30, '30 غ زيتون أسود شرايح', '30 g black olives, sliced'),
         I('rocket', 40, '40 غ جرجير', '40 g rocket'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['سخّن الفرن على 220° (200° مروحة). اكبس 520 غ خلطة على ورق زبدة لدائرة 26 سم بسماكة 6 مم، وخلّي الحافة 1 سم أسمك شوي. رشّ السمسم على الحافة وادهن بالزيت.',
              'اخبز 15 دقيقة، اقلبها مع الورق على صينية تانية، شيل الورق، واخبز 5 دقائق كمان لتقرمش من الجهتين.',
              'الدجاج: ملّح، وحمّر بالزيت 5–6 دقائق كل جهة لحد 74°، وقطّعه شرايح.',
              'الصلصة: الباساتا والثوم والزعتر والملح، بدون طبخ.',
              'افرد الصلصة، وبعدين الموزاريلا والدجاج والفطر والفليفلة والبصل والزيتون. اخبز 8–10 دقائق لحد ما تذوب الجبنة.',
              'الجرجير فوق، وقطّعها 8 شقف.'],
    steps_en=['Heat the oven to 220°C (200°C fan). Press 520 g of mix on baking paper into a 26 cm round, 6 mm thick, with a slightly thicker 1 cm rim. Sprinkle sesame on the rim and brush with oil.',
              'Bake 15 minutes, flip it with the paper onto a second tray, peel off the paper and bake 5 more minutes to crisp both sides.',
              'Chicken: salt and sear in the oil 5-6 minutes a side, to 74°C, then slice.',
              "Sauce: the passata, garlic, za'atar and salt, uncooked.",
              'Spread the sauce, then the mozzarella, chicken, mushrooms, pepper, onion and olives. Bake 8-10 minutes until the cheese melts.',
              'Top with rocket and cut into 8 slices.'],
    hero=('A 26 cm round pizza on a thin crisp golden falafel crust with sesame on the rim, topped with bright tomato sauce, '
          'patches of melted light mozzarella, sliced grilled chicken, mushrooms, red and yellow pepper strips, red onion, '
          'black olives and fresh rocket. One slice is pulled slightly away, showing the green-edged crust.'))

add(n=20, slug='shrimp-tacos-falafel-shells', ar='تاكو جمبري بقشرة فلافل', en='Shrimp Tacos in Falafel Shells', family='taco', protein='shrimp',
    hook='تاكو جمبري… والقشرة فلافل', hook_en='Shrimp tacos… in falafel shells',
    send='ابعتها لصاحبك اللي بيعمل سهرة تاكو',
    shape='دوائر رقيقة بتتعلّق على شبك الفرن', bake='قشور تاكو مقرمشة',
    fill=['الجمبري بالبابريكا بيطش', 'كريمة الأفوكادو', 'البصل المخلل'], end='القضمة',
    serves=4, makes_ar='8 تاكو', makes_en='8 tacos', mix=560,
    ing=[I('shrimp', 500, '500 غ جمبري نيّ مقشّر', '500 g raw shrimp, peeled'),
         I('spice', 3, 'ملعقة صغيرة بابريكا مدخنة + رشة فلفل حار', '1 tsp smoked paprika + a pinch of chilli'),
         I('garlic', 6, 'فص ونص ثوم مبشور', '1½ garlic cloves, grated'),
         I('lemon', 20, '20 غ عصير ليمون للجمبري', '20 g lemon juice for the shrimp'),
         I('olive_oil', 8, '8 غ زيت زيتون', '8 g olive oil'),
         I('avocado', 150, 'حبة أفوكادو (150 غ لب)', '1 avocado (150 g flesh)'),
         I('yogurt0', 100, '100 غ لبن يوناني خالي الدسم', '100 g fat-free Greek yoghurt'),
         I('lemon', 10, '10 غ عصير ليمون للكريمة', '10 g lemon juice for the crema'),
         I('onion', 60, '60 غ بصل أحمر شرايح رقيقة', '60 g red onion, thinly sliced'),
         I('lemon', 10, '10 غ عصير ليمون للبصل', '10 g lemon juice for the onion'),
         I('cabbage', 150, '150 غ ملفوف أحمر مفروم رفيع', '150 g red cabbage, finely shredded'),
         I('coriander', 10, '10 غ كزبرة', '10 g coriander'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['القشور متل الوصفة 5: 70 غ خلطة لكل دائرة 15 سم بسماكة 3 مم، 10 دقائق مفرودة على 200° (180° مروحة)، وبعدين 8–10 دقائق معلّقة على شبك الفرن.',
              'البصل المخلل: البصل مع الليمون ورشة ملح، 15 دقيقة.',
              'كريمة الأفوكادو: الأفوكادو واللبن والليمون والملح بالخلاط لحد ما تنعم.',
              'الجمبري: اخلطه مع البابريكا والفلفل والثوم والملح. بمقلاة سخنة مع الزيت، دقيقة ونص لدقيقتين كل جهة لحد 63°، وبعدين الليمون.',
              'العبّي: ملفوف، جمبري، كريمة الأفوكادو، بصل مخلل، كزبرة. بتتقدّم فوراً.'],
    steps_en=['Make the shells as in recipe 5: 70 g of mix per 15 cm round, 3 mm thick, 10 minutes flat at 200°C (180°C fan), then 8-10 minutes hung over the oven rack.',
              'Pickled onion: the onion with the lemon juice and a pinch of salt, 15 minutes.',
              'Avocado crema: blend the avocado, yoghurt, lemon juice and salt until smooth.',
              'Shrimp: toss with the paprika, chilli, garlic and salt. In a hot pan with the oil, 1½-2 minutes a side, to 63°C, then the lemon juice.',
              'Fill: cabbage, shrimp, avocado crema, pickled onion, coriander. Serve at once.'],
    hero=('Four thin, crisp falafel taco shells, only 3 mm thick and rigid like tostadas, with a rough pebbly golden surface, sesame and green herb flecks, in U shapes lying on their sides in a row, packed with shredded purple '
          'cabbage, smoky paprika-charred shrimp, pale green avocado-yoghurt crema piped in lines, bright pink pickled red '
          'onion and coriander leaves. Lemon wedges; the front taco has a bite taken.'))

add(n=21, slug='falafel-bun-beef-burger', ar='برغر لحمة خبزه فلافل', en='Lean Beef Burger in a Falafel Bun', family='bun', protein='beef',
    hook='برغر خبزه فلافل', hook_en='A burger with a falafel bun',
    send='ابعتها لصاحبك اللي بيعمل دايت وبيحلم ببرغر',
    shape='أقراص بحلقة معدن', bake='الأقراص ذهبية من الفرن',
    fill=['البرغر بيطش بالمقلاة', 'الخس والبندورة', 'الصوص بيسيل'], end='القضمة الكبيرة',
    serves=4, makes_ar='4 برغر', makes_en='4 burgers', mix=440,
    ing=[I('beef5', 480, '480 غ لحمة بقر حلال مفرومة قليلة الدهن (5%)', '480 g lean minced halal beef (5% fat)'),
         I('olive_oil', 4, '4 غ زيت زيتون للمقلاة', '4 g olive oil for the pan'),
         I('spice', 2, 'فلفل أسود ونص ملعقة صغيرة بصل بودرة', 'Black pepper and ½ tsp onion powder'),
         I('lettuce', 60, '60 غ خس', '60 g lettuce'),
         I('tomato', 150, '150 غ بندورة شرايح سميكة', '150 g tomato, thick slices'),
         I('onion', 40, '40 غ بصل أحمر حلقات', '40 g red onion, in rings'),
         I('pickles', 60, '60 غ خيار مخلل شرايح', '60 g pickled cucumber, sliced'),
         I('yogurt0', 80, '80 غ لبن يوناني خالي الدسم', '80 g fat-free Greek yoghurt'),
         I('tahini', 15, '15 غ طحينة', '15 g tahini'),
         I('lemon', 5, '5 غ عصير ليمون ورشة بابريكا', '5 g lemon juice and a pinch of paprika'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). اكبس 55 غ خلطة بحلقة معدن 10 سم على ورق زبدة لقرص سماكته 8 مم. اعمل 8 أقراص، ورشّ السمسم على 4 منهم (هدول الوجه). ادهن بالزيت.',
              'اخبز 18–20 دقيقة، وقلّب بعد 10، لحد ما تتحمّر وتقسى.',
              'البرغر: 4 أقراص 120 غ، عرض 11 سم (بتنكمش)، واعمل غمّازة بإبهامك بالنص. ملح وفلفل وبصل بودرة. بمقلاة سخنة مع الزيت، 3–4 دقائق كل جهة لحد 71°.',
              'الصوص: اللبن والطحينة والليمون والبابريكا والملح.',
              'الترتيب: قرص، صوص، خس، برغر، بندورة، بصل، مخلل، صوص، وقرص السمسم فوق.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Press 55 g of mix into a 10 cm metal ring on baking paper to make a disc 8 mm thick. Make 8 discs and sprinkle sesame on 4 of them (the tops). Brush with oil.',
              'Bake 18-20 minutes, turning after 10, until golden and firm.',
              'Burgers: 4 patties of 120 g, 11 cm wide (they shrink), with a thumb dimple in the middle. Salt, pepper and onion powder. In a hot pan with the oil, 3-4 minutes a side, to 71°C.',
              'Sauce: the yoghurt, tahini, lemon juice, paprika and salt.',
              'Build: disc, sauce, lettuce, patty, tomato, onion, pickles, sauce, and the sesame disc on top.'],
    hero=('A burger on the stone whose bun is two flat baked falafel discs, 10 cm wide and only 8 mm thick, like large flat falafel patties with a rough sesame-studded golden surface (not a domed bread bun), holding a juicy seared beef patty, crisp '
          'lettuce, a thick tomato slice, red onion rings, pickles and a spill of creamy tahini-yoghurt sauce. A second '
          'burger behind is cut in half, showing the layers and the green inside of the bun.'))

add(n=22, slug='falafel-nachos-chicken', ar='ناتشوز فلافل بالدجاج', en='Falafel Nachos with Chicken', family='chips', protein='chicken',
    hook='ناتشوز… بس فلافل', hook_en='Nachos… but falafel',
    send='ابعتها لشلّة الماتش',
    shape='الخلطة بتنفرد رقيقة وبتنقطع مثلثات', bake='المثلثات بتقرمش',
    fill=['الدجاج والفاصوليا والجبنة', 'الجبنة بتذوب', 'السالسا واللبن'], end='مثلث بيترفع مع الجبنة',
    serves=4, makes_ar='صينية وحدة', makes_en='1 tray', mix=320,
    ing=[I('chickpea_flour', 20, '20 غ طحين حمص', '20 g chickpea flour'),
         I('chicken', 400, '400 غ صدر دجاج حلال', '400 g halal chicken breast'),
         I('spice', 4, 'ملعقة صغيرة كمون + ملعقة صغيرة بابريكا + نص ملعقة صغيرة ثوم بودرة', '1 tsp cumin + 1 tsp paprika + ½ tsp garlic powder'),
         I('lemon', 10, '10 غ عصير ليمون للدجاج', '10 g lemon juice for the chicken'),
         I('olive_oil', 5, '5 غ زيت زيتون', '5 g olive oil'),
         I('black_beans', 200, '200 غ فاصوليا سودا مسلوقة ومشطوفة', '200 g cooked black beans, rinsed'),
         I('mozz_light', 60, '60 غ موزاريلا قليلة الدسم بشهادة حلال', '60 g light mozzarella (halal-certified)'),
         I('tomato', 250, '250 غ بندورة مكعبات صغار', '250 g tomato, finely diced'),
         I('onion', 50, '50 غ بصل أحمر مفروم', '50 g red onion, chopped'),
         I('chilli', 10, 'فلفلة خضرا حارة (10 غ)', '1 green chilli (10 g)'),
         I('coriander', 10, '10 غ كزبرة', '10 g coriander'),
         I('lemon', 15, '15 غ عصير ليمون للسالسا', '15 g lemon juice for the salsa'),
         I('yogurt0', 150, '150 غ لبن يوناني خالي الدسم', '150 g fat-free Greek yoghurt'),
         I('avocado', 100, '100 غ أفوكادو مكعبات', '100 g avocado, diced'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). اخلط 320 غ خلطة مع 20 غ طحين حمص، وافردها بين ورقتين زبدة لمستطيل 30×35 سم بسماكة 2–3 مم. شيل الورقة الفوقانية، علّم مثلثات 6 سم بالسكين، رشّ السمسم وبخّ الزيت.',
              'اخبز 14–18 دقيقة لحد ما تقرمش وتغمق الأطراف. كسّرها على الخطوط، ورجّع القطع الفاتحة من النص 3 دقائق.',
              'الدجاج: بمي مملحة على نار هادية 14–16 دقيقة لحد 74°، فرّطه بشوكتين، واخلطه مع البهارات والليمون والزيت.',
              'السالسا: البندورة والبصل والفلفل والكزبرة والليمون والملح.',
              'على صينية: المثلثات، الدجاج، الفاصوليا، الموزاريلا. 4–5 دقائق بالفرن لتذوب الجبنة.',
              'فوقها السالسا والأفوكادو ونقاط اللبن.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Mix 320 g of mix with 20 g chickpea flour and roll between two sheets of baking paper into a 30 x 35 cm sheet, 2-3 mm thick. Peel off the top sheet, score 6 cm triangles with a knife, sprinkle sesame and spray with oil.',
              'Bake 14-18 minutes until crisp and dark at the edges. Break along the lines and return the paler middle pieces for 3 minutes.',
              'Chicken: poach in simmering salted water 14-16 minutes, to 74°C, shred with two forks and toss with the spices, lemon juice and oil.',
              'Salsa: the tomato, onion, chilli, coriander, lemon juice and salt.',
              'On a tray: the triangles, chicken, beans and mozzarella. 4-5 minutes in the oven to melt the cheese.',
              'Top with the salsa, avocado and dollops of yoghurt.'],
    hero=('A dark sheet tray of thin, crisp triangular falafel chips, only 2-3 mm thin like tortilla chips, rough, deep golden and green-flecked with sesame, layered with spiced shredded chicken, '
          'black beans, melted light mozzarella in places, fresh tomato pico de gallo, diced avocado, dollops of thick white '
          'yoghurt, green chilli slices and coriander. One chip in front is lifted with a short stretch of cheese.'))

add(n=23, slug='falafel-boats-salmon-avocado', ar='قوارب فلافل بالسلمون والأفوكادو', en='Falafel Boats with Salmon and Avocado', family='boat', protein='salmon',
    hook='قوارب فلافل… بالسلمون', hook_en='Falafel boats… with salmon',
    send='ابعتها لصاحبتك اللي بتحب السلمون',
    shape='كرة خلطة بتنفرد قارب، والمعلقة بتحفر النص', bake='القوارب ذهبية طالعة من الفرن',
    fill=['لبن الشبت', 'أفوكادو وخيار', 'قطع السلمون'], end='القضمة',
    serves=4, makes_ar='8 قوارب صغار', makes_en='8 small boats', mix=560,
    ing=[I('salmon', 400, '400 غ فيليه سلمون بدون جلد', '400 g skinless salmon fillet'),
         I('lemon', 15, '15 غ عصير ليمون للسلمون', '15 g lemon juice for the salmon'),
         I('yogurt0', 120, '120 غ لبن يوناني خالي الدسم', '120 g fat-free Greek yoghurt'),
         I('dill', 8, '8 غ شبت مفروم', '8 g dill, chopped'),
         I('avocado', 150, 'حبة أفوكادو (150 غ لب)، مكعبات 5 مم', '1 avocado (150 g flesh), 5 mm dice'),
         I('cucumber', 150, '150 غ خيار مكعبات 5 مم', '150 g cucumber, 5 mm dice'),
         I('onion', 40, '40 غ بصل أحمر شرايح رقيقة', '40 g red onion, thinly sliced'),
         I('lemon', 10, '10 غ عصير ليمون للبصل', '10 g lemon juice for the onion'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['القوارب متل الوصفة 1، بس أصغر: 70 غ للقارب، طول 11 سم وعرض 5 سم، جدران 1 سم. 20–22 دقيقة على 200° (180° مروحة).',
              'السلمون: على ورق، ملح، 12–14 دقيقة على 200° لحد 63°. اعصر الليمون وفرّطه قطع كبار.',
              'البصل: مع 10 غ ليمون ورشة ملح، 10 دقائق.',
              'لبن الشبت: اللبن والشبت والملح. الأفوكادو والخيار مع رشة ملح.',
              'عبّي: لبن الشبت، الأفوكادو والخيار، قطع السلمون، البصل المخلل، وشبت.'],
    steps_en=['Make the boats as in recipe 1 but smaller: 70 g each, 11 cm long and 5 cm wide, with 1 cm walls. 20-22 minutes at 200°C (180°C fan).',
              'Salmon: on paper with salt, 12-14 minutes at 200°C, to 63°C. Squeeze over the lemon juice and break into large flakes.',
              'Onion: with the 10 g lemon juice and a pinch of salt, 10 minutes.',
              'Dill yoghurt: the yoghurt, dill and salt. The avocado and cucumber with a pinch of salt.',
              'Fill: dill yoghurt, avocado and cucumber, salmon flakes, pickled onion and dill.'],
    hero=('Six small boat-shaped baked falafel shells, 11 cm long with pointed ends, in two neat rows on the stone. Each '
          'is filled with white dill yoghurt, diced avocado and cucumber, large flakes of pink roasted salmon, pink pickled '
          'onion and dill fronds. The front boat is broken at one end, showing the crisp golden wall and the green inside.'))

add(n=24, slug='falafel-crust-quiche', ar='كيش قاعدته فلافل', en='Falafel-Crust Quiche', family='quiche', protein='egg',
    hook='كيش قاعدته فلافل', hook_en='Quiche on a falafel crust',
    send='ابعتها لأمك، فطور العيلة يوم الجمعة',
    shape='الخلطة بتنكبس بقالب تارت كبير', bake='القاعدة ذهبية',
    fill=['السبانخ والفيتا', 'خليط البيض بينصب', 'البندورة فوق'], end='الشقفة بتنقطع',
    serves=4, makes_ar='كيش 23 سم، 8 شقف', makes_en='One 23 cm quiche, 8 slices', mix=450,
    ing=[I('egg', 200, '4 بيضات (200 غ)', '4 eggs (200 g)'),
         I('egg_white', 300, '300 غ بياض بيض (سايل أو من 9 بيضات)', '300 g egg whites (liquid, or from 9 eggs)'),
         I('cottage', 200, '200 غ جبنة قريش قليلة الدسم', '200 g low-fat cottage cheese'),
         I('spinach', 200, '200 غ سبانخ طازة', '200 g fresh spinach'),
         I('feta', 60, '60 غ فيتا بشهادة حلال', '60 g feta (halal-certified)'),
         I('tomato', 120, '120 غ بندورة كرزية', '120 g cherry tomatoes'),
         I('spring_onion', 30, '30 غ بصل أخضر', '30 g spring onion'),
         I('spice', 2, 'فلفل أسود ورشة جوزة الطيب', 'Black pepper and a pinch of nutmeg'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). ادهن قالب تارت 23 سم بقاع بينفك (عمق 3 سم). اكبس 450 غ خلطة: القاع 6 مم والجوانب لحد الحافة. رشّ السمسم وادهن بالزيت، واخبز 18 دقيقة.',
              'السبانخ: دقيقتين بمقلاة ناشفة، اعصرها وافرمها.',
              'اخفق البيض وبياض البيض والقريش والفلفل وجوزة الطيب والملح.',
              'نزّل الفرن لـ180° (160° مروحة). بالقاعدة: السبانخ والبصل الأخضر والفيتا، وصبّ البيض، وحط البندورة أنصاف ووجها لفوق.',
              'اخبز 28–32 دقيقة لحد ما يتماسك والنص يرجف شوي (71°). ريّحه 10 دقائق قبل ما تقطّعه 8 شقف.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Oil a 23 cm loose-bottomed tart tin, 3 cm deep. Press in 450 g of mix: 6 mm base and the sides up to the rim. Sprinkle sesame, brush with oil and bake 18 minutes.',
              'Spinach: 2 minutes in a dry pan, squeeze and chop.',
              'Whisk the eggs, egg whites, cottage cheese, pepper, nutmeg and salt.',
              'Lower the oven to 180°C (160°C fan). Into the shell: the spinach, spring onion and feta; pour in the eggs and set the halved tomatoes on top, cut side up.',
              'Bake 28-32 minutes until set with a slight wobble in the centre (71°C). Rest 10 minutes before cutting into 8 slices.'],
    hero=('A 23 cm quiche in a deep golden falafel crust with a fluted sesame rim, on the stone, with one slice cut and '
          'lifted out: a light set filling of egg and cottage cheese flecked with dark spinach, white feta and spring onion, '
          'halved cherry tomatoes baked on top. The cut edge of the crust shows the green inside.'))

add(n=25, slug='zucchini-boats-shrimp-falafel-crust', ar='قوارب كوسا بالجمبري وغطا فلافل', en='Courgette Boats with Shrimp and a Falafel Crust',
    family='vegboat', protein='shrimp',
    hook='قوارب كوسا بغطا فلافل', hook_en='Courgette boats, falafel lid',
    send='ابعتها لأمك، كوسا محشي بس بالجمبري',
    shape='الكوسا بتنحفر وبتنحشى', bake='الغطا ذهبي من الفرن',
    fill=['جمبري بالبندورة', 'فتات الفلافل فوق', 'فيتا وبقدونس'], end='المعلقة بتكسر الغطا',
    serves=4, makes_ar='8 أنصاف كوسا', makes_en='8 courgette halves', mix=200,
    ing=[I('zucchini', 800, '4 كوسايات وسط (800 غ)', '4 medium courgettes (800 g)'),
         I('shrimp', 400, '400 غ جمبري نيّ مقشّر، قطع 2 سم', '400 g raw shrimp, peeled, in 2 cm pieces'),
         I('passata', 200, '200 غ بندورة مهروسة', '200 g passata'),
         I('onion', 80, '80 غ بصل مفروم', '80 g onion, chopped'),
         I('garlic', 8, '2 فص ثوم', '2 garlic cloves'),
         I('olive_oil', 8, '8 غ زيت زيتون', '8 g olive oil'),
         I('spice', 2, 'نص ملعقة صغيرة كمون ورشة فلفل حار', '½ tsp cumin and a pinch of chilli'),
         I('chickpea_flour', 10, '10 غ طحين حمص', '10 g chickpea flour'),
         I('feta', 40, '40 غ فيتا بشهادة حلال', '40 g feta (halal-certified)'),
         I('parsley', 10, '10 غ بقدونس', '10 g parsley'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). قصّ الكوسا نصين بالطول، وافرّغها بمعلقة وخلّي الجدران 7 مم. افرم اللب.',
              'رصّ الأنصاف ووجها لفوق على صينية عليها ورق، ملّحها، واخبزها 10 دقائق.',
              'بالزيت: البصل 4 دقائق، الثوم، لب الكوسا 3 دقائق، الباساتا والكمون والفلفل والملح 5 دقائق. ضيف الجمبري دقيقة وحدة بس (بيكمّل بالفرن)، وشيلها عن النار.',
              'الفتات: افرك 200 غ خلطة مع 10 غ طحين حمص بأصابعك لحبيبات بحجم الحمّص.',
              'عبّي القوارب، وغطّيها بالفتات واكبسه خفيف (5 مم)، وفتّت الفيتا فوقه، وبخّ الزيت.',
              'اخبز 15–18 دقيقة لحد ما يتحمّر الغطا ويقرمش والجمبري يوصل 63°. بقدونس فوق.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Halve the courgettes lengthways and hollow them with a spoon, leaving 7 mm walls. Chop the scooped flesh.',
              'Lay the halves cut side up on a lined tray, salt them and bake 10 minutes.',
              'In the oil: onion 4 minutes, garlic, the chopped flesh 3 minutes, then the passata, cumin, chilli and salt for 5 minutes. Add the shrimp for 1 minute only (they finish in the oven) and take off the heat.',
              'Crumble: rub 200 g of mix with 10 g chickpea flour between your fingers into pea-sized crumbs.',
              'Fill the boats, cover with the crumble pressed lightly (5 mm), crumble the feta over and spray with oil.',
              'Bake 15-18 minutes until the crust is golden and crisp and the shrimp reach 63°C. Parsley on top.'],
    hero=('Four courgette halves as boats on a dark baking tray, filled with tomato-garlic shrimp and topped with a crunchy '
          'golden falafel crumble crust, small crumbs of feta and parsley. One boat on a plate in front is cut across, '
          'showing juicy pink shrimp and tender green courgette under the crisp green-gold crust.'))

add(n=26, slug='falafel-bowl-shawarma-fattoush', ar='صحن فلافل بيتاكل مع فتوش الشاورما', en='Edible Falafel Bowl with Shawarma Fattoush',
    family='bowl', protein='chicken',
    hook='فتوش بصحن من الفلافل', hook_en='Fattoush in a falafel bowl',
    send='ابعتها لصاحبتك اللي زهقت من السلطة',
    shape='الخلطة بتنكبس على ظهر وعاء', bake='صحن فلافل كامل بيطلع عن الوعاء',
    fill=['الفتوش بينخلط', 'شرايح الشاورما', 'رمان وسماق'], end='شقفة من الصحن بتنكسر',
    serves=2, makes_ar='صحنين', makes_en='2 bowls', mix=280,
    ing=[I('chicken', 300, '300 غ صدر دجاج حلال', '300 g halal chicken breast'),
         I('spice', 4, 'ملعقة صغيرة بهار شاورما', '1 tsp shawarma spice'),
         I('yogurt0', 30, '30 غ لبن يوناني خالي الدسم', '30 g fat-free Greek yoghurt'),
         I('lemon', 10, '10 غ عصير ليمون للدجاج', '10 g lemon juice for the chicken'),
         I('garlic', 4, 'فص ثوم', '1 garlic clove'),
         I('olive_oil', 4, '4 غ زيت زيتون للدجاج', '4 g olive oil for the chicken'),
         I('lettuce', 120, '120 غ خس روماني', '120 g romaine'),
         I('tomato', 150, '150 غ بندورة', '150 g tomato'),
         I('cucumber', 150, '150 غ خيار', '150 g cucumber'),
         I('radish', 60, '60 غ فجل', '60 g radish'),
         I('onion', 30, '30 غ بصل أخضر أو أحمر', '30 g spring or red onion'),
         I('mint', 5, '5 غ نعنع', '5 g mint'),
         I('parsley', 15, '15 غ بقدونس', '15 g parsley'),
         I('spice', 2, 'ملعقة صغيرة سماق', '1 tsp sumac'),
         I('lemon', 20, '20 غ عصير ليمون للفتوش', '20 g lemon juice for the fattoush'),
         I('olive_oil', 4, '4 غ زيت زيتون (ملعقة صغيرة) للفتوش', '4 g olive oil (1 tsp) for the fattoush'),
         I('pom_molasses', 10, '10 غ دبس رمان (2 ملعقة صغيرة)', '10 g pomegranate molasses (2 tsp)'),
         I('pomegranate', 60, '60 غ حب رمان', '60 g pomegranate seeds'),
         I('salt', 3, 'حوالي 3 غ ملح', 'About 3 g salt')],
    steps_ar=['الصحون متل الوصفة 10: 140 غ خلطة على ضهر كل وعاء 14 سم ملفوف بالألمنيوم، 22 دقيقة على 200° (180° مروحة)، و5 دقائق على قاعه.',
              'الدجاج: تبّله بالبهار واللبن والليمون والثوم والملح 30 دقيقة، وحمّره بالزيت 5–6 دقائق كل جهة لحد 74°. قطّعه شرايح.',
              'الفتوش: قطّع الخضرا 1.5 سم. الصلصة: الليمون والزيت ودبس الرمان والسماق والملح. اخلطهم قبل التقديم مباشرة.',
              'عبّي الصحون بالفتوش، وفوقه الدجاج وحب الرمان ورشة سماق. الصحن نفسه هو القرمشة بدل الخبز المقلي.'],
    steps_en=['Make the bowls as in recipe 10: 140 g of mix over each foil-wrapped 14 cm bowl, 22 minutes at 200°C (180°C fan), then 5 minutes upright.',
              'Chicken: marinate with the spice, yoghurt, lemon juice, garlic and salt for 30 minutes and sear in the oil 5-6 minutes a side, to 74°C. Slice.',
              'Fattoush: cut the vegetables into 1.5 cm pieces. Dressing: the lemon juice, oil, pomegranate molasses, sumac and salt. Toss just before serving.',
              'Fill the bowls with the fattoush and top with the chicken, pomegranate seeds and a pinch of sumac. The bowl is the crunch instead of fried bread.'],
    hero=('A deep golden bowl made of baked falafel, 14 cm wide with a crisp rippled rim, overflowing with fresh fattoush: '
          'romaine, tomato, cucumber, pink radish slices, mint and parsley glistening with dressing, topped with sliced '
          'golden shawarma chicken, ruby pomegranate seeds and a dusting of deep red sumac. A broken piece of the rim '
          'leans against it, showing the green inside.'))

add(n=27, slug='peppers-kofta-falafel-lid', ar='فليفلة محشية كفتة بغطا فلافل', en='Peppers Stuffed with Kofta under a Falafel Lid',
    family='vegboat', protein='beef',
    hook='فليفلة بغطا فلافل', hook_en='Peppers with a falafel lid',
    send='ابعتها لستّك، محشي جديد',
    shape='الفليفلة بتنحشى كفتة وبيتسكّر عليها غطا فلافل', bake='الأغطية ذهبية',
    fill=['الصلصة حواليها', 'السكين بتقسمها', 'لبن بالثوم'], end='القضمة',
    serves=4, makes_ar='8 أنصاف فليفلة', makes_en='8 pepper halves', mix=240,
    ing=[I('pepper', 600, '4 حبات فليفلة ملونة كبار (600 غ)', '4 large sweet peppers (600 g)'),
         I('beef5', 400, '400 غ لحمة بقر حلال مفرومة قليلة الدهن (5%)', '400 g lean minced halal beef (5% fat)'),
         I('onion', 80, '80 غ بصل مبشور ومعصور', '80 g onion, grated and squeezed'),
         I('parsley', 15, '15 غ بقدونس', '15 g parsley'),
         I('spice', 3, 'ملعقة صغيرة سبع بهارات', '1 tsp seven spices'),
         I('passata', 200, '200 غ بندورة مهروسة', '200 g passata'),
         I('yogurt0', 150, '150 غ لبن يوناني خالي الدسم', '150 g fat-free Greek yoghurt'),
         I('garlic', 4, 'فص ثوم مبشور', '1 garlic clove, grated'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة). قصّ الفليفلة نصين من عند العنق ونظّفها من البذر. رصّها ووجها لفوق على صينية عليها ورق، 10 دقائق بالفرن.',
              'الحشوة: اللحمة والبصل المعصور والبقدونس والبهارات والملح و100 غ من الباساتا.',
              'عبّي كل نص بـ50 غ حشوة نيّة وسوّي وجهها.',
              'افرد 30 غ خلطة بين ورقتين لغطا رقيق 5 مم بشكل الفليفلة، وحطه فوق. بخّ الزيت ورشّ السمسم.',
              'صبّ باقي الباساتا حوالين الفليفلة واخبزها 25–30 دقيقة لحد ما تتحمّر الأغطية والحشوة توصل 71°.',
              'اللبن بالثوم والملح جنبها.'],
    steps_en=['Heat the oven to 200°C (180°C fan). Halve the peppers through the stem and remove the seeds. Lay them cut side up on a lined tray and bake 10 minutes.',
              'Filling: the beef, squeezed onion, parsley, spices, salt and 100 g of the passata.',
              'Fill each half with 50 g of raw filling and level the top.',
              'Press 30 g of mix between two sheets of paper into a thin 5 mm lid the shape of the pepper and lay it on top. Spray with oil and sprinkle sesame.',
              'Pour the rest of the passata around the peppers and bake 25-30 minutes until the lids are golden and the filling reaches 71°C.',
              'Serve with the yoghurt mixed with garlic and salt.'],
    hero=('Eight halves of red, yellow and orange sweet peppers in a dark baking dish, each topped with a golden '
          'sesame-studded falafel lid, sitting in a little bubbling tomato sauce. One half on a plate in front is cut '
          'across, showing juicy spiced beef kofta under the crisp green-gold lid, with a spoon of garlic yoghurt beside it.'))

add(n=28, slug='falafel-crusted-chicken-tenders', ar='تندر دجاج بقشرة فلافل', en='Falafel-Crusted Chicken Tenders', family='coat', protein='chicken',
    hook='تندر بقشرة فلافل', hook_en='Tenders in a falafel crust',
    send='ابعتها لولادك، تندر بلا قلي',
    shape='أصابع الدجاج بتتغطى بفتات الفلافل', bake='التندر ذهبي على الشبك',
    fill=['صوص الطحينة الحار', 'عيدان الجزر والخيار', 'تغميسة'], end='القضمة بقرمشة',
    serves=4, makes_ar='12 قطعة', makes_en='12 tenders', mix=300,
    ing=[I('chicken', 600, '600 غ صدر دجاج حلال، 12 إصبع عرض 2 سم', '600 g halal chicken breast, in 12 strips 2 cm wide'),
         I('chickpea_flour', 30, '30 غ طحين حمص', '30 g chickpea flour'),
         I('egg_white', 66, 'بياض 2 بيضة (66 غ)، مخفوق', '2 egg whites (66 g), beaten'),
         I('olive_oil', 8, '8 غ زيت زيتون بالبخاخ', '8 g olive oil, sprayed'),
         I('spice', 2, 'بابريكا وفلفل أسود', 'Paprika and black pepper'),
         I('yogurt0', 150, '150 غ لبن يوناني خالي الدسم', '150 g fat-free Greek yoghurt'),
         I('tahini', 15, '15 غ طحينة', '15 g tahini'),
         I('lemon', 10, '10 غ عصير ليمون', '10 g lemon juice'),
         I('chilli_paste', 5, '5 غ معجون فلفل حار', '5 g chilli paste'),
         I('carrot', 150, '150 غ جزر عيدان', '150 g carrot sticks'),
         I('cucumber', 150, '150 غ خيار عيدان', '150 g cucumber sticks'),
         I('salt', 4, 'حوالي 4 غ ملح', 'About 4 g salt')],
    steps_ar=['سخّن الفرن على 220° (200° مروحة)، وحط شبك مدهون فوق صينية عليها ورق.',
              'الفتات: 300 غ خلطة مع 30 غ طحين حمص، 10 ضغطات بالمحضّرة.',
              'تبّل الدجاج بالملح والبابريكا والفلفل. اغمسه ببياض البيض، واكبسه بالفتات لطبقة 3–4 مم.',
              'رصّه على الشبك بعيد عن بعض 1 سم، بخّ الزيت، واخبزه 16–18 دقيقة لحد ما يتحمّر ويقرا 74° بأسمك قطعة.',
              'التغميسة: اللبن والطحينة والليمون ومعجون الفلفل والملح. قدّمه مع عيدان الجزر والخيار.'],
    steps_en=['Heat the oven to 220°C (200°C fan) and set an oiled rack over a lined tray.',
              'Crumbs: 300 g of mix with 30 g chickpea flour, 10 pulses in the processor.',
              'Season the chicken with salt, paprika and pepper. Dip in the egg white and press into the crumbs to a 3-4 mm coat.',
              'Lay on the rack 1 cm apart, spray with oil and bake 16-18 minutes until golden and the thickest piece reads 74°C.',
              'Dip: the yoghurt, tahini, lemon juice, chilli paste and salt. Serve with the carrot and cucumber sticks.'],
    hero=('A pile of chicken tenders in a craggy green-gold falafel crust on the stone, one broken open to show juicy white '
          'chicken inside the crisp herb-green coat. A bowl of pale orange spicy tahini-yoghurt dip, and bright carrot and '
          'cucumber sticks standing in a small stoneware cup.'))

add(n=29, slug='falafel-flatbread-tuna', ar='رقاقة فلافل بسلطة التونة', en='Falafel Flatbreads with Tuna Salad', family='flatbread', protein='tuna',
    hook='رقاقة فلافل بالتونة', hook_en='A falafel flatbread with tuna',
    send='ابعتها لزميلك اللي غداه تونة كل يوم',
    shape='الخلطة الخشنة بتنفرد رقيقة بين ورقتين', bake='رقاقة فلافل ذهبية مقرمشة',
    fill=['سلطة التونة', 'خس وبندورة وخيار', 'السكين بتقطعها أربع شقف'], end='الشقفة بتنرفع والقضمة',
    serves=4, makes_ar='4 رقاقات (18 سم)', makes_en='4 flatbreads (18 cm)', mix=400,
    ing=[I('egg', 50, 'بيضة (50 غ)', '1 egg (50 g)'),
         I('tuna_can', 320, '2 علبة تونة بالمي، مصفّاة (320 غ)', '2 tins tuna in water, drained (320 g)'),
         I('yogurt0', 100, '100 غ لبن يوناني خالي الدسم', '100 g fat-free Greek yoghurt'),
         I('lemon', 15, '15 غ عصير ليمون', '15 g lemon juice'),
         I('onion', 40, '40 غ بصل أحمر مفروم ناعم', '40 g red onion, finely chopped'),
         I('celery', 60, '60 غ كرفس مكعبات صغار', '60 g celery, finely diced'),
         I('parsley', 15, '15 غ بقدونس', '15 g parsley'),
         I('capers', 15, '15 غ قبار مصفّى', '15 g capers, drained'),
         I('corn', 80, '80 غ ذرة حلوة', '80 g sweetcorn'),
         I('lettuce', 80, '80 غ خس', '80 g lettuce'),
         I('tomato', 150, '150 غ بندورة شرايح', '150 g tomato, sliced'),
         I('cucumber', 150, '150 غ خيار شرايح', '150 g cucumber, sliced'),
         I('spice', 1, 'فلفل أسود', 'Black pepper'),
         I('salt', 2, 'رشة ملح', 'A pinch of salt')],
    steps_ar=['سخّن الفرن على 200° (180° مروحة) وبطّن صينيتين بورق زبدة.',
              'اخلط 400 غ خلطة مع البيضة بإيدك، بدون محضّرة: الخلطة لازم تضل خشنة متل الفلافل، مش عجينة ناعمة متل الخبز.',
              'لكل رقاقة: 100 غ خلطة بين ورقتين زبدة، افردها بالشوبك لدائرة 18 سم بسماكة 4–5 مم. شيل الورقة الفوقانية، رشّ السمسم وادهن بالزيت.',
              'اخبز 16–18 دقيقة لحد ما تتحمّر الأطراف وتتماسك كلها. اقلبها مع الورق، شيل الورق، ورجّعها 3 دقائق لتقرمش من تحت.',
              'سلطة التونة: التونة واللبن والليمون والبصل والكرفس والبقدونس والقبار والذرة والفلفل.',
              'على كل رقاقة: خس، بندورة وخيار، وكومة سلطة تونة. قطّعها 4 شقف متل البيتزا بسكين حادة: بتتقدّم مفتوحة، ما بتنطوي، لأنها فلافل مش خبز.'],
    steps_en=['Heat the oven to 200°C (180°C fan) and line two trays with baking paper.',
              'Mix 400 g of the mix with the egg by hand, not in the processor: it must stay coarse like falafel, not a smooth dough like bread.',
              'For each flatbread put 100 g of mix between two sheets of baking paper and roll into an 18 cm round, 4-5 mm thick. Peel off the top sheet, sprinkle sesame and brush with oil.',
              'Bake 16-18 minutes until the edges are golden and the whole round is set. Flip it with the paper, peel the paper off and bake 3 more minutes to crisp the underside.',
              'Tuna salad: the tuna, yoghurt, lemon juice, onion, celery, parsley, capers, sweetcorn and pepper.',
              'Top each flatbread with lettuce, tomato and cucumber and a mound of tuna salad. Cut into 4 wedges like a pizza with a sharp knife: it is served open, not folded, because it is falafel, not bread.'],
    hero=('Two round open-faced falafel flatbreads, 18 cm across and only 5 mm thin, on the stone. The flatbread itself is '
          'pressed baked falafel: a rough, pebbly, deep-golden surface studded with sesame seeds and tiny flecks of green '
          'herbs, crisp darker edges, and where a wedge is cut away a coarse bright-green crumbly falafel interior shows. '
          'Each is topped with crisp lettuce, sliced tomato and cucumber and a generous mound of creamy tuna salad flecked '
          'with parsley, sweetcorn and capers. One is cut into four wedges like a pizza and one wedge is lifted slightly. '
          'It must read as falafel, not bread: no smooth crust, no airy crumb, no pita, no tortilla, no flour dusting.'))

add(n=30, slug='kofta-falafel-heart-tahini', ar='كفتة قلبها فلافل بصوص الطحينة', en='Kofta with a Falafel Heart in Tahini Sauce',
    family='reverse', protein='beef',
    hook='كفتة قلبها فلافل', hook_en='Kofta with a falafel heart',
    send='ابعتها لستّك، كفتة بطحينة قلبها مفاجأة',
    shape='كرة الكفتة بتنلف حوالين كرة فلافل', bake='الكفتة بصوص الطحينة بالفرن',
    fill=['الصوص بيغلي عالأطراف', 'وحدة بتنقسم نصين', 'الفلافل الخضرا بالنص'], end='القضمة',
    serves=4, makes_ar='12 كرة', makes_en='12 meatballs', mix=180,
    ing=[I('beef5', 600, '600 غ لحمة بقر حلال مفرومة قليلة الدهن (5%)', '600 g lean minced halal beef (5% fat)'),
         I('onion', 80, '80 غ بصل مبشور ومعصور', '80 g onion, grated and squeezed'),
         I('parsley', 15, '15 غ بقدونس مفروم ناعم', '15 g parsley, finely chopped'),
         I('spice', 4, 'ملعقة صغيرة ونص سبع بهارات', '1½ tsp seven spices'),
         I('tahini', 40, '40 غ طحينة', '40 g tahini'),
         I('yogurt0', 200, '200 غ لبن يوناني خالي الدسم', '200 g fat-free Greek yoghurt'),
         I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
         I('garlic', 4, 'فص ثوم مبشور', '1 garlic clove, grated'),
         I('water', 80, '80 غ مي', '80 g water'),
         I('pine_nuts', 10, '10 غ صنوبر محمّص', '10 g toasted pine nuts'),
         I('tomato', 150, '150 غ بندورة', '150 g tomato'),
         I('cucumber', 150, '150 غ خيار', '150 g cucumber'),
         I('lemon', 10, '10 غ عصير ليمون للسلطة', '10 g lemon juice for the salad'),
         I('salt', 5, 'حوالي 5 غ ملح', 'About 5 g salt')],
    steps_ar=['كوّر 12 حبة فلافل، 15 غ للحبة، وحطها بالفريزر 15 دقيقة لتقسى.',
              'الكفتة: اللحمة والبصل المعصور والبقدونس والسبع بهارات والملح، اعجنهم دقيقة، وقسّمها 12 قطعة 50 غ.',
              'افرد كل قطعة على كف مبلول، حط حبة فلافل بالنص، سكّرها وملّسها كرة.',
              'سخّن الفرن على 220° (200° مروحة). رصّ الكرات بصينية فرن بعيدة عن بعض 2 سم، واخبزها 12 دقيقة.',
              'الصوص: اخفق الطحينة واللبن والليمون والثوم والمي والملح.',
              'صبّ الصوص حوالين الكرات (مش فوقها)، ورجّعها 8–10 دقائق لحد ما يغلي الصوص على الأطراف والكفتة توصل 71°. صنوبر وبقدونس فوق، والسلطة جنبها.'],
    steps_en=['Roll 12 falafel balls of 15 g and freeze them for 15 minutes until firm.',
              'Kofta: knead the beef, squeezed onion, parsley, seven spices and salt for 1 minute and divide into 12 portions of 50 g.',
              'Flatten each portion on a wet palm, set a falafel ball in the middle, close and smooth into a ball.',
              'Heat the oven to 220°C (200°C fan). Set the balls 2 cm apart in a baking dish and bake 12 minutes.',
              'Sauce: whisk the tahini, yoghurt, lemon juice, garlic, water and salt.',
              'Pour the sauce around the balls (not over them) and bake 8-10 more minutes, until bubbling at the edges and the kofta reaches 71°C. Finish with pine nuts and parsley, with the salad alongside.'],
    hero=('A dark baking dish of browned beef kofta balls nestled in creamy bubbling tahini-yoghurt sauce, scattered with '
          'toasted pine nuts and parsley. One meatball in front is cut in half, revealing a bright herb-green falafel heart '
          'inside the juicy beef, a surprise colour against the cream sauce.'))


# The owner, 19 Dec: «2 الباقيات نانو بنانا. وقف بطلت اقدر اولد، خلص امشي على 28 وصفة». No image for 13 (salmon tarts)
# or 30 (kofta with a falafel heart), so both wait in SPARE and the other 28 are numbered 1-28 in the same order.
SPARE = [r for r in R if r['n'] in (13, 30)]
R = [r for r in R if r['n'] not in (13, 30)]
for _i, _r in enumerate(R, 1):
    _r['was'] = _r['n']
    _r['n'] = _i


# ---------- second fillings ----------
# A second filling for a recipe of the 28: the same base, shape and bake, another filling. It is not a new number, so
# the book stays at 28 (the owner, 23 Dec: «ما بدنا نطلع عن الكتاب حاليا، خلينا نخلص 28»).
# N° 5's: the owner, 25 Dec: «بدنا نغير الحشوة الموجودة في الكتاب», then «نعمل تاكو فلافل مع اللبنة والشمندر الزهرية
# والدجاج المشوي والجرجير واللوز والمحمص». Evidence: research/swipe-2026-12-25-taco-fillings.md. Not cooked yet: the
# owner tests it in his kitchen, as the 28.
_five = next(r for r in R if r['slug'] == 'fish-tacos-falafel-shells')
ALT = [dict(
    of=_five['n'], slug='beet-chicken-tacos-falafel-shells', protein='chicken', family='taco',
    ar='تاكو فلافل باللبنة الزهرية والدجاج المشوي', en='Falafel Tacos with Pink Beetroot Labneh and Grilled Chicken',
    serves=4, makes_ar='8 تاكو', makes_en='8 tacos', mix=560,
    ing=[I('chicken', 480, '480 غ صدر دجاج حلال', '480 g halal chicken breast'),
         I('spice', 4, 'ملعقة صغيرة كمون + ملعقة صغيرة بابريكا', '1 tsp cumin + 1 tsp paprika'),
         I('olive_oil', 8, '8 غ زيت زيتون للدجاج', '8 g olive oil for the chicken'),
         I('beet', 150, '150 غ شمندر مسلوق ومقشّر، بارد', '150 g boiled, peeled beetroot, cold'),
         I('yogurt0', 150, '150 غ لبنة خالية الدسم (أو لبن يوناني خالي الدسم مصفّى بشاشة ساعتين)',
           '150 g fat-free labneh (or fat-free Greek yoghurt strained in a cloth for 2 hours)'),
         I('lemon', 10, '10 غ عصير ليمون (2 ملعقة صغيرة)', '10 g lemon juice (2 tsp)'),
         I('garlic', 3, 'فص ثوم صغير (3 غ)', '1 small garlic clove (3 g)'),
         I('rocket', 40, '40 غ جرجير، مغسول وناشف', '40 g rocket, washed and dried'),
         I('almonds', 15, '15 غ لوز شرايح', '15 g flaked almonds'),
         I('salt', 4, 'حوالي 4 غ ملح للوصفة كلها', 'About 4 g salt for the whole recipe')],
    steps_ar=_five['steps_ar'][:2] + [
        'اللبنة الزهرية: نشّف الشمندر بمحرمة، واطحنه مع الثوم والليمون ورشة ملح لحد ما ينعم. ضيف اللبنة واخلطها بالملعقة، مش بالخلاط، عشان تضل سميكة. برّدها لوقت التعبئة.',
        'الدجاج: افتحه بسماكة 1.5 سم، وافركه بالبهارات والملح والزيت. على شواية مقلاة سخنة، 4–5 دقائق كل جهة لحد ما يوصل 74° من جوّا. ريّحه 5 دقائق وقطّعه شرايح 1 سم.',
        'حمّص اللوز بمقلاة ناشفة على نار وسط 2–3 دقائق وانت بتحرّك، لحد ما يصير ذهبي.',
        'العبّي: ملعقتين كبار لبنة زهرية بقلب القشرة، دجاج، جرجير، ولوز محمّص. بتتقدّم فوراً: القشرة بتطرى بعد 10 دقائق.'],
    steps_en=_five['steps_en'][:2] + [
        'Pink labneh: pat the beetroot dry and blend it with the garlic, lemon juice and a pinch of salt until smooth. Fold in the labneh with a spoon, not the blender, so it stays thick. Keep it cold until you fill.',
        'Chicken: open it out to 1.5 cm thick and rub with the spices, salt and oil. On a hot grill pan, 4-5 minutes a side until it reads 74°C inside. Rest 5 minutes, then cut into 1 cm slices.',
        'Toast the almonds in a dry pan over medium heat for 2-3 minutes, stirring, until golden.',
        'Fill: 2 tablespoons of pink labneh inside the shell, chicken, rocket and toasted almonds. Serve at once: the shells soften after 10 minutes.'],
)]


# ---------- calculations ----------
def _sum(items):
    t = [0.0] * 5
    for it in items:
        v = NUT[it['key']]
        for i in range(5):
            t[i] += v[i] * it['g'] / 100
    return t


BASE_TOTAL = _sum(BASE['ing'])
PER_G = [x / BASE_G for x in BASE_TOTAL]


def nutrition(r):
    """Per serving: kcal, protein, fat, carbs, fibre."""
    extra = _sum(r['ing'])
    return [(PER_G[i] * r['mix'] + extra[i]) / r['serves'] for i in range(5)]


def prompt(r):
    return r['hero'] + ' ' + STYLE


EVIDENCE3 = {'boat', 'cup', 'tart'}  # the winners' own shapes (cups, tarts) and their closest kin


def score(r):
    # idea-lab: send 2, evidence 3 (the account's two falafel winners at 40-100x its median and Rima's 3.5M/2.59M) for
    # the winners' vessel shapes, 2 for new shapes; book 0 until the owner approves; hook 1, identity 1, sound 1, series 1.
    return 2 + (3 if r['family'] in EVIDENCE3 else 2) + 0 + 1 + 1 + 1 + 1


for _r in R:
    _r['score'] = score(_r)
    _r['img'] = prompt(_r)
ORDER = [r['n'] for r in R]


def check():
    assert [r['n'] for r in R] == list(range(1, len(R) + 1)), 'numbers'
    assert len({r['slug'] for r in R}) == len(R) == 28
    for a, b in zip(R, R[1:]):
        assert a['protein'] != b['protein'], (a['n'], 'protein twice')
        assert a['family'] != b['family'], (a['n'], 'shape twice')
    bad = []
    for r in R:
        k, p, f, c, fi = nutrition(r)
        if k > 600 or p < 25:
            bad.append((r['n'], round(k), round(p)))
        assert len(r['hook'].split()) <= 6, r['n']
        assert len(r['fill']) == 3
        assert len(r['steps_ar']) == len(r['steps_en']), r['n']
    for r in ALT:
        k, p, f, c, fi = nutrition(r)
        if k > 600 or p < 25:
            bad.append((r['of'], r['slug'], round(k), round(p)))
        assert len(r['steps_ar']) == len(r['steps_en']), r['slug']
    return bad


if __name__ == '__main__':
    print('base per 100 g: %.0f kcal, %.1f g protein, %.1f g fibre' % (PER_G[0] * 100, PER_G[1] * 100, PER_G[4] * 100))
    for r in R:
        k, p, f, c, fi = nutrition(r)
        print(f"{r['n']:>2} {r['en'][:44]:<44} {k:5.0f} kcal {p:5.1f} P {f:5.1f} F {c:5.1f} C {fi:4.1f} fib  score {r['score']}")
    for r in ALT:
        k, p, f, c, fi = nutrition(r)
        print(f"{r['of']:>2} second filling: {r['en']}  {k:.0f} kcal {p:.1f} P {f:.1f} F {c:.1f} C {fi:.1f} fib")
    print('outside the rule:', check())
