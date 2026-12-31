import Picture from "@/components/Picture";
import { Heading } from "@/components/SalesKit";
import { falafelDish } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { useLang } from "@/i18n/LanguageContext";

/** Four reasons, each under a dish from the book. أربعة أسباب، كل واحد تحت أكلة من الكتاب. */
const WhyFalafel = () => {
  const { L, lang } = useLang();
  const { why } = home;

  return (
    <section data-no-reveal className="paper py-14 md:py-20">
      <div className="container-luxe">
        <Heading paper kicker={L(why.kicker)} lines={why.title[lang]} />
        <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 md:mt-12 md:gap-5 lg:grid-cols-4">
          {why.cards.map((card) => (
            <li key={card.dish} className="rounded-[22px] bg-white p-2.5 pb-5 shadow-[0_24px_50px_-28px_rgba(80,55,5,0.55)] ring-1 ring-[#94700f]/20">
              <Picture src={falafelDish(card.dish).photo} width={520} height={650} alt={L(falafelDish(card.dish).name)} loading="lazy" className="aspect-square w-full rounded-[14px] object-cover object-[50%_72%]" />
              <h3 className="mt-3.5 px-1.5 !font-sans text-[18px] !font-bold leading-snug text-[#17110a] md:text-[20px]">{L(card.title)}</h3>
              <p className="mt-1 px-1.5 text-[14px] leading-relaxed text-[#17110a]/80 text-pretty md:text-[15px]">{L(card.line)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default WhyFalafel;
