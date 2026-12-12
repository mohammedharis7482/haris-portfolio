import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** Facts derived from the data files, so nothing here is invented. */
const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Selected projects" },
  { value: String(experience.length).padStart(2, "0"), label: "Professional roles" },
  { value: "2025", label: "Designing & building since" },
];

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="py-16 sm:py-24 md:py-36">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index="01">About</SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <Reveal>
            <h2 id="about-title" className="sr-only">
              About me
            </h2>
            <p className="text-[clamp(1.375rem,3.4vw,3rem)] font-medium leading-[1.15] tracking-tight">
              I&apos;m a UI/UX Designer and Full-Stack Developer based in Qatar. I design{" "}
              <span className="text-muted">clear, usable and thoughtful</span> digital products, then build them, from
              frontend and backend to mobile apps,{" "}
              <span className="text-muted">and take them all the way to launch.</span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Button href="/about" variant="outline">
                More about me
              </Button>
              <p className="max-w-sm text-sm text-muted">
                Design, development and deployment under one roof, so nothing gets lost in handoff.
              </p>
            </div>
          </Reveal>

          <dl className="mt-16 grid grid-cols-3 gap-px overflow-hidden rounded-3xl border border-line bg-line md:mt-24">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="bg-bg p-4 sm:p-6 md:p-8">
                <dt className="text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
                <dd className="display mt-3 text-[clamp(1.875rem,6vw,5rem)] sm:mt-4">{s.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
