import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/site-url";

// No lastModified: real modification dates aren't tracked, so none are invented.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/resume", "/projects", "/contact"].map((p) => ({
    url: `${siteUrl}${p}`,
    priority: p === "" ? 1 : 0.8,
  }));
  const caseStudies = projects.map((p) => ({
    url: `${siteUrl}/projects/${p.slug}`,
    priority: 0.7,
  }));
  return [...pages, ...caseStudies];
}
