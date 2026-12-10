import { approach } from "@/data/profile";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Process({ index = "04" }: { index?: string }) {
  return (
    <section aria-labelledby="process-title" className="py-24 md:py-36">
      <Container>
        <SectionHeading
          id="process-title"
          index={index}
          label="Process"
          title={
            <>
              My design
              <br />
              approach
            </>
          }
        />
        <ol className="mt-16 grid gap-4 sm:grid-cols-2 md:mt-24 lg:grid-cols-5">
          {approach.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.07}>
              <div className="group flex h-full flex-col justify-between gap-16 rounded-[1.75rem] border border-line p-6 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-accent-ink">
                <span className="display text-6xl text-accent-fg transition-colors duration-500 group-hover:text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted transition-colors duration-500 group-hover:text-accent-ink/75">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
