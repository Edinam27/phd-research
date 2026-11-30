/**
 * The canonical production origin of the site.
 *
 * Single source of truth for the purchased domain. `lib/site` (SEO constants:
 * metadata, sitemap, robots, JSON-LD) and `lib/auth` (OAuth redirects) both
 * fall back to this when `APP_URL` is not configured, so no deployment can
 * ever publish the old `phd-research-pi.vercel.app` host — or localhost — as
 * the canonical origin.
 *
 * Deliberately dependency-free: importing it must never pull in `auth.ts`
 * (which loads the database client) or any other module — SEO constants and
 * OAuth both read it at module load.
 */
export const PRODUCTION_ORIGIN = "https://kadiresearch.com";
