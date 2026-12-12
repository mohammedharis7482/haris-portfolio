import { ArrowRight } from "lucide-react";
import { tools } from "@/data/profile";
import { Container } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { MaskText } from "@/components/ui/MaskText";

const stages = [
  {
    title: "Design",
    text: "Research, user flows, wireframes and high-fidelity UI, prototyped and tested in Figma.",
    items: tools.design,
  },
  {
    title: "Develop",
    text: "Frontends in React and Next.js, backends in Python and Django, and mobile apps with Expo.",
    items: [...tools.frontend.slice(3), ...tools.backend, ...tools.mobile],
  },
  {
    title: "Deploy",
    text: "Version control with Git, command-line workflows, and releases to the web and to Android.",
    items: tools.workflow,
  },
];

/** "One person, idea to launch": the full-stack pitch as a three-stage band. */
export function IdeaToLaunch() {
  return (
    <section aria-labelledby="launch-title" className="bg-invert-bg py-16 text-invert-ink sm:py-24 md:py-32">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 id="launch-title" className="display text-section">
            <MaskText>
              <>
                From idea
                <br />
                to launch<span className="text-accent-on-invert">.</span>
              </>
            </MaskText>
          </h2>
          <p className="max-w-md text-base leading-relaxed opacity-70 sm:text-lg">
            I don&apos;t hand off and hope. I design the product, build it end to end and ship it, so what gets approved
            is what goes live.
          </p>
        </div>

        <ol className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-3">
          {stages.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={i * 0.1}
              className="relative flex flex-col gap-8 rounded-[1.75rem] border border-current/15 p-7 md:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="display text-5xl text-accent-on-invert sm:text-6xl">{String(i + 1).padStart(2, "0")}</span>
                {i < stages.length - 1 && (
                  <ArrowRight className="hidden size-6 opacity-40 lg:block" aria-hidden />
                )}
              </div>
              <div>
                <h3 className="display text-[clamp(1.875rem,4vw,3.5rem)]">{s.title}</h3>
                <p className="mt-3 leading-relaxed opacity-70">{s.text}</p>
              </div>
              <ul className="mt-auto flex flex-wrap gap-2">
                {s.items.map((t) => (
                  <li key={t} className="rounded-full border border-current/20 px-3.5 py-1.5 text-sm font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
