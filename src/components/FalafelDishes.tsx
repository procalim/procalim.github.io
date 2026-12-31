import { ChevronsLeftRight } from "lucide-react";
import Picture from "@/components/Picture";
import { Heading } from "@/components/SalesKit";
import { falafelDish, falafelPitch as pitch } from "@/data/falafel-pitch";
import { useLang } from "@/i18n/LanguageContext";

/**
 * Every dish in Falafel VIP with its photograph, name and protein, in rows by
 * kind. Each row is swiped on a phone and fills the width on a wide screen.
 * No recipe is shown.
 * كل أكلات الكتاب بصورها وأسمائها وبروتينها، صفوف تُسحب على الجوال. بلا وصفات.
 */
const FalafelDishes = () => {
  const { L, lang } = useLang();

  return (
    <div data-no-reveal>
      <div className="container-luxe">
        <Heading kicker={L(pitch.dishesKicker)} lines={pitch.dishesTitle[lang]} />
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[14px] text-ivory/75 lg:hidden">
          <ChevronsLeftRight className="h-4 w-4 text-gold" aria-hidden="true" />
          {L(pitch.dishesNote)}
        </p>
      </div>

      {pitch.rows.map((row) => (
        <div key={row.title.en} className="mt-8 lg:container-luxe md:mt-10">
          <h3 className="flex items-center gap-4 px-5 text-[17px] md:px-8 lg:px-0 md:text-[20px]">
            <span className="shrink-0 font-sans font-bold text-ivory">{L(row.title)}</span>
            <span className="h-px flex-1 bg-gold/30" aria-hidden="true" />
          </h3>
          <ul className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] md:scroll-px-8 md:px-8 lg:gap-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            {row.recipes.map((id) => {
              const dish = falafelDish(id);
              return (
                <li key={id} className="w-[41%] shrink-0 snap-start sm:w-[26%] lg:w-0 lg:flex-1">
                  <Picture
                    src={dish.photo}
                    width={520}
                    height={650}
                    alt={L(dish.name)}
                    loading="lazy"
                    className="aspect-[4/5] w-full rounded-2xl object-cover object-[50%_70%] lg:aspect-auto lg:h-[250px]"
                  />
                  <p className="mt-2 text-[14px] font-bold leading-snug text-ivory text-pretty">{L(dish.name)}</p>
                  <p className="mt-0.5 text-[13px] text-gold">
                    {dish.protein} {lang === "ar" ? "غ بروتين" : "g protein"}
                  </p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FalafelDishes;
