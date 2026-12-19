import { useEffect, useState } from "react";
import { OFFER_ENDS, offerOpen } from "@/data/offer";

const ENDS = Date.parse(OFFER_ENDS);
/** setTimeout cannot wait longer than this; a longer wait is taken in steps. */
const MAX_WAIT = 2 ** 31 - 1;

/**
 * Whether the Falafel VIP offer is still on. It re-renders once, at the
 * moment the offer ends, so a page left open takes the offer down on time
 * without ticking every second.
 * هل العرض ما زال قائماً؟ يتغيّر مرة واحدة لحظة انتهاء العرض.
 */
export const useOfferOpen = () => {
  const [open, setOpen] = useState(offerOpen);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(
      () => (offerOpen() ? setStep((n) => n + 1) : setOpen(false)),
      Math.min(Math.max(ENDS - Date.now(), 0) + 50, MAX_WAIT),
    );
    return () => clearTimeout(timer);
  }, [open, step]);
  return open;
};

/**
 * The time left until the offer ends, refreshed every second, read from the
 * clock each time so a phone waking from sleep shows the right figure.
 * الوقت المتبقي على نهاية العرض، يُحدَّث كل ثانية.
 */
export const useCountdown = () => {
  const [left, setLeft] = useState(() => Math.max(ENDS - Date.now(), 0));
  const done = left <= 0;
  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setLeft(Math.max(ENDS - Date.now(), 0)), 1000);
    return () => clearInterval(timer);
  }, [done]);
  const total = Math.floor(left / 1000);
  return {
    left,
    hours: Math.floor(total / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
};
