import Marquee from "@/components/Marquee";
import { useLang } from "@/i18n/LanguageContext";

/** Thin gold marquee above the header — the classic premium-store signal. */
const AnnouncementBar = () => {
  const { t } = useLang();
  const messages = [t("announce.1"), t("announce.2"), t("announce.3")];

  return (
    <div className="relative overflow-hidden bg-ink py-2.5">
      {/* The first thing a keyboard reaches: a way past the header */}
      <a href="#main" className="skip-link">
        {t("nav.skip")}
      </a>
      <Marquee
        seconds={22.5}
        items={messages.map((message) => (
          <>
            <span className="px-6 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-200">{message}</span>
            <span className="h-1 w-1 rotate-45 bg-gold/60" aria-hidden="true" />
          </>
        ))}
      />
    </div>
  );
};

export default AnnouncementBar;
