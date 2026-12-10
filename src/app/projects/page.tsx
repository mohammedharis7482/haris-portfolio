import { pageMetadata } from "@/lib/metadata";
import { projects } from "@/data/projects";
import { Container } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectList } from "@/components/projects/ProjectList";
import { ContactCta } from "@/components/home/ContactCta";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Selected work by Mohammed Haris: client and personal UI/UX projects across mobile applications, websites, admin dashboards and SaaS platforms.",
  path: "/projects",
});

export default function ProjectsPage() {
  const client = projects.filter((p) => p.kind === "client").length;
  const personal = projects.length - client;
  return (
    <>
      <PageHero
        label="Projects"
        title={
          <>
            Selected
            <br />
            work<span className="text-accent-fg">.</span>
          </>
        }
        aside={
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
            {String(client).padStart(2, "0")} client · {String(personal).padStart(2, "0")} personal
          </p>
        }
      >
        A collection of digital products, websites and business platforms I&apos;ve designed, built and explored.
      </PageHero>

      <section aria-label="Project list" className="py-14 md:py-20">
        <Container>
          <ProjectList projects={projects} />
        </Container>
      </section>

      <ContactCta showTools={false} />
    </>
  );
}
