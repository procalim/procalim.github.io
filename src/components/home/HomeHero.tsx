import { ArrowDown } from "lucide-react";
import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { home } from "@/data/home";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/** The other offers' address on the page; on a wide screen, where they start below the fold, a link leads there. */
export const BOOKS_ID = "books";

/**
 * The first screen: the promise over the chef's head, the dishes in front of
 * him and the way to buy. The photograph is black at its top edge, so on a
 * phone it runs up under the headline without a seam; on a wide screen it
 * stands beside the words and fades into the page.
 * الشاشة الأولى: الوعد فوق رأس الشيف، والأكلات قدامه، وزر الشراء.
 */
const HomeHero = ({ product }: { product: Product }) => {
  const { L } = useLang();
  const { hero } = home;

  return (
    <section data-no-reveal className="relative overflow-hidden bg-[#050505]">
      <div className="mx-auto max-w-[1320px] lg:flex lg:min-h-[min(960px,calc(100svh-110px))] lg:flex-col lg:justify-center">
        <div className="relative z-10 px-5 pt-4 text-center lg:max-w-[54%] lg:px-8 lg:pt-0 lg:text-start">
          <p className="text-[13px] font-semibold text-gold lg:text-[17px]">{L(hero.hook)}</p>
          <h1 className="font-poster mt-1.5 text-[clamp(2.15rem,10.5vw,3.6rem)] uppercase leading-[1.02] text-ivory lg:mt-4 lg:text-[clamp(3.4rem,5.6vw,5.6rem)]">
            <span className="block">{L(hero.line1)}</span>
            <span className="relative inline-block">
              <span className="gold-text block">{L(hero.line2)}</span>
              {/* Drawn under by hand. خط مرسوم باليد تحت العدد. */}
              <svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-1.5 start-0 h-2.5 w-full text-gold-300 lg:-bottom-4 lg:h-4">
                <path d="M4 9.5C62 4 146 2.6 296 5.4 214 5.2 128 7 66 12.2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </h1>
        </div>

        {/* On a short phone the photograph is a little narrower, so the button
            under it is still on the first screen. على الجوال القصير الصورة أضيق ليبقى الزر ظاهراً. */}
        <div className="relative mx-auto -mt-9 max-w-[620px] [@media(max-height:760px)]:w-[86%] lg:absolute lg:inset-y-0 lg:end-0 lg:mt-0 lg:!w-[50%] lg:max-w-none">
          <Picture
            src={hero.image}
            width={1120}
            height={1500}
            alt={L(hero.alt)}
            fetchPriority="high"
            className="block aspect-[4/5] w-full object-cover object-bottom lg:aspect-auto lg:h-full lg:object-[50%_58%]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,transparent_12%,transparent_76%,#050505_100%)] lg:bg-[linear-gradient(90deg,#050505_0%,transparent_26%),linear-gradient(0deg,#050505_0%,transparent_12%)] rtl:lg:bg-[linear-gradient(270deg,#050505_0%,transparent_26%),linear-gradient(0deg,#050505_0%,transparent_12%)]"
          />
          {/* Where the picture stops short of the screen's edges, it fades out. */}
          <span
            aria-hidden="true"
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,#050505_0%,transparent_14%,transparent_86%,#050505_100%)] [@media(max-height:760px)]:block sm:block lg:!hidden"
          />
        </div>

        <div className="relative z-10 -mt-14 flex flex-col items-center px-5 pb-8 text-center lg:mt-10 lg:max-w-[50%] lg:items-start lg:px-8 lg:pb-0 lg:text-start">
          <p className="order-2 mt-5 max-w-md text-[15px] leading-relaxed text-ivory/85 lg:order-1 lg:mt-0 lg:text-[18px]">{L(hero.sub)}</p>
          <BuyButton product={product} withPrice label={L(hero.buy)} className="btn-deep order-1 w-full max-w-md lg:order-2 lg:mt-7 lg:w-auto lg:px-10" />
          <a
            href={`#${BOOKS_ID}`}
            className="order-3 mt-4 hidden min-h-[44px] items-center gap-2 text-[14px] font-semibold text-gold underline-offset-4 hover:underline lg:inline-flex"
          >
            {L(hero.more)}
            <ArrowDown className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
