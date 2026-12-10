import { projects } from "@/data/projects";
import { Container, Button, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/projects/ProjectCard";

const FEATURED = 4;

export function SelectedWork() {
  const featured = projects.slice(0, FEATURED);
  return (
    <section aria-labelledby="work-title" className="py-16 sm:py-24 md:py-36">
      <Container>
        <SectionHeading
          id="work-title"
          index="02"
          label="Selected work"
          title={
            <>
              Featured
              <br />
              projects
            </>
          }
          action={<Button href="/projects">View all projects</Button>}
        />
        <div className="mt-16 grid gap-x-8 gap-y-16 md:mt-24 md:grid-cols-2">
          {featured.map((p, i) => (
            // Offset the right column for a staggered editorial rhythm.
            <Reveal key={p.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-32" : ""}>
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
