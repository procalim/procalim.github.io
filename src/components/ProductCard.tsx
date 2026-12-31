import { Link } from "@/components/LocalLink";
import { formatPrice, useLang } from "@/i18n/LanguageContext";
import BuyButton from "@/components/BuyButton";
import { site } from "@/data/site";
import type { Product } from "@/data/products";
import RatingBadge from "@/components/RatingBadge";
import PdfLabel from "@/components/PdfLabel";
import Picture from "@/components/Picture";
import { falafel } from "@/data/offer";
import { useOfferOpen } from "@/hooks/use-offer";
import { OfferCountdown } from "@/components/FalafelOffer";
import { useProductReviews } from "@/lib/reviews";
import { fillValues } from "@/lib/fill-values";

const ProductCard = ({ product }: { product: Product }) => {
  const { t, L, lang } = useLang();
  const [reviews] = useProductReviews(product.slug);

  const isFree = product.price === 0;
  // While the Falafel VIP offer is on, the cookbook's card shows the offer: both books and the price.
  const offer = useOfferOpen() && product.offerBonus === true;

  const badgeLabel =
    product.badge === "bestseller"
      ? t("product.bestseller")
      : product.badge === "free"
        ? t("product.freeBadge")
        : product.badge === "new"
          ? t("product.new")
          : product.badge === "bestvalue"
            ? t("product.bestValue")
            : null;

  const savePct = product.compareAt
    ? Math.round(((product.compareAt - product.price) / product.compareAt) * 100)
    : 0;
  // A bundle's saving is real money: the books it holds, bought one by one.
  const saved = product.includes && product.compareAt ? Math.round((product.compareAt - product.price) * 100) / 100 : 0;

  return (
    <article
      className={`card-luxe group flex h-full flex-col ${product.highlight ? "relative ring-2 ring-gold shadow-gold-glow" : ""}`}
    >
      <Link to={`/shop/${product.slug}/`} className="relative block overflow-hidden bg-umber-800">
        {offer ? (
          <Picture
            src={L(falafel.offerImage)}
            alt={`${L(product.title)} + Falafel VIP`}
            loading="lazy"
            width={960}
            height={960}
            className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <img
            src={product.image}
            alt={L(product.title)}
            loading="lazy"
            style={{ objectPosition: product.focus ?? "center" }}
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-ink-fade opacity-60" />

        {/* The offer image carries its own "free" tag. */}
        {badgeLabel && !offer && (
          <span className="absolute top-4 start-4 rounded-sm bg-gold-gradient px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink">
            {badgeLabel}
          </span>
        )}
        {savePct > 0 && (
          <span className="absolute top-4 end-4 rounded-sm border border-gold/40 bg-ink/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-gold-200">
            −{savePct}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <RatingBadge rating={reviews.rating} to={`/shop/${product.slug}/#reviews`} className="mb-3 self-start" />
        <h3 className="font-display text-lg leading-snug text-ivory">
          <Link to={`/shop/${product.slug}/`} className="transition-colors hover:text-gold">
            {L(product.title)}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted-foreground">{L(product.subtitle)}</p>

        <div className="mt-5 flex items-baseline gap-2">
          <span className={`font-display text-2xl ${isFree ? "text-gold" : "text-ivory"}`}>
            {isFree ? t("product.free") : formatPrice(product.price, lang, site.currency.symbol)}
          </span>
          {product.compareAt && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAt, lang, site.currency.symbol)}
            </span>
          )}
          {!isFree && <PdfLabel className="self-center" />}
        </div>
        {saved > 0 && (
          <p className="mt-1.5 text-[13px] font-semibold text-gold">
            {fillValues(t("product.saveVs"), { amount: formatPrice(saved, "en", site.currency.symbol) })}
          </p>
        )}
        {product.until && (
          <p className="mt-3 rounded-sm border border-gold/30 bg-black/40 px-3 py-2 text-[12px] text-ivory/85">
            <OfferCountdown compact ends={product.until} className="[&_bdi]:text-gold" />
          </p>
        )}

        <BuyButton product={product} className="mt-5 w-full" />

        <p className="mt-2.5 text-center text-[11px] text-muted-foreground">{t("product.viaWhop")}</p>
      </div>
    </article>
  );
};

export default ProductCard;
