/**
 * Public site URL, used for metadataBase, canonical URLs, the sitemap and
 * Open Graph. No domain is hard-coded.
 *
 *  1. NEXT_PUBLIC_SITE_URL  — set this to the custom domain once it exists
 *                             (include https://, e.g. https://example.com).
 *  2. VERCEL_PROJECT_PRODUCTION_URL — provided automatically by Vercel.
 *  3. http://localhost:3000 — local development.
 */
const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();

export const siteUrl = (
  explicit || (vercel ? `https://${vercel}` : "http://localhost:3000")
).replace(/\/$/, "");
