import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Link } from "@/components/LocalLink";
import Seo from "@/components/Seo";
import { useLang } from "@/i18n/LanguageContext";
import { useBundleOpen } from "@/hooks/use-offer";
import { fillValues } from "@/lib/fill-values";
import { confirmSubscription } from "@/lib/subscribe";
import { identifyEmail } from "@/lib/pixel";

type View = { kind: "checking" } | { kind: "done"; email: string } | { kind: "expired" } | { kind: "failed" };

/**
 * Where the link in the sign-up confirmation email lands. Opening it is
 * what makes the address a subscriber: the Worker records it and tells the
 * store inbox, and only now is Whop told who this is, so Whop's customer
 * list never fills with addresses that do not work. Confirming twice is
 * harmless; the Worker answers the same and tells no one again.
 * صفحة رابط التأكيد: فتحها هو ما يجعل الإيميل مشتركاً، وعندها فقط نبلّغ Whop.
 */
const SubscribeConfirmPage = () => {
  const { t } = useLang();
  const [params] = useSearchParams();
  const token = params.get("token") ?? "";
  const bundleOpen = useBundleOpen();
  const [view, setView] = useState<View>({ kind: "checking" });
  const asked = useRef(false);

  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    confirmSubscription(token).then((result) => {
      if ("status" in result) {
        identifyEmail(result.email);
        setView({ kind: "done", email: result.email });
      } else {
        setView({ kind: result.error });
      }
    });
  }, [token]);

  const title =
    view.kind === "done"
      ? t("sub.done.title")
      : view.kind === "expired"
        ? t("sub.expired.title")
        : view.kind === "failed"
          ? t("sub.failed.title")
          : t("sub.checking");

  return (
    <section className="bg-[#050505]">
      <Seo title={t("sub.title")} description={t("news.body")} noindex />
      <div className="container-luxe flex min-h-[60vh] flex-col items-center justify-center py-24 text-center" aria-live="polite">
        {view.kind === "checking" && <Loader2 className="h-12 w-12 animate-spin text-gold" aria-hidden />}
        {view.kind === "done" && <CheckCircle2 className="h-14 w-14 text-emerald-400" aria-hidden />}
        {(view.kind === "expired" || view.kind === "failed") && <XCircle className="h-14 w-14 text-red-400" aria-hidden />}
        <h1 className="font-poster mt-6 text-[clamp(2rem,8vw,3.4rem)] uppercase leading-[0.95] text-ivory">{title}</h1>

        {view.kind === "done" && (
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/75">{fillValues(t("sub.done.body"), { email: view.email })}</p>
        )}
        {view.kind === "expired" && <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/75">{t("sub.expired.body")}</p>}
        {view.kind === "failed" && <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ivory/75">{t("sub.failed.body")}</p>}

        {view.kind !== "checking" && (
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            {bundleOpen ? (
              <Link to="/shop/the-edible-codex-falafel-vip/" className="btn-gold">
                {t("bundle.buy")}
              </Link>
            ) : (
              <Link to="/shop/" className="btn-gold">
                {t("sub.shop")}
              </Link>
            )}
            <Link to="/recipes/" className="btn-outline-gold">
              {t("nav.recipes")}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default SubscribeConfirmPage;
