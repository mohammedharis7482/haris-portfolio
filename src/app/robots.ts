import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";
import { isPreviewDeployment, siteNoIndex } from "@/lib/indexing";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeployment) return { rules: { userAgent: "*", disallow: "/" } };
  // While hidden, allow crawling (so the noindex is seen) but don't advertise a sitemap.
  if (siteNoIndex) return { rules: { userAgent: "*", allow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
