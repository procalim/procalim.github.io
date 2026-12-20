import Seo from "@/components/Seo";
import ProductCard from "@/components/ProductCard";
import TrustStrip from "@/components/TrustStrip";
import { useLang } from "@/i18n/LanguageContext";
import { products } from "@/data/products";
import { brandImages } from "@/data/site";
import PageHero from "@/components/PageHero";

const ShopPage = () => {
  const { t } = useLang();

  return (
    <>
      <Seo title={t("seo.shop.title")} description={t("seo.shop.desc")} />

      <PageHero
        eyebrow={t("shop.eyebrow")}
        title={t("shop.title")}
        subtitle={t("shop.subtitle")}
        image={brandImages.chefDuck}
        focus="center 70%"
      />

      <TrustStrip />

      {/* A handful of products needs no search, filters or sorting. The
          offer the shop leads with (the bundle) sits in the middle on wide
          screens and comes first on a phone, where the cards stack.
          الباقة في المنتصف على الشاشة العريضة، وأولاً على الجوال. */}
      <section className="section container-luxe">
        <div
          className={
            products.length > 2
              ? "mx-auto grid max-w-md gap-7 md:max-w-6xl md:grid-cols-3"
              : products.length > 1
                ? "mx-auto grid max-w-4xl gap-7 sm:grid-cols-2"
                : "mx-auto max-w-md"
          }
        >
          {products.map((product) => (
            <div key={product.id} className={product.highlight ? "order-first md:order-none" : undefined}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ShopPage;
