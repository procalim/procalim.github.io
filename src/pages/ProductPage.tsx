import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "@/components/LocalLink";
import { ChevronLeft, Check, Download, RotateCcw, ShieldCheck, Star } from "lucide-react";
import Seo from "@/components/Seo";
import { localePath } from "@/i18n/locale-path";
import { productGraph } from "@/lib/structured-data";
import ProductCard from "@/components/ProductCard";
import SectionHeading from "@/components/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { formatPrice, useLang } from "@/i18n/LanguageContext";
import BuyButton from "@/components/BuyButton";
import BookGuide from "@/components/BookGuide";
import CodexFooter from "@/components/CodexFooter";
import ProductReviews from "@/components/ProductReviews";
import BookChoice from "@/components/BookChoice";
import CodexPitch from "@/components/CodexPitch";
import FalafelOffer, { OfferCountdown } from "@/components/FalafelOffer";
import FalafelPitch from "@/components/FalafelPitch";
import PdfLabel from "@/components/PdfLabel";
import { falafel } from "@/data/offer";
import { useOfferOpen, useOnSale, useOpenUntil } from "@/hooks/use-offer";
import RatingBadge from "@/components/RatingBadge";
import { useProductReviews } from "@/lib/reviews";
import { fillValues } from "@/lib/fill-values";
import { bundleFor, faqs, getProduct, products } from "@/data/products";
import { checkoutUrlFor, site } from "@/data/site";

/** Tailwind needs the whole class name in the source, so they are spelled out. */
const THUMB_COLS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-3 sm:grid-cols-6",
  7: "grid-cols-4 sm:grid-cols-7",
};

type Props = {
  /**
   * The Digistore24 sales page (/codex): the same book page, but the buy
   * button goes to the Digistore24 order form so affiliate sales are credited.
   * صفحة بيع Digistore24: نفس صفحة الكتاب، وزر الشراء يذهب لصفحة دفع Digistore24.
   */
  digistoreSlug?: string;
};

