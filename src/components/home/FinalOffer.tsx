import BuyButton from "@/components/BuyButton";
import Picture from "@/components/Picture";
import { codexCover } from "@/components/home/HomeBooks";
import { falafelPitch } from "@/data/falafel-pitch";
import { home } from "@/data/home";
import { falafel } from "@/data/offer";
import type { Product } from "@/data/products";
import { useLang } from "@/i18n/LanguageContext";

/** The last screen: both books once more, each with its price. الكتابان مرة أخيرة، كلٌّ بسعره. */
const FinalOffer = ({ lead, codex }: { lead: Product; codex: Product }) => {
  const { L } = useLang();
  const { final, books } = home;
  const rows = [
    { product: lead, cover: L(falafel.cover), name: books.title, line: final.falafelLine },
    { product: codex, cover: codexCover, name: books.codexName, line: books.codexLine },
  ];

  return (
    <section className="border-t border-gold/40 bg-[linear-gradient(180deg,#17130a_0%,#0a0a0b_70%)] py-14 md:py-20">
      <div className="container-luxe">
        <h2 className="font-poster text-center text-[clamp(1.9rem,8vw,3.6rem)] uppercase leading-tight text-ivory text-balance">{L(final.title)}</h2>
        <ul className="mx-auto mt-8 grid max-w-4xl grid-cols-2 gap-4 md:gap-10">
          {rows.map(({ product, cover, name, line }) => (
            <li key={product.slug} className="flex flex-col items-center text-center">
              <Picture src={cover} width={560} height={788} alt={L(name)} loading="lazy" className="aspect-[5/7] w-[84%] max-w-[240px] rounded-sm object-cover shadow-luxe ring-1 ring-gold/40" />
              <h3 className="mt-4 text-[17px] !font-bold leading-snug text-ivory md:text-[22px]">{L(name)}</h3>
              <p className="mb-4 mt-1 flex-1 text-[13px] leading-relaxed text-ivory/80 md:text-[15px]">{L(line)}</p>
              <BuyButton product={product} withPrice className="w-full max-w-xs px-2 text-[14px] tracking-normal [&>svg]:hidden" />
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-[13px] text-ivory/80">{L(falafelPitch.refund)}</p>
      </div>
    </section>
  );
};

export default FinalOffer;
