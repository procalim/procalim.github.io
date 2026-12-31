import FalafelInside from "@/components/FalafelInside";
import FalafelList from "@/components/FalafelList";
import Picture from "@/components/Picture";
import { falafelPitch as pitch } from "@/data/falafel-pitch";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/**
 * Falafel VIP's page under the buy box: the dishes with their figures, the
 * whole list, and a look inside with the button again. No recipe is shown.
 * تحت زر الشراء: الأطباق بأرقامها، وكل الأسماء، ونظرة داخل الكتاب بلا مقادير، ثم الزر.
 */
const FalafelPitch = ({ product }: { product: Product }) => {
  const { L, lang } = useLang();
  const units = lang === "ar" ? { kcal: "سعرة", protein: "غ بروتين" } : { kcal: "kcal", protein: "g protein" };

  return (
    <>
      <section className="border-t border-gold/25 bg-ink py-14 md:py-20">
        <div className="container-luxe">
          <h2 className="font-poster text-center text-[clamp(1.8rem,7.6vw,3.4rem)] uppercase leading-tight text-ivory text-balance">{L(pitch.dishesTitle)}</h2>
          <p className="mt-3 text-center text-[14px] text-ivory/80">{L(pitch.dishesNote)}</p>
          <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 lg:grid-cols-4">
            {pitch.dishes.map((dish) => {
              const item = pitch.recipes.find((recipe) => recipe.id === dish.recipe);
              return item ? (
                <li key={item.id}>
                  <Picture src={dish.photo} width={760} height={951} alt={L(item.name)} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
                  <p className="mt-2.5 text-[15px] font-bold leading-snug text-ivory">{L(item.name)}</p>
                  <p className="mt-1 text-[13px] text-gold">
                    {item.protein} {units.protein} · {item.kcal} {units.kcal}
                  </p>
                </li>
              ) : null;
            })}
          </ul>
          <FalafelList className="mt-8" />
        </div>
      </section>
      <FalafelInside product={product} />
    </>
  );
};

export default FalafelPitch;
