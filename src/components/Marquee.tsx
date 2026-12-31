import type { ReactNode } from "react";

/**
 * A line that slides past without end. Two identical halves follow each other,
 * each at least as wide as the screen, so there is no gap and no jump when the
 * loop starts again. It never pauses under a finger or a mouse: a phone keeps
 * the "hover" of the last touch, which left the line standing still. Visitors
 * who ask for less motion get it still. Each item carries its own spacing.
 * شريط متحرك بلا توقف ولا قفزة ولا فراغ، ولا يقف عند اللمس.
 */
const Marquee = ({ items, repeat = 2, seconds }: { items: ReactNode[]; repeat?: number; seconds: number }) => (
  <div
    className="flex w-max animate-marquee items-center whitespace-nowrap will-change-transform motion-reduce:!animate-none"
    style={{ animationDuration: `${seconds}s` }}
  >
    {[0, 1].map((half) => (
      <div key={half} className="flex min-w-[100vw] shrink-0 items-center justify-around" aria-hidden={half === 1 || undefined}>
        {Array.from({ length: repeat }, (_, round) =>
          items.map((item, i) => (
            <div key={`${round}-${i}`} className="flex shrink-0 items-center" aria-hidden={round > 0 || undefined}>
              {item}
            </div>
          )),
        )}
      </div>
    ))}
  </div>
);

export default Marquee;
