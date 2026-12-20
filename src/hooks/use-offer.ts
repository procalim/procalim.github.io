import { useEffect, useState } from "react";
import { BUNDLE_ENDS, OFFER_ENDS } from "@/data/offer";
import { onSale, type Product } from "@/data/products";

/** setTimeout cannot wait longer than this; a longer wait is taken in steps. */
const MAX_WAIT = 2 ** 31 - 1;
const before = (ends?: string) => (ends ? Date.now() < Date.parse(ends) : true);

/**
 * Whether a deadline is still ahead (always, without one). It re-renders
 * once, at the moment the deadline passes, so a page left open takes the
 * offer down on time without ticking every second.
 * هل الموعد ما زال قادماً؟ يتغيّر مرة واحدة لحظة انتهائه.
 */
export const useOpenUntil = (ends?: string) => {
  const [open, setOpen] = useState(() => before(ends));
  const [step, setStep] = useState(0);
  useEffect(() => {
    setOpen(before(ends));
  }, [ends]);
  useEffect(() => {
    if (!open || !ends) return;
    const timer = setTimeout(
      () => (before(ends) ? setStep((n) => n + 1) : setOpen(false)),
      Math.min(Math.max(Date.parse(ends) - Date.now(), 0) + 50, MAX_WAIT),
    );
    return () => clearTimeout(timer);
  }, [open, step, ends]);
  return open;
};

/** Whether the Falafel VIP launch offer is still on. */
export const useOfferOpen = () => useOpenUntil(OFFER_ENDS);

/** Whether the year-end bundle is still on sale. */
export const useBundleOpen = () => useOpenUntil(BUNDLE_ENDS);

/**
 * The time left until a deadline, refreshed every second, read from the
 * clock each time so a phone waking from sleep shows the right figure.
 * الوقت المتبقي على الموعد، يُحدَّث كل ثانية.
 */
export const useCountdown = (ends: string = OFFER_ENDS) => {
  const until = Date.parse(ends);
  const [left, setLeft] = useState(() => Math.max(until - Date.now(), 0));
  const done = left <= 0;
  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setLeft(Math.max(until - Date.now(), 0)), 1000);
    return () => clearInterval(timer);
  }, [done, until]);
  const total = Math.floor(left / 1000);
  return {
    left,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};

/**
 * The products still on sale, re-checked at the next product's end, so a
 * page left open drops an offer the moment it ends.
 * المنتجات المعروضة الآن، وتُراجع لحظة انتهاء أقرب عرض.
 */
export const useOnSale = (list: Product[]) => {
  const next = list
    .map((product) => product.until)
    .filter((until): until is string => Boolean(until) && before(until))
    .sort()[0];
  useOpenUntil(next);
  return list.filter((product) => onSale(product));
};
