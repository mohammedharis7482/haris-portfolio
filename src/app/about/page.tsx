import Image from "next/image";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/data/site";
import { areasOfWork, education, languages, toolGroups } from "@/data/profile";
import { Container, Button, SectionHeading, SectionLabel } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Marquee } from "@/components/ui/Marquee";
import { Process } from "@/components/home/Process";
import { Experience } from "@/components/home/Experience";
import { ContactCta } from "@/components/home/ContactCta";
import { JsonLd, profilePageSchema } from "@/lib/jsonld";
import portrait from "../../../public/images/profile/haris-cutout.png";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Mohammed Haris is a UI/UX Designer based in Qatar, originally from Kerala, India, designing and building websites, mobile apps and business platforms as a UI/UX Designer and Full-Stack Developer.",
  path: "/about",
});

const facts = [
  { label: "Based in", value: "Qatar" },
  { label: "Originally from", value: "Kerala, India" },
  { label: "Education", value: `${education[0].degree}, ${education[0].institution.split(",")[0]}` },
  { label: "Languages", value: languages.join(" · ") },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePageSchema()} />
      <PageHero
        label="About me"
        title={
          <>
            Clarity &amp;
            <br />
            purpose<span className="text-accent-fg">.</span>
          </>
        }
        aside={
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted">
            {site.location} · {site.origin}
          </p>
        }
      >
        I&apos;m Mohammed Haris, a UI/UX Designer and Full-Stack Developer who enjoys designing and building digital
        products that make complex tasks feel simple.
      </PageHero>

      {/* Story */}
      <section aria-labelledby="story-title" className="py-16 sm:py-24 md:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] bg-[#dedad1] lg:max-w-none">
                <span
                  className="display pointer-events-none absolute inset-x-0 top-4 select-none text-center text-[clamp(6rem,16vw,12rem)] leading-none text-black/[0.06]"
                  aria-hidden
                >
                  Hello
                </span>
                <Image
                  src={portrait}
                  alt="Mohammed Haris, smiling with arms crossed, wearing a black shirt."
                  placeholder="blur"
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 28rem, 100vw"
                  className="absolute inset-x-0 bottom-0 h-[92%] w-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <SectionLabel>My story</SectionLabel>
            <h2 id="story-title" className="sr-only">
              My story
            </h2>
            <Reveal>
              <p className="mt-8 text-[clamp(1.375rem,3vw,2.6rem)] font-medium leading-[1.2] tracking-tight">
                My work spans mobile applications, websites and business platforms, with a focus on{" "}
                <span className="text-muted">
                  usability, visual hierarchy, consistency and thoughtful interaction design.
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="mt-8 max-w-2xl text-base leading-relaxed sm:text-lg text-muted">
                I&apos;m also a full-stack developer, so I don&apos;t stop at static designs. I build the frontend in React
                and Next.js, the backend in Python and Django, and mobile apps with Expo and React Native. Then I take
                the product through Git workflows to deployment, so the design that gets approved is the product that ships.
              </p>
            </Reveal>

            <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
              {facts.map((f, i) => (
                <Reveal key={f.label} delay={i * 0.05} className="bg-bg p-6">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{f.label}</dt>
                  <dd className="mt-2 text-lg font-semibold leading-snug">{f.value}</dd>
                </Reveal>
              ))}
            </dl>

            <Reveal className="mt-12 flex flex-wrap gap-3">
              <Button href="/resume">View resume</Button>
              <Button href={site.cv.href} variant="outline" download>
                Download CV
              </Button>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Areas of work */}
      <section aria-labelledby="areas-title" className="border-y border-line bg-ink py-6 text-bg md:py-8">
        <h2 id="areas-title" className="sr-only">
          Areas of work
        </h2>
        <Marquee
          label="Areas of work"
          items={[...areasOfWork]}
          duration={32}
          itemClassName="display text-[clamp(2.5rem,6vw,5rem)] leading-none"
          className="bg-ink"
        />
      </section>

      <Process index="01" />

      {/* Tools */}
      <section aria-labelledby="tools-title" className="bg-surface py-16 sm:py-24 md:py-36">
        <Container>
          <SectionHeading
            id="tools-title"
            index="02"
            label="Toolkit"
            title={
              <>
                Tools &amp;
                <br />
                technologies
              </>
            }
          />
          <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2 lg:grid-cols-6">
            {toolGroups.map(({ label: group, blurb, items }, i) => (
              <Reveal key={group} delay={(i % 3) * 0.08} className={`rounded-[1.75rem] border border-line bg-bg p-8 md:p-10 ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "md:col-span-2 lg:col-span-3" : ""}`}>
                <h3 className="display text-[clamp(1.875rem,4vw,3.5rem)]">{group}</h3>
                <p className="mt-3 text-muted">{blurb}</p>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {items.map((t) => (
                    <li key={t} className="rounded-full border border-line px-4 py-2 text-sm font-medium">
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <div className="[&>section]:bg-bg">
        <Experience index="03" />
      </div>

      <ContactCta showTools={false} />
    </>
  );
}
