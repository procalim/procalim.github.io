import DishRows from "@/components/DishRows";
import LookInside from "@/components/LookInside";
import { codexDishPhoto, codexPitch as pitch } from "@/data/codex-pitch";
import type { Product } from "@/data/products";

const rows = pitch.rows.map((row) => ({
  title: row.title,
  dishes: row.dishes.map((dish) => ({ ...dish, photo: codexDishPhoto(dish.photo) })),
}));

/**
 * The Edible Codex's page under the buy box, as Falafel VIP's is built: its
 * dishes, then a look inside with the button again.
 * صفحة ذا إديبل كودكس على فكرة صفحة الفلافل: الأكلات بصورها، ثم صفحة من الكتاب والزر.
 */
const CodexPitch = ({ product }: { product: Product }) => (
  <>
    <section className="border-t border-gold/25 bg-[#050505] py-14 md:py-20">
      <DishRows wide kicker={pitch.dishesKicker} title={pitch.dishesTitle} rows={rows} />
    </section>
    <LookInside pitch={pitch} product={product} />
  </>
);

export default CodexPitch;
