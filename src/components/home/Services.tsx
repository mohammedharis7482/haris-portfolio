import { capabilities } from "@/data/capabilities";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

const blurbs: Record<string, string> = {
  "UI/UX Design": "Flows, structure and clear interfaces that are easy to understand and use.",
  "Product Design": "End-to-end design for mobile apps, dashboards and SaaS platforms.",
  "Full-Stack Development": "Frontend and backend: React and Next.js interfaces on Python and Django.",
  "Mobile Apps": "Cross-platform apps with Expo and React Native, shipped as Android builds.",
  "Deployment & Workflow": "Git-based workflows, the command line and releases to production.",
};

export function Services() {
  return (
    <section aria-labelledby="services-title" className="bg-surface py-16 sm:py-24 md:py-36">
      <Container>
        <SectionHeading
          id="services-title"
          index="03"
          label="Capabilities"
          title={
            <>
              How I can
              <br />
              help you
            </>
          }
        />
        <ol className="mt-16 border-t border-line md:mt-24">
          {capabilities.map((c, i) => (
            <li
              key={c.title}
              className="group relative border-b border-line before:absolute before:inset-0 before:origin-left before:scale-x-0 before:rounded-2xl before:bg-bg before:transition-transform before:duration-700 before:ease-out-expo hover:before:scale-x-100"
            >
              <Reveal className="relative grid gap-6 py-10 transition-[padding] duration-700 ease-out-expo md:grid-cols-12 md:items-start md:py-12 md:group-hover:px-6">
                <span className="text-sm font-semibold tabular-nums text-muted md:col-span-1 md:pt-3">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="md:col-span-6">
                  <h3 className="display text-[clamp(1.875rem,4.5vw,4rem)] transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-accent-fg">
                    {c.title}
                  </h3>
                  <p className="mt-3 max-w-md text-muted">{blurbs[c.title]}</p>
                </div>
                <ul className="flex flex-wrap gap-2 md:col-span-5 md:justify-end md:pt-3">
                  {c.items.map((item) => (
                    <li key={item} className="rounded-full border border-line bg-bg px-4 py-2 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
