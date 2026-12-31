import BuyButton from "@/components/BuyButton";
import { Link } from "@/components/LocalLink";
import Picture from "@/components/Picture";
import RatingBadge from "@/components/RatingBadge";
import { Heading } from "@/components/SalesKit";
import { codexPitch } from "@/data/codex-pitch";
import { home } from "@/data/home";
import { falafel } from "@/data/offer";
import { getProduct, type Product } from "@/data/products";
import { site } from "@/data/site";
import { formatPrice, useLang } from "@/i18n/LanguageContext";
import { useProductReviews } from "@/lib/reviews";

const { choice } = home;

/** What each choice is called and shows, by the product's address. */
const CARDS = {
  "the-edible-codex-falafel-vip": { ...choice.both, covers: [codexPitch.cover, falafel.cover] },
  "falafel-vip": { ...choice.falafel, covers: [falafel.cover] },
  "the-edible-codex": { ...choice.codex, covers: [codexPitch.cover] },
} as const;

type Slug = keyof typeof CARDS;

/**
 * One way to buy on a small card: the cover (or both), a line, the price and
 * its button. Both books together stand out in gold.
 * بطاقة شراء صغيرة: الغلاف وسطر والسعر والزر. الكتابان معاً بإطار ذهبي.
 */
export const BookCard = ({ product, className = "" }: { product: Product; className?: string }) => {
  const { L, lang, t } = useLang();
  const [reviews] = useProductReviews(product.slug);
  const card = CARDS[product.slug as Slug];
  const both = card.covers.length > 1;
  const to = `/shop/${product.slug}/`;

  return (
    <article
      className={`relative grid grid-cols-[84px_minmax(0,1fr)] items-center gap-4 rounded-[22px] border p-3.5 min-[380px]:grid-cols-[104px_minmax(0,1fr)] ${
        both ? "border-2 border-gold bg-[linear-gradient(165deg,#3d260c_0%,#1e1206_55%,#0d0703_100%)]" : "border-gold/30 bg-[#15110a]"
      } ${className}`}
    >
      {product.badge === "bestseller" && (
        <p className="absolute -top-3.5 start-5 z-10 rounded-full bg-gold px-4 py-1 text-[13px] font-bold leading-snug text-ink">{t("product.bestseller")}</p>
      )}
      <Link to={to} aria-label={L(card.name)} className="relative grid min-h-[132px] place-items-center self-stretch rounded-2xl bg-[linear-gradient(160deg,#d9b95a,#8a6a17)]">
        {card.covers.map((cover, i) => (
          <span key={cover.en} className={both ? `absolute w-[58%] ${i ? "bottom-[10%] right-[8%] rotate-[5deg]" : "left-[8%] top-[10%] -rotate-[5deg]"}` : "w-[78%]"}>
            <Picture src={L(cover)} width={760} height={1060} alt="" loading="lazy" className="block h-auto w-full rounded-md shadow-[0_12px_24px_-8px_rgba(0,0,0,0.8)]" />
          </span>
        ))}
      </Link>
      <div>
        <h3 className="!font-sans text-[18px] !font-bold leading-snug text-ivory">
          <Link to={to} className="hover:text-gold">{L(card.name)}</Link>
        </h3>
        <p className="mt-0.5 text-balance text-[14px] leading-relaxed text-ivory/80">{L(card.line)}</p>
        <RatingBadge rating={reviews.rating} to={`${to}#reviews`} scrollTo="reviews" />
        <div className={`mt-2 flex items-center justify-between gap-3 ${both ? "max-sm:flex-wrap" : ""}`}>
          <p className="flex items-baseline gap-2 sm:flex-col-reverse sm:items-start sm:gap-1">
            <bdi className="whitespace-nowrap font-sans text-[1.45rem] font-bold leading-none text-ivory">{formatPrice(product.price, lang, site.currency.symbol)}</bdi>
            {/* A bundle's old price is real money: its books bought one by one. مجموع سعر الكتابين منفصلين. */}
            {both && product.compareAt && <s className="whitespace-nowrap text-[14px] leading-none text-ivory/70"><bdi>{formatPrice(product.compareAt, lang, site.currency.symbol)}</bdi></s>}
          </p>
          <BuyButton product={product} label={L(card.buy)} className={`${both ? "btn-deep max-sm:w-full" : "btn-line"} min-h-[44px] whitespace-nowrap !px-4 !py-2 max-sm:[&>svg]:hidden`} />
        </div>
      </div>
    </article>
  );
};

/**
 * The three ways to buy side by side: both books first, then each on its own.
 * الخيارات الثلاثة: الكتابان معاً أولاً، ثم كل كتاب وحده.
 */
const BookChoice = () => {
  const { L, lang } = useLang();
  return (
    <section data-no-reveal className="border-t border-gold/25 bg-[#050505] py-14 md:py-20">
      <div className="container-luxe">
        <Heading kicker={L(choice.kicker)} lines={choice.title[lang]} />
        <div className="mx-auto mt-10 grid max-w-xl gap-4 md:mt-14 lg:max-w-none lg:grid-cols-3">
          {(Object.keys(CARDS) as Slug[]).map((slug) => (
            <BookCard key={slug} product={getProduct(slug)!} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BookChoice;
