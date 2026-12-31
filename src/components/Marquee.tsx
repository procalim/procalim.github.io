import type { CSSProperties, ReactNode } from "react";
import { useLang } from "@/i18n/LanguageContext";

/**
 * A line that slides past without end. Two identical halves follow each other,
 * each at least as wide as the screen, so there is no gap and no jump when the
 * loop starts again. It never pauses under a finger or a mouse: a phone keeps
 * the "hover" of the last touch, which left the line standing still. Visitors
 * who ask for less motion get it still. Each item carries its own spacing.
 *
 * A phone may stop drawing a moving line that is many screens wide, so there
 * each half holds the items once; from a tablet up it holds them twice, over
 * twice the time, which keeps the speed the same. Changing the language turns
 * the line around, so it starts afresh. `seconds` is for one round of items.
 * شريط متحرك بلا توقف ولا قفزة ولا فراغ، ولا يقف عند اللمس. قصير على الجوال حتى لا يختفي.
 */
const Marquee = ({ items, seconds }: { items: ReactNode[]; seconds: number }) => {
  const { lang } = useLang();
  return (
    <div
      key={lang}
      className="flex w-max animate-marquee items-center whitespace-nowrap [animation-duration:var(--round)] motion-reduce:!animate-none md:[animation-duration:calc(var(--round)*2)]"
      style={{ "--round": `${seconds}s` } as CSSProperties}
    >
      {[0, 1].map((half) => (
        <div key={half} className="flex min-w-[100vw] shrink-0 items-center justify-around" aria-hidden={half === 1 || undefined}>
          {[0, 1].map((round) =>
            items.map((item, i) => (
              <div key={`${round}-${i}`} className={`shrink-0 items-center ${round ? "hidden md:flex" : "flex"}`} aria-hidden={round > 0 || undefined}>
                {item}
              </div>
            )),
          )}
        </div>
      ))}
    </div>
  );
};

export default Marquee;
