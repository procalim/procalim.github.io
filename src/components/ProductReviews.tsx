import { useEffect, useState, type FormEvent } from "react";
import { Quote, Star } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { sendReview, type ProductReviews as Data } from "@/lib/reviews";

const Stars = ({ value, size = "h-4 w-4" }: { value: number; size?: string }) => (
  <span className="flex items-center gap-0.5" aria-hidden="true">
    {[1, 2, 3, 4, 5].map((n) => (
      <Star key={n} className={`${size} ${n <= Math.round(value) ? "fill-gold text-gold" : "text-ivory/30"}`} />
    ))}
  </span>
);

/**
 * Readers rate the book with one tap and may add a written review. Stars
 * count at once; a written review appears once the owner approves it from
 * the email the Worker sends. Nothing here is seeded. A link like ?rate=5
 * (from the review email) only pre-selects the stars; the reader still taps
 * to send, because mail scanners open every link.
 * القارئ يقيّم الكتاب بنقرة ويكتب رأيه إن شاء؛ الرأي المكتوب يظهر بعد الموافقة.
 */
const ProductReviews = ({ product, data, onRated }: { product: string; data: Data; onRated: (next: Data) => void }) => {
  const { t, lang } = useLang();
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [state, setState] = useState<"idle" | "saving" | "done" | "pending" | "already" | "error" | "name">("idle");

  useEffect(() => {
    // ?rate=N comes from the review email and picks the stars; a link that
    // ends in #reviews (the shop card, the home page) only scrolls here.
    // ?rate من إيميل التقييم يختار النجوم، و#reviews ينزل إلى الآراء فقط.
    const wanted = Number(new URLSearchParams(window.location.search).get("rate"));
    const rate = wanted >= 1 && wanted <= 5;
    if (rate) setStars(wanted);
    if (!rate && window.location.hash !== "#reviews") return;
    // After the page's own scroll-to-top, which runs once this has mounted.
    // بعد رجوع الصفحة لأعلاها عند الفتح.
    const timer = window.setTimeout(
      () => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth", block: "start" }),
      400,
    );
    return () => window.clearTimeout(timer);
  }, [product]);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!stars) return;
    if (text.trim() && name.trim().length < 2) {
      setState("name");
      return;
    }
    setState("saving");
    try {
      const result = await sendReview(product, stars, name.trim(), text.trim());
      if (typeof result.count === "number" && typeof result.average === "number") {
        onRated({ ...data, rating: { count: result.count, average: result.average } });
      }
      setState(result.already ? "already" : result.pending ? "pending" : "done");
      setText("");
    } catch (error) {
      setState(String(error).includes("name") ? "name" : "error");
    }
  };

  const message = {
    idle: "",
    saving: "",
    done: t("reviews.done"),
    pending: t("reviews.pending"),
    already: t("reviews.already"),
    error: t("rating.error"),
    name: t("reviews.needName"),
  }[state];

  return (
    <section id="reviews" className="section container-luxe scroll-mt-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-2xl text-ivory md:text-3xl">{t("reviews.bookTitle")}</h2>
        <div className="mt-3 flex items-center justify-center gap-2 text-[13px] text-ivory/75">
          {data.rating ? (
            <>
              <Stars value={data.rating.average} />
              <span>
                <span className="font-semibold text-ivory">{data.rating.average.toFixed(1)}</span> ·{" "}
                {data.rating.count === 1 ? t("rating.one") : `${data.rating.count} ${t("rating.count")}`}
              </span>
            </>
          ) : (
            <span>{t("reviews.first")}</span>
          )}
        </div>

        {data.reviews.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {data.reviews.map((review) => (
              <blockquote key={`${review.name}-${review.date}-${review.text.slice(0, 12)}`} className="rounded-sm border border-gold/25 bg-ink p-5">
                <Stars value={review.stars} size="h-3.5 w-3.5" />
                <p dir="auto" className="mt-3 text-[14px] leading-relaxed text-ivory/85">“{review.text}”</p>
                <footer className="mt-4 flex items-center gap-2 border-t border-gold/15 pt-3 text-[12px]">
                  <Quote className="h-4 w-4 text-gold/50 flip-rtl" />
                  <span className="font-display text-gold" dir="auto">{review.name}</span>
                  <span className="text-ivory/50">· {new Date(review.date).toLocaleDateString(lang === "ar" ? "ar" : "en-GB", { year: "numeric", month: "short" })}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        )}

        <form onSubmit={submit} className="mt-10 rounded-sm border border-gold/25 bg-ink p-6">
          <p className="text-center font-display text-xl text-ivory">{t("reviews.formTitle")}</p>
          <div className="mt-4 flex justify-center gap-1.5" dir="ltr" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onMouseEnter={() => setHover(n)}
                onClick={() => setStars(n)}
                aria-label={`${n} ${t("rating.of")}`}
                aria-pressed={stars === n}
                className="rounded-sm p-1 transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              >
                <Star className={`h-9 w-9 ${n <= (hover || stars) ? "fill-gold text-gold" : "text-ivory/35"}`} />
              </button>
            ))}
          </div>

          <label className="mt-5 block text-[12px] text-ivory/70">
            {t("reviews.name")}
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={40}
              className="mt-1.5 w-full rounded-sm border border-gold/25 bg-umber-800/60 px-3 py-2.5 text-[14px] text-ivory outline-none focus:border-gold"
            />
          </label>
          <label className="mt-4 block text-[12px] text-ivory/70">
            {t("reviews.text")}
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              maxLength={800}
              rows={4}
              dir="auto"
              className="mt-1.5 w-full resize-y rounded-sm border border-gold/25 bg-umber-800/60 px-3 py-2.5 text-[14px] text-ivory outline-none focus:border-gold"
            />
          </label>

          <button type="submit" disabled={!stars || state === "saving"} className="btn-gold mt-5 w-full disabled:opacity-50">
            {t("reviews.submit")}
          </button>
          {message && (
            <p role="status" className={`mt-3 text-center text-[13px] ${state === "error" || state === "name" ? "text-red-400" : "text-ivory/75"}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default ProductReviews;
