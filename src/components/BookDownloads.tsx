import { useEffect, useState } from "react";
import { Download, Loader2, Mail } from "lucide-react";
import { useLang } from "@/i18n/LanguageContext";
import { whatsappLink } from "@/data/site";

/** The cookbook's two editions and Falafel VIP's two: each order gets the ones it bought. */
type Files = Partial<Record<"ar" | "en" | "falafel-ar" | "falafel-en", string>>;
type State = { status: "waiting" } | { status: "ready"; files: Files } | { status: "email" };

/** Asks every 3 seconds for two minutes: Whop's webhook usually lands within seconds. */
const EVERY = 3000;
const TRIES = 40;

/**
 * The download buttons on the thank-you page. The Worker answers "pending"
 * until Whop's webhook has recorded the payment, then hands out signed links
 * (webhook/src/downloads.ts). If it takes too long, or the page is opened a
 * day later, the buyer is pointed to the same links in their email.
 * Falafel VIP's two buttons follow the cookbook's when the order has both
 * (the bundle, or a book paid during the launch offer), and stand alone when
 * Falafel VIP was bought on its own.
 * أزرار التحميل بعد الدفع مباشرة: الكتاب، وتحته فلافل VIP إن كان ضمن الطلب.
 */
const BookDownloads = ({ payment }: { payment: string }) => {
  const { t } = useLang();
  const [state, setState] = useState<State>({ status: "waiting" });

  useEffect(() => {
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    const ask = async (attempt: number) => {
      try {
        const response = await fetch(`/api/download?payment=${encodeURIComponent(payment)}`, { cache: "no-store" });
        const body = (await response.json()) as { status?: string; files?: Files };
        if (!live) return;
        if (body.status === "ready" && body.files) return setState({ status: "ready", files: body.files });
        if (body.status === "email" || body.status === "unavailable") return setState({ status: "email" });
      } catch {
        /* offline for a moment — ask again */
      }
      if (!live) return;
      if (attempt >= TRIES) return setState({ status: "email" });
      timer = setTimeout(() => ask(attempt + 1), EVERY);
    };
    ask(1);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [payment]);

  const editions = state.status === "ready" ? (["ar", "en"] as const).filter((lang) => state.files[lang]) : [];
  const bonus = state.status === "ready" ? (["falafel-ar", "falafel-en"] as const).filter((file) => state.files[file]) : [];

  return (
    <div className="mt-9 w-full max-w-md rounded-sm border border-gold/40 bg-black p-6 shadow-gold-glow">
      <p className="font-display text-lg text-ivory">{t(editions.length && bonus.length ? "done.dl.title.both" : "done.dl.title")}</p>

      {state.status === "waiting" && (
        <p role="status" className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ivory/75">
          <Loader2 className="h-4 w-4 animate-spin text-gold" aria-hidden />
          {t("done.dl.waiting")}
        </p>
      )}

      {state.status === "ready" && (
        <>
          <p className="mt-2 text-[13px] leading-relaxed text-ivory/75">{t("done.dl.body")}</p>
          <div className="mt-5 flex flex-col gap-3">
            {editions.map((lang) => (
              <a key={lang} href={state.files[lang]} className="btn-gold w-full" download>
                <Download className="h-4 w-4" aria-hidden />
                {t(lang === "ar" ? "done.dl.ar" : "done.dl.en")}
              </a>
            ))}
          </div>
          {bonus.length > 0 && !editions.length && (
            <div className="mt-5 flex flex-col gap-3">
              {bonus.map((file) => (
                <a key={file} href={state.files[file]} className="btn-gold w-full" download>
                  <Download className="h-4 w-4" aria-hidden />
                  {t(file === "falafel-ar" ? "done.dl.falafel-ar" : "done.dl.falafel-en")}
                </a>
              ))}
            </div>
          )}
          {bonus.length > 0 && editions.length > 0 && (
            <div className="mt-6 border-t border-gold/20 pt-5">
              <p className="text-[14px] font-semibold text-gold">{t("done.dl.falafel.title")}</p>
              <div className="mt-4 flex flex-col gap-3">
                {bonus.map((file) => (
                  <a key={file} href={state.files[file]} className="btn-outline-gold w-full" download>
                    <Download className="h-4 w-4" aria-hidden />
                    {t(file === "falafel-ar" ? "done.dl.falafel-ar" : "done.dl.falafel-en")}
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {state.status === "email" && (
        <p role="status" className="mt-4 flex items-start gap-2 text-start text-[13px] leading-relaxed text-ivory/80">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
          {t("done.dl.email")}
        </p>
      )}

      <div className="mt-6 border-t border-gold/20 pt-5 text-start">
        <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">{t("done.dl.steps.title")}</p>
        <ol className="mt-4 space-y-3">
          {(["done.dl.steps.1", "done.dl.steps.2", "done.dl.steps.3", "done.dl.steps.4"] as const).map((key, i) => (
            <li key={key} className="flex items-start gap-3 text-[13px] leading-relaxed text-ivory/85">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gold/15 text-[12px] font-semibold text-gold">
                {i + 1}
              </span>
              {t(key)}
            </li>
          ))}
        </ol>
        <a
          href={whatsappLink(t("done.help"))}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-5 block text-center text-[13px] text-gold underline-offset-4 hover:underline"
        >
          {t("done.help")}
        </a>
      </div>
    </div>
  );
};

export default BookDownloads;
