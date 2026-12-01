/**
 * The product a buyer last opened the checkout for, kept for this tab only.
 * The return page reads `?product=` first; this covers a redirect that comes
 * back without it. Storage can be unavailable (private mode, blocked site
 * data), so every access is guarded and a miss is simply "unknown".
 * آخر منتج فُتح له الدفع في هذه النافذة، احتياطاً إن عاد الرابط بدونه.
 */
const KEY = "edible-codex:last-checkout";

export const rememberCheckout = (slug: string) => {
  try {
    sessionStorage.setItem(KEY, slug);
  } catch {
    /* storage unavailable — the query parameter still carries it */
  }
};

/**
 * The payment Whop confirmed in this tab, so the return page can show the
 * sale even if Whop's own redirect arrives without `status`.
 * رقم الدفعة التي أكّدها Whop في هذه النافذة، لتعرض صفحة الشكر النجاح.
 */
const PAID = "edible-codex:paid";

export const rememberPayment = (paymentId: string) => {
  try {
    sessionStorage.setItem(PAID, paymentId);
  } catch {
    /* storage unavailable — the redirect's own query still carries it */
  }
};

export const paidInThisTab = (): string | null => {
  try {
    return sessionStorage.getItem(PAID);
  } catch {
    return null;
  }
};

export const lastCheckout = (): string | null => {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
};
