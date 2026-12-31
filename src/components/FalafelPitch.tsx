import FalafelDishes from "@/components/FalafelDishes";
import LookInside from "@/components/LookInside";
import { falafelPitch } from "@/data/falafel-pitch";
import type { Product } from "@/data/products";

/**
 * Falafel VIP's page under the buy box: every dish with its photograph, then a
 * look inside with the button again. No recipe is shown.
 * تحت زر الشراء: كل الأكلات بصورها، ثم نظرة داخل الكتاب بلا مقادير، ثم الزر.
 */
const FalafelPitch = ({ product }: { product: Product }) => (
  <>
    <section className="border-t border-gold/25 bg-[#050505] py-14 md:py-20">
      <FalafelDishes />
    </section>
    <LookInside pitch={falafelPitch} product={product} />
  </>
);

export default FalafelPitch;
