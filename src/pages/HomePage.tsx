import Seo from "@/components/Seo";
import Deferred from "@/components/Deferred";
import FalafelDishes from "@/components/FalafelDishes";
import HomeReviews from "@/components/HomeReviews";
import LookInside from "@/components/LookInside";
import { REELS_ID } from "@/components/SeenOnInstagram";
import BookFlip3D from "@/components/cinematic/BookFlip3D";
import GoldBand from "@/components/cinematic/GoldBand";
import FalafelWeek from "@/components/home/FalafelWeek";
import FinalOffer from "@/components/home/FinalOffer";
import HomeBook from "@/components/home/HomeBook";
import HomeChoices from "@/components/home/HomeChoices";
import HomeHero from "@/components/home/HomeHero";
import HomeQuestions from "@/components/home/HomeQuestions";
import MeetChef from "@/components/home/MeetChef";
import WhyFalafel from "@/components/home/WhyFalafel";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { getProduct } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";
import { localePath } from "@/i18n/locale-path";
import { useProductReviews } from "@/lib/reviews";
import { homeGraph } from "@/lib/structured-data";

/**
 * The home page sells from the first screen: Falafel VIP, then right under it
 * both books together and the cookbook; the proof, every dish, the book they
 * come from, a week without chicken and rice, a look inside, the chef, the
 * cookbook in 3D, its readers, why it works, the questions, and the book once
 * more. The same offer never follows itself directly: the first screen and
 * Falafel VIP's own section have the other offers and the dishes between them.
 * The words live in src/data/home.ts.
 * الصفحة الرئيسية: فلافل VIP، وتحته الكتابان معاً وكتاب الطبخ، ثم الأكلات وكتابها، ثم الباقي. لا يتكرر العرض نفسه مرتين وراء بعض.
 */
const HomePage = () => {
  const { t, L, lang } = useLang();
  const codex = getProduct("the-edible-codex")!;
  const lead = getProduct("falafel-vip")!;
  const both = getProduct("the-edible-codex-falafel-vip")!;
  const [reviews] = useProductReviews(codex.slug);

  const proof = home.proof.map(L);
  if (reviews.rating) proof.splice(1, 0, `${reviews.rating.average.toFixed(1)} ★ ${lang === "ar" ? "تقييم كتاب ذا إديبل كودكس" : "rating for The Edible Codex"}`);

  return (
    <div className="bg-ink">
      <Seo
        title={t("seo.home.title")}
        description={t("seo.home.desc")}
        jsonLd={homeGraph({ description: t("hero.subtitle"), lang, path: localePath("/", lang) })}
      />

      <HomeHero product={lead} />
      <HomeChoices codex={codex} both={both} />
      <GoldBand lines={proof} />
      <section id={REELS_ID} className="scroll-mt-20 bg-[#050505] py-14 md:py-20">
        <FalafelDishes />
      </section>
      <HomeBook lead={lead} />
      <FalafelWeek product={lead} />
      <LookInside pitch={falafelPitch} product={lead} />
      <MeetChef />

      {/* The cookbook in 3D, opened and turned by the scroll. كتاب الطبخ ثلاثي الأبعاد كما هو. */}
      <Deferred height="800svh">
        <BookFlip3D />
      </Deferred>

      <HomeReviews product={codex.slug} />
      <WhyFalafel />
      <HomeQuestions />
      <FinalOffer lead={lead} codex={codex} both={both} />
    </div>
  );
};

export default HomePage;
