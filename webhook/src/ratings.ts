/**
 * Recipe star ratings · تقييمات الوصفات بالنجوم
 *
 * Served on the site's own domain (ediblecodex.com/api/ratings) through a
 * Worker route, so the pages call it without CORS and without knowing the
 * Worker's own address.
 *
 *   GET  /api/ratings   → { "<slug>": { "count": 3, "average": 4.7 }, … }
 *   POST /api/ratings   { "recipe": "<slug>", "stars": 1–5 }
 *
 * One vote per visitor per recipe: a visitor who rates again replaces their
 * earlier stars instead of adding a second vote. A visitor is the SHA-256 of
 * their IP address with the recipe, so no address is stored. Every number
 * here comes from someone pressing a star on the site — nothing is seeded.
 * كل تقييم من زائر حقيقي ضغط نجمة، وصوت واحد لكل زائر لكل وصفة.
 */

type Tally = { count: number; sum: number };
type Tallies = Record<string, Tally>;

export interface RatingsEnv {
  ORDERS: KVNamespace;
}

const SITE_ORIGIN = "https://ediblecodex.com";
const TALLIES = "ratings:tallies";
export const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+){0,9}$/;
/** More slugs than the site will ever have; junk cannot grow the store past it. */
const MAX_RECIPES = 300;
/** Votes one visitor can cast in a day, across all recipes. */
const DAILY_LIMIT = 30;
const YEAR = 365 * 24 * 60 * 60;

export const json = (body: unknown, status = 200, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store", ...extra },
  });

export const sha256 = async (text: string) => {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
};

const summary = (tallies: Tallies) =>
  Object.fromEntries(
    Object.entries(tallies)
      .filter(([, t]) => t.count > 0)
      .map(([slug, t]) => [slug, { count: t.count, average: Math.round((t.sum / t.count) * 10) / 10 }]),
  );

export const readTallies = async (env: RatingsEnv) => (await env.ORDERS.get<Tallies>(TALLIES, "json")) ?? {};
export const writeTallies = (env: RatingsEnv, tallies: Tallies) => env.ORDERS.put(TALLIES, JSON.stringify(tallies));

/** Where one visitor's stars for a slug are kept. */
export const voteKeyOf = async (slug: string, visitor: string) => `ratings:vote:${slug}:${await sha256(`${slug}:${visitor}`)}`;

export const handleRatings = async (request: Request, env: RatingsEnv): Promise<Response> => {
  if (request.method === "GET") {
    // A minute of browser and edge caching keeps a busy page to one read.
    return json(summary(await readTallies(env)), 200, { "cache-control": "public, max-age=60" });
  }
  if (request.method !== "POST") return json({ error: "method" }, 405);

  // Only the site's own pages vote. A browser always sends Origin on a POST.
  if (!isSiteOrigin(request)) return json({ error: "origin" }, 403);

  let body: { recipe?: unknown; stars?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "body" }, 400);
  }
  const recipe = typeof body.recipe === "string" ? body.recipe : "";
  const stars = Number(body.stars);
  if (!SLUG.test(recipe) || !Number.isInteger(stars) || stars < 1 || stars > 5) {
    return json({ error: "invalid" }, 400);
  }

  const result = await castVote(env, recipe, stars, visitorOf(request));
  if ("error" in result) return json({ error: result.error }, result.status);
  return json({ recipe, ...result });
};

/** A visitor, as the SHA-256 of their IP address: no address is stored. */
export const visitorOf = (request: Request) =>
  sha256(`edible-codex-ratings:${request.headers.get("cf-connecting-ip") ?? "unknown"}`);

export const isSiteOrigin = (request: Request) => {
  const origin = request.headers.get("origin");
  return origin === SITE_ORIGIN || origin === SITE_ORIGIN.replace("https://", "https://www.");
};

/** Counts one of the visitor's votes for today, or says no once they have used them all. */
export const spendVote = async (env: RatingsEnv, visitor: string) => {
  const dayKey = `ratings:day:${new Date().toISOString().slice(0, 10)}:${visitor}`;
  const usedToday = Number((await env.ORDERS.get(dayKey)) ?? 0);
  if (usedToday >= DAILY_LIMIT) return false;
  await env.ORDERS.put(dayKey, String(usedToday + 1), { expirationTtl: 2 * 24 * 60 * 60 });
  return true;
};

/**
 * Records one visitor's stars for a slug (a recipe, or "product-<slug>" for
 * a book) and returns the new standing. A repeat vote replaces the earlier
 * stars. Shared by the recipe ratings and the product reviews.
 * يسجّل نجوم زائر واحد؛ التصويت المكرر يستبدل السابق.
 */
export const castVote = async (
  env: RatingsEnv,
  slug: string,
  stars: number,
  visitorPromise: Promise<string>,
): Promise<{ yours: number; count: number; average: number } | { error: string; status: number }> => {
  const visitor = await visitorPromise;
  const tallies = await readTallies(env);
  if (!tallies[slug] && Object.keys(tallies).length >= MAX_RECIPES) return { error: "invalid", status: 400 };
  if (!(await spendVote(env, visitor))) return { error: "limit", status: 429 };
  const tally = tallies[slug] ?? { count: 0, sum: 0 };

  const voteKey = await voteKeyOf(slug, visitor);
  const earlier = Number((await env.ORDERS.get(voteKey)) ?? 0);
  if (earlier >= 1 && earlier <= 5) {
    tally.sum += stars - earlier;
  } else {
    tally.count += 1;
    tally.sum += stars;
  }
  tallies[slug] = tally;

  await writeTallies(env, tallies);
  await env.ORDERS.put(voteKey, String(stars), { expirationTtl: YEAR });

  return { yours: stars, ...summary({ [slug]: tally })[slug] };
};

/** One slug's current standing, or null before anyone has rated it. */
export const standing = async (env: RatingsEnv, slug: string) => summary(await readTallies(env))[slug] ?? null;
