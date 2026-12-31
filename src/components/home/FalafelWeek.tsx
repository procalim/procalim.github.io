import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { Heading, Ticks } from "@/components/SalesKit";
import { falafelDish } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/**
 * The diet everyone gives up on, crossed out seven times, and a falafel dish
 * in its place each day. No recipe is shown.
 * دجاج ورز مشطوب سبع مرات، ومكانه كل يوم أكلة فلافل من الكتاب.
 */
const FalafelWeek = ({ product }: { product: Product }) => {
  const { L, lang } = useLang();
  const { week, books } = home;

  return (
    <section data-no-reveal className="paper py-14 md:py-20">
      <div className="container-luxe">
        <Heading paper kicker={L(week.kicker)} lines={week.title[lang]} />
        <p className="mx-auto mt-4 max-w-md text-center text-[17px] leading-[1.9] text-[#17110a]/85 md:text-[20px]">
          <span className="block">{L(week.body)}</span>
          <span className="marked">{L(week.mark)}</span>
        </p>

        <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
          <div className="relative overflow-hidden rounded-[22px]">
            <Picture
              src={week.image}
              width={1400}
              height={947}
              alt={L(week.alt)}
              loading="lazy"
              className="aspect-[1/0.8] w-full object-cover object-[60%_50%] md:absolute md:inset-0 md:aspect-auto md:h-full"
            />
          </div>
          <div className="rounded-[22px] bg-white p-5 shadow-[0_24px_50px_-28px_rgba(80,55,5,0.55)] ring-1 ring-[#94700f]/20 md:p-7">
            <h3 className="!font-sans text-[20px] !font-bold text-[#17110a] md:text-[24px]">{L(week.card)}</h3>
            <ol className="mt-3 divide-y divide-[#94700f]/15">
              {week.dishes.map((id, i) => {
                const dish = falafelDish(id);
                return (
                  <li key={id} className="grid grid-cols-[60px_1fr_auto] items-center gap-3.5 py-2.5">
                    <div>
                      <Picture src={dish.photo} width={520} height={650} alt="" loading="lazy" className="h-[60px] w-[60px] rounded-xl object-cover object-[50%_75%]" />
                    </div>
                    <div>
                      <p className="flex flex-wrap items-center gap-x-2 text-[13px]">
                        <span className="font-bold text-[#7a5c0f]">{week.days[lang][i]}</span>
                        <del className="text-[#17110a]/55 decoration-[#b23a1d] decoration-2">{L(week.same)}</del>
                      </p>
                      <p className="mt-0.5 text-[15px] font-bold leading-snug text-[#17110a] text-pretty">{L(dish.name)}</p>
                    </div>
                    <p className="w-[52px] rounded-xl bg-[#f6eedc] py-1.5 text-center leading-none">
                      <span className="block text-[17px] font-bold text-[#17110a]">{dish.protein}</span>
                      <span className="mt-1 block text-[11px] text-[#17110a]/75">{lang === "ar" ? "غ بروتين" : "g protein"}</span>
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>

        <div className="mx-auto mt-7 max-w-md">
          <BuyButton product={product} withPrice label={L(home.hero.buy)} className="btn-deep w-full" />
        </div>
        <Ticks items={books.ticks.map(L)} className="mt-6 text-[#17110a]" />
      </div>
    </section>
  );
};

export default FalafelWeek;
