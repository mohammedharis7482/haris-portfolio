import { ArrowUpRight } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { site, socials } from "@/data/site";
import { Container, SectionLabel } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmail } from "@/components/contact/CopyEmail";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Mohammed Haris, UI/UX Designer & Full-Stack Developer based in Qatar, about a project, role or collaboration.",
  path: "/contact",
});

function InfoBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-line py-7">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title={
          <>
            Let&apos;s
            <br />
            talk<span className="text-accent-fg">.</span>
          </>
        }
        aside={
          <p className="inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.14em]">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            Open to opportunities
          </p>
        }
      >
        Have a project, role or idea in mind? I&apos;m open to connecting with design teams, companies and people working
        on thoughtful digital products.
      </PageHero>

      <section aria-labelledby="form-title" className="py-14 sm:py-20 md:py-28">
        <Container className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <aside aria-label="Contact details" className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <InfoBlock label="Email">
                <a href={`mailto:${site.email}`} className="block break-all text-lg font-semibold sm:text-xl hover:text-accent-fg">
                  {site.email}
                </a>
                <div className="mt-4">
                  <CopyEmail email={site.email} />
                </div>
              </InfoBlock>
              <InfoBlock label="Phone">
                <a href={site.phoneHref} className="text-lg font-semibold sm:text-xl hover:text-accent-fg">
                  {site.phone}
                </a>
              </InfoBlock>
              <InfoBlock label="Location">
                <p className="text-lg font-semibold sm:text-xl">Qatar</p>
                <p className="mt-1 text-muted">{site.origin}</p>
              </InfoBlock>
              <InfoBlock label="Elsewhere">
                <ul className="space-y-2">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-lg font-semibold sm:text-xl hover:text-accent-fg"
                      >
                        {s.label}
                        <ArrowUpRight
                          className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </InfoBlock>
            </div>
          </aside>

          <div className="lg:col-span-7 lg:col-start-6">
            <SectionLabel index="01">Send a message</SectionLabel>
            <h2 id="form-title" className="display mt-5 text-[clamp(2.125rem,5vw,4.5rem)]">
              Start a conversation
            </h2>
            <Reveal className="mt-12">
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
