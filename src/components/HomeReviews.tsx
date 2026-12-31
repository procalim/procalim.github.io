import { ChevronsLeftRight, Star } from "lucide-react";
import { Link } from "@/components/LocalLink";
import RatingBadge from "@/components/RatingBadge";
import { Heading } from "@/components/SalesKit";
import { home } from "@/data/home";
import { useLang } from "@/i18n/LanguageContext";
import { useProductReviews } from "@/lib/reviews";

/**
 * Readers' reviews of the cookbook on the home page, right under the 3D book:
 * the live star count and the written reviews the owner approved, newest
 * first, the same ones the book's page shows. Hidden until someone rates.
 * A line says which book they are about, now that the page sells two.
 * آراء القرّاء تحت الكتاب ثلاثي الأبعاد في الرئيسية: النجوم والآراء المنشورة
 * نفسها التي في صفحة الكتاب، وتتحدّث وحدها. لا يظهر القسم قبل أول تقييم.
 */
const HomeReviews = ({ product }: { product: string }) => {
  const { t, L, lang } = useLang();
  const [data] = useProductReviews(product);
  if (!data.rating && data.reviews.length === 0) return null;
  const written = data.reviews.slice(0, 6);
  const page = `/shop/${product}/#reviews`;

  return (
    <section id="reviews" data-no-reveal className="crust scroll-mt-24 py-14 md:py-20">
      <div className="container-luxe">
        <Heading kicker={L(home.reviews.kicker)} lines={home.reviews.title[lang]} />
        <div className="mt-3 flex justify-center">
          <RatingBadge rating={data.rating} to={page} className="text-[14px]" />
        </div>
        {written.length > 1 && (
          <p className="mt-2 flex items-center justify-center gap-1.5 text-[14px] text-ivory/75 md:hidden">
            <ChevronsLeftRight className="h-4 w-4 text-gold" aria-hidden="true" />
            {t("reviews.swipe")}
          </p>
        )}
      </div>

      {written.length > 0 && (
        <div
          className={`mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:container-luxe md:mt-10 md:flex-wrap md:justify-center md:gap-5 md:overflow-visible [&::-webkit-scrollbar]:hidden ${
            written.length === 1 ? "justify-center" : ""
          }`}
        >
          {written.map((review) => (
            <blockquote
              key={`${review.name}-${review.date}-${review.text.slice(0, 12)}`}
              className={`flex shrink-0 snap-start flex-col rounded-[22px] border border-gold/35 bg-black/40 p-5 md:w-[calc(50%-10px)] md:p-6 lg:w-[calc(33.333%-14px)] ${written.length === 1 ? "w-full max-w-md" : "w-[84%]"}`}
            >
              <div className="flex items-center gap-1" role="img" aria-label={`${review.stars}/5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className={`h-5 w-5 ${n <= review.stars ? "fill-gold text-gold" : "text-ivory/25"}`} />
                ))}
              </div>
              <p dir="auto" className="mt-4 flex-1 text-[16px] leading-[1.8] text-ivory/95">
                {review.text}
              </p>
              <footer className="mt-5 flex items-baseline justify-between gap-3 border-t border-gold/20 pt-4">
                <span dir="auto" className="text-[15px] font-bold text-gold">
                  {review.name}
                </span>
                <span className="text-[13px] text-ivory/65">
                  {new Date(review.date).toLocaleDateString(lang === "ar" ? "ar" : "en-GB", { year: "numeric", month: "long" })}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      )}

      <div className="container-luxe mt-6 text-center">
        <p className="text-[14px] text-ivory/75">{L(home.reviews.note)}</p>
        <Link to={page} className="mt-1 inline-flex min-h-[44px] items-center text-[14px] font-bold text-gold underline underline-offset-4 hover:text-ivory">
          {t("reviews.write")}
        </Link>
      </div>
    </section>
  );
};

export default HomeReviews;
