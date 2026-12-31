/**
 * Has a book had a new rating or an approved review since the site was last
 * built? Run every hour by .github/workflows/reviews-to-google.yml, which
 * rebuilds the site only when the answer is yes.
 *
 * The build writes what it saw to /reviews-stamp.json (prerender-routes.mjs);
 * this reads the same figures live from /api/reviews, counted the same way.
 * هل وصل تقييم جديد لأي كتاب منذ آخر بناء؟ إن نعم يُعاد بناء الموقع ليقرأه جوجل.
 */
import fs from "node:fs";

const site = "https://ediblecodex.com";
const get = async (url) => {
  const response = await fetch(url, { headers: { "cache-control": "no-cache" }, signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw Object.assign(new Error(`${url} → ${response.status}`), { status: response.status });
  return response.json();
};

/** The same reading as the build's: a rating only when someone rated, reviews that are complete. */
const stamp = (data) => {
  const rating = data?.rating && Number.isInteger(data.rating.count) && data.rating.count > 0 ? data.rating : null;
  const reviews = Array.isArray(data?.reviews)
    ? data.reviews.filter((r) => typeof r?.name === "string" && typeof r?.text === "string" && r.stars >= 1 && r.stars <= 5)
    : [];
  return { count: rating?.count ?? 0, average: rating?.average ?? 0, reviews: reviews.length };
};

let changed = false;
let built;
try {
  built = await get(`${site}/reviews-stamp.json?t=${Date.now()}`);
} catch (error) {
  if (error.status === 404) {
    // No stamp yet: the site was built before this check existed.
    console.log("no stamp yet — rebuilding once");
    changed = true;
  } else {
    // The site is unreachable for a moment: try again next hour.
    console.log(`site unreachable (${error.message})`);
  }
}

for (const [slug, was] of Object.entries(built ?? {})) {
  let now;
  try {
    now = stamp(await get(`${site}/api/reviews?product=${encodeURIComponent(slug)}`));
  } catch (error) {
    // The Worker is unreachable for a moment: try again next hour.
    console.log(`${slug}: ${error.message}`);
    continue;
  }
  if (JSON.stringify(now) !== JSON.stringify(was)) {
    console.log(`${slug}: ${JSON.stringify(was)} → ${JSON.stringify(now)}`);
    changed = true;
  }
}

/* The Falafel VIP offer has ended, but the pages Google reads still show it:
   rebuild once, so they drop it (src/data/offer.ts). The site itself hides
   the offer in the browser at the very second it ends.
   انتهى عرض فلافل VIP والصفحات المبنية ما زالت تذكره: يُعاد البناء مرة. */
try {
  const offer = await get(`${site}/offer-stamp.json?t=${Date.now()}`);
  if (offer?.shown && Date.now() >= Date.parse(offer.ends)) {
    console.log(`the Falafel VIP offer ended at ${offer.ends}: rebuilding without it`);
    changed = true;
  }
  // The bundle, the same way, when it has an end. عرض الكتابين بنفس الطريقة.
  if (offer?.bundle?.shown && Date.now() >= Date.parse(offer.bundle.ends)) {
    console.log(`the bundle ended at ${offer.bundle.ends}: rebuilding without it`);
    changed = true;
  }
} catch (error) {
  // No stamp (a build from before the offer) or the site is unreachable for a moment.
  if (error.status !== 404) console.log(`offer stamp: ${error.message}`);
}

console.log(changed ? "rebuilding the site" : "no new reviews");
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed}\n`);
