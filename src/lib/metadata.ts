import type { Metadata } from "next";
import { site } from "@/data/site";

/**
 * Per-page metadata with a unique title, description, canonical URL and
 * matching Open Graph / Twitter tags. (Next replaces, not merges, the
 * `openGraph` object, so each page has to restate its own title/description.)
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const full = `${title} — ${site.name}`;
  // Restated here because a page-level `openGraph` replaces the inherited one,
  // including the file-based image. Resolved against metadataBase.
  const image = {
    url: "/opengraph-image",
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
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: full,
      description,
      images: [image.url],
    },
  };
}
