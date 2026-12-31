import Marquee from "@/components/Marquee";

/**
 * A slim moving line of proof between two sections.
 * شريط متحرك رفيع بالأرقام بين قسمين.
 */
const GoldBand = ({ lines }: { lines: string[] }) => (
  <div className="relative overflow-hidden border-y border-gold/35 bg-[#130d06] py-3.5">
    <Marquee
      seconds={16}
      items={lines.map((line) => (
        <>
          <span className="px-5 text-[14px] font-bold text-gold-200 md:px-8 md:text-[16px]">{line}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
        </>
      ))}
    />
  </div>
);

export default GoldBand;
