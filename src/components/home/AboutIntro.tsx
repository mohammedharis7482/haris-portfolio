import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

/** Facts derived from the data files, so nothing here is invented. */
const stats = [
  { value: String(projects.length).padStart(2, "0"), label: "Selected projects" },
  { value: String(experience.length).padStart(2, "0"), label: "Professional roles" },
  { value: "2025", label: "Designing professionally since" },
];

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="py-24 md:py-36">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <SectionLabel index="01">About</SectionLabel>
        </div>
        <div className="lg:col-span-9">
          <Reveal>
            <h2 id="about-title" className="sr-only">
              About me
            </h2>
            <p className="text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-[1.15] tracking-tight">
              I&apos;m a UI/UX Designer based in Qatar, creating{" "}
              <span className="text-muted">clear, usable and thoughtful</span> digital experiences across websites,
              mobile applications and business platforms.{" "}
              <span className="text-muted">
                With a background in frontend development, I understand how design decisions turn into working
                interfaces.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center gap-6">
              <Button href="/about" variant="outline">
                More about me
              </Button>
              <p className="max-w-sm text-sm text-muted">
                I value usability, visual hierarchy, consistency and attention to detail.
              </p>
            </div>
          </Reveal>

          <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3 md:mt-24">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="bg-bg p-6 md:p-8">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className="display mt-4 text-[clamp(3rem,6vw,5rem)]">{s.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
