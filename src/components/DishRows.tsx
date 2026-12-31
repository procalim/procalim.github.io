import { ChevronsLeftRight } from "lucide-react";
import Picture from "@/components/Picture";
import { Heading } from "@/components/SalesKit";
import { falafelPitch } from "@/data/falafel-pitch";
import { useLang, type Localized } from "@/i18n/LanguageContext";

export type DishRow = { title: Localized; dishes: { photo: string; name: Localized; /** In gold under the name. */ fact?: string }[] };

/**
 * A book's dishes with their photographs and names, in rows by kind. Each row
 * is swiped on a phone and fills the width on a wide screen. No recipe is shown.
 * أكلات الكتاب بصورها وأسمائها، صفوف تُسحب على الجوال. بلا وصفات.
 */
const DishRows = ({ kicker, title, rows, wide = false }: { kicker: Localized; title: { ar: string[]; en: string[] }; rows: DishRow[]; /** The photographs lie wide rather than stand tall. */ wide?: boolean }) => {
  const { L, lang } = useLang();

  return (
    <div data-no-reveal>
      <div className="container-luxe">
        <Heading kicker={L(kicker)} lines={title[lang]} />
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[14px] text-ivory/75 lg:hidden">
          <ChevronsLeftRight className="h-4 w-4 text-gold" aria-hidden="true" />
          {L(falafelPitch.dishesNote)}
        </p>
      </div>

      {rows.map((row) => (
        <div key={row.title.en} className="mt-8 lg:container-luxe md:mt-10">
          <h3 className="flex items-center gap-4 px-5 text-[17px] md:px-8 lg:px-0 md:text-[20px]">
            <span className="shrink-0 font-sans font-bold text-ivory">{L(row.title)}</span>
            <span className="h-px flex-1 bg-gold/30" aria-hidden="true" />
          </h3>
          <ul className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] md:scroll-px-8 md:px-8 lg:gap-4 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
            {row.dishes.map((dish) => (
              <li key={dish.photo} className={`${wide ? "w-[56%] sm:w-[34%]" : "w-[41%] sm:w-[26%]"} shrink-0 snap-start lg:w-0 lg:flex-1`}>
                <Picture
                  src={dish.photo}
                  width={wide ? 560 : 520}
                  height={wide ? 420 : 650}
                  alt={L(dish.name)}
                  loading="lazy"
                  className={`w-full rounded-2xl object-cover ${wide ? "aspect-[4/3]" : "aspect-[4/5] object-[50%_70%] lg:aspect-auto lg:h-[250px]"}`}
                />
                <p className="mt-2 text-[14px] font-bold leading-snug text-ivory text-pretty">{L(dish.name)}</p>
                {dish.fact && <p className="mt-0.5 text-[13px] text-gold">{dish.fact}</p>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default DishRows;
