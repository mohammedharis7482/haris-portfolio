/**
 * Structured data (schema.org JSON-LD) so search engines understand who the
 * site is about and what each case study is. Built only from the data files.
 * Validate with https://search.google.com/test/rich-results
 */
import { site, socials } from "@/data/site";
import { experience } from "@/data/experience";
import { areasOfWork, education, tools } from "@/data/profile";
import { kindLabel, type Project } from "@/data/projects";
import { siteUrl } from "@/lib/site-url";

const abs = (path: string) => `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;

export const personId = `${siteUrl}/#person`;
export const websiteId = `${siteUrl}/#website`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    jobTitle: site.title,
    description: site.description,
    url: siteUrl,
    image: abs("/images/profile/haris-cover.jpeg"),
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressCountry: "QA" },
    homeLocation: { "@type": "Place", name: "Qatar" },
    nationality: { "@type": "Country", name: "India" },
    sameAs: socials.map((s) => s.url).filter(Boolean),
    knowsAbout: [...areasOfWork, ...Object.values(tools).flat()],
    knowsLanguage: ["en", "ml"],
    alumniOf: education.map((e) => ({
      "@type": "CollegeOrUniversity",
      name: e.institution.split(",")[0],
    })),
    worksFor: { "@type": "Organization", name: experience[0].company },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: siteUrl,
    name: `${site.name} — Portfolio`,
    description: site.description,
    inLanguage: "en",
    author: { "@id": personId },
    publisher: { "@id": personId },
  };
}

export function profilePageSchema() {
  return {
    "@type": "ProfilePage",
    "@id": `${abs("/about")}#page`,
    url: abs("/about"),
    name: `About ${site.name}`,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
  };
}

export function projectSchemas(project: Project) {
  const url = abs(`/projects/${project.slug}`);
  return [
    {
      "@type": "CreativeWork",
      "@id": `${url}#work`,
      name: project.title,
      headline: project.title,
      description: project.description,
      url,
      genre: project.category,
      keywords: [project.category, project.scope, project.role, kindLabel[project.kind]].filter(Boolean).join(", "),
      ...(project.cover ? { image: abs(project.cover.src) } : {}),
      creator: { "@id": personId },
      author: { "@id": personId },
      isPartOf: { "@id": websiteId },
      ...(project.links[0] ? { sameAs: project.links.map((l) => l.href) } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Projects", item: abs("/projects") },
        { "@type": "ListItem", position: 3, name: project.title, item: url },
      ],
    },
  ];
}

/** Renders one or more schema objects as a single @graph script. */
export function JsonLd({ data }: { data: object | object[] }) {
  const graph = { "@context": "https://schema.org", "@graph": Array.isArray(data) ? data : [data] };
  return (
    <script
      type="application/ld+json"
      // Escape "<" so no string in the data can close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
