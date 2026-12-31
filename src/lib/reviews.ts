import { useEffect, useState } from "react";
import type { RecipeRating } from "@/lib/ratings";

/**
 * Readers' reviews of a book, from the Cloudflare Worker on the site's own
 * domain (webhook/src/reviews.ts): the star rating, which counts at once, and
 * the written reviews the owner has approved.
 * آراء القرّاء في الكتاب: النجوم فوراً، والآراء المكتوبة بعد موافقة صاحب المتجر.
 */
/** `about`: on the two-book page, the book this review is about. */
export type Review = { name: string; stars: number; text: string; date: string; about?: string };
export type ProductReviews = { rating: RecipeRating | null; reviews: Review[] };

const empty: ProductReviews = { rating: null, reviews: [] };

/**
 * One request per book per visit, shared by every badge and list on the page
 * (the 3D hero, the reviews under it, the buy box, the shop card).
 * طلب واحد لكل كتاب في الزيارة، تتشاركه كل أماكن التقييم في الصفحة.
 */
const requests = new Map<string, Promise<ProductReviews | null>>();
const load = (product: string) => {
  let request = requests.get(product);
  if (!request) {
    request = fetch(`/api/reviews?product=${encodeURIComponent(product)}`)
      .then((response) => (response.ok ? response.json() : null))
      .then((value: ProductReviews | null) => (value && Array.isArray(value.reviews) ? value : null))
      .catch(() => {
        requests.delete(product);
        return null;
      });
    requests.set(product, request);
  }
  return request;
};

export const useProductReviews = (product: string) => {
  const [data, setData] = useState<ProductReviews>(empty);
  useEffect(() => {
    let live = true;
    load(product).then((value) => {
      if (live && value) setData(value);
    });
    return () => {
      live = false;
    };
  }, [product]);
  return [data, setData] as const;
};

export const sendReview = async (product: string, stars: number, name: string, text: string) => {
  const response = await fetch("/api/reviews", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ product, stars, name, text }),
  });
  const body = (await response.json().catch(() => ({}))) as {
    count?: number;
    average?: number;
    pending?: boolean;
    /** They have rated both books, so their rating is on the two-book page now. */
    moved?: boolean;
    already?: boolean;
    error?: string;
  };
  if (!response.ok) throw new Error(body.error ?? `review ${response.status}`);
  // The next page opened in this visit asks again, and shows the new count.
  // Every book does: rating the second one moves both ratings (webhook/src/both.ts).
  requests.clear();
  try {
    localStorage.setItem(`ec-reviewed:${product}`, String(stars));
  } catch {
    /* private mode: the review still counted */
  }
  return body;
};
