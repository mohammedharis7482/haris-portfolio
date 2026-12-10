/**
 * Search-engine visibility.
 *
 * HIDE_FROM_SEARCH=true hides the whole site from search (noindex meta tag +
 * X-Robots-Tag header) while keeping it public — used while the new site
 * runs alongside the old one. Crawling stays allowed so search engines can
 * actually read the noindex. Remove the variable when launching for real.
 */
export const siteNoIndex = process.env.HIDE_FROM_SEARCH === "true";

/** Vercel preview/branch deployments are never indexed (blocked in robots.txt). */
export const isPreviewDeployment = !!process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production";
