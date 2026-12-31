import { Check, Lock } from "lucide-react";
import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { falafelPitch as pitch } from "@/data/falafel-pitch";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/**
 * A page of Falafel VIP as it looks, its ingredients and steps hidden, beside
 * what every page carries, with the buy button under it.
 * صفحة من الكتاب والمقادير مخفية، وما تحمله كل وصفة، ثم زر الشراء.
 */
const FalafelInside = ({ product }: { product: Product }) => {
  const { L } = useLang();
  return (
    <section className="bg-[#050505] py-14 md:py-20">
      <div className="container-luxe">
        <h2 className="font-poster text-center text-[clamp(1.8rem,7.6vw,3.4rem)] uppercase leading-tight text-ivory text-balance">{L(pitch.insideTitle)}</h2>
        <div className="mx-auto mt-8 grid max-w-4xl items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="relative overflow-hidden rounded-sm ring-1 ring-gold/40">
            <Picture src={L(pitch.insideImage)} width={900} height={988} alt={L(pitch.insideAlt)} loading="lazy" className="h-auto w-full" />
            <span className="absolute inset-x-0 top-[62%] mx-auto flex w-max max-w-[90%] items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[13px] font-semibold text-gold shadow-lg">
              <Lock className="h-4 w-4 shrink-0" />
              {L(pitch.insideLock)}
            </span>
          </div>
          <div>
            <ul className="space-y-4">
              {pitch.insidePoints.map((point) => (
                <li key={point.en} className="flex items-start gap-3 text-[15px] leading-relaxed text-ivory/90">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-gold" />
                  {L(point)}
                </li>
              ))}
            </ul>
            <BuyButton product={product} withPrice label={L(pitch.cta)} className="mt-8 w-full px-4 text-[16px] tracking-[0.03em]" />
            <p className="mt-3 text-center text-[13px] text-ivory/80">{L(pitch.refund)}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FalafelInside;
