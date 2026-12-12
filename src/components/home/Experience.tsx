import { experience } from "@/data/experience";
import { Container, Button, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Experience({ index = "05" }: { index?: string }) {
  return (
    <section aria-labelledby="experience-title" className="bg-surface py-16 sm:py-24 md:py-36">
      <Container>
        <SectionHeading
          id="experience-title"
          index={index}
          label="Experience"
          title={
            <>
              Where I&apos;ve
              <br />
              worked
            </>
          }
          action={<Button href="/resume" variant="outline">View resume</Button>}
        />
        <ol className="mt-16 border-t border-line md:mt-24">
          {experience.map((job) => (
            <li key={job.company} className="border-b border-line">
              <Reveal className="grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-6 md:py-10">
                <p className="text-sm font-semibold tabular-nums uppercase tracking-[0.1em] text-muted md:col-span-3">
                  {job.period}
                </p>
                <h3 className="display text-[clamp(1.75rem,3.6vw,3.25rem)] md:col-span-4">{job.company}</h3>
                <div className="md:col-span-5 md:text-right">
                  <p className="text-lg font-semibold">{job.role}</p>
                  {job.meta && <p className="text-sm text-muted">{job.meta}</p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
