import BuyButton from "@/components/BuyButton";
import { Link } from "@/components/LocalLink";
import Picture from "@/components/Picture";
import RatingBadge from "@/components/RatingBadge";
import { Heading, Price, Ticks } from "@/components/SalesKit";
import { BOOKS_ID } from "@/components/home/HomeHero";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { falafel } from "@/data/offer";
import type { Product } from "@/data/products";
import { site } from "@/data/site";
import { formatPrice, useLang } from "@/i18n/LanguageContext";
import { useProductReviews } from "@/lib/reviews";

const base = import.meta.env.BASE_URL;

/**
 * Right under the first screen: Falafel VIP as the one to start with, its
 * cover on a tablet over two of its own pages, its figures and its price; then
 * the cookbook on a smaller card.
 * تحت الشاشة الأولى مباشرة: فلافل VIP على تابلت وخلفه صفحتان منه، ثم كتاب الطبخ ببطاقة أصغر.
 */
const HomeBooks = ({ lead, codex }: { lead: Product; codex: Product }) => {
  const { L, lang } = useLang();
  const { books } = home;
  const [reviews] = useProductReviews(codex.slug);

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
        <article className="mx-auto mt-5 grid max-w-5xl grid-cols-[84px_minmax(0,1fr)] items-center gap-4 min-[380px]:grid-cols-[104px_minmax(0,1fr)] rounded-[22px] border border-gold/30 bg-[#15110a] p-3.5 md:grid-cols-[150px_1fr] md:gap-7 md:p-5">
          <Link to={`/shop/${codex.slug}/`} aria-label={L(books.codexName)} className="grid place-items-center self-stretch rounded-2xl bg-[linear-gradient(160deg,#d9b95a,#8a6a17)] p-3 md:p-4">
            <Picture src={`${base}brand/falafel/codex-book.jpg`} width={560} height={784} alt={L(books.codexName)} loading="lazy" className="h-auto w-full rounded-md shadow-[0_12px_24px_-8px_rgba(0,0,0,0.8)]" />
          </Link>
          <div>
            <h3 className="!font-sans text-[18px] !font-bold leading-snug text-ivory md:text-[24px]">
              <Link to={`/shop/${codex.slug}/`} className="hover:text-gold">{L(books.codexName)}</Link>
            </h3>
            <p className="mt-0.5 text-[14px] leading-relaxed text-ivory/80 md:text-[16px]">{L(books.codexLine)}</p>
            <RatingBadge rating={reviews.rating} to={`/shop/${codex.slug}/#reviews`} scrollTo="reviews" />
            <div className="mt-1.5 flex items-center justify-between gap-3">
              <bdi className="whitespace-nowrap font-sans text-[1.45rem] font-bold leading-none text-ivory md:text-[2rem]">{formatPrice(codex.price, lang, site.currency.symbol)}</bdi>
              <BuyButton product={codex} label={L(books.codexBuy)} className="btn-line min-h-[44px] !py-2 max-sm:[&>svg]:hidden" />
            </div>
          </div>
        </article>

        <Ticks items={books.ticks.map(L)} className="mt-7 text-ivory/90" />
      </div>
    </section>
  );
};

export default HomeBooks;
