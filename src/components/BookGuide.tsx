import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Link } from "@/components/LocalLink";
import { useLang } from "@/i18n/LanguageContext";
import { bookFaqs, bookGuideText, bookSamples, bookSections } from "@/data/book-guide";
import { faqs } from "@/data/products";

/**
 * The book explained several ways under the buy box: as a cookbook PDF, as a
 * recipe book, through its kitchen science, by who it is for, by recipes to
 * try free, and by the questions people ask. Each heading carries a phrase
 * people search for (src/data/book-guide.ts).
 * شرح الكتاب بأكثر من طريقة تحت صندوق الشراء، كل عنوان بكلمة بحث قوية.
 */
const BookGuide = () => {
  const { L } = useLang();
  // The first three buying questions already sit in the buy box.
  const questions = [...bookFaqs, ...faqs.slice(3)];

  return (
    <section className="section container-luxe">
      <div className="mx-auto max-w-3xl space-y-14">
        {bookSections.map((part) => (
          <div key={part.heading.en}>
            <h2 className="font-display text-2xl leading-tight text-ivory md:text-3xl">{L(part.heading)}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ivory/80">{L(part.body)}</p>
            {part.points && (
              <ul className="mt-5 space-y-3">
                {part.points.map((point) => (
                  <li key={point.en} className="flex items-start gap-3 text-[14px] leading-relaxed text-ivory/85">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <Check className="h-3 w-3" />
                    </span>
                    {L(point)}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}

        <div>
          <h2 className="font-display text-2xl leading-tight text-ivory md:text-3xl">{L(bookGuideText.samplesHeading)}</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ivory/80">{L(bookGuideText.samplesBody)}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {bookSamples.map((recipe) => (
              <li key={recipe.slug}>
                <Link
                  to={`/recipes/${recipe.slug}/`}
                  className="block rounded-sm border border-gold/25 bg-ink px-4 py-3 text-[14px] text-ivory transition-colors hover:border-gold hover:text-gold"
                >
                  {L(recipe.title)}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/recipes/" className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-gold hover:underline">
            {L(bookGuideText.allRecipes)}
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </Link>
        </div>

        <div>
          <h2 className="font-display text-2xl leading-tight text-ivory md:text-3xl">{L(bookGuideText.faqHeading)}</h2>
          {/* Native <details>: the answers stay in the page for Google even
              while closed, which the accordion does not do. */}
          <div className="mt-4 divide-y divide-border border-y border-border">
            {questions.map((faq) => (
              <details key={faq.q.en} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-[15px] text-ivory hover:text-gold [&::-webkit-details-marker]:hidden">
                  {L(faq.q)}
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="pb-4 text-[14px] leading-relaxed text-muted-foreground">{L(faq.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookGuide;
