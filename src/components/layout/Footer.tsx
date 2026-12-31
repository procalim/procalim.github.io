import { useState, type FormEvent } from "react";
import { Link } from "@/components/LocalLink";
import { Instagram, Mail, MapPin, Phone, Send } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useLang } from "@/i18n/LanguageContext";
import { site } from "@/data/site";
import { fillValues } from "@/lib/fill-values";
import { subscribe, type SubscribeError } from "@/lib/subscribe";

/** Where the sign-up box stands. حالة خانة الاشتراك. */
type NewsState =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; email: string }
  | { kind: "already" }
  | { kind: "typo"; typed: string; suggestion: string }
  | { kind: "error"; code: SubscribeError };

const PaymentMark = ({ label }: { label: string }) => (
  <span className="grid h-8 min-w-[48px] place-items-center rounded-sm border border-gold/25 bg-white/5 px-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-ivory/70">
    {label}
  </span>
);

const Footer = () => {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  // Share the page the visitor is on. شارك الصفحة الحالية.
  const here = encodeURIComponent(`${site.url}${pathname}`);
  const shares = [
    { label: "WhatsApp", href: `https://wa.me/?text=${here}` },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${here}` },
    { label: "X", href: `https://twitter.com/intent/tweet?url=${here}` },
    { label: "Pinterest", href: `https://pinterest.com/pin/create/button/?url=${here}` },
  ];
  const [email, setEmail] = useState("");
  const [news, setNews] = useState<NewsState>({ kind: "idle" });

  // The address is checked by the Worker and counts only once its owner
  // clicks the link mailed to it, so a mistyped address never subscribes.
  // الإيميل يُفحص ثم يُرسل له رابط تأكيد؛ الإيميل الخاطئ لا يشترك أبداً.
  const send = async (value: string, keep = false) => {
    const typed = value.trim();
    if (!typed.includes("@")) {
      setNews({ kind: "error", code: "invalid" });
      return;
    }
    setNews({ kind: "sending" });
    const result = await subscribe(typed, lang, pathname, keep);
    if ("status" in result) {
      setEmail("");
      setNews(result.status === "sent" ? { kind: "sent", email: typed.toLowerCase() } : { kind: "already" });
    } else if (result.error === "typo") {
      setNews({ kind: "typo", typed, suggestion: result.suggestion });
    } else {
      setNews({ kind: "error", code: result.error });
    }
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (news.kind !== "sending") void send(email);
  };

  const explore = [
    { to: "/shop/", key: "nav.shop" as const },
    { to: "/recipes/", key: "nav.recipes" as const },
    { to: "/guides/", key: "guides.nav" as const },
    { to: "/videos/", key: "videos.nav" as const },
    { to: "/about/", key: "nav.about" as const },
    { to: "/contact/", key: "nav.contact" as const },
  ];
  const help = [
    { to: "/faq/", key: "faq.eyebrow" as const },
    { to: "/policies/refund/", key: "legal.refund" as const },
    { to: "/contact/", key: "nav.contact" as const },
  ];

  const payments = ["Apple Pay", "Google Pay", "Visa", "MC", "Amex", "PayPal"];
  const legal = [
    { to: "/policies/privacy/", key: "legal.privacy" as const },
    { to: "/policies/terms/", key: "legal.terms" as const },
    { to: "/policies/refund/", key: "legal.refund" as const },
  ];

  return (
    <footer className="texture-umber text-ivory">
      {/* Newsletter band */}
      <div className="border-b border-gold/15">
        <div className="container-luxe grid gap-8 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow eyebrow-start">{lang === "ar" ? site.brand.taglineAr : site.brand.taglineEn}</span>
            <h2 className="mt-4 !font-sans text-2xl !font-bold text-ivory md:text-3xl">{t("news.title")}</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/65">{t("news.body")}</p>
          </div>

          <form onSubmit={onSubmit} noValidate className="lg:justify-self-end lg:w-full lg:max-w-md">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (news.kind === "error" || news.kind === "typo") setNews({ kind: "idle" });
                }}
                placeholder={t("news.placeholder")}
                aria-label={t("news.placeholder")}
                aria-invalid={news.kind === "error" || news.kind === "typo"}
                aria-describedby="news-status"
                dir="ltr"
                className="w-full rounded-xl border border-gold/30 bg-ink/40 px-4 py-3.5 text-sm text-ivory outline-none transition-colors placeholder:text-ivory/40 focus:border-gold rtl:text-right rtl:placeholder:text-right"
              />
              <button type="submit" disabled={news.kind === "sending"} className="btn-gold shrink-0 rounded-xl normal-case tracking-normal text-[15px] disabled:opacity-60">
                <Send className="h-4 w-4 flip-rtl" />
                {news.kind === "sending" ? t("news.sending") : t("news.cta")}
              </button>
            </div>
            <div id="news-status" aria-live="polite" className="mt-3 text-[12px] leading-relaxed">
              {news.kind === "sent" && <p className="text-emerald-300">{fillValues(t("news.sent"), { email: news.email })}</p>}
              {news.kind === "already" && <p className="text-emerald-300">{t("news.already")}</p>}
              {news.kind === "error" && <p className="text-red-300">{t(`news.${news.code}`)}</p>}
              {news.kind === "typo" && (
                <div className="text-gold">
                  <p>{fillValues(t("news.typo"), { email: news.suggestion })}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEmail(news.suggestion);
                        void send(news.suggestion);
                      }}
                      className="rounded-sm bg-gold px-3 py-1.5 text-[12px] font-semibold text-ink"
                    >
                      {t("news.typo.fix")}
                    </button>
                    <button
                      type="button"
                      onClick={() => void send(news.typed, true)}
                      className="rounded-sm border border-gold/40 px-3 py-1.5 text-[12px] text-ivory/80"
                    >
                      {t("news.typo.keep")}
                    </button>
                  </div>
                </div>
              )}
              {(news.kind === "idle" || news.kind === "sending") && <p className="text-[11px] text-ivory/45">{t("news.privacy")}</p>}
            </div>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-luxe grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="font-display text-xl">
            The <span className="gold-text">Edible</span> Codex
          </h3>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/60">{t("footer.about")}</p>

          <ul className="mt-6 space-y-2.5 text-sm text-ivory/70">
            {site.contact.email && (
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-gold" />
                <a href={`mailto:${site.contact.email}`} className="hover:text-gold">
                  {site.contact.email}
                </a>
              </li>
            )}
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-gold" />
              <span dir="ltr">{site.contact.phoneDisplay}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-gold" />
              {lang === "ar" ? site.contact.cityAr : site.contact.cityEn}
            </li>
          </ul>
        </div>

        {[
          { title: t("footer.explore"), items: explore },
          { title: t("footer.help"), items: help },
          { title: t("footer.legal"), items: legal },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="!font-sans text-[14px] !font-bold text-gold">{col.title}</h4>
            <ul className="mt-5 space-y-3">
              {col.items.map((item) => (
                <li key={`${col.title}-${item.to}-${item.key}`}>
                  <Link to={item.to} className="text-sm text-ivory/65 transition-colors hover:text-gold">
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gold/15">
        <div className="container-luxe flex flex-col items-center justify-between gap-6 py-7 md:flex-row">
          <p className="text-[12px] text-ivory/50">
            © {new Date().getFullYear()} {lang === "ar" ? site.brand.nameAr : site.brand.name} · {t("footer.rights")}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2" title={t("footer.payments")}>
            {payments.map((p) => (
              <PaymentMark key={p} label={p} />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2" aria-label={t("footer.share")}>
            <span className="text-[11px] uppercase tracking-[0.14em] text-ivory/60">{t("footer.share")}</span>
            {shares.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex h-9 min-w-[44px] items-center justify-center rounded-sm border border-gold/25 px-2.5 text-[11px] font-semibold text-ivory/75 transition-colors hover:border-gold hover:text-gold"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {[{ href: site.social.instagram, Icon: Instagram, label: "Instagram" }].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-sm border border-gold/25 text-ivory/70 transition-colors hover:border-gold hover:text-gold"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
