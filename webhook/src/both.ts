/**
 * One reader, both books · قارئ واحد قيّم الكتابين
 *
 * Someone who rates The Edible Codex and Falafel VIP has both books, so what
 * they said belongs on the page that sells the two together. Their two
 * ratings leave the single books and count there once, as their average, and
 * their written reviews move with them, each marked with the book it is about.
 *
 * The same reader is the same visitor (./ratings), or the same name on two
 * reviews written within two weeks of each other. Nothing is copied: a rating
 * counts in one place only, and one person is one rating.
 *
 * The store (KV) refuses a second write to the same key within a second, so
 * each key here is written once per request.
 * من يقيّم الكتابين ينتقل تقييمه إلى صفحة الكتابين، ويُحسب مرة واحدة.
 */
import { castVote, readTallies, type RatingsEnv, spendVote, standing, voteKeyOf, writeTallies } from "./ratings";
import { approvedKey, MAX_SHOWN, readApproved, type Review } from "./reviews";

export const BOTH = "the-edible-codex-falafel-vip";
const BOOKS = ["the-edible-codex", "falafel-vip"];
const YEAR = 365 * 24 * 60 * 60;
const TWO_WEEKS = 14 * 24 * 60 * 60 * 1000;

/** What one visitor gave each book, kept once their ratings have moved. */
type Pair = Record<string, number>;
const pairKey = (visitor: string) => `ratings:both:${visitor}`;
const average = (pair: Pair) => BOOKS.reduce((sum, book) => sum + pair[book], 0) / BOOKS.length;
const otherOf = (book: string) => BOOKS.find((name) => name !== book)!;

const starsOf = async (env: RatingsEnv, product: string, visitor?: string) => {
  const stars = visitor ? Number((await env.ORDERS.get(await voteKeyOf(`product-${product}`, visitor))) ?? 0) : 0;
  return stars >= 1 && stars <= 5 ? stars : 0;
};

const saveApproved = (env: RatingsEnv, product: string, reviews: Review[]) =>
  env.ORDERS.put(approvedKey(product), JSON.stringify(reviews.slice(0, MAX_SHOWN)));

/**
 * Takes the stars in `counted` off the single books and puts the reader's
 * average on the two-book page, in place of any rating they already have there.
 */
const moveStars = async (env: RatingsEnv, pair: Pair, counted: Pair, visitors: string[]) => {
  const stars = average(pair);
  let earlier = 0;
  for (const visitor of visitors) earlier ||= await starsOf(env, BOTH, visitor);

  const tallies = await readTallies(env);
  for (const [book, given] of Object.entries(counted)) {
    const tally = tallies[`product-${book}`];
    if (!tally || !given) continue;
    tally.count -= 1;
    tally.sum -= given;
    if (tally.count < 1) delete tallies[`product-${book}`];
  }
  const tally = (tallies[`product-${BOTH}`] ??= { count: 0, sum: 0 });
  if (!earlier) tally.count += 1;
  tally.sum += stars - earlier;
  await writeTallies(env, tallies);

  for (const visitor of visitors) {
    await env.ORDERS.put(await voteKeyOf(`product-${BOTH}`, visitor), String(stars), { expirationTtl: YEAR });
    await env.ORDERS.put(pairKey(visitor), JSON.stringify(pair), { expirationTtl: YEAR });
  }
};

/** Records a reader's stars for a product; the second book they rate moves both ratings. */
export const rateProduct = async (env: RatingsEnv, product: string, stars: number, visitor: string) => {
  const vote = (slug: string, value: number) => castVote(env, `product-${slug}`, value, Promise.resolve(visitor));
  if (!BOOKS.includes(product)) return vote(product, stars);

  const moved = { yours: stars, moved: true };
  const pair = await env.ORDERS.get<Pair>(pairKey(visitor), "json");
  if (pair) {
    const now = { ...pair, [product]: stars };
    const result = await vote(BOTH, average(now));
    if ("error" in result) return result;
    await env.ORDERS.put(pairKey(visitor), JSON.stringify(now), { expirationTtl: YEAR });
    return { ...moved, ...(await standing(env, `product-${product}`)) };
  }

  const other = otherOf(product);
  const given = await starsOf(env, other, visitor);
  if (!given) return vote(product, stars);
  if (!(await spendVote(env, visitor))) return { error: "limit", status: 429 };
  await moveStars(env, { [product]: stars, [other]: given }, { [product]: await starsOf(env, product, visitor), [other]: given }, [visitor]);

  // Their reviews already on the single books go along.
  const moving: Review[] = [];
  for (const book of BOOKS) {
    const approved = await readApproved(env, book);
    const theirs = approved.filter((review) => review.visitor === visitor);
    if (!theirs.length) continue;
    moving.push(...theirs.map((review) => ({ ...review, product: BOTH, about: book })));
    await saveApproved(env, book, approved.filter((review) => review.visitor !== visitor));
  }
  if (moving.length) await saveApproved(env, BOTH, [...moving, ...(await readApproved(env, BOTH))]);
  return { ...moved, ...(await standing(env, `product-${product}`)) };
};

/**
 * Publishes an approved review: on its own book's page, or on the two-book
 * page when its reader has rated the other book too. Returns it as published.
 */
export const publishReview = async (env: RatingsEnv, review: Review): Promise<Review> => {
  const place = async (placed: Review, along: Review[] = []) => {
    await saveApproved(env, placed.product, [placed, ...along, ...(await readApproved(env, placed.product))]);
    return placed;
  };
  if (!BOOKS.includes(review.product)) return place(review);
  const there: Review = { ...review, product: BOTH, about: review.product };
  if (review.visitor && (await env.ORDERS.get(pairKey(review.visitor)))) return place(there);

  const nameOf = (r: Review) => r.name.trim().toLowerCase();
  const other = otherOf(review.product);
  const approved = await readApproved(env, other);
  const match = approved.find((r) => nameOf(r) === nameOf(review) && Math.abs(Date.parse(r.date) - Date.parse(review.date)) <= TWO_WEEKS);
  if (!match) return place(review);

  const pair: Pair = {
    [review.product]: (await starsOf(env, review.product, review.visitor)) || review.stars,
    [other]: (await starsOf(env, other, match.visitor)) || match.stars,
  };
  await moveStars(env, pair, pair, [...new Set([review.visitor, match.visitor].filter((visitor) => visitor !== undefined))]);
  await saveApproved(env, other, approved.filter((r) => r.id !== match.id));
  return place(there, [{ ...match, product: BOTH, about: other }]);
};
