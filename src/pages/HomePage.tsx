import { ArrowRight, MessageCircle } from "lucide-react";
import { Link } from "@/components/LocalLink";
import Seo from "@/components/Seo";
import Deferred from "@/components/Deferred";
import FalafelInside from "@/components/FalafelInside";
import HomeReviews from "@/components/HomeReviews";
import BookFlip3D from "@/components/cinematic/BookFlip3D";
import GoldBand from "@/components/cinematic/GoldBand";
import FalafelWeek from "@/components/home/FalafelWeek";
import FinalOffer from "@/components/home/FinalOffer";
import HomeBooks from "@/components/home/HomeBooks";
import HomeHero from "@/components/home/HomeHero";
import MeetChef from "@/components/home/MeetChef";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { faqs, getProduct } from "@/data/products";
import { whatsappLink } from "@/data/site";
import { useLang } from "@/i18n/LanguageContext";
import { localePath } from "@/i18n/locale-path";
import { useProductReviews } from "@/lib/reviews";
import { homeGraph } from "@/lib/structured-data";

/**
 * The home page sells from the first screen: the promise and the dishes, the
 * two books with their prices, the proof, a week of falafel, a look inside,
 * the chef, the cookbook in 3D, its readers, the questions, and both books
 * once more. The words live in src/data/home.ts.
 * الصفحة الرئيسية تبيع من أول شاشة: الوعد والأكلات، ثم الكتابان بسعرهما، ثم الباقي.
 */
const HomePage = () => {
  const { t, L, lang } = useLang();
  const codex = getProduct("the-edible-codex")!;
  const lead = getProduct("falafel-vip")!;
  const [reviews] = useProductReviews(codex.slug);

  const proof = home.proof.map(L);
  if (reviews.rating) proof.splice(1, 0, `${reviews.rating.average.toFixed(1)} ★ ${lang === "ar" ? "تقييم كتاب ذا إديبل كودكس" : "rating for The Edible Codex"}`);
  const questions = [...falafelPitch.faqs, ...faqs.filter((faq) => faq.home)];

  return (
    <div className="bg-ink">
      <Seo
        title={t("seo.home.title")}
        description={t("seo.home.desc")}
        jsonLd={homeGraph({ description: t("hero.subtitle"), lang, path: localePath("/", lang) })}
      />

      <HomeHero product={lead} />
      <HomeBooks lead={lead} codex={codex} />
      <GoldBand lines={proof} />
      <FalafelWeek product={lead} />
      <FalafelInside product={lead} />
      <MeetChef />

      {/* The cookbook in 3D, opened and turned by the scroll. كتاب الطبخ ثلاثي الأبعاد كما هو. */}
      <Deferred height="800svh">
        <BookFlip3D />
      </Deferred>

      <HomeReviews product={codex.slug} note={L(home.reviewsNote)} />

      <section className="bg-[#050505] py-14 md:py-20">
        <div className="container-luxe">
          <h2 className="font-poster text-center text-[clamp(1.8rem,7.6vw,3.4rem)] uppercase leading-tight text-ivory text-balance">{t("faq.title")}</h2>
          <Accordion type="single" collapsible className="mx-auto mt-6 max-w-3xl">
            {questions.map((faq, i) => (
              <AccordionItem key={faq.q.en} value={`faq-${i}`} className="border-b border-gold/25">
                <AccordionTrigger className="py-5 text-start text-[16px] font-bold text-ivory hover:text-gold hover:no-underline [&>svg]:text-gold">
                  {L(faq.q)}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-[15px] leading-relaxed text-ivory/80">{L(faq.a)}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <div className="mt-6 flex flex-col items-center">
            <a
              href={whatsappLink(L(home.askMessage))}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-gold underline-offset-4 hover:underline"
            >
              <MessageCircle className="h-4 w-4" />
              {L(home.ask)}
            </a>
            <Link to="/faq/" className="inline-flex min-h-[44px] items-center gap-2 text-[14px] text-ivory/75 underline-offset-4 hover:text-gold hover:underline">
              {t("faq.eyebrow")}
              <ArrowRight className="h-4 w-4 flip-rtl" />
            </Link>
          </div>
        </div>
      </section>

      <FinalOffer lead={lead} codex={codex} />
    </div>
  );
};

export default HomePage;
