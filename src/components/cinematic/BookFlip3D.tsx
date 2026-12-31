import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@/components/LocalLink";
import BuyButton from "@/components/BuyButton";
import RatingBadge from "@/components/RatingBadge";
import { useProductReviews } from "@/lib/reviews";
import { formatPrice, useLang } from "@/i18n/LanguageContext";
import { getProduct } from "@/data/products";
import { bookPages, brandImages, site } from "@/data/site";
import { recipePhoto, recipes, recipeText, type Recipe } from "@/data/recipes";
import { clamp01, easeOut, prefersReducedMotion, useScrollProgress } from "@/hooks/use-scroll-progress";
import { falafel, type FalafelRecipe } from "@/data/offer";
import { useOfferOpen, useOpenUntil } from "@/hooks/use-offer";
import { fillValues } from "@/lib/fill-values";
import { OfferCountdown } from "@/components/FalafelOffer";
import { ReelsStrip } from "@/components/SeenOnInstagram";

/** The headline with the word "PDF" in gold, so a visitor sees at once that the book is a PDF. */
const goldPdf = (text: string) =>
  text.split("PDF").flatMap((part, i) => (i ? [<span key={i} className="gold-text">PDF</span>, part] : [part]));

/**
 * The book, in three dimensions, turned by the reader's own scroll.
 *
 * It arrives closed and tilted, swings round to face the reader, the cover
 * opens, and then every page turns in turn: on the left the plate, on the
 * right its recipe — eighteen of them, the ones published on the site —
 * before the last page invites the reader to the rest of the 395.
 *
 * Built with CSS 3D transforms rather than WebGL: the pages stay real HTML
 * (sharp text, real images, nothing extra to download), and a phone turns
 * them as smoothly as a desktop. Each leaf is a two-faced card hinged on the
 * spine; its rotation is a pure function of the scroll position, so it can
 * be scrubbed forwards and back. The book opens left-to-right in English and
 * right-to-left in Arabic, as a printed book would.
 *
 * While the Falafel VIP offer is on, a short chapter follows the last page:
 * the bonus book's cover, then four of its recipes, each a photograph and a
 * card with its calories and protein per serving. While the two-book offer
 * is on, those four open the book instead, ahead of the cookbook's recipes:
 * most visitors arrive from a falafel reel.
 *
 * الكتاب ثلاثي الأبعاد: يصل مغلقاً ومائلاً، يستدير، يُفتح الغلاف، ثم تُقلَّب
 * الصفحات مع السحب — صورة الطبق يساراً ووصفته يميناً. يُفتح من اليمين
 * بالعربية ومن اليسار بالإنجليزية كأي كتاب مطبوع.
 */

type Face = { key: string; node: ReactNode };
type Leaf = { front: Face; back: Face; recipe?: Recipe };

/** Share of the scroll spent swinging the closed book round to face the reader. */
const INTRO = 0.07;
/** Share held at the end, so the last spread is not snatched away. */
const OUTRO = 0.05;
/** How much each page's turn overlaps the next one's — a riffle, not a queue. */
const OVERLAP = 0.35;

const paper = "#F4EFE4";

