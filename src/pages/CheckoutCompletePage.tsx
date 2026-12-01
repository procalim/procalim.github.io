import { useSearchParams } from "react-router-dom";
import { CheckCircle2, Clock, ExternalLink, XCircle } from "lucide-react";
import { Link } from "@/components/LocalLink";
import Seo from "@/components/Seo";
import { useLang } from "@/i18n/LanguageContext";
import { getProduct, products } from "@/data/products";
import { lastCheckout, paidInThisTab } from "@/lib/last-checkout";
import { whatsappLink } from "@/data/site";
import BookDownloads from "@/components/BookDownloads";

/**
 * Where Whop sends the buyer back after an off-site payment step (3DS, a
 * bank page), with `payment` (the pay_ ID) and `status` (succeeded, failed
 * or canceled) on the URL.
 *
 * This page only tells the buyer what happened. It never grants access or
 * marks anything paid: anyone can type these parameters, and a buyer can
 * close the tab before it loads. For the book, it asks the Worker for the
 * download links, which the Worker gives only once Whop's signed webhook
 * has recorded the payment; anything else is opened on Whop.
 * صفحة العودة بعد الدفع تعرض النتيجة فقط، ولا تمنح أي وصول بنفسها: روابط
 * تحميل الكتاب لا تُعطى إلا بعد أن يؤكّد Whop الدفعة.
 */
const CheckoutCompletePage = () => {
  const { t, L } = useLang();
  const [params] = useSearchParams();
  const payment = params.get("payment") ?? paidInThisTab();
  // Whop's redirect after a payment made inside the dialog may carry no
  // `status`; the payment this tab saw confirmed stands in for it. Only
  // what is shown changes — access is still checked by Whop.
  // إن عاد التحويل بلا status، تكفي الدفعة التي أكّدها Whop في هذه النافذة.
  const status = params.get("status") ?? (paidInThisTab() ? "succeeded" : null);
  const reference = payment && /^pay_[A-Za-z0-9]+$/.test(payment) ? payment : null;
  // What was bought: named on the return URL, else remembered from this tab.
  // Unknown, every product is offered — the button only opens Whop, where
  // access is checked against the buyer's own account.
  const bought = getProduct(params.get("product") ?? undefined) ?? getProduct(lastCheckout() ?? undefined);
  const openable = (bought ? [bought] : products).filter((p) => p.accessUrl);
  // The book downloads from the site; only a paid product has a payment
  // number, so an unknown purchase with one is the book too.
  // الكتاب يُحمَّل من الموقع مباشرة.
  const downloads = Boolean(reference) && (bought ? Boolean(bought.directDownload) : true);

  const view =
    status === "succeeded"
      ? { Icon: CheckCircle2, tone: "text-emerald-400", title: t("done.succeeded.title"), body: t("done.succeeded.body"), retry: false }
      : status === "failed" || status === "canceled"
        ? {
            Icon: XCircle,
            tone: "text-red-400",
            title: t(status === "failed" ? "done.failed.title" : "done.canceled.title"),
            body: t("done.failed.body"),
            retry: true,
          }
        : { Icon: Clock, tone: "text-gold", title: t("done.processing.title"), body: t("done.processing.body"), retry: false };

  return (
    <section className="bg-[#050505]">
      <Seo title={t("done.title")} description={view.body} noindex />
      <div className="container-luxe flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <view.Icon className={`h-14 w-14 ${view.tone}`} aria-hidden />
        <h1 className="font-poster mt-6 text-[clamp(2rem,8vw,3.6rem)] uppercase leading-[0.95] text-ivory">{view.title}</h1>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ivory/70">{view.body}</p>
        {reference && (
          <p className="mt-4 text-[12px] text-ivory/70">
            {t("done.reference")}: <span dir="ltr">{reference}</span>
          </p>
        )}
        {/* After a payment, the way to what was bought — on Whop, signed in
            with the email used at checkout. */}
        {!view.retry && downloads && reference && <BookDownloads payment={reference} />}
        {!view.retry && !downloads && openable.length > 0 && (
          <div className="mt-9 w-full max-w-md rounded-sm border border-gold/40 bg-black p-6 shadow-gold-glow">
            <p className="font-display text-lg text-ivory">{t("done.access.title")}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-ivory/75">{t("done.access.body")}</p>
            <div className="mt-5 flex flex-col gap-3">
              {openable.map((p) => (
                <a key={p.slug} href={p.accessUrl} target="_blank" rel="noreferrer noopener" className="btn-gold w-full">
                  {openable.length > 1 ? L(p.title) : t("done.access.cta")}
                  <ExternalLink className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-6 border-t border-gold/20 pt-5 text-start">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-gold">{t("done.steps.title")}</p>
              <ol className="mt-4 space-y-3">
                {(["done.steps.1", "done.steps.2", "done.steps.3", "done.steps.4", "done.steps.5"] as const).map((key, i) => (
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
        )}

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link to="/shop/" className={view.retry ? "btn-gold" : "btn-outline-gold"}>
            {t("done.retry")}
          </Link>
          <Link to="/" className={view.retry ? "btn-outline-gold" : "btn-gold"}>
            {t("done.home")}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CheckoutCompletePage;
