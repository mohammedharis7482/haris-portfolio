import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/metadata";
import { site, socials } from "@/data/site";
import { experience } from "@/data/experience";
import { areasOfWork, education, languages, profileSummary, tools } from "@/data/profile";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { PrintButton } from "@/components/ui/PrintButton";

export const metadata = pageMetadata({
  title: "Resume",
  description:
    "Resume of Mohammed Haris, UI/UX Designer & Frontend Developer: professional experience, skills, design tools, development technologies and education.",
  path: "/resume",
});

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="break-inside-avoid border-t border-line pt-6">
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const Pills = ({ items }: { items: readonly string[] }) => (
  <ul className="flex flex-wrap gap-2">
    {items.map((i) => (
      <li key={i} className="rounded-full border border-line px-3.5 py-1.5 text-sm font-medium">
        {i}
      </li>
    ))}
  </ul>
);

export default function ResumePage() {
  return (
    <>
      <PageHero
        label="Resume"
        title={
          <>
            {/* On paper the name matters more than the page title. */}
            <span className="print:hidden">Resume</span>
            <span className="hidden print:inline">{site.name}</span>
            <span className="text-accent-fg">.</span>
          </>
        }
        aside={
          <div className="flex flex-wrap gap-3 print:hidden">
            <Button href={site.cv.href} variant="accent" download>
              Download CV
            </Button>
            <PrintButton />
          </div>
        }
      >
        <span className="font-semibold text-ink">{site.title}</span> · {site.location}
      </PageHero>

      <section aria-label="Resume details" className="py-20 md:py-28 print:py-6">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10 print:block">
          <aside aria-label="Profile and skills" className="space-y-10 lg:col-span-4 print:mb-8">
            <Block title="Contact">
              <ul className="space-y-1.5">
                <li>
                  <a href={`mailto:${site.email}`} className="font-medium hover:text-accent-fg">
                    {site.email}
                  </a>
                </li>
                <li>
                  <a href={site.phoneHref} className="font-medium hover:text-accent-fg">
                    {site.phone}
                  </a>
                </li>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent-fg">
                      {s.label}
                      <span className="hidden print:inline"> — {s.url?.replace(/^https?:\/\/(www\.)?/, "")}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="Skills">
              <Pills items={areasOfWork} />
            </Block>
            <Block title="Design tools">
              <Pills items={tools.design} />
            </Block>
            <Block title="Development">
              <Pills items={tools.development} />
            </Block>
            <Block title="Education">
              {education.map((e) => (
                <div key={e.degree}>
                  <p className="font-semibold">{e.degree}</p>
                  <p className="mt-1 text-muted">{e.institution}</p>
                </div>
              ))}
            </Block>
            <Block title="Languages">
              <ul className="space-y-1.5">
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Block>
          </aside>

          <div className="space-y-20 lg:col-span-8">
            <section aria-labelledby="profile-title">
              <SectionLabel index="01">Profile</SectionLabel>
              <h2 id="profile-title" className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">
                Professional profile
              </h2>
              <p className="mt-8 text-lg leading-relaxed md:text-xl">{profileSummary}</p>
            </section>

            <section aria-labelledby="experience-title">
              <SectionLabel index="02">Experience</SectionLabel>
              <h2 id="experience-title" className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">
                Professional experience
              </h2>
              <ol className="mt-10 border-t border-line">
                {experience.map((job) => (
                  <Reveal as="li" key={job.company} className="break-inside-avoid border-b border-line py-10">
                    <div className="flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between md:gap-6">
                      <h3 className="display text-[clamp(1.9rem,3.2vw,2.75rem)]">{job.company}</h3>
                      <p className="text-sm font-semibold uppercase tracking-[0.1em] text-muted tabular-nums">
                        {job.period}
                      </p>
                    </div>
                    <p className="mt-3 text-lg font-semibold">
                      {job.role}
                      {job.meta && <span className="font-normal text-muted"> · {job.meta}</span>}
                    </p>
                    <ul className="mt-6 space-y-3">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-4 leading-relaxed text-muted">
                          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ))}
              </ol>
            </section>
          </div>
        </Container>
      </section>
    </>
  );
}
