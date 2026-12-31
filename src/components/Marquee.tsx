import { type ReactNode, useEffect, useRef } from "react";
import { useLang } from "@/i18n/LanguageContext";

/**
 * A line that slides past without end. Two identical halves follow each other,
 * each at least as wide as the screen, so there is no gap and no jump when the
 * loop starts again. It never pauses under a finger or a mouse. Visitors who
 * ask for less motion get it still. Each item carries its own spacing.
 *
 * The line can grow after it starts: the readers' stars and the font arrive a
 * moment later. Safari kept sliding by the old length, so words vanished at
 * the edge and the line jumped at the end of each round. So the distance is
 * measured, in pixels, and the slide is started again from the same place
 * whenever the length changes. `speed` is in pixels a second.
 * شريط متحرك بلا توقف ولا قفزة ولا فراغ. يُقاس طوله من جديد كلما تغيّر،
 * لأن سفاري يخفي الكلمات ويقفز إذا طال الشريط بعد أن بدأ.
 */
const Marquee = ({ items, speed }: { items: ReactNode[]; speed: number }) => {
  const { lang } = useLang();
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = line.current;
    const half = el?.firstElementChild;
    if (!el || !half) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let slide: Animation | undefined;
    let width = 0;

    const start = () => {
      const next = calm.matches ? 0 : half.getBoundingClientRect().width;
      if (next === width) return;
      const gone = slide ? ((Number(slide.currentTime) / 1000) * speed) % width : 0;
      slide?.cancel();
      width = next;
      if (!next) return;
      // Arabic reads from the right, so it slides the other way.
      const end = lang === "ar" ? next : -next;
      slide = el.animate([{ transform: "translateX(0)" }, { transform: `translateX(${end}px)` }], {
        duration: (next / speed) * 1000,
        iterations: Infinity,
      });
      slide.currentTime = ((gone % next) / speed) * 1000;
    };

    const watch = new ResizeObserver(start);
    watch.observe(half);
    calm.addEventListener("change", start);
    return () => {
      watch.disconnect();
      calm.removeEventListener("change", start);
      slide?.cancel();
    };
  }, [lang, speed]);

  return (
    <div ref={line} className="flex w-max items-center whitespace-nowrap">
      {[0, 1].map((half) => (
        <div key={half} className="flex min-w-[100vw] shrink-0 items-center justify-around" aria-hidden={half === 1 || undefined}>
          {/* Once on a phone, twice from a tablet up, to keep the line short. */}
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