const PhotoPage = ({ recipe, load }: { recipe: Recipe; load: boolean }) => {
  const { L } = useLang();
  const photo = load ? recipePhoto(recipe) : null;
  return (
    <div className="relative h-full w-full bg-ink">
      {photo && (
        <img src={photo} alt={L(recipe.title)} loading="lazy" decoding="async" fetchPriority="low" className="h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-[7%]">
        <p className="text-[0.62em] uppercase tracking-[0.2em] text-gold">
          N° {String(recipe.number).padStart(3, "0")}
        </p>
        <p className="mt-[0.3em] font-display text-[1.15em] leading-tight text-ivory">{L(recipe.title)}</p>
      </div>
    </div>
  );
};

const RecipePage = ({ recipe }: { recipe: Recipe }) => {
  const { L, lang, t } = useLang();
  const text = recipeText(recipe, lang);
  return (
    <div className="flex h-full w-full flex-col p-[8%] text-ink" style={{ background: paper }}>
      <p className="text-[0.55em] uppercase tracking-[0.2em] text-gold-600">
        The Edible Codex · N° {String(recipe.number).padStart(3, "0")}
      </p>
      <p className="mt-[0.4em] font-display text-[1.05em] leading-tight text-ink">{L(recipe.title)}</p>
      <p className="mt-[0.3em] text-[0.55em] uppercase tracking-[0.12em] text-ink/70">
        <bdi dir="ltr">{recipe.time}</bdi> · {t("flip.serves")} {recipe.serves}
      </p>
      <div className="my-[0.6em] h-px bg-gold/50" />
      <p className="text-[0.55em] font-semibold uppercase tracking-[0.16em] text-gold-600">{t("recipes.ingredients")}</p>
      <ul className="mt-[0.3em] space-y-[0.15em] text-[0.6em] leading-snug">
        {text.ingredients.slice(0, 6).map((item) => (
          <li key={item} className="line-clamp-1">
            · {item}
          </li>
        ))}
      </ul>
      <p className="mt-[0.6em] text-[0.55em] font-semibold uppercase tracking-[0.16em] text-gold-600">{t("recipes.method")}</p>
      <ol className="mt-[0.3em] min-h-0 flex-1 space-y-[0.2em] overflow-hidden text-[0.6em] leading-snug">
        {text.steps.slice(0, 4).map((step, i) => (
          <li key={step} className="line-clamp-2">
            <span className="text-gold-600">{i + 1}.</span> {step}
          </li>
        ))}
      </ol>
    </div>
  );
};

// The cover and its first pages load with the section, not on first sight:
// a page turned edge-on never "comes into view" for the lazy loader.
const ImagePage = ({ src, alt }: { src: string; alt: string }) => (
  <picture className="contents">
    <source type="image/webp" srcSet={src.replace(/\.jpe?g$/i, ".webp")} />
    <img src={src} alt={alt} decoding="async" className="h-full w-full bg-ink object-cover" />
  </picture>
);

// ── Falafel VIP, the bonus book's chapter · فصل كتاب الهدية ──

const FalafelCoverPage = () => {
  const { L } = useLang();
  // The bonus book is A4, a little taller than these pages: shown whole, on its own black.
  return (
    <picture className="contents">
      <source type="image/webp" srcSet={L(falafel.cover).replace(/\.jpe?g$/i, ".webp")} />
      <img src={L(falafel.cover)} alt="Falafel VIP" decoding="async" className="h-full w-full bg-[#141414] object-contain" />
    </picture>
  );
};

const FalafelPhotoPage = ({ recipe, load }: { recipe: FalafelRecipe; load: boolean }) => {
  const { L } = useLang();
  return (
    <div className="relative h-full w-full bg-ink">
      {load && (
        <picture className="contents">
          <source type="image/webp" srcSet={recipe.photo.replace(/\.jpe?g$/i, ".webp")} />
          <img src={recipe.photo} alt={L(recipe.title)} loading="lazy" decoding="async" fetchPriority="low" className="h-full w-full object-cover" />
        </picture>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-[7%]">
        <p className="text-[0.62em] uppercase tracking-[0.2em] text-gold">Falafel VIP · N° {recipe.n}</p>
        <p className="mt-[0.3em] font-display text-[1.15em] leading-tight text-ivory">{L(recipe.title)}</p>
      </div>
    </div>
  );
};

const FalafelCardPage = ({ recipe, gift = true }: { recipe: FalafelRecipe; gift?: boolean }) => {
  const { L, t } = useLang();
  return (
    <div className="flex h-full w-full flex-col p-[8%] text-ink" style={{ background: paper }}>
      <p className="text-[0.55em] uppercase tracking-[0.2em] text-gold-600">Falafel VIP · N° {recipe.n}</p>
      <p className="mt-[0.4em] font-display text-[1.15em] leading-tight text-ink">{L(recipe.title)}</p>
      <p className="mt-[0.3em] text-[0.55em] uppercase tracking-[0.12em] text-ink/70">{L(recipe.makes)}</p>
      <div className="my-[0.8em] h-px bg-gold/50" />
      <div className="grid grid-cols-2 gap-[0.6em]">
        {[
          { value: recipe.kcal, label: t("flip.falafel.kcal") },
          { value: recipe.protein, label: t("flip.falafel.protein") },
        ].map(({ value, label }) => (
          <div key={label} className="rounded-[0.2em] border border-gold/40 bg-white/40 py-[0.5em] text-center">
            <span className="block font-poster text-[1.9em] leading-none text-[#3f6b35]">{value}</span>
            <span className="mt-[0.3em] block text-[0.55em] uppercase tracking-[0.12em] text-ink/80">{label}</span>
          </div>
        ))}
      </div>
      <p className="mt-[0.5em] text-center text-[0.55em] text-ink/70">{t("flip.falafel.perServing")}</p>
      <div className="flex-1" />
      <p className="mx-auto rounded-full bg-gold-gradient px-[1em] py-[0.35em] text-[0.62em] font-semibold text-ink">
        {gift ? `🎁 ${L(falafel.gift)}` : t("flip.falafel.inBook")}
      </p>
    </div>
  );
};

const FalafelEndPage = () => {
  const { t, L } = useLang();
  return (
    <div className="texture-umber flex h-full w-full flex-col items-center justify-center p-[10%] text-center">
      <span className="font-poster text-[2.6em] leading-none text-gold">28</span>
      <p className="mt-[0.5em] font-display text-[0.95em] leading-snug text-ivory">{t("flip.falafel.end")}</p>
      <p className="mt-[0.6em] rounded-full border border-gold/60 px-[1em] py-[0.3em] text-[0.6em] text-gold">{L(falafel.gift)}</p>
      <p className="mt-[0.6em] text-[0.6em] leading-relaxed text-ivory/75">{L(falafel.price)} · PDF</p>
    </div>
  );
};

const EndPage = () => {
  const { t } = useLang();
  return (
    <div className="texture-umber flex h-full w-full flex-col items-center justify-center p-[10%] text-center">
      <span className="font-poster text-[2.6em] leading-none text-gold">+{395 - recipes.length}</span>
      <p className="mt-[0.5em] font-display text-[0.95em] leading-snug text-ivory">{t("flip.end.title")}</p>
      <p className="mt-[0.5em] text-[0.6em] leading-relaxed text-ivory/75">{t("flip.end.body")}</p>
    </div>
  );
};

const BookFlip3D = ({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) => {
  const Heading = headingLevel;
  const { t, L, lang } = useLang();
  const flagship = getProduct("the-edible-codex");
  const [reviews] = useProductReviews("the-edible-codex");
  const rtl = lang === "ar";
  const bonus = useOfferOpen();
  // The bundle under the headline, only while it has an end (BUNDLE_ENDS). عرض الكتابين تحت العنوان.
  const bundle = getProduct("the-edible-codex-falafel-vip");
  const bundleOn = useOpenUntil(bundle?.until) && Boolean(bundle?.until) && !bonus;
  const section = useRef<HTMLElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const leafEls = useRef<(HTMLDivElement | null)[]>([]);
  const shades = useRef<(HTMLDivElement | null)[]>([]);
  const words = useRef<HTMLDivElement>(null);
  const farBoard = useRef<HTMLDivElement>(null);
  const caption = useRef<HTMLDivElement>(null);
  /** How far the caption hangs below a short screen; the book rises by it. */
  const hidden = useRef(0);
  /** On a laptop the closed book is smaller than the open one: the caption uses
   * that room, so the dishes under it are not cut off, and gives it back. */
  const raise = useRef(0);
  const reduced = useRef<boolean | null>(null);
  // How many leaves have turned — drives the caption and which photographs
  // are worth loading. It changes once per page, not once per frame.
  const [turned, setTurned] = useState(0);
  const [progressStarted, setProgressStarted] = useState(false);
  const turnedRef = useRef(0);
  /** Photographs load only for the pages within reach of the open spread. */
  const near = (leaf: number) => Math.abs(leaf - turned) <= 3;
  /** Recipe photographs wait until the cover has opened, so they never
   * compete with the opening image while the page loads. */
  const nearPhoto = (leaf: number) => turned > 0 && near(leaf);
  /** The pages under the cover are drawn only once the reader starts turning:
   * hidden behind the closed cover, they still counted as the page's largest
   * image and held its load time back. الصفحات تحت الغلاف تُرسم عند بدء التقليب. */
  const opened = turned > 0 || progressStarted;

  // Leaf 0 is the cover (the chef behind it), leaf 1 the contents (the first
  // plate behind it); after that each leaf carries one recipe's text on its
  // front and the next recipe's plate on its back, so every open spread reads
  // plate | recipe.
  //
  // While the two-book offer runs, Falafel VIP opens the book: its first
  // photograph is behind the cover, each of its leaves carries a card and the
  // next photograph, and the chef's page moves to the last of them, still
  // facing the cookbook's contents.
  const opening = bundleOn && bundle ? falafel.preview : [];
  const lead = opening.length;
  const chef: Face = { key: "chef", node: opened ? <ImagePage src={bookPages.frontispiece} alt={t("reveal.page.chef")} /> : <div className="h-full w-full" style={{ background: paper }} /> };
  const leaves: Leaf[] = [
    {
      front: { key: "cover", node: <ImagePage src={bookPages.cover} alt={t("featured.title")} /> },
      back: lead ? { key: `falafel-photo-${opening[0].n}`, node: <FalafelPhotoPage recipe={opening[0]} load={opened} /> } : chef,
    },
    ...opening.map((recipe, i) => ({
      front: { key: `falafel-card-${recipe.n}`, node: <FalafelCardPage recipe={recipe} gift={false} /> },
      back:
        i + 1 < lead
          ? { key: `falafel-photo-${opening[i + 1].n}`, node: <FalafelPhotoPage recipe={opening[i + 1]} load={nearPhoto(i + 1)} /> }
          : chef,
    })),
    {
      front: { key: "contents", node: opened ? <ImagePage src={bookPages.contents} alt={t("reveal.page.contents")} /> : <div className="h-full w-full" style={{ background: paper }} /> },
      back: { key: `photo-${recipes[0].slug}`, node: <PhotoPage recipe={recipes[0]} load={nearPhoto(lead + 1)} /> },
    },
    ...recipes.map((recipe, i) => ({
      recipe,
      front: { key: `text-${recipe.slug}`, node: <RecipePage recipe={recipe} /> },
      back:
        i + 1 < recipes.length
          ? { key: `photo-${recipes[i + 1].slug}`, node: <PhotoPage recipe={recipes[i + 1]} load={nearPhoto(lead + i + 2)} /> }
          : { key: "end", node: <EndPage /> },
    })),
  ];
  // Falafel VIP: its cover faces the last page, then each leaf carries one
  // recipe's card on its front and the next recipe's photograph on its back,
  // so its spreads read photograph | card like the book's.
  const main = leaves.length;
  if (bonus) {
    const items = falafel.preview;
    leaves.push(
      {
        front: { key: "falafel-cover", node: <FalafelCoverPage /> },
        back: { key: `falafel-photo-${items[0].n}`, node: <FalafelPhotoPage recipe={items[0]} load={nearPhoto(main)} /> },
      },
      ...items.map((recipe, i) => ({
        front: { key: `falafel-card-${recipe.n}`, node: <FalafelCardPage recipe={recipe} /> },
        back:
          i + 1 < items.length
            ? { key: `falafel-photo-${items[i + 1].n}`, node: <FalafelPhotoPage recipe={items[i + 1]} load={nearPhoto(main + i + 1)} /> }
            : { key: "falafel-end", node: <FalafelEndPage /> },
      })),
    );
  }
  const count = leaves.length;

  const render = useCallback(
    (progress: number) => {
      if (reduced.current === null) reduced.current = prefersReducedMotion();
      const still = reduced.current;
      const side = rtl ? 1 : -1; // which way a page swings over the spine

      // 1 · The closed book swings round to face the reader.
      const intro = easeOut(clamp01(progress / INTRO));
      // 2 · The pages turn, each starting a little before the last has landed.
      const turning = clamp01((progress - INTRO) / (1 - INTRO - OUTRO));
      const slot = 1 / (count - (count - 1) * OVERLAP);
      const flips = Array.from({ length: count }, (_, i) => {
        const start = i * slot * (1 - OVERLAP);
        return clamp01((turning - start) / slot);
      });

      // The closed book sits centred on its cover; once the cover opens, the
      // whole spread is centred on the spine.
      const opened = easeOut(flips[0]);
      const shift = (1 - opened) * 25 * side; // % of the two-page width

      // The board the pages land on exists only once the cover has opened.
      if (farBoard.current) farBoard.current.style.opacity = String(clamp01(flips[0] * 4));

      if (book.current) {
        const tiltX = still ? 0 : (1 - intro) * 28;
        const tiltY = still ? 0 : (1 - intro) * -34 * (rtl ? -1 : 1);
        const scale = still ? 1 : 0.82 + 0.18 * intro;
        book.current.style.transform = `translateX(${shift}%) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${scale})`;
      }

      flips.forEach((f, i) => {
        const el = leafEls.current[i];
        if (!el) return;
        const angle = easeInOut(f) * 180;
        // Stack depth: unturned pages pile up with the first on top; turned
        // ones pile on the other side with the latest on top. The sign flips
        // as the page passes upright, where the jump cannot be seen.
        const depth = angle < 90 ? (count - i) * 0.7 : -(i + 1) * 0.7;
        // A turning page lifts off the stack and curls a little.
        const lift = Math.sin((angle * Math.PI) / 180) * 30;
        el.style.transform = `rotateY(${angle * side}deg) translateZ(${depth + (angle < 90 ? lift : -lift)}px)`;
        const shade = shades.current[i];
        if (shade) shade.style.opacity = String(Math.sin((angle * Math.PI) / 180) * 0.45);
      });

      if (words.current) {
        const fade = 1 - clamp01((progress - INTRO * 0.6) / 0.06);
        words.current.style.opacity = String(Math.max(0.0, fade));
        // On a short phone the book and its button moved off the bottom: they
        // rise into the headline's place as it steps aside.
        words.current.style.marginBottom = `${-(1 - fade) * hidden.current}px`;
        if (caption.current) {
          const closed = 1 - clamp01(progress / (INTRO * 0.6));
          caption.current.style.transform = raise.current ? `translateY(${-closed * raise.current}px)` : "";
        }
      }

      if (progress > 0.01) setProgressStarted(true);
      const nowTurned = flips.filter((f) => f > 0.5).length;
      if (nowTurned !== turnedRef.current) {
        turnedRef.current = nowTurned;
        setTurned(nowTurned);
      }
    },
    [rtl, count],
  );

  // Measured with the headline in place, and again whenever the screen or the
  // headline changes size. نقيس ما يختفي أسفل الشاشات القصيرة ليرتفع الكتاب بقدره.
  useEffect(() => {
    const head = words.current;
    const foot = caption.current;
    const stage = foot?.parentElement;
    if (!head || !foot || !stage) return;
    const measure = () => {
      const now = head.style.marginBottom;
      head.style.marginBottom = "0px";
      const over = foot.offsetTop + foot.offsetHeight - stage.clientHeight;
      hidden.current = Math.min(Math.max(over, 0), head.offsetHeight);
      raise.current = stage.clientWidth >= 1024 ? Math.min(hidden.current, 48) : 0;
      head.style.marginBottom = now;
      window.dispatchEvent(new Event("scroll"));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(head);
    return () => observer.disconnect();
  }, []);

  useScrollProgress(section, render);

  // The open spread shows recipe (turned − 2), after the falafel pages that
  // open the book, if any; past the last page, the offer.
  const current = turned >= main ? recipes.length : turned >= lead + 2 ? turned - lead - 2 : -1;
  const shown = current >= 0 && current < recipes.length ? recipes[current] : null;
  // In the Falafel VIP chapter: -1 on its cover, then the recipe on the spread.
  const falafelAt = bonus && turned >= main && turned < count ? turned - main - 1 : null;
  const falafelShown = falafelAt !== null && falafelAt >= 0 ? falafel.preview[falafelAt] : null;
  // The falafel dish on the spread while they open the book.
  const openingShown = turned >= 1 && turned <= lead ? opening[turned - 1] : null;
  const pageStyle = {
    // One page: never wider than a little under half the screen, never
    // taller than the screen leaves room for, never larger than print size.
    "--pw": "min(44vw, var(--pw-room, calc((100svh - 300px) * 0.8)), 380px)",
  } as CSSProperties;

  return (
    <section
      ref={section}
      className="relative bg-[#050505]"
      style={{ height: `${count * 34 + 120}svh` }}
      aria-label={t("flip.eyebrow")}
    >
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-[86px]">
        {/* Behind the book on wide screens: the black-and-gold kitchen, and the
            chef standing beside the book with his falafel dishes. Up to
            tablets he stands behind the book itself, further down. A hidden
            element's background is never fetched. The shade keeps the headline
            readable and melts the edges into the black page.
            خلف الكتاب: المطبخ، والشيف مع أكلات الفلافل بجانب الكتاب. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-cover bg-center opacity-60 lg:block"
          style={{ backgroundImage: `url(${brandImages.kitchenLandscape})` }}
        />
        <div
          aria-hidden="true"
          className="chef-beside absolute bottom-0 hidden bg-cover lg:block"
          style={{ ...pageStyle, backgroundImage: `url(${brandImages.chefBehindBook})`, [rtl ? "left" : "right"]: "calc((50vw - var(--pw)) / 2 - var(--cw) / 2)" }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,5,0.75)_0%,rgba(5,5,5,0.25)_32%,rgba(5,5,5,0.05)_60%,rgba(5,5,5,0.85)_100%)]"
        />
        {/* Headline over the closed book; it steps aside as the cover opens */}
        <div ref={words} className="container-luxe relative z-20 text-center">
          <span className="eyebrow">{t("flip.eyebrow")}</span>
          <Heading
            className={`font-poster mt-2 uppercase leading-[0.95] text-ivory ${
              bonus ? "text-[clamp(1.7rem,7.6vw,3.4rem)] lg:text-[clamp(2rem,3.2vw,3rem)]" : "text-[clamp(2.1rem,8.5vw,5rem)] lg:text-[clamp(2.6rem,4.4vw,4.4rem)]"
            }`}
          >
            <span className="rise-line">
              <span>
                {goldPdf(t(bonus ? "reveal.line1" : bundleOn ? "reveal.line1.bundle" : "reveal.line1.after"))}{" "}
                {bonus ? (
                  <span className="gold-text block text-[0.8em] lg:inline lg:text-[1em]">{t("reveal.line2")}</span>
                ) : (
                  <span className="gold-text inline-block">{t(bundleOn ? "reveal.line2.bundle" : "reveal.line2.after")}</span>
                )}
              </span>
            </span>
          </Heading>
          {/* The time left on the Falafel VIP offer and the way to buy, both
              there from the first second (not only after the last page),
              between the headline and the book; side by side on wide screens
              so the book keeps its room. They step aside with the headline as
              the cover opens. */}
          {!bonus && !bundleOn && <p className="mt-2 text-[14px] text-ivory/80 lg:text-[16px]">{goldPdf(t("reveal.sub"))}</p>}
          <div className="mt-3 flex flex-col items-center gap-2.5 lg:mt-4 lg:flex-row lg:justify-center lg:gap-4">
            {bonus && (
              <p className="rounded-full border border-gold/50 bg-black/60 px-3.5 py-1.5 text-[12px] text-ivory backdrop-blur-sm">
                <OfferCountdown className="[&_bdi]:text-gold" compact />
              </p>
            )}
            {bundleOn && bundle && (
              <Link
                to={`/shop/${bundle.slug}/`}
                className="flex flex-col items-center gap-0.5 rounded-2xl border border-gold/60 bg-black/65 px-4 py-2 text-center text-ivory backdrop-blur-sm transition-colors hover:border-gold lg:px-5"
              >
                <span className="text-[14px] font-bold leading-snug text-ivory">{goldPdf(t("bundle.what"))}</span>
                <span className="flex flex-col items-center gap-0.5 lg:flex-row lg:gap-3">
                  <span className="text-[12.5px] font-semibold text-gold">
                    🧆{" "}
                    {fillValues(t("bundle.strip"), {
                      price: formatPrice(bundle.price, "en", site.currency.symbol),
                      was: <s className="opacity-70">{formatPrice(bundle.compareAt ?? bundle.price, "en", site.currency.symbol)}</s>,
                    })}
                  </span>
                  <OfferCountdown compact ends={bundle.until} className="text-[11.5px] text-ivory/85 [&_bdi]:text-gold" />
                </span>
              </Link>
            )}
            {/* While the two-book offer runs, the button under it buys both
                books at the price it names; otherwise the cookbook. */}
            {bundleOn && bundle ? (
              <BuyButton product={bundle} withPrice label={t("bundle.buy")} className="min-h-[44px] px-6 py-2.5 text-[12px]" />
            ) : (
              // Up to tablets it sits under the book, clear of the chef's face; on a
              // very short screen it stays here, where it always shows.
              flagship && <BuyButton product={flagship} withPrice className={`min-h-[44px] px-6 py-2.5 text-[12px] ${bonus ? "" : "[@media(max-width:1023.98px)_and_(min-height:570px)]:hidden"}`} />
            )}
          </div>
        </div>

        {/* The book */}
        <div className="chef-stage relative flex flex-1 items-center justify-center" style={{ perspective: "1800px", ...pageStyle }}>
          <div aria-hidden="true" className="chef-behind absolute left-1/2 bg-cover lg:hidden" style={{ backgroundImage: `url(${brandImages.chefBehindBook})` }} />
          {/* The book arrives: it drops in from above, turning, as the page opens */}
          <div className="book-arrive" style={{ transformStyle: "preserve-3d" }}>
            <div
              ref={book}
              className="relative will-change-transform"
              style={{
                width: "calc(var(--pw) * 2)",
                height: "calc(var(--pw) * 1.25)",
                transformStyle: "preserve-3d",
                fontSize: "calc(var(--pw) / 13)",
              }}
            >
              {/* The boards: the back of the book, under every page */}
              <div
                className="absolute top-0 h-full w-1/2 rounded-sm bg-ink shadow-luxe ring-1 ring-gold/30"
                style={{ [rtl ? "right" : "left"]: "50%", transform: "translateZ(-1px)" }}
              >
                <img
                  src={brandImages.logoCrest}
                  alt=""
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 w-1/3 -translate-x-1/2 -translate-y-1/2 opacity-60"
                />
              </div>
              <div
                ref={farBoard}
                className="absolute top-0 h-full w-1/2 rounded-sm bg-ink shadow-luxe"
                style={{ [rtl ? "left" : "right"]: "50%", transform: "translateZ(-1px)", opacity: 0 }}
              />

              {leaves.map((leaf, i) => (
                <div
                  key={leaf.front.key}
                  ref={(el) => (leafEls.current[i] = el)}
                  className="absolute top-0 h-full w-1/2"
                  style={{
                    [rtl ? "right" : "left"]: "50%",
                    transformOrigin: rtl ? "right center" : "left center",
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${(count - i) * 0.7}px)`,
                  }}
                >
                  <div
                    className="absolute inset-0 overflow-hidden rounded-sm"
                    style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  >
                    {/* Pages far from the open spread stay blank paper until reached —
                        twenty full pages built at once kept a phone busy on load. */}
                    {near(i) ? leaf.front.node : <div className="h-full w-full" style={{ background: paper }} />}
                    {/* The spine's shadow on the page */}
                    <div
                      className="pointer-events-none absolute inset-y-0 w-[12%]"
                      style={{
                        [rtl ? "right" : "left"]: 0,
                        background: `linear-gradient(to ${rtl ? "left" : "right"}, rgba(0,0,0,0.28), transparent)`,
                      }}
                    />
                  </div>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-sm"
                    style={{
                      transform: "rotateY(180deg)",
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    {near(i) ? leaf.back.node : <div className="h-full w-full" style={{ background: paper }} />}
                    <div
                      className="pointer-events-none absolute inset-y-0 w-[12%]"
                      style={{
                        [rtl ? "left" : "right"]: 0,
                        background: `linear-gradient(to ${rtl ? "right" : "left"}, rgba(0,0,0,0.28), transparent)`,
                      }}
                    />
                  </div>
                  {/* Light falling across a page as it turns */}
                  <div
                    ref={(el) => (shades.current[i] = el)}
                    className="pointer-events-none absolute inset-0 rounded-sm bg-gradient-to-r from-black/0 via-black/40 to-black/0"
                    style={{ opacity: 0 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* What is open right now, in readable type, with the way to it */}
        <div ref={caption} className="container-luxe relative z-20 flex min-h-[112px] flex-col items-center justify-center bg-[linear-gradient(0deg,#050505_80%,rgba(5,5,5,0.85)_94%,transparent)] pb-5 pt-4 text-center lg:bg-none lg:pt-0">
          {shown ? (
            <>
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold/90">
                <span className="tabular-nums" dir="ltr">
                  {String(current + 1).padStart(2, "0")} / {recipes.length}
                </span>{" "}
                · {t("flip.counter")}
              </p>
              <p className="mt-1 font-display text-lg text-ivory">{L(shown.title)}</p>
              <Link
                to={`/recipes/${shown.slug}/`}
                className="mt-1 inline-flex min-h-[44px] items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold hover:text-ivory"
              >
                {t("reel.cta")}
                <ArrowRight className="h-3.5 w-3.5 flip-rtl" />
              </Link>
            </>
          ) : openingShown && bundle ? (
            <>
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold/90">{t("flip.falafel.inBook")}</p>
              <BuyButton product={bundle} withPrice label={t("bundle.buy")} className="mt-2 min-h-[44px] px-6 py-2.5 text-[12px]" />
            </>
          ) : falafelAt !== null && flagship ? (
            <>
              <p className="text-[12px] uppercase tracking-[0.16em] text-gold/90">{t("flip.falafel.eyebrow")}</p>
              <p className="mt-1 font-display text-lg text-ivory">
                {falafelShown ? L(falafelShown.title) : t("flip.falafel.intro")}
              </p>
              {falafelShown && (
                <p className="mt-0.5 text-[12px] text-ivory/70">
                  <bdi dir="ltr">{falafelShown.kcal}</bdi> {t("flip.falafel.kcal")} ·{" "}
                  <bdi dir="ltr">{falafelShown.protein}</bdi> {t("flip.falafel.protein")} · {t("flip.falafel.perServing")}
                </p>
              )}
              <BuyButton product={flagship} withPrice className="mt-2 min-h-[44px] px-6 py-2.5 text-[12px]" />
            </>
          ) : current >= recipes.length && flagship ? (
            <>
              <p className="text-[13px] text-ivory/80">{bonus ? L(falafel.line) : t("flip.end.body")}</p>
              <BuyButton product={flagship} withPrice className="mt-3" />
            </>
          ) : (
            <>
              {!bonus && !bundleOn && flagship && (
                <BuyButton product={flagship} withPrice className="mb-1.5 min-h-[44px] px-6 py-2.5 text-[12px] lg:hidden [@media(max-height:569.98px)]:hidden" />
              )}
              {flagship && (
                <RatingBadge rating={reviews.rating} to={`/shop/${flagship.slug}/#reviews`} scrollTo="reviews" className="mb-1" />
              )}
              {bundleOn && turned === 0 ? <ReelsStrip /> : <p className="text-[13px] text-ivory/75">{t("flip.hint")}</p>}
            </>
          )}
        </div>
      </div>
    </section>
  );
};

/** Slow at the start and end of a turn, quick through the middle. */
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

export default BookFlip3D;
