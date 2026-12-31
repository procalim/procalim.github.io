import BuyButton from "@/components/BuyButton";
import { BookCard } from "@/components/BookChoice";
import { Link } from "@/components/LocalLink";
import Picture from "@/components/Picture";
import { Heading, Price, Ticks } from "@/components/SalesKit";
import { BOOKS_ID } from "@/components/home/HomeHero";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { falafel } from "@/data/offer";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

const base = import.meta.env.BASE_URL;

/**
 * Right under the first screen: Falafel VIP as the one to start with, its
 * cover on a tablet over two of its own pages, its figures and its price; then
 * the cookbook, and both books together, on smaller cards.
 * تحت الشاشة الأولى مباشرة: فلافل VIP على تابلت وخلفه صفحتان منه، ثم كتاب الطبخ والكتابان معاً ببطاقتين أصغر.
 */
const HomeBooks = ({ lead, codex, both }: { lead: Product; codex: Product; both: Product }) => {
  const { L, lang } = useLang();
  const { books } = home;

  return (
    <section id={BOOKS_ID} data-no-reveal className="scroll-mt-20 bg-[#050505] pb-14 pt-8 md:pb-20 md:pt-16">
      <div className="container-luxe">
        <Heading kicker={L(books.kicker)} lines={books.title[lang]} />
        <p className="mx-auto mt-3 max-w-lg text-center text-[15px] leading-relaxed text-ivory/80 text-pretty md:text-[17px]">{L(books.body)}</p>

        <article className="relative mx-auto mt-10 grid max-w-5xl gap-6 rounded-[26px] border border-gold/60 bg-[linear-gradient(165deg,#3d260c_0%,#1e1206_50%,#0d0703_100%)] px-4 pb-6 pt-9 md:mt-14 md:grid-cols-2 md:items-center md:gap-10 md:p-10">
          <p className="absolute -top-4 start-1/2 -translate-x-1/2 rounded-full bg-gold px-5 py-1.5 text-[14px] font-bold text-ink rtl:translate-x-1/2">{L(books.badge)}</p>

          <Link to={`/shop/${lead.slug}/`} aria-label={L(books.name)} className="relative mx-auto block aspect-[1/0.75] w-full max-w-[460px]">
            <span className="absolute inset-[8%] rounded-full bg-gold/25 blur-3xl" aria-hidden="true" />
            {books.pages[lang].map((page, i) => (
              <Picture
                key={page}
                src={`${base}brand/falafel/${page}.jpg`}
                width={640}
                height={905}
                alt=""
                loading="lazy"
                className={`absolute top-[13%] w-[41%] rounded-lg shadow-luxe ring-1 ring-white/15 ${i ? "left-[1.5%] -rotate-[8deg]" : "right-[1.5%] rotate-[8deg]"}`}
              />
            ))}
            {/* The cover on a tablet. الغلاف على تابلت. */}
            <span className="absolute left-1/2 top-0 block w-[51%] -translate-x-1/2 rounded-[18px] bg-[#0b0b0c] p-[2.2%] shadow-[0_30px_60px_-16px_rgba(0,0,0,0.9)] ring-1 ring-white/25">
              <Picture src={L(falafel.cover)} width={760} height={1075} alt={L(books.name)} loading="lazy" className="block h-auto w-full rounded-[10px]" />
            </span>
          </Link>

          <div>
            <dl className="grid grid-cols-3 divide-x divide-gold/25 rounded-2xl border border-gold/30 bg-black/40 py-4 rtl:divide-x-reverse">
              {books.figures.map((figure) => (
                <div key={figure.value} className="flex flex-col-reverse justify-end px-1.5 text-center">
                  <dt className="mt-1.5 text-[12.5px] leading-snug text-ivory/80">{L(figure.label)}</dt>
                  <dd dir="ltr" className="font-poster text-[2rem] !leading-none text-gold-300 md:text-[2.5rem]">{figure.value}</dd>
                </div>
              ))}
            </dl>
            <Price product={lead} note={L(books.once)} className="mt-6 justify-center md:justify-start" />
            <BuyButton product={lead} label={L(home.hero.buy)} className="btn-deep mt-5 w-full" />
            <p className="mt-5 text-balance text-center text-[13px] text-ivory/80">{L(falafelPitch.refund)}</p>
          </div>
        </article>

        <p className="mx-auto mt-10 flex max-w-5xl items-center gap-4 text-[17px] font-bold text-ivory before:h-px before:flex-1 before:bg-gold/30 after:h-px after:flex-1 after:bg-gold/30">
          {L(books.other)}
        </p>
        <div className="mx-auto mt-5 grid max-w-xl gap-4 lg:max-w-5xl lg:grid-cols-2">
          <BookCard product={codex} />
          <BookCard product={both} />
        </div>

        <Ticks items={books.ticks.map(L)} className="mt-7 text-ivory/90" />
      </div>
    </section>
  );
};

export default HomeBooks;
