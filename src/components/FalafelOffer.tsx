import { Check, Clock } from "lucide-react";
import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import PdfLabel from "@/components/PdfLabel";
import { useLang } from "@/i18n/LanguageContext";
import { falafel } from "@/data/offer";
import { useCountdown, useOfferOpen } from "@/hooks/use-offer";
import type { Product } from "@/data/products";

const base = import.meta.env.BASE_URL;
const codexBook = `${base}brand/falafel/codex-book.jpg`;
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Time left until an offer ends (the launch offer unless `ends` is given):
 * days when there are any, then hours, minutes and seconds, always read left
 * to right like a clock, with the labels in the page's language. Only this
 * small part redraws every second.
 * الوقت المتبقي على نهاية العرض، يُقرأ كالساعة من اليسار لليمين.
 */
export const OfferCountdown = ({
  className = "",
  compact = false,
  ends,
}: {
  className?: string;
  compact?: boolean;
  ends?: string;
}) => {
  const { t } = useLang();
  const { days, hours, minutes, seconds } = useCountdown(ends);
  const parts = [
    ...(days > 0 ? [{ value: days, label: t("falafel.days") }] : []),
    { value: hours, label: t("falafel.hours") },
    { value: minutes, label: t("falafel.minutes") },
    { value: seconds, label: t("falafel.seconds") },
  ];

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-1.5 ${className}`}>
        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden />
        {t("falafel.endsIn")}{" "}
        <span role="timer" className="font-semibold tabular-nums">
          {days > 0 && (
            <>
              <bdi>{days}</bdi> {t("falafel.days")}{" "}
            </>
          )}
          <bdi dir="ltr">
            {pad(hours)}:{pad(minutes)}:{pad(seconds)}
          </bdi>
        </span>
      </span>
    );
  }

  return (
    <div className={className}>
      <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-gold">
        <Clock className="h-4 w-4" aria-hidden />
        {t("falafel.endsIn")}
      </p>
      {/* w-fit keeps the clock at the start of the line in Arabic too. */}
      <div dir="ltr" role="timer" aria-live="off" className="mt-3 flex w-fit gap-2">
        {parts.map(({ value, label }, i) => (
          <div key={label} className="flex items-start gap-2">
            {i > 0 && <span className="pt-2 font-poster text-2xl text-gold/60" aria-hidden>:</span>}
            <div className="min-w-[56px] rounded-sm border border-gold/40 bg-black/70 px-2 py-2 text-center sm:min-w-[64px]">
              <span className="block font-poster text-3xl leading-none tabular-nums text-ivory">{pad(value)}</span>
              <span className="mt-1.5 block text-[10px] uppercase tracking-[0.12em] text-ivory/60">{label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Falafel VIP, the free bonus book: both covers, what is inside, the time
 * left, the price for both books and the buy button. Shown on the home page
 * under the 3D book and on the book's own page, only while the offer is on;
 * it disappears on its own when the countdown reaches zero.
 * عرض فلافل VIP: الكتابان، ما في الهدية، الوقت المتبقي، السعر وزر الشراء.
 * يظهر فقط والعرض قائم، ويختفي وحده عند نهاية العدّاد.
 */
const FalafelOffer = ({ product, headingLevel = "h2" }: { product: Product; headingLevel?: "h2" | "h3" }) => {
  const { L, lang } = useLang();
  const open = useOfferOpen();
  if (!open) return null;
  const Heading = headingLevel;
  const headline = L(falafel.headline);
  const [before, after] = headline.split("VIP");

  return (
    <section id="falafel-vip" className="relative overflow-hidden border-y border-gold/30 bg-[#070707] py-14 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,162,39,0.12),transparent_65%)]"
      />
      <div className="container-luxe relative grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        {/* The two books, the gift marked */}
        <div className="mx-auto flex w-full max-w-[420px] items-center justify-center gap-3 sm:gap-4">
          <Picture
            src={codexBook}
            width={560}
            height={784}
            alt="The Edible Codex"
            loading="lazy"
            className="w-[42%] rounded-sm shadow-luxe ring-1 ring-gold/30"
          />
          <span className="font-display text-4xl text-gold" aria-hidden>
            +
          </span>
          <div className="relative w-[46%]">
            <span className="absolute inset-x-0 -top-3 z-10 mx-auto w-fit rounded-full bg-gold-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-ink shadow-gold-glow">
              {lang === "ar" ? "هدية" : "Free"}
            </span>
            <Picture
              src={L(falafel.cover)}
              width={760}
              height={1075}
              alt="Falafel VIP"
              loading="lazy"
              className="w-full rounded-sm shadow-luxe ring-1 ring-gold/40"
            />
          </div>
        </div>

        {/* What it is, the time left, the price */}
        <div>
          <span className="inline-block rounded-full border border-gold/60 px-4 py-1.5 text-[12px] font-semibold text-gold">
            {L(falafel.badge)}
          </span>
          <Heading className="mt-5 font-display text-[clamp(1.9rem,6vw,3rem)] leading-tight text-ivory text-balance">
            {before}
            {after !== undefined && <span className="gold-text">VIP</span>}
            {after}
          </Heading>
          <p className="mt-4 text-[15px] leading-relaxed text-ivory/75">{L(falafel.line)}</p>

          <ul className="mt-6 space-y-3">
            {falafel.points.map((point) => (
              <li key={point.en} className="flex items-start gap-3 text-[14px] leading-relaxed text-ivory/85">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                  <Check className="h-3 w-3" />
                </span>
                {L(point)}
              </li>
            ))}
          </ul>

          <OfferCountdown className="mt-7" />

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <p className="flex items-center gap-3 font-display text-2xl text-ivory">
              {L(falafel.price)}
              <PdfLabel />
            </p>
            <BuyButton product={product} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FalafelOffer;
