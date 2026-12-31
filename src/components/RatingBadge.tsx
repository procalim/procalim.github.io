import { Star } from "lucide-react";
import { Link } from "@/components/LocalLink";
import { useLang } from "@/i18n/LanguageContext";
import type { RecipeRating } from "@/lib/ratings";

/**
 * The book's stars and how many readers rated it, read live from the site's
 * own reviews, so the count grows by itself with every new rating. A tap goes
 * to the reviews: down this page when they are on it (`scrollTo`), otherwise
 * to the book's page (`to`). Nothing shows until someone has rated.
 * نجوم الكتاب وعدد التقييمات مباشرة من الموقع، فيزيد العدد وحده مع كل تقييم.
 * النقر ينزل إلى الآراء في الصفحة نفسها، أو يفتح صفحة الكتاب عند آرائها.
 */
const RatingBadge = ({
  rating,
  to,
  scrollTo,
  className = "",
}: {
  rating: RecipeRating | null;
  to: string;
  scrollTo?: string;
  className?: string;
}) => {
  const { t, lang } = useLang();
  if (!rating || rating.count < 1) return null;
  // Arabic counts three to ten in the plural. من ثلاثة إلى عشرة: تقييمات.
  const plural = lang === "ar" && rating.count >= 3 && rating.count <= 10 ? "تقييمات" : t("rating.count");
  const label = rating.count === 1 ? t("rating.one") : `${rating.count} ${plural}`;

  return (
    <Link
      to={to}
      onClick={(event) => {
        const target = scrollTo ? document.getElementById(scrollTo) : null;
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
      className={`inline-flex min-h-[32px] items-center gap-2 text-[12px] text-ivory/75 transition-colors hover:text-gold ${className}`}
    >
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} className={`h-4 w-4 ${n <= Math.round(rating.average) ? "fill-gold text-gold" : "text-ivory/25"}`} />
        ))}
      </span>
      <span>
        <span className="font-semibold text-ivory">{rating.average.toFixed(1)}</span> · <span className="underline-offset-4 hover:underline">{label}</span>
      </span>
    </Link>
  );
};

export default RatingBadge;
