import Seo from "@/components/Seo";
import ProductCard from "@/components/ProductCard";
import TrustStrip from "@/components/TrustStrip";
import { useLang } from "@/i18n/LanguageContext";
import { products as catalogue } from "@/data/products";
import { useOnSale } from "@/hooks/use-offer";
import { brandImages } from "@/data/site";
import PageHero from "@/components/PageHero";

/** Falafel VIP, both books in the middle, then the cookbook. فلافل VIP ثم الكتابان معاً ثم كتاب الطبخ. */
const SHELF = ["falafel-vip", "the-edible-codex-falafel-vip", "the-edible-codex"];

const ShopPage = () => {
  const { t } = useLang();
  // A time-limited offer leaves the shop the moment it ends. العرض المؤقت يختفي عند انتهائه.
  const products = [...useOnSale(catalogue)].sort((a, b) => SHELF.indexOf(a.slug) - SHELF.indexOf(b.slug));

  return (
    <>
      <Seo title={t("seo.shop.title")} description={t("seo.shop.desc")} />

      <PageHero
        eyebrow={t("shop.eyebrow")}
        title={t("shop.title")}
        subtitle={t("shop.subtitle")}
        image={brandImages.chefTableWide}
        focus="center 4%"
      />

      <TrustStrip />

      {/* A handful of products needs no search, filters or sorting. The
          offer (both books) sits in the middle, on every screen.
          الكتابان معاً في المنتصف على كل الشاشات. */}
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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
};

export default ShopPage;
