import { ArrowRight, Instagram } from "lucide-react";
import { Link } from "@/components/LocalLink";
import Picture from "@/components/Picture";
import { Heading } from "@/components/SalesKit";
import { home } from "@/data/home";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageContext";

/** The chef, face to face, with his figures over the photograph. الشيف وجهاً لوجه، وأرقامه فوق صورته. */
const MeetChef = () => {
  const { t, L, lang } = useLang();
  const { chef } = home;

  return (
    <section data-no-reveal className="bg-[#050505] py-14 md:py-20">
      <div className="container-luxe">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <Heading start kicker={L(chef.kicker)} lines={chef.title[lang]} />
            <p className="mx-auto mt-4 max-w-md text-center text-[16px] leading-[1.85] text-ivory/85 md:text-[18px] lg:mx-0 lg:text-start">{L(chef.body)}</p>
            <p className="hidden lg:mt-5 lg:block">
              <Link to="/about/" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-bold text-gold underline-offset-4 hover:underline">
                {t("chef.cta")}
                <ArrowRight className="h-4 w-4 flip-rtl" />
              </Link>
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] pb-12">
            <Picture
              src={chef.image}
              width={1080}
              height={1400}
              alt={L(chef.alt)}
              loading="lazy"
              className="block aspect-[5/6] w-full rounded-[26px] object-cover object-top ring-1 ring-gold/45"
            />
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="absolute end-3 top-3 flex min-h-[44px] items-center gap-2 rounded-full bg-ivory px-4 text-[15px] font-bold text-ink shadow-lg transition-colors hover:bg-gold"
            >
              <Instagram className="h-[18px] w-[18px]" />
              <span dir="ltr">{chef.followers}</span>
            </a>
            <dl className="absolute inset-x-3 bottom-0 grid grid-cols-3 gap-2">
              {chef.figures.map((figure) => (
                <div key={figure.value} className="flex flex-col-reverse justify-end rounded-2xl border border-gold/50 bg-[#17110a] px-1.5 pb-3 pt-3.5 text-center shadow-xl">
                  <dt className="mt-1.5 text-[12.5px] leading-snug text-ivory/85">{L(figure.label)}</dt>
                  <dd dir="ltr" className="font-poster text-[1.8rem] max-[374px]:text-[1.4rem] !leading-none text-gold-300 md:text-[2.2rem]">{figure.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="-mt-3 text-center lg:hidden">
            <Link to="/about/" className="inline-flex min-h-[44px] items-center gap-2 text-[15px] font-bold text-gold underline-offset-4 hover:underline">
              {t("chef.cta")}
              <ArrowRight className="h-4 w-4 flip-rtl" />
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default MeetChef;
