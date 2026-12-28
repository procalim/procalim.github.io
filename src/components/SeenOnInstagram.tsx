import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { getProduct } from "@/data/products";
import { reels } from "@/data/reels";
import { useBundleOpen } from "@/hooks/use-offer";
import { useLang } from "@/i18n/LanguageContext";

/** The section's address on the page; the strip on the first screen leads here. */
export const REELS_ID = "from-instagram";

/** The headline with "VIP" in gold. */
const goldVip = (text: string) =>
  text.split("VIP").flatMap((part, i) => (i ? [<span key={i} className="gold-text">VIP</span>, part] : [part]));

/**
 * The dishes from the falafel reels, with the way to buy the book that holds
 * them: both books while the year-end offer runs, Falafel VIP on its own after.
 * أطباق المقاطع مع زر الشراء: الكتابان طوال العرض، وبعده كتاب فلافل VIP وحده.
 */
const SeenOnInstagram = () => {
  const { t, L } = useLang();
  const bundleOn = useBundleOpen();
  const product = getProduct(bundleOn ? "the-edible-codex-falafel-vip" : "falafel-vip");

  return (
    <section id={REELS_ID} className="relative scroll-mt-24 border-y border-gold/25 bg-[#070707] py-12 md:py-16">
      <div className="container-luxe">
        <h2 className="mx-auto max-w-2xl text-center font-display text-[clamp(1.6rem,6vw,2.6rem)] leading-tight text-ivory text-balance">
          {goldVip(L(reels.title))}
        </h2>
        <ul className="mx-auto mt-7 grid max-w-4xl grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {reels.dishes.map((dish) => (
            <li key={dish.name.en} className="relative aspect-[4/5] overflow-hidden rounded-sm ring-1 ring-gold/30">
              <Picture src={dish.photo} width={760} height={951} alt={L(dish.name)} loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" aria-hidden />
              <p className="absolute inset-x-0 bottom-0 p-3 text-center text-[14px] font-bold leading-snug text-ivory md:text-[16px]">{L(dish.name)}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-6 max-w-xl text-center text-[14px] leading-relaxed text-ivory/80">{L(reels.line)}</p>
        {product && (
          <div className="mt-5 flex justify-center">
            <BuyButton product={product} withPrice label={bundleOn ? t("bundle.buy") : undefined} />
          </div>
        )}
      </div>
    </section>
  );
};

/** The same dishes as a row of small photographs, for the home page's first screen. */
export const ReelsStrip = () => {
  const { L } = useLang();
  return (
    <a href={`#${REELS_ID}`} className="block" onClick={(event) => {
      // Straight there: a smooth scroll would riffle through the whole book on the way.
      event.preventDefault();
      document.getElementById(REELS_ID)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    }}>
      <span className="block text-[13px] font-bold leading-snug text-ivory">{goldVip(L(reels.title))} ↓</span>
      <span className="mt-1.5 flex justify-center gap-2">
        {reels.dishes.map((dish) => (
          <Picture key={dish.name.en} src={dish.photo.replace("/falafel/", "/falafel/thumb/")} width={192} height={192} alt={L(dish.name)}
            className="h-11 w-11 rounded-md object-cover ring-1 ring-gold/50 md:h-16 md:w-16" />
        ))}
      </span>
    </a>
  );
};

export default SeenOnInstagram;
