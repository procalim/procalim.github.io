import { Check } from "lucide-react";
import PdfLabel from "@/components/PdfLabel";
import { site } from "@/data/site";
import type { Product } from "@/data/products";
import { formatPrice, useLang } from "@/i18n/LanguageContext";

/**
 * The parts every selling section shares: its heading, the ticks and the price.
 * أجزاء مشتركة بين أقسام البيع: العنوان، وعلامات الصح، والسعر.
 */

/** A short line above, then the headline on two lines, the second in gold. */
export const Heading = ({
  kicker,
  lines,
  paper = false,
  start = false,
  className = "",
}: {
  kicker?: string;
  lines: string[];
  /** On a light section. */
  paper?: boolean;
  /** Aligned with the text beside it on wide screens; centred on a phone. */
  start?: boolean;
  className?: string;
}) => (
  <div className={`text-center ${start ? "lg:text-start" : ""} ${className}`}>
    {kicker && <p className={`text-[15px] font-bold md:text-[17px] ${paper ? "text-[#7a5c0f]" : "text-gold"}`}>{kicker}</p>}
    <h2 className={`font-poster mt-1.5 text-[clamp(1.75rem,7.5vw,3.3rem)] uppercase leading-[1.08] ${start ? "lg:text-[2.5rem]" : ""} ${paper ? "text-[#17110a]" : "text-ivory"}`}>
      {lines.map((line, i) => (
        <span key={line} className={`block text-balance ${i === 0 ? "" : paper ? "text-[#94700f]" : "gold-text"}`}>
          {line}
        </span>
      ))}
    </h2>
  </div>
);

export const Tick = ({ className = "h-[18px] w-[18px]" }: { className?: string }) => (
  <span className={`grid shrink-0 place-items-center rounded-full bg-gold text-ink ${className}`} aria-hidden="true">
    <Check className="h-[62%] w-[62%]" strokeWidth={4} />
  </span>
);

export const Ticks = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul data-no-reveal className={`flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[13px] font-medium md:text-[14px] ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex items-center gap-1.5">
        <Tick />
        {item}
      </li>
    ))}
  </ul>
);

export const Price = ({ product, note, className = "" }: { product: Product; note?: string; className?: string }) => {
  const { lang } = useLang();
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      <bdi className="whitespace-nowrap font-sans text-[2.6rem] font-bold leading-none tracking-tight text-ivory md:text-[3rem]">
        {formatPrice(product.price, lang, site.currency.symbol)}
      </bdi>
      <PdfLabel />
      {note && <span className="text-[14px] text-ivory/80">{note}</span>}
    </p>
  );
};
