import { BookCard } from "@/components/BookChoice";
import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { Heading, Price, Ticks } from "@/components/SalesKit";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/** The last screen: the chef holding a dish out, the book and its price, and the other two choices under it. الشيف مادد الأكلة، والكتاب بسعره. */
const FinalOffer = ({ lead, codex, both }: { lead: Product; codex: Product; both: Product }) => {
  const { L, lang } = useLang();
  const { final, books, choice } = home;

  return (
    <section data-no-reveal className="crust px-4 py-14 md:py-20">
      <article className="mx-auto grid max-w-5xl overflow-hidden rounded-[28px] border border-gold/60 bg-[#0a0704] md:grid-cols-2">
        <div className="relative">
          <Picture
            src={final.image}
            width={1000}
            height={1241}
            alt={L(final.alt)}
            loading="lazy"
            className="block aspect-[1/1.02] w-full object-cover object-[50%_30%] md:aspect-auto md:h-full"
          />
          <span className="absolute inset-0 bg-[linear-gradient(0deg,#0a0704_0%,transparent_26%)] md:hidden" aria-hidden="true" />
        </div>
        <div className="relative -mt-6 flex flex-col items-center px-5 pb-8 md:mt-0 md:justify-center md:px-10 md:py-14">
          <Heading kicker={L(books.kicker)} lines={final.title[lang]} />
          <Price product={lead} note={L(books.once)} className="mt-5 justify-center" />
          <BuyButton product={lead} label={L(home.hero.buy)} className="btn-deep mt-5 w-full" />
          <Ticks items={books.ticks.map(L)} className="mt-6 text-ivory/90" />
          <p className="mt-4 text-balance text-center text-[13px] text-ivory/80">{L(falafelPitch.refund)}</p>
          <div className="mt-6 w-full border-t border-gold/25 pt-5 text-center">
            <p className="text-[15px] font-bold text-ivory">{L(books.other)}</p>
            <BookCard product={both} className="mt-7 text-start" />
            <BuyButton product={codex} withPrice label={L(choice.codex.name)} className="btn-line mt-3 w-full" />
          </div>
        </div>
      </article>
    </section>
  );
};

export default FinalOffer;
