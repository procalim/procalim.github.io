import { Lock } from "lucide-react";
import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { Heading, Tick } from "@/components/SalesKit";
import type { Product } from "@/data/products";
import { useLang, type Localized } from "@/i18n/LanguageContext";

/** The part of a book's pitch this section reads (falafel-pitch.ts, codex-pitch.ts). */
type Pitch = {
  insideKicker: Localized;
  insideTitle: { ar: string[]; en: string[] };
  insideImage: Localized;
  insideAlt: Localized;
  /** Says the recipe is hidden, on a page whose text is not shown. */
  insideLock?: Localized;
  insideList: Localized;
  insidePoints: Localized[];
  cta: Localized;
  refund: Localized;
};

/**
 * A page of the book as it looks beside what every recipe carries, with the
 * buy button under it. Falafel VIP's page has its ingredients and steps hidden.
 * صفحة من الكتاب، وما تحمله كل وصفة، ثم زر الشراء. مقادير فلافل VIP مخفية.
 */
const LookInside = ({ pitch, product }: { pitch: Pitch; product: Product }) => {
  const { L, lang } = useLang();
  return (
    <section data-no-reveal className="crust py-14 md:py-20">
      <div className="container-luxe">
        <Heading kicker={L(pitch.insideKicker)} lines={pitch.insideTitle[lang]} />
        <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:mt-12 md:grid-cols-2 md:items-stretch md:gap-6">
          <div className="relative overflow-hidden rounded-[22px] ring-1 ring-gold/40">
            <Picture
              src={L(pitch.insideImage)}
              width={900}
              height={pitch.insideLock ? 988 : 1150}
              alt={L(pitch.insideAlt)}
              loading="lazy"
              className="h-auto w-full md:h-full md:object-cover md:object-top"
            />
            {pitch.insideLock && (
              <span className="absolute inset-x-0 top-[58%] mx-auto flex w-max max-w-[90%] items-center gap-2 rounded-full bg-ink px-5 py-3 text-[14px] font-bold text-gold shadow-xl">
                <Lock className="h-4 w-4 shrink-0" />
                {L(pitch.insideLock)}
              </span>
            )}
          </div>
          <div className="flex flex-col justify-center rounded-[22px] border border-gold/30 bg-black/35 p-5 md:p-9">
            <h3 className="!font-sans text-[20px] !font-bold text-gold md:text-[24px]">{L(pitch.insideList)}</h3>
            <ul className="mt-4 divide-y divide-gold/15">
              {pitch.insidePoints.map((point) => (
                <li key={point.en} className="flex items-start gap-3 py-3 text-[15px] leading-relaxed text-ivory/90 md:text-[16px]">
                  <Tick className="mt-0.5 h-[22px] w-[22px]" />
                  {L(point)}
                </li>
              ))}
            </ul>
            <BuyButton product={product} withPrice label={L(pitch.cta)} className="btn-deep mt-6 w-full" />
            <p className="mt-5 text-balance text-center text-[13px] text-ivory/80">{L(pitch.refund)}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LookInside;
