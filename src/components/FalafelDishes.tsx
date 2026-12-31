import DishRows from "@/components/DishRows";
import { falafelDish, falafelPitch as pitch } from "@/data/falafel-pitch";
import { useLang } from "@/i18n/LanguageContext";

/** Every dish in Falafel VIP, with its protein. كل أكلات فلافل VIP وبروتينها. */
const FalafelDishes = () => {
  const { lang } = useLang();
  const rows = pitch.rows.map((row) => ({
    title: row.title,
    dishes: row.recipes.map(falafelDish).map((dish) => ({ ...dish, fact: `${dish.protein} ${lang === "ar" ? "غ بروتين" : "g protein"}` })),
  }));
  return <DishRows kicker={pitch.dishesKicker} title={pitch.dishesTitle} rows={rows} />;
};

export default FalafelDishes;
