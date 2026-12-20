/**
 * Kitchen List sign-ups · الاشتراك في قائمة المطبخ
 *
 * The box in the footer posts here; the Worker (webhook/src/subscribe.ts)
 * checks the address and mails a confirmation link. The address counts only
 * once that link is opened (SubscribeConfirmPage).
 * الخانة في أسفل الصفحة؛ الإيميل لا يُحسب قبل الضغط على رابط التأكيد.
 */
export type SubscribeError = "invalid" | "nomail" | "limit" | "failed";
export type SubscribeResult =
  | { status: "sent" | "already" }
  | { error: "typo"; suggestion: string }
  | { error: SubscribeError };

const KNOWN: SubscribeError[] = ["invalid", "nomail", "limit"];

export const subscribe = async (email: string, lang: "ar" | "en", path: string, keep = false): Promise<SubscribeResult> => {
  try {
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, lang, path, keep }),
    });
    const body = (await response.json().catch(() => ({}))) as { status?: string; error?: string; suggestion?: unknown };
    if (body.status === "sent" || body.status === "already") return { status: body.status };
    if (body.error === "typo" && typeof body.suggestion === "string") return { error: "typo", suggestion: body.suggestion };
    if (KNOWN.includes(body.error as SubscribeError)) return { error: body.error as SubscribeError };
  } catch {
    /* offline, or the Worker is down */
  }
  return { error: "failed" };
};

export type ConfirmResult = { status: "confirmed"; email: string } | { error: "expired" | "failed" };

export const confirmSubscription = async (token: string): Promise<ConfirmResult> => {
  if (!/^[0-9a-f]{48}$/.test(token)) return { error: "expired" };
  try {
    const response = await fetch("/api/subscribe/confirm", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const body = (await response.json().catch(() => ({}))) as { status?: string; email?: unknown; error?: string };
    if (body.status === "confirmed" && typeof body.email === "string") return { status: "confirmed", email: body.email };
    if (body.error === "expired" || body.error === "invalid") return { error: "expired" };
  } catch {
    /* offline, or the Worker is down */
  }
  return { error: "failed" };
};
