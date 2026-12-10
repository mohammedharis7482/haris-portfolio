import type { Metadata } from "next";
import { site } from "@/data/site";

const OG_VERSION = "2026-12-10";

/**
 * Per-page metadata with a unique title, description, canonical URL and
 * matching Open Graph / Twitter tags. (Next replaces, not merges, the
 * `openGraph` object, so each page has to restate its own title/description.)
 */
export function pageMetadata({
  title,
  description,
  path,
  image: useSiteImage = true,
}: {
  title: string;
  description: string;
  path: string;
  /**
   * true (default): restate the site share image — a page-level `openGraph`
   * replaces the inherited one, including the file-based image.
   * false: omit `images` so a route-level opengraph-image file is used
   * (even `images: []` or `undefined` would override that file).
   */
  image?: boolean;
}): Metadata {
  const full = `${title} — ${site.name}`;
  // Restated here because a page-level `openGraph` replaces the inherited one,
  // including the file-based image. Resolved against metadataBase.
  const image = {
    // Bump OG_VERSION when the share image changes, so social caches refetch it.
    url: `/opengraph-image?v=${OG_VERSION}`,
    width: 1200,
    height: 630,
    alt: `${site.name} — ${site.title}`,
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title: full,
      description,
      url: path,
      ...(useSiteImage ? { images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      ...(useSiteImage ? { images: [image.url.replace("/opengraph-image", "/twitter-image")] } : {}),
    },
  };
}
