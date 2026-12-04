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

      {/* A handful of products needs no search, filters or sorting. One
          product sits centred on its own; two or more share a grid.
          منتج واحد في المنتصف، وأكثر من منتج في شبكة. */}
      <section className="section container-luxe">
        <div className={products.length > 1 ? "mx-auto grid max-w-4xl gap-7 sm:grid-cols-2" : "mx-auto max-w-md"}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
};

export default ShopPage;
