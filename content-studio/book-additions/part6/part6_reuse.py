# The eight recipes already written in both languages in ../pdf/recipes.py (20 Nov), placed in Part Six with their
# numbers, the halal marks written inside the ingredient lines (the old PDF had them in the note), and a cooking tip as
# the chef's note, as on every page of the book.
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'pdf'))
from recipes import RECIPES as OLD

HC_EN, HC_AR = ' (halal-certified)', ' بشهادة حلال'
NG_EN, NG_AR = ' (no gelatin)', ' بدون جيلاتين'

CONF = {
    'sweet-potato-steak-bites': dict(num=370, photo='img:sweet-potato-steak-bites',
        fix=[('100 g shredded mozzarella', '100 g shredded mozzarella' + HC_EN, '١٠٠ غ موزاريلا مبشورة', '١٠٠ غ موزاريلا مبشورة' + HC_AR)],
        groups={'The top': (['Cherry tomatoes, 1 small red onion and 1 avocado, sliced; dill and parsley'],
                            ['بندورة كرزية وبصلة حمراء صغيرة وحبة أفوكادو، شرائح؛ شبت وبقدونس']),
                'The green sauce': (['200 g Greek yogurt (no gelatin), coriander, parsley, 1 garlic clove, juice of ½ lemon, 1 tbsp olive oil, salt'],
                                    ['٢٠٠ غ لبن يوناني بدون جيلاتين، كزبرة وبقدونس وفص ثوم وعصير نصف ليمونة وملعقة زيت زيتون وملح'])},
        note_en='Bake the cups until they come off the paper on their own: that is the sign they are crisp underneath.',
        note_ar='اخبز الكاسات حتى تنفصل عن الورق وحدها: هذه علامة أنها قرمشت من تحت.'),
    'crispy-rice-tostadas-seared-tuna': dict(num=372, photo='img:crispy-rice-tostadas-seared-tuna', fix=[],
        note_en='Press the rice while it is warm: warm rice sticks into a disk, cold rice falls apart. Sushi-grade tuna only.',
        note_ar='اكبس الرز وهو دافئ: الرز الدافئ يلتصق قرصاً، والبارد يتفكك. واستخدم تونة صالحة للسوشي فقط.'),
    'falafel-cups-hummus-shawarma': dict(num=374, photo='img:falafel-cups-hummus-shawarma', fix=[],
        groups={'The cups': (['250 g dried chickpeas, soaked overnight', 'Parsley, coriander, ½ red onion, 2 garlic cloves',
                              '2 tbsp tahini, 40 g flour, ½ tsp baking powder', '1 tsp cumin, 1 tsp ground coriander, salt', '1 tbsp sesame seeds, 1 tbsp olive oil'],
                             ['٢٥٠ غ حمص حب ناشف منقوع ليلة', 'بقدونس وكزبرة ونصف بصلة حمراء وفصّا ثوم',
                              'ملعقتان كبيرتان طحينة و٤٠ غ طحين ونصف ملعقة صغيرة بيكنج باودر', 'ملعقة صغيرة كمون وملعقة صغيرة كزبرة ناشفة وملح', 'ملعقة كبيرة سمسم وملعقة كبيرة زيت زيتون'])},
        line_en='Falafel pressed into cups and baked, filled like a shawarma plate.',
        note_en='Soaked dried chickpeas, never tinned, or the cups fall apart. For tarts, fill them with seared steak.',
        note_ar='حمص ناشف منقوع لا معلّب، وإلا تتفكك الكاسات. وللتارت، احشُها بستيك مشوي.'),
    'eggplant-chicken-buns': dict(num=375, photo='img:eggplant-chicken-buns',
        fix=[('8 slices mozzarella (about 160 g)', '8 slices mozzarella (about 160 g, halal-certified)', '٨ شرائح موزاريلا (١٦٠ غ تقريباً)', '٨ شرائح موزاريلا (١٦٠ غ تقريباً) بشهادة حلال'),
             ('100 g ricotta', '100 g ricotta' + HC_EN, '١٠٠ غ ريكوتا', '١٠٠ غ ريكوتا' + HC_AR),
             ('30 g breadcrumbs with 20 g grated hard cheese', '30 g breadcrumbs with 20 g grated hard cheese' + HC_EN,
              '٣٠ غ بقسماط مع ٢٠ غ جبنة صلبة مبشورة', '٣٠ غ بقسماط مع ٢٠ غ جبنة صلبة مبشورة' + HC_AR)],
        note_en='Salt and dry the eggplant first: the salt draws out the water, so the buns bake golden instead of soggy.',
        note_ar='ملّح الباذنجان وجفّفه أولاً: الملح يسحب الماء، فيتحمّر الخبز بدل أن يصير طرياً.'),
    'chicken-crust-grid-pizza': dict(num=377, photo='img:chicken-crust-grid-pizza',
        fix=[('500 g cooked chicken breast, shredded fine and squeezed dry', '500 g cooked halal chicken breast, shredded fine and squeezed dry',
              '٥٠٠ غ صدر دجاج مطبوخ ومفتّت ناعم ومعصور جيداً', '٥٠٠ غ صدر دجاج حلال مطبوخ ومفتّت ناعم ومعصور جيداً'),
             ('40 g grated hard cheese', '40 g grated hard cheese' + HC_EN, '٤٠ غ جبنة صلبة مبشورة', '٤٠ غ جبنة صلبة مبشورة' + HC_AR),
             ('120 g part-skim mozzarella, shredded', '120 g part-skim mozzarella, shredded' + HC_EN,
              '١٢٠ غ موزاريلا قليلة الدسم مبشورة', '١٢٠ غ موزاريلا قليلة الدسم مبشورة' + HC_AR)],
        note_en='Bake the chicken crust bare before any sauce: a dry crust holds its shape and cuts clean along the grid.',
        note_ar='اخبز قاعدة الدجاج وحدها قبل الصلصة: القاعدة الجافة تحافظ على شكلها وتُقطّع نظيفة على خطوط الشبكة.'),
    'potato-dill-flatbreads-tuna-egg': dict(num=379, photo='img:potato-dill-flatbreads-tuna-egg',
        fix=[('100 g shredded mozzarella', '100 g shredded mozzarella' + HC_EN, '١٠٠ غ موزاريلا مبشورة', '١٠٠ غ موزاريلا مبشورة' + HC_AR),
             ('1 tbsp tomato paste, 1 tsp harissa', '1 tbsp tomato paste, 1 tsp harissa (no wine)', 'ملعقة كبيرة معجون بندورة وملعقة صغيرة هريسة',
              'ملعقة كبيرة معجون بندورة وملعقة صغيرة هريسة بدون نبيذ')],
        note_en='Fry the eggs until the whites are lacy and crisp but the yolks still run: the yolk is the sauce.',
        note_ar='اقلِ البيض حتى يقرمش البياض ويبقى الصفار سائلاً: الصفار هو الصوص.'),
    'sweet-potato-flatbreads-chicken-pecan': dict(num=380, photo='img:sweet-potato-flatbreads-chicken-pecan',
        fix=[('100 g shredded mozzarella', '100 g shredded mozzarella' + HC_EN, '١٠٠ غ موزاريلا مبشورة', '١٠٠ غ موزاريلا مبشورة' + HC_AR),
             ('200 g Greek yogurt, 1 garlic clove, juice of ½ lemon, salt', '200 g Greek yogurt (no gelatin), 1 garlic clove, juice of ½ lemon, salt',
              '٢٠٠ غ لبن يوناني وفص ثوم وعصير نصف ليمونة وملح', '٢٠٠ غ لبن يوناني بدون جيلاتين وفص ثوم وعصير نصف ليمونة وملح'),
             ('20 g grated hard cheese', '20 g grated hard cheese' + HC_EN, '٢٠ غ جبنة صلبة مبشورة', '٢٠ غ جبنة صلبة مبشورة' + HC_AR)],
        note_en='Press the dough thin, about 5 mm: thick flatbreads stay doughy in the middle.',
        note_ar='افرد العجينة رقيقة، ٥ ملم تقريباً: الأرغفة السميكة تبقى عجيناً في الوسط.'),
    'spinach-lentil-crinkle': dict(num=383, photo='img:spinach-lentil-crinkle',
        fix=[('250 g plain Greek yogurt', '250 g plain Greek yogurt' + NG_EN, '٢٥٠ غ لبن يوناني', '٢٥٠ غ لبن يوناني' + NG_AR)],
        method_last=('Squeeze lemon over and sprinkle the sumac.', 'اعصر الليمون فوقها ورشّ السماق.'),
        note_en='Squeeze the spinach completely dry: water in the filling softens the phyllo ruffles.',
        note_ar='اعصر السبانخ حتى تجف تماماً: الماء في الحشوة يُطري كشكشة رقائق الفيلو.'),
}


def reused():
    out = []
    for r in OLD:
        c = CONF[r['slug']]
        groups = []
        for ge, ga, ie, ia in r['groups']:
            ie, ia = list(ie), list(ia)
            if ge in c.get('groups', {}):
                ie, ia = map(list, c['groups'][ge])
            for a, b, x, y in c['fix']:
                ie = [b if s == a else s for s in ie]
                ia = [y if s == x else s for s in ia]
            groups.append((ge, ga, ie, ia))
        me, ma = list(r['method_en']), list(r['method_ar'])
        if 'method_last' in c:
            me[-1], ma[-1] = c['method_last']
        out.append(dict(num=c['num'], slug=r['slug'], photo=c['photo'], en=r['en'], ar=r['ar'],
                        line_en=c.get('line_en', r['line_en']), line_ar=r['line_ar'], groups=groups, method_en=me, method_ar=ma,
                        note_en=c['note_en'], note_ar=c['note_ar']))
        # every fix must have landed
        flat_e = [s for g in groups for s in g[2]]; flat_a = [s for g in groups for s in g[3]]
        for a, b, x, y in c['fix']:
            assert b in flat_e and y in flat_a, (r['slug'], a)
    return out
