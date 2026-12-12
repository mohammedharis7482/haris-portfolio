import { approach } from "@/data/profile";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Process({ index = "04" }: { index?: string }) {
  return (
    <section aria-labelledby="process-title" className="py-16 sm:py-24 md:py-36">
      <Container>
        <SectionHeading
          id="process-title"
          index={index}
          label="Process"
          title={
            <>
              How I
              <br />
              work
            </>
          }
        />
        <ol className="mt-10 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 md:mt-24 lg:grid-cols-5">
          {approach.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.07}>
              <div className="group flex h-full flex-row items-start gap-5 rounded-[1.5rem] border border-line p-5 sm:flex-col sm:justify-between sm:gap-16 sm:rounded-[1.75rem] sm:p-6 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-accent-ink">
                <span className="display w-12 shrink-0 text-3xl text-accent-fg sm:w-auto sm:text-6xl transition-colors duration-500 group-hover:text-accent-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-tight sm:text-xl">{step.title}</h3>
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
