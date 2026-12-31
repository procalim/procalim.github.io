import { ArrowRight } from "lucide-react";
import { Link } from "@/components/LocalLink";
import Picture from "@/components/Picture";
import { home } from "@/data/home";
import { useLang } from "@/i18n/LanguageContext";

/** The chef, face to face, holding a dish from the book. الشيف وبإيده أكلة من الكتاب. */
const MeetChef = () => {
  const { t, L } = useLang();
  const { chef } = home;

  return (
    <section className="bg-ink">
      <div className="grid md:grid-cols-2 md:items-center">
        <div>
          <Picture
            src={chef.image}
            width={1000}
            height={1241}
            alt={L(chef.alt)}
            loading="lazy"
            className="block aspect-[4/5] w-full object-cover object-[50%_20%] md:aspect-square"
          />
        </div>
        <div className="max-w-[640px] px-5 pb-14 pt-8 md:px-10 md:py-12 lg:px-16">
          <h2 className="font-poster text-[clamp(1.8rem,7.6vw,3.6rem)] uppercase leading-tight text-ivory text-balance">{L(chef.hello)}</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ivory/90 md:text-[20px]">{t("hero.portrait.line")}</p>
          <p className="mt-3 text-[15px] leading-relaxed text-ivory/75">{t("about.lead")}</p>
          <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-gold/25 pt-6">
            {chef.figures.map((figure) => (
              <div key={figure.value} className="flex flex-col-reverse justify-end">
                <dt className="mt-1.5 text-[13px] leading-snug text-ivory/75">{L(figure.label)}</dt>
                <dd dir="ltr" className="font-poster text-[2.1rem] !leading-none text-gold rtl:text-right md:text-[2.8rem]">{figure.value}</dd>
              </div>
            ))}
          </dl>
          <Link to="/about/" className="mt-7 inline-flex min-h-[44px] items-center gap-2 text-[14px] font-semibold text-gold underline-offset-4 hover:underline">
            {t("chef.cta")}
            <ArrowRight className="h-4 w-4 flip-rtl" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default MeetChef;
