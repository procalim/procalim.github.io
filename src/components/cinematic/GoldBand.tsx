/**
 * A slim moving line of proof between two sections. The motion stops for
 * visitors who ask for less of it.
 * شريط متحرك رفيع بالأرقام، يتوقف لمن يفضّل تقليل الحركة.
 */
const GoldBand = ({ lines }: { lines: string[] }) => (
  <div className="relative overflow-hidden border-y border-gold/35 bg-[#130d06] py-3.5">
    <div className="flex w-max animate-marquee items-center whitespace-nowrap will-change-transform hover:[animation-play-state:paused] motion-reduce:animate-none">
      {[0, 1].map((pass) => (
        <div key={pass} className="flex items-center" aria-hidden={pass === 1}>
          {/* Twice each pass, so the line is never shorter than a wide screen. */}
          {[...lines, ...lines].map((line, i) => (
            <span key={i} className="flex items-center text-[14px] font-bold text-gold-200 md:text-[16px]" aria-hidden={i >= lines.length || undefined}>
              <span className="px-5 md:px-8">{line}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-gold" aria-hidden="true" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default GoldBand;
