import { ArrowRight, ChevronsLeftRight, Quote, Star } from "lucide-react";
import { Link } from "@/components/LocalLink";
import SectionHeading from "@/components/SectionHeading";
import RatingBadge from "@/components/RatingBadge";
import { useLang } from "@/i18n/LanguageContext";
import { useProductReviews } from "@/lib/reviews";

/**
 * Readers' reviews of the book on the home page, right under the 3D book:
 * the live star count and the written reviews the owner approved, newest
 * first, the same ones the book's page shows. Hidden until someone rates.
 * `note` says which book they are about, now that the page sells two.
 * آراء القرّاء تحت الكتاب ثلاثي الأبعاد في الرئيسية: النجوم والآراء المنشورة
 * نفسها التي في صفحة الكتاب، وتتحدّث وحدها. لا يظهر القسم قبل أول تقييم.
 */
const HomeReviews = ({ product, note }: { product: string; note?: string }) => {
  const { t, lang } = useLang();
  const [data] = useProductReviews(product);
  if (!data.rating && data.reviews.length === 0) return null;
  const written = data.reviews.slice(0, 6);
  const page = `/shop/${product}/#reviews`;

  return (
    <section id="reviews" className="texture-dark scroll-mt-24 py-14 md:py-20">
      <div className="container-luxe">
        <SectionHeading eyebrow={t("reviews.eyebrow")} title={t("reviews.homeTitle")} subtitle={note} tone="light" />
        <div className="-mt-6 mb-6 flex justify-center">
          <RatingBadge rating={data.rating} to={page} />
        </div>
        {written.length > 1 && (
          <p className="mb-5 flex items-center justify-center gap-2 text-[12px] uppercase tracking-[0.14em] text-gold/85 md:hidden">
            <ChevronsLeftRight className="h-4 w-4" aria-hidden="true" />
            {t("reviews.swipe")}
          </p>
        )}
      </div>

      {written.length > 0 && (
        <div
          className={`flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:container-luxe md:grid md:grid-cols-2 md:gap-6 md:overflow-visible [&::-webkit-scrollbar]:hidden ${
            written.length > 2 ? "lg:grid-cols-3" : ""
          } ${written.length === 1 ? "justify-center" : ""}`}
        >
          {written.map((review) => (
            <blockquote
              key={`${review.name}-${review.date}-${review.text.slice(0, 12)}`}
              className={`flex shrink-0 snap-center flex-col rounded-sm border border-gold/25 bg-navy-800/60 p-6 md:w-auto ${
                written.length === 1 ? "w-full max-w-md md:col-span-2 md:mx-auto md:w-full" : "w-[82%]"
              }`}
            >
              <div className="flex items-center gap-1" aria-label={`${review.stars}/5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className={`h-3.5 w-3.5 ${n <= review.stars ? "fill-gold text-gold" : "text-ivory/25"}`} />
                ))}
              </div>
              <p dir="auto" className="mt-4 flex-1 text-[14px] leading-relaxed text-ivory/85">
                “{review.text}”
              </p>
              <footer className="mt-5 flex items-center gap-3 border-t border-gold/15 pt-4">
                <Quote className="h-5 w-5 shrink-0 text-gold/50 flip-rtl" />
                <div>
                  <p dir="auto" className="font-display text-[14px] text-gold">
                    {review.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ivory/65">
                    {new Date(review.date).toLocaleDateString(lang === "ar" ? "ar" : "en-GB", { year: "numeric", month: "long" })}
                  </p>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      )}

      <div className="container-luxe mt-8 text-center">
        <Link
          to={page}
          className="inline-flex min-h-[44px] items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold hover:text-ivory"
        >
          {t("reviews.write")}
          <ArrowRight className="h-3.5 w-3.5 flip-rtl" />
        </Link>
      </div>
    </section>
  );
};

export default HomeReviews;
