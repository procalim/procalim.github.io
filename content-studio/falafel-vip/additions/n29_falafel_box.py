"""Falafel VIP N° 29 (draft, waiting for the owner's OK): Falafel Shawarma Box.

The owner, 23 Dec 2026: «نفس البرومبت الي كتبتو للقوارب حطو عندك كمرجع واشتغل علي على فيديو ونسمي بوكس الفلافل».
Not one of the 28, so it is written here first; it joins recipes.py (and the buyers' books) once he approves it.
The idea: the shawarma box every shop sells, but the box itself is baked falafel, with a falafel lid.
Run: python3 additions/n29_falafel_box.py   (from content-studio/falafel-vip)
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
import recipes as V
I = V.I

BOX = dict(
    n=29, slug='falafel-shawarma-box', ar='بوكس فلافل بالشاورما', en='Falafel Shawarma Box',
    family='box', protein='chicken',
    hook='البوكس نفسه فلافل', hook_en='The box itself is falafel',
    send='ابعتها لصاحبك اللي بيطلب بوكس شاورما كل خميس',
    shape='الخلطة بتنكبس بقالب مربع، وغطا فلافل مربع',
    bake='بوكسات فلافل ذهبية مربعة طالعة من الفرن، فاضية، وغطاها جنبها',
    fill=['صوص الثوم بقاع البوكس', 'الشاورما والمخلل والبندورة', 'الغطا بيتسكّر وبيرجع ينفتح'],
    serves=4, makes_ar='4 بوكسات (8 سم)', makes_en='4 boxes (8 cm)', mix=630,
    ing=[
        I('chicken', 500, '500 غ صدر دجاج حلال، شرايح 1 سم', '500 g halal chicken breast, in 1 cm strips'),
        I('yogurt0', 40, '40 غ لبن يوناني خالي الدسم للتتبيلة', '40 g fat-free Greek yoghurt for the marinade'),
        I('spice', 8, '8 غ بهار شاورما (2 ملعقة صغيرة)', '8 g shawarma spice (2 tsp)'),
        I('garlic', 8, '2 فص ثوم مبشور (8 غ)', '2 garlic cloves, grated (8 g)'),
        I('lemon', 20, '20 غ عصير ليمون', '20 g lemon juice'),
        I('olive_oil', 10, '10 غ زيت زيتون (2 ملعقة صغيرة)', '10 g olive oil (2 tsp)'),
        I('onion', 80, '80 غ بصل مشرّح', '80 g onion, sliced'),
        I('yogurt0', 120, '120 غ لبن يوناني خالي الدسم لصوص الثوم', '120 g fat-free Greek yoghurt for the garlic sauce'),
        I('garlic', 4, 'فص ثوم صغير مبشور (4 غ) للصوص', '1 small garlic clove, grated (4 g), for the sauce'),
        I('lemon', 10, '10 غ عصير ليمون للصوص', '10 g lemon juice for the sauce'),
        I('pickles', 60, '60 غ خيار مخلل شرايح', '60 g pickled cucumber, sliced'),
        I('tomato', 120, '120 غ بندورة مكعبات', '120 g tomato, diced'),
        I('parsley', 10, '10 غ بقدونس مفروم', '10 g parsley, chopped'),
        I('salt', 4, 'حوالي 4 غ ملح للوصفة كلها', 'About 4 g salt for the whole recipe'),
    ],
    steps_ar=[
        'تبّل الدجاج باللبن وبهار الشاورما والثوم والليمون والملح: 30 دقيقة، أو لحد 12 ساعة بالتلاجة.',
        'سخّن الزيت بمقلاة كبيرة على نار عالية وحمّر الدجاج مع البصل على دفعتين، 6–7 دقائق، لحد ما يوصل 74° من جوّا. افرده 10 دقائق ليبرد.',
        'سخّن الفرن على 200° (180° مروحة). ادهن 4 قوالب مربعة 8 سم بقاع بينفك. اكبس 110 غ خلطة بكل قالب: القاع 7 مم والجوانب 3 سم، والزوايا مربعة.',
        'الأغطية: افرد 4 قطع، 47 غ لكل وحدة، بين ورقتين زبدة لمربع 8 سم. رشّ السمسم على الحواف والأغطية وادهنها بالزيت.',
        'اخبز البوكسات 20–22 دقيقة والأغطية 14–16 دقيقة. طلّع البوكسات من القوالب ورجّعها 3 دقائق بدون قوالب.',
        'صوص الثوم: اخفق اللبن مع الثوم والليمون والملح.',
        'عبّي قبل التقديم مباشرة: معلقة كبيرة صوص بالقاع، الشاورما، المخلل والبندورة، البقدونس، وخيط صوص. حط الغطا فوق وقدّمها خلال 10 دقائق.',
    ],
    steps_en=[
        'Toss the chicken with the yoghurt, shawarma spice, garlic, lemon juice and salt: 30 minutes, or up to 12 hours in the fridge.',
        'Heat the oil in a large pan over high heat and brown the chicken with the onion in two batches, 6-7 minutes, until 74°C inside. Spread out to cool for 10 minutes.',
        'Heat the oven to 200°C (180°C fan). Brush four 8 cm square loose-bottomed tins with oil. Press 110 g of mix into each: a 7 mm base, 3 cm up the sides, square corners.',
        'Lids: press four 47 g pieces between two sheets of baking paper into 8 cm squares. Sprinkle the sesame over the rims and the lids and brush with oil.',
        'Bake the boxes 20-22 minutes and the lids 14-16 minutes. Unmould the boxes and bake 3 more minutes out of the tins.',
        'Garlic sauce: whisk the yoghurt with the garlic, lemon juice and salt.',
        'Fill just before serving: 1 tbsp sauce in the base, the shawarma, the pickles and tomato, the parsley and a line of sauce. Put the lid on and serve within 10 minutes.',
    ],
    hero=('Four square baked falafel boxes, 8 cm wide with straight 3 cm walls and sharp square corners, deep golden-brown '
          'and crisp with white sesame on the rims, arranged on a dark board. Three are filled with golden chicken shawarma '
          'strips, white garlic yoghurt, slices of pickled cucumber, diced tomato and chopped parsley; the front box has its '
          'square falafel lid propped open against its back wall like a lunch box, the bright herb-green inside of the lid '
          'showing at its cut edge.'),
)

if __name__ == '__main__':
    k, p, f, c, fi = V.nutrition(BOX)
    print(f'{BOX["en"]}: {k:.0f} kcal, {p:.1f} g protein, {f:.1f} g fat, {c:.1f} g carbs, {fi:.1f} g fibre per serving')
    print('mix check:', 4 * 110 + 4 * 47, 'g of', BOX['mix'])
    print()
    print(V.prompt(BOX))