const ProductPage = ({ digistoreSlug }: Props = {}) => {
  const params = useParams();
  const slug = digistoreSlug ?? params.slug;
  const { t, L, lang } = useLang();
  const catalogued = getProduct(slug);
  const viaDigistore = Boolean(digistoreSlug && catalogued?.digistoreUrl);
  const product =
    catalogued && viaDigistore
      ? { ...catalogued, checkoutUrl: catalogued.digistoreUrl, planId: undefined }
      : catalogued;
  const [active, setActive] = useState(0);
  const [reviews, setReviews] = useProductReviews(slug ?? "");
  const offerOn = useOfferOpen();
  // Offers with an end: this product's own, and the bundle that holds it.
  // Each re-renders the page the moment its offer ends. العروض ذات الموعد.
  const onSaleNow = useOpenUntil(catalogued?.until);
  const holder = bundleFor(slug);
  const holderOn = useOpenUntil(holder?.until);
  const forSale = useOnSale(products);

  useEffect(() => {
    setActive(0);
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!product) {
    return (
      <div className="container-luxe py-32 text-center">
        <Seo title={t("product.notFound")} description={t("product.notFound")} />
        <h1 className="font-display text-3xl text-ivory">{t("product.notFound")}</h1>
        <Link to="/shop/" className="btn-umber mt-8">
          {t("product.backToShop")}
        </Link>
      </div>
    );
  }

  // Digistore24 will not show a struck-through price the book was never sold at.
  // Digistore24 لا تقبل سعراً مشطوباً لم يُبع به الكتاب فعلاً.
  const compareAt = viaDigistore ? undefined : product.compareAt;
  const savePct = compareAt
    ? Math.round(((compareAt - product.price) / compareAt) * 100)
    : 0;

  const whopUrl = checkoutUrlFor(product);
  const onWhop = Boolean(whopUrl) && !viaDigistore;
  const isFree = product.price === 0;
  // A page that shows the three choices, or the bundle's own, suggests nothing more.
  const related = viaDigistore || product.includes || holderOn && holder ? [] : forSale.filter((p) => p.slug !== product.slug);
  // A time-limited offer whose end has passed: the page stays, so shared
  // links still land somewhere, but it sells nothing and leaves search.
  // عرض انتهى موعده: الصفحة باقية بلا شراء، ومحجوبة عن البحث.
  const ended = !onSaleNow;
  // Falafel VIP comes with the book bought here, while the offer lasts. The
  // Digistore24 page delivers Digistore's own file, so it never promises it.
  // الهدية مع الشراء من الموقع فقط، وصفحة Digistore24 لا تَعِد بها.
  const bonus = offerOn && product.offerBonus === true && !viaDigistore;
  // The cookbook's and Falafel VIP's pages offer both books together; the
  // bundle's page links to each book it holds.
  // صفحتا الكتابين تعرضان الباقة، وصفحة الباقة تعرّف بكل كتاب.
  const bundle = viaDigistore || !holderOn ? undefined : holder;
  const parts = (product.includes ?? []).map((part) => getProduct(part)).filter((part) => part !== undefined);
  const features = product.features.filter((feature) => feature !== falafel.feature || bonus);
  const gallery = bonus ? [L(falafel.offerImage), ...product.gallery] : product.gallery;

  // The book's own page leads with the words people search for ("cookbook
  // PDF"): the same line Google shows, so the two never disagree.
  // عنوان الصفحة نفسه عنوان البحث، حتى لا يختلف ما يراه الزائر عمّا يعرضه جوجل.
  const heading = product.seo ? L(product.seo.title) : L(product.title);

  return (
    <>
      <Seo
        title={heading}
        description={product.seo ? L(product.seo.description) : `${L(product.subtitle)} · ${t("seo.productSuffix")}`}
        image={product.image}
        noindex={viaDigistore || ended}
        jsonLd={viaDigistore || ended ? undefined : productGraph({
          trail: [
            { name: t("nav.home"), path: localePath("/", lang) },
            { name: t("nav.shop"), path: localePath("/shop", lang) },
            { name: heading, path: localePath(`/shop/${product.slug}`, lang) },
          ],
          name: heading,
          description: bonus ? `${L(product.description)} ${L(falafel.description)}` : L(product.description),
          image: product.image,
          slug: product.slug,
          price: product.price,
          rating: reviews.rating,
          reviews: reviews.reviews,
        })}
      />

      {viaDigistore ? (
        <header className="border-b border-border bg-umber-700/60">
          <div className="container-luxe py-5 text-center font-display text-xl text-ivory">
            The <span className="text-gold">Edible</span> Codex
          </div>
        </header>
      ) : (
      <div className="border-b border-border bg-umber-700/60">
        <div className="container-luxe flex items-center gap-2 py-4 text-[12px] text-muted-foreground">
          <Link to="/" className="hover:text-gold">
            {t("nav.home")}
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 rotate-180 flip-rtl" />
          <Link to="/shop/" className="hover:text-gold">
            {t("nav.shop")}
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 rotate-180 flip-rtl" />
          <span className="truncate text-ivory">{heading}</span>
        </div>
      </div>
      )}

      <section className="section container-luxe">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-sm border border-gold/20 bg-umber-800">
              <img
                src={gallery[active] ?? gallery[0]}
                alt={L(product.title)}
                style={{ objectPosition: product.focus ?? "center" }}
                // The square offer image is shown whole, its words uncut.
                className={`aspect-[4/5] w-full ${gallery[active] === L(falafel.offerImage) ? "bg-[#0b0b0b] object-contain" : "object-cover"}`}
                fetchPriority="high"
              />
              {savePct > 0 && (
                <span className="absolute top-5 start-5 rounded-sm bg-gold-gradient px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                  {t("product.save")} {savePct}%
                </span>
              )}
            </div>

            {gallery.length > 1 && (
              <div className={`mt-4 grid gap-3 ${THUMB_COLS[gallery.length] ?? "grid-cols-4"}`}>
                {gallery.map((image, i) => (
                  <button
                    key={image + i}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`${L(product.title)} ${i + 1}`}
                    className={`overflow-hidden rounded-sm border transition-all duration-300 ${
                      active === i ? "border-gold ring-1 ring-gold" : "border-border hover:border-gold/50"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      style={{ objectPosition: product.focus ?? "center" }}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Buy box */}
          <div>
            {!viaDigistore && (
              <RatingBadge rating={reviews.rating} to={`/shop/${product.slug}/#reviews`} scrollTo="reviews" className="mb-4" />
            )}
            {product.badge === "bestseller" && !ended && (
              <p className="mb-4 w-fit rounded-full bg-gold px-4 py-1 text-[14px] font-bold text-ink">{t("product.bestseller")}</p>
            )}
            <h1 className="font-display text-3xl leading-tight text-ivory md:text-[2.5rem]">
              {heading}
            </h1>
            <p className="mt-3 text-[15px] text-gold">{L(product.subtitle)}</p>
            {viaDigistore && (
              <p className="mt-3 text-[13px] text-ivory/70">
                {lang === "ar"
                  ? "بقلم الشيف أحمد سلامة — الشيف الظاهر في هذه الصفحة هو مؤلف الكتاب وناشره."
                  : "By Chef Ahmet Salameh — the chef shown on this page is the author and publisher of this book."}
              </p>
            )}

            <div className="mt-6 flex items-baseline gap-4">
              <span className={`font-display text-4xl ${isFree ? "text-gold" : "text-ivory"}`}>
                {isFree ? t("product.free") : formatPrice(product.price, lang, site.currency.symbol)}
              </span>
              {compareAt && (
                <span className="text-lg text-muted-foreground line-through">
                  {formatPrice(compareAt, lang, site.currency.symbol)}
                </span>
              )}
              {!isFree && <PdfLabel className="self-center" />}
            </div>

            {bonus && (
              <a
                href="#falafel-vip"
                className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-[13px] text-ivory transition-colors hover:border-gold"
              >
                <span className="font-semibold text-gold">🎁 {L(falafel.feature)}</span>
                <OfferCountdown compact className="text-ivory/80" />
              </a>
            )}

            <p className="mt-6 whitespace-pre-line text-[15px] leading-relaxed text-ivory/80">{L(product.description)}</p>

            <div className="my-8 gold-rule" />

            {viaDigistore && (
              <p className="mb-4 rounded-sm border border-gold/25 bg-ink px-4 py-3 text-[13px] leading-relaxed text-ivory/85">
                {lang === "ar"
                  ? "منتج رقمي: كتاب PDF بالإنجليزية (نسخة كاملة + نسخة خفيفة للهاتف). لا يُشحن أي شيء. بعد الدفع مباشرة يظهر رابط التحميل على صفحة تأكيد Digistore24 ويصلك في بريدك الإلكتروني."
                  : "Digital product: an English PDF cookbook (full edition + a light edition for your phone). Nothing is shipped. Right after payment, your download link appears on the Digistore24 order confirmation and is emailed to you."}
              </p>
            )}

            {ended ? (
              <div className="rounded-sm border border-gold/40 bg-ink px-5 py-5 text-center">
                <p className="font-display text-xl text-ivory">{t("bundle.ended.title")}</p>
                <p className="mt-2 text-[13px] leading-relaxed text-ivory/75">{t("bundle.ended.body")}</p>
              </div>
            ) : (
              <>
                {product.until && (
                  <div className="mb-5 rounded-sm border border-gold/40 bg-gold/5 px-4 py-4">
                    <p className="text-[12px] font-semibold text-gold">🧆 {t("bundle.limited")}</p>
                    <OfferCountdown ends={product.until} className="mt-3" />
                  </div>
                )}
                {/* One button, straight to checkout — no forms, no cart. */}
                <BuyButton product={product} withPrice className="w-full text-base" />
              </>
            )}

            {bundle && (
              <Link
                to={`/shop/${bundle.slug}/`}
                className="mt-3 block rounded-sm border border-gold/40 bg-gold/10 px-4 py-3 text-center transition-colors hover:border-gold hover:bg-gold/15"
              >
                {bundle.badge === "bestseller" && (
                  <span className="mb-1.5 inline-block rounded-full bg-gold px-3 py-0.5 text-[12px] font-bold text-ink">{t("product.bestseller")}</span>
                )}
                <span className="flex items-center justify-center gap-2 text-[14px] font-semibold text-gold">
                  <span>
                    {fillValues(t("product.bundleUpsell"), {
                      price: formatPrice(bundle.price, "en", site.currency.symbol),
                      amount: formatPrice(Math.round(((bundle.compareAt ?? bundle.price) - bundle.price) * 100) / 100, "en", site.currency.symbol),
                    })}
                  </span>
                  <ChevronLeft className="h-4 w-4 shrink-0 flip-rtl rotate-180" />
                </span>
                {bundle.until && (
                  <OfferCountdown compact ends={bundle.until} className="mt-1.5 justify-center text-[11px] text-ivory/75" />
                )}
              </Link>
            )}

            {ended ? null : onWhop ? (
              <div className="mt-4 rounded-sm border border-gold/25 bg-ink px-5 py-4 text-center">
                <p className="flex items-center justify-center gap-2 text-[12px] text-ivory">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-gold" />
                  {t("product.whopNote")}
                </p>
                <p className="mt-1.5 text-[12px] font-semibold text-gold">{t("product.whopBy")}</p>
                <p className="mt-2 text-[11px] text-muted-foreground">{t("product.whopTrust")}</p>

                <div className="mt-4 border-t border-gold/20 pt-3">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {t("product.methods")}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                    {["Apple Pay", "Google Pay", "Visa", "Mastercard", "Amex", "PayPal"].map((method) => (
                      <span
                        key={method}
                        className="rounded-sm border border-border bg-umber-700/60 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] text-ivory"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <p className="mt-4 flex items-center justify-center gap-2 text-[12px] text-muted-foreground">
                <ShieldCheck className="h-4 w-4 text-gold" />
                {t("product.secure")}
              </p>
            )}

            {/* Included */}
            <div className="mt-9 rounded-sm border border-gold/25 bg-ink p-7">
              <h2 className="text-[11px] font-semibold uppercase tracking-luxe text-gold">{t("product.includes")}</h2>
              <ul className="mt-5 space-y-3">
                {features.map((feature) => (
                  <li key={L(feature)} className="flex items-start gap-3 text-[14px] text-ivory/85">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                      <Check className="h-3 w-3" />
                    </span>
                    {L(feature)}
                  </li>
                ))}
              </ul>
            </div>

            {/* Spec rows */}
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {[
                { Icon: Download, label: t("product.format"), value: product.format && !viaDigistore ? L(product.format) : t("product.formatValue") },
                { Icon: ShieldCheck, label: t("product.delivery"), value: t("product.deliveryValue") },
                {
                  Icon: RotateCcw,
                  label: t("product.guarantee"),
                  // Digistore24 only allows 60, 90 or 180 days; its refund is 60.
                  value: viaDigistore
                    ? lang === "ar" ? "استرداد كامل خلال ٦٠ يوماً" : "Full refund within 60 days"
                    : t("product.guaranteeValue"),
                },
              ].map(({ Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 py-4">
                  <Icon className="h-4 w-4 shrink-0 text-gold" />
                  <dt className="w-28 shrink-0 text-[12px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="text-[14px] text-ivory/85">{value}</dd>
                </div>
              ))}
            </dl>

            {!viaDigistore && (
            <Accordion type="single" collapsible className="mt-8">
              {faqs.slice(0, 3).map((faq, i) => (
                <AccordionItem key={i} value={`p-faq-${i}`} className="border-b border-border">
                  <AccordionTrigger className="py-4 text-start font-display text-[15px] text-ivory hover:text-gold hover:no-underline">
                    {L(faq.q)}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-[14px] leading-relaxed text-muted-foreground">
                    {L(faq.a)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            )}
          </div>
        </div>
      </section>

      {viaDigistore && (
        <CodexFooter
          note={lang === "ar"
            ? "يتم الدفع عبر Digistore24.com · ضمان استرداد خلال ٦٠ يوماً"
            : "Payment is processed by Digistore24.com · 60-day money-back guarantee"}
        />
      )}

      {/* Falafel VIP, the free bonus book, while the offer is on. */}
      {bonus && <FalafelOffer product={product} />}

      {/* Falafel VIP's own page: its dishes, its list and a look inside.
          صفحة فلافل VIP: الأطباق والقائمة ونظرة داخل الكتاب. */}
      {product.slug === "falafel-vip" && <FalafelPitch product={product} />}

      {/* The cookbook's own page, built the same way. صفحة كتاب الطبخ بنفس الفكرة. */}
      {!viaDigistore && product.slug === "the-edible-codex" && <CodexPitch product={product} />}

      {/* Either book, or both. كتاب واحد أو الكتابان. */}
      {bundle && <BookChoice />}

      {/* The book explained several ways, each under a searched phrase.
          الكتاب مشروحاً بأكثر من طريقة. */}
      {!viaDigistore && product.guide && <BookGuide />}

      {parts.length > 0 && (
        <section className="section container-luxe">
          <SectionHeading eyebrow={t("shop.eyebrow")} title={t("product.bundleParts")} tone="light" />
          <div className="mx-auto grid max-w-md gap-7 sm:max-w-4xl sm:grid-cols-2">
            {parts.map((part) => (
              <ProductCard key={part.id} product={part} />
            ))}
          </div>
        </section>
      )}

      {/* Only the paid book collects reviews: its stars are the ones Google
          shows in search. The free guide has none. التقييم للكتاب المدفوع فقط. */}
      {!viaDigistore && !isFree && <ProductReviews product={product.slug} data={reviews} onRated={setReviews} />}

      {related.length > 0 && (
        <section className="bg-umber-700/40 section">
          <div className="container-luxe">
            <SectionHeading eyebrow={t("shop.eyebrow")} title={t("product.related")} tone="light" />
            <div className={related.length > 1 ? "mx-auto grid max-w-md gap-7 sm:max-w-4xl sm:grid-cols-2" : "mx-auto grid max-w-xl gap-7"}>
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default ProductPage;
