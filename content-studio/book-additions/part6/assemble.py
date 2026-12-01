# Puts Parts Six and Seven into both books (run in the sandbox): python3 assemble.py
# The book's pages stay as they are; Part Six goes in before the closing page; the contents page gets the Part Six
# lines and the closing page its new number, stamped from over_<lang>.pdf.
import json, sys
from pypdf import PdfReader, PdfWriter
P = json.load(open('pages.json'))
BOOK = {'en': 'book_en.pdf', 'ar': 'book_ar.pdf'}
OUT = {'en': 'The-Edible-Codex-English-395.pdf', 'ar': 'The-Edible-Codex-Arabic-395.pdf'}
for lang in ('en', 'ar'):
    book, part, over = PdfReader(BOOK[lang]), PdfReader(f'part6_{lang}.pdf'), PdfReader(f'over_{lang}.pdf')
    n = len(book.pages)
    assert n == {'en': 386, 'ar': 380}[lang], n
    w = PdfWriter()
    for i in range(n - 1):
        w.add_page(book.pages[i])
    w.pages[0].merge_page(over.pages[2])            # the cover: 361 -> 395
    w.pages[3].merge_page(over.pages[0])            # the contents page
    for p in part.pages:
        w.add_page(p)
    w.add_page(book.pages[n - 1])
    w.pages[-1].merge_page(over.pages[1])           # the closing page's number
    w.add_metadata({'/Title': 'The Edible Codex' if lang == 'en' else 'ذا إديبل كودكس',
                    '/Author': 'Chef Ahmet Salameh', '/Subject': '395 recipes from a professional kitchen'})
    # no compress_identical_objects: its de-duplication dropped the closing page's fonts (173 errors in pdftoppm)
    w.write(OUT[lang])
    print(lang, n, '->', len(w.pages), 'pages', OUT[lang])
