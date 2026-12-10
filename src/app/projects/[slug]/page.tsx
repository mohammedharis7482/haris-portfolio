import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/CaseStudy";
import { ContactCta } from "@/components/home/ContactCta";
import { pageMetadata } from "@/lib/metadata";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { JsonLd, projectSchemas } from "@/lib/jsonld";

// Unknown slugs return a real 404 (all project pages are prerendered).
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await props.params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: `${project.title}: ${project.description}`,
    path: `/projects/${project.slug}`,
    // Leave images unset so this route's own opengraph-image.tsx is used.
    image: false,
  });
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const project = getProject((await props.params).slug);
  if (!project) notFound();
  const { next } = getAdjacentProjects(project.slug);
  return (
    <>
      <JsonLd data={projectSchemas(project)} />
      <CaseStudy project={project} next={next} />
      <ContactCta showTools={false} />
    </>
  );
}
