import { BookCard } from "@/components/BookCard";
import { BOOKS_ID } from "@/components/home/HomeHero";
import { Ticks } from "@/components/SalesKit";
import { home } from "@/data/home";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/**
 * Right under the first screen, which sells Falafel VIP: the other two ways to
 * buy, both books together and the cookbook.
 * تحت الشاشة الأولى مباشرة: الكتابان معاً، ثم كتاب الطبخ.
 */
const HomeChoices = ({ codex, both }: { codex: Product; both: Product }) => {
  const { L } = useLang();
  const { books } = home;

  return (
    <section id={BOOKS_ID} data-no-reveal className="scroll-mt-20 bg-[#050505] pb-10 pt-2 md:pb-16 md:pt-10">
      <div className="container-luxe">
        <h2 className="mx-auto flex max-w-5xl items-center gap-4 !font-sans text-[17px] !font-bold text-ivory before:h-px before:flex-1 before:bg-gold/30 after:h-px after:flex-1 after:bg-gold/30">
          {L(books.other)}
        </h2>
        <div className="mx-auto mt-8 grid max-w-xl gap-4 lg:max-w-5xl lg:grid-cols-2">
          <BookCard product={both} />
          <BookCard product={codex} />
        </div>
        <Ticks items={books.ticks.map(L)} className="mt-7 text-ivory/90" />
      </div>
    </section>
  );
};

export default HomeChoices;
