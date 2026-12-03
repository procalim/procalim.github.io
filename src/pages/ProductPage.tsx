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
import CodexFooter from "@/components/CodexFooter";
import ProductReviews from "@/components/ProductReviews";
import { useProductReviews } from "@/lib/reviews";
import { faqs, getProduct, products } from "@/data/products";
import { checkoutUrlFor, site } from "@/data/site";

/** Tailwind needs the whole class name in the source, so they are spelled out. */
const THUMB_COLS: Record<number, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-3 sm:grid-cols-6",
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

  useEffect(() => {
    setActive(0);
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!product) {
    return (
      <div className="container-luxe py-32 text-center">
        <Seo title={t("product.notFound")} description={t("product.notFound")} />
        <h1 className="font-display text-3xl text-ivory">{t("product.notFound")}</h1>
        <Link to="/shop/" className="btn-navy mt-8">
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
  const related = viaDigistore ? [] : products.filter((p) => p.slug !== product.slug);

  return (
    <>
      <Seo
        title={L(product.title)}
        description={`${L(product.subtitle)} · ${t("seo.productSuffix")}`}
        image={product.image}
        noindex={viaDigistore}
        jsonLd={viaDigistore ? undefined : productGraph({
          trail: [
            { name: t("nav.home"), path: localePath("/", lang) },
            { name: t("nav.shop"), path: localePath("/shop", lang) },
            { name: L(product.title), path: localePath(`/shop/${product.slug}`, lang) },
          ],
          name: L(product.title),
          description: L(product.description),
          image: product.image,
          slug: product.slug,
          price: product.price,
          rating: reviews.rating,
          reviews: reviews.reviews,
        })}
      />

      {viaDigistore ? (
        <header className="border-b border-border bg-navy-700/60">
          <div className="container-luxe py-5 text-center font-display text-xl text-ivory">
            The <span className="text-gold">Edible</span> Codex
          </div>
        </header>
      ) : (
      <div className="border-b border-border bg-navy-700/60">
        <div className="container-luxe flex items-center gap-2 py-4 text-[12px] text-muted-foreground">
          <Link to="/" className="hover:text-gold">
            {t("nav.home")}
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 rotate-180 flip-rtl" />
          <Link to="/shop/" className="hover:text-gold">
            {t("nav.shop")}
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 rotate-180 flip-rtl" />
          <span className="truncate text-ivory">{L(product.title)}</span>
        </div>
      </div>
      )}

      <section className="section container-luxe">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div>
            <div className="relative overflow-hidden rounded-sm border border-gold/20 bg-navy-800">
              <img
                src={product.gallery[active]}
                alt={L(product.title)}
                style={{ objectPosition: product.focus ?? "center" }}
                className="aspect-[4/5] w-full object-cover"
                fetchPriority="high"
              />
              {savePct > 0 && (
                <span className="absolute top-5 start-5 rounded-sm bg-gold-gradient px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                  {t("product.save")} {savePct}%
                </span>
              )}
            </div>

            {product.gallery.length > 1 && (
              <div className={`mt-4 grid gap-3 ${THUMB_COLS[product.gallery.length] ?? "grid-cols-4"}`}>
                {product.gallery.map((image, i) => (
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
            {/* Real buyers' ratings; a tap goes down to the reviews written
                on this page. Not on the Digistore24 page.
                تقييمات المشترين الحقيقية؛ النقر ينزل إلى آراء الموقع. */}
            {product.whopRating && !viaDigistore && (
              <a
                href="#reviews"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className="mb-4 inline-flex items-center gap-2 text-[12px] text-ivory/75 hover:text-gold"
              >
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-4 w-4 ${n <= Math.round(product.whopRating!.average) ? "fill-gold text-gold" : "text-border"}`}
                    />
                  ))}
                </span>
                <span>
                  <span className="font-semibold text-ivory">{product.whopRating.average.toFixed(1)}</span> ·{" "}
                  {lang === "ar"
                    ? `${product.whopRating.count} تقييم من المشترين`
                    : `${product.whopRating.count} ${product.whopRating.count === 1 ? "rating" : "ratings"} from buyers`}
                </span>
              </a>
            )}
            <h1 className="font-display text-3xl leading-tight text-ivory md:text-[2.5rem]">
              {L(product.title)}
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
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-ivory/80">{L(product.description)}</p>

            <div className="my-8 gold-rule" />

            {viaDigistore && (
              <p className="mb-4 rounded-sm border border-gold/25 bg-ink px-4 py-3 text-[13px] leading-relaxed text-ivory/85">
                {lang === "ar"
                  ? "منتج رقمي: كتاب PDF بالإنجليزية (نسخة كاملة + نسخة خفيفة للهاتف). لا يُشحن أي شيء. بعد الدفع مباشرة يظهر رابط التحميل على صفحة تأكيد Digistore24 ويصلك في بريدك الإلكتروني."
                  : "Digital product: an English PDF cookbook (full edition + a light edition for your phone). Nothing is shipped. Right after payment, your download link appears on the Digistore24 order confirmation and is emailed to you."}
              </p>
            )}

            {/* One button, straight to checkout — no forms, no cart. */}
            <BuyButton product={product} withPrice className="w-full text-base" />

            {onWhop ? (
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
                        className="rounded-sm border border-border bg-navy-700/60 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.06em] text-ivory"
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
                {product.features.map((feature) => (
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
                { Icon: Download, label: t("product.format"), value: t("product.formatValue") },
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

      {/* Only the paid book collects reviews: its stars are the ones Google
          shows in search. The free guide has none. التقييم للكتاب المدفوع فقط. */}
      {!viaDigistore && !isFree && <ProductReviews product={product.slug} data={reviews} onRated={setReviews} />}

      {related.length > 0 && (
        <section className="bg-navy-700/40 section">
          <div className="container-luxe">
            <SectionHeading eyebrow={t("shop.eyebrow")} title={t("product.related")} />
            <div className="mx-auto grid max-w-xl gap-7">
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
