import BuyButton from "@/components/BuyButton";
import FalafelList from "@/components/FalafelList";
import Picture from "@/components/Picture";
import { REELS_ID } from "@/components/SeenOnInstagram";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/**
 * A week of dinners from Falafel VIP, one dish a day with its protein, then
 * every dish in the book by name. Swiped on a phone, all seven side by side
 * on a wide screen. No recipe is shown.
 * أسبوع أكل من فلافل VIP: كل يوم طبق ببروتينه، وبعده أسماء كل الوصفات.
 */
const FalafelWeek = ({ product }: { product: Product }) => {
  const { L, lang } = useLang();
  const { week } = home;

  return (
    <section id={REELS_ID} className="scroll-mt-20 bg-ink py-14 md:py-20">
      <div className="container-luxe text-center">
        <h2 className="font-poster mx-auto max-w-3xl text-[clamp(1.8rem,7.6vw,3.4rem)] uppercase leading-tight text-ivory text-balance">{L(week.title)}</h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-ivory/80 md:text-[17px] text-balance">{L(week.body)}</p>
      </div>

      <ol className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] lg:container-luxe lg:grid lg:grid-cols-7 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
        {week.dishes.map((dish, i) => {
          const item = falafelPitch.recipes.find((recipe) => recipe.id === dish.recipe);
          return item ? (
            <li key={item.id} className="w-[62%] shrink-0 snap-start sm:w-[36%] lg:w-auto">
              <p className="mb-2 text-[15px] font-bold text-gold">{week.days[lang][i]}</p>
              <Picture src={dish.photo} width={760} height={951} alt={L(item.name)} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
              <p className="mt-2.5 text-[15px] font-bold leading-snug text-ivory lg:text-[14px]">{L(item.name)}</p>
              <p className="mt-1 text-[13px] text-ivory/75">
                {item.protein} {lang === "ar" ? "غ بروتين" : "g protein"} · {item.kcal} {lang === "ar" ? "سعرة" : "kcal"}
              </p>
            </li>
          ) : null;
        })}
      </ol>

      <div className="container-luxe">
        <FalafelList className="mt-8" />
        <div className="mt-6 text-center">
          <BuyButton product={product} withPrice label={L(home.hero.buy)} className="w-full max-w-md px-4 text-[16px] tracking-[0.03em]" />
        </div>
      </div>
    </section>
  );
};

export default FalafelWeek;
