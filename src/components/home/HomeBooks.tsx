import { Check } from "lucide-react";
import BuyButton from "@/components/BuyButton";
import { Link } from "@/components/LocalLink";
import Picture from "@/components/Picture";
import RatingBadge from "@/components/RatingBadge";
import { BOOKS_ID } from "@/components/home/HomeHero";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { falafel } from "@/data/offer";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";
import { useProductReviews } from "@/lib/reviews";

export const codexCover = `${import.meta.env.BASE_URL}brand/falafel/codex-book.jpg`;

/**
 * Right under the first screen: Falafel VIP as the one to start with, its
 * three figures and its price, then the cookbook on a smaller card.
 * تحت الشاشة الأولى مباشرة: فلافل VIP بأرقامه وسعره، ثم كتاب الطبخ ببطاقة أصغر.
 */
const HomeBooks = ({ lead, codex }: { lead: Product; codex: Product }) => {
  const { L } = useLang();
  const { books } = home;
  const [reviews] = useProductReviews(codex.slug);

  return (
    <section id={BOOKS_ID} className="scroll-mt-20 bg-[#050505] pb-14 pt-4 md:pb-20">
      <div className="container-luxe">
        <article className="mx-auto grid max-w-5xl gap-7 rounded-md border border-gold/60 bg-[linear-gradient(165deg,#17130a_0%,#0c0b09_55%)] p-5 pt-8 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-12 md:p-10">
          <Link to={`/shop/${lead.slug}/`} className="mx-auto block w-[62%] max-w-[270px] md:w-full md:max-w-[320px]">
            <Picture
              src={L(falafel.cover)}
              width={760}
              height={1075}
              alt={L(books.title)}
              loading="lazy"
              className="h-auto w-full rounded-sm shadow-luxe ring-1 ring-gold/40"
            />
          </Link>

          <div className="text-center md:text-start">
            <h2 className="font-poster text-[clamp(2.1rem,9vw,3.6rem)] uppercase leading-tight text-ivory">
              {L(books.title).replace("VIP", "")}
              <span className="gold-text">VIP</span>
            </h2>
            <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-ivory/80 md:mx-0 text-pretty">{L(books.body)}</p>

            <dl className="mt-6 grid grid-cols-3 divide-x divide-gold/25 border-y border-gold/25 py-4 rtl:divide-x-reverse">
              {books.figures.map((figure) => (
                <div key={figure.value} className="flex flex-col-reverse px-1 text-center">
                  <dt className="mt-1 text-[12px] leading-snug text-ivory/75">{L(figure.label)}</dt>
                  <dd dir="ltr" className="font-poster text-[2rem] !leading-none text-gold md:text-[2.6rem]">{figure.value}</dd>
                </div>
              ))}
            </dl>

            <BuyButton product={lead} withPrice label={L(home.hero.buy)} className="mt-6 w-full px-4 text-[16px] tracking-[0.03em]" />
            <p className="mt-3 text-[13px] text-ivory/80">{L(falafelPitch.refund)}</p>
          </div>
        </article>

        <p className="mt-10 text-center text-[17px] font-bold text-ivory">{L(books.other)}</p>
        <article className="mx-auto mt-4 grid max-w-5xl grid-cols-[92px_1fr] items-center gap-x-5 gap-y-4 rounded-md border border-gold/25 bg-ink-soft p-4 md:grid-cols-[110px_1fr_auto] md:p-6">
          <Link to={`/shop/${codex.slug}/`} className="block">
            <Picture src={codexCover} width={560} height={784} alt={L(books.codexName)} loading="lazy" className="h-auto w-full rounded-sm ring-1 ring-gold/30" />
          </Link>
          <div>
            <h3 className="text-[18px] !font-bold leading-snug text-ivory md:text-[22px]">
              <Link to={`/shop/${codex.slug}/`} className="hover:text-gold">{L(books.codexName)}</Link>
            </h3>
            <p className="mt-1 text-[14px] leading-relaxed text-ivory/80">{L(books.codexLine)}</p>
            <RatingBadge rating={reviews.rating} to={`/shop/${codex.slug}/#reviews`} scrollTo="reviews" className="mt-1" />
          </div>
          <BuyButton product={codex} withPrice className="col-span-2 w-full text-[15px] tracking-[0.03em] border border-gold/60 !bg-none !text-gold !shadow-none after:hidden hover:!bg-gold/10 md:col-span-1 md:w-auto" />
        </article>

        <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
          {books.ticks.map((tick) => (
            <li key={tick.en} className="flex items-center gap-1.5 text-[13px] text-ivory/85">
              <Check className="h-4 w-4 text-gold" />
              {L(tick)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default HomeBooks;
