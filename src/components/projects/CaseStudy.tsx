import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import type { ReactNode } from "react";
import { kindLabel, type Project, type ProjectImage } from "@/data/projects";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectFigure } from "./ProjectFigure";
import { imageSizes } from "@/data/image-sizes";
import { cn } from "@/lib/cn";

/**
 * "Information required" markers are an authoring aid: shown in development,
 * hidden in production so visitors only see real content. Set
 * NEXT_PUBLIC_SHOW_CONTENT_GAPS=true to show them in a production build.
 */
const showGaps = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_CONTENT_GAPS === "true";

const Paragraphs = ({ items }: { items: readonly string[] }) => (
  <div className="space-y-6 text-lg leading-relaxed md:text-xl">
    {items.map((t, i) => (
      <p key={t} className={i > 0 ? "text-muted" : undefined}>
        {t}
      </p>
    ))}
  </div>
);

function Gallery({ items }: { items: ProjectImage[] }) {
  const portrait = (img: ProjectImage) => {
    const d = imageSizes[img.src];
    return d ? d.height > d.width : false;
  };
  // Phone screens: show them side by side at natural size instead of framing
  // each one in a wide box.
  if (items.length > 1 && items.every(portrait)) {
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-6">
        {items.map((img, i) => (
          <Reveal key={img.src} delay={(i % 3) * 0.06}>
            <ProjectFigure image={img} natural sizes="(min-width: 1024px) 20vw, (min-width: 640px) 30vw, 50vw" />
          </Reveal>
        ))}
      </div>
    );
  }
  return (
    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
      {items.map((img, i) => {
        const wide = i === 0 && items.length > 1;
        return (
          <Reveal key={img.src} delay={(i % 2) * 0.08} className={cn(wide && "sm:col-span-2")}>
            <ProjectFigure
              image={img}
              sizes={wide ? "(min-width: 1440px) 900px, (min-width: 1024px) 64vw, 100vw" : "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"}
            />
          </Reveal>
        );
      })}
    </div>
  );
}

function Features({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
      {items.map((f, i) => (
        <li key={f.title} className="bg-bg p-6 md:p-8">
          <span className="text-sm font-semibold tabular-nums text-accent-fg">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-3 text-xl font-semibold">{f.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{f.text}</p>
        </li>
      ))}
    </ul>
  );
}

function Gap({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-3 rounded-2xl border border-dashed border-accent/60 p-5 text-sm text-muted">
      <Info className="mt-0.5 size-4 shrink-0 text-accent-fg" aria-hidden />
      <span>
        <strong className="font-semibold text-ink">Information required (dev only):</strong> {children}
      </span>
    </p>
  );
}

type Block = { id: string; title: string; content: ReactNode | null; need?: string; optional?: boolean };

export function CaseStudy({ project, next }: { project: Project; next: Project }) {
  const {
    title, kind, category, scope, description, overview, role, contribution,
    links, deliveryStatus, year, cover, gallery, caseStudy: cs = {},
  } = project;

  // Never repeat the hero image in the gallery.
  const screens = gallery.filter((g) => g.src !== cover?.src);

  const meta = [
    { label: "Project type", value: kindLabel[kind] },
    { label: "Category", value: category },
    ...(scope ? [{ label: "Scope", value: scope }] : []),
    { label: "My role", value: role },
    ...(year ? [{ label: "Year", value: year }] : []),
  ];

  const approach =
    cs.approach || cs.process ? (
      <div className="space-y-10">
        {cs.approach && <Paragraphs items={cs.approach} />}
        {cs.process && (
          <ol className="border-t border-line">
            {cs.process.map((step, i) => (
              <li key={step.title} className="grid gap-2 border-b border-line py-6 sm:grid-cols-[4rem_1fr]">
                <span className="display text-2xl text-accent-fg">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    ) : null;

  const structure =
    cs.flows?.length || cs.wireframes?.length ? (
      <div className="space-y-10">
        {cs.flows?.length ? <Gallery items={cs.flows} /> : null}
        {cs.wireframes?.length ? <Gallery items={cs.wireframes} /> : null}
      </div>
    ) : null;

  const outcome =
    cs.outcome || deliveryStatus || links.length ? (
      <div className="space-y-8">
        {cs.outcome && <Paragraphs items={cs.outcome} />}
        {deliveryStatus && <p className="text-lg leading-relaxed md:text-xl">{deliveryStatus}</p>}
        {!cs.outcome && showGaps && <Gap>Verified outcomes for this project. None are published until confirmed.</Gap>}
        {links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {links.map((l, i) => (
              <Button key={l.href} href={l.href} external variant={i === 0 ? "accent" : "outline"}>
                {l.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    ) : null;

  const blocks: Block[] = [
    {
      id: "overview", title: "Overview",
      content: cs.introduction ? <Paragraphs items={cs.introduction} /> : overview ? <Paragraphs items={[overview]} /> : null,
      need: `A written overview of ${title}.`,
    },
    { id: "features", title: "Key features", content: cs.features ? <Features items={cs.features} /> : null, optional: true },
    {
      id: "context", title: "Context",
      content: cs.context ? <Paragraphs items={cs.context} /> : null,
      need: "Who the project was for and why it existed.",
    },
    {
      id: "role", title: "My role",
      content: (
        <ul className="border-t border-line">
          {contribution.map((c, i) => (
            <li key={c} className="flex gap-5 border-b border-line py-5 text-lg leading-relaxed">
              <span className="pt-1 text-sm font-semibold tabular-nums text-accent-fg">{String(i + 1).padStart(2, "0")}</span>
              {c}
            </li>
          ))}
        </ul>
      ),
    },
    { id: "challenge", title: "The challenge", content: cs.challenge ? <Paragraphs items={cs.challenge} /> : null, need: "The problem or design challenge for this project." },
    { id: "goals", title: "Goals", content: cs.goals ? <Paragraphs items={cs.goals} /> : null, need: "The goals the design set out to meet." },
    { id: "approach", title: "Approach", content: approach, need: "The design approach and the steps from brief to final design." },
    { id: "structure", title: "Flows & wireframes", content: structure, optional: true },
    { id: "visual", title: "Visual design", content: cs.visualDesign ? <Paragraphs items={cs.visualDesign} /> : null, need: "Notes on the visual design decisions." },
    {
      id: "screens", title: "Final screens",
      content: screens.length ? <Gallery items={screens} /> : null,
      need: cover ? "More final interface screens. The cover above is the only image supplied." : "Final interface screens.",
    },
    { id: "status", title: "Outcome & status", content: outcome },
  ];

  const visible = blocks.filter((b) => b.content || (showGaps && !b.optional));

  return (
    <article>
      <header className="pb-12 pt-28 md:pb-16 md:pt-36">
        <Container>
          <div className="animate-rise">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
            >
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden />
              All projects
            </Link>
            <SectionLabel className="mt-10">{kindLabel[kind]}</SectionLabel>
          </div>
          <h1
            className="display animate-rise mt-6 max-w-[14ch] text-[clamp(3rem,9vw,8.5rem)] text-balance"
            style={{ animationDelay: "0.08s" }}
          >
            {title}
          </h1>
          <p
            className="animate-rise mt-8 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
            style={{ animationDelay: "0.16s" }}
          >
            {description}
          </p>

          <dl
            className="animate-rise mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:flex"
            style={{ animationDelay: "0.24s" }}
          >
            {meta.map((m) => (
              <div key={m.label} className="bg-bg p-5 last:odd:col-span-2 md:p-6 lg:flex-1">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{m.label}</dt>
                <dd className="mt-2 font-semibold">{m.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      {cover && (
        <Container className="animate-rise" style={{ animationDelay: "0.3s" }}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-surface sm:aspect-[16/9]">
            <Image
              src={cover.src}
              alt={cover.alt}
              fill
              priority
              sizes="(min-width: 1440px) 1360px, 100vw"
              className="object-cover"
              style={{ objectPosition: cover.focus ?? "center" }}
            />
          </div>
        </Container>
      )}

      <div className="py-16 md:py-24">
        {visible.map((b, i) => (
          <section key={b.id} id={b.id} aria-labelledby={`${b.id}-title`} className="scroll-mt-28">
            <Container className="grid gap-8 border-t border-line py-14 md:py-20 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <SectionLabel index={String(i + 1).padStart(2, "0")} />
                  <h2 id={`${b.id}-title`} className="display mt-5 text-[clamp(2.25rem,4vw,3.75rem)]">
                    {b.title}
                  </h2>
                </div>
              </div>
              <Reveal className="lg:col-span-8">{b.content ?? <Gap>{b.need}</Gap>}</Reveal>
            </Container>
          </section>
        ))}
      </div>

      <NextProject project={next} />
    </article>
  );
}

function NextProject({ project }: { project: Project }) {
  return (
    <nav aria-label="Next project" className="border-t border-line">
      <Link href={`/projects/${project.slug}`} className="group block py-16 md:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Next project</SectionLabel>
            <p className="display mt-6 text-[clamp(3rem,8vw,7.5rem)] transition-colors duration-300 group-hover:text-accent-fg">
              {project.title}
            </p>
            <p className="mt-4 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.12em] text-muted">
              {project.category}
              <span className="grid size-9 place-items-center rounded-full bg-ink text-bg transition-[transform,background-color,color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-accent group-hover:text-accent-ink">
                <ArrowUpRight className="size-4" aria-hidden />
              </span>
            </p>
          </div>
          {project.cover && (
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-surface lg:col-span-5">
              <Image
                src={project.cover.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.05]"
                style={{ objectPosition: project.cover.focus ?? "center" }}
              />
            </div>
          )}
        </Container>
      </Link>
    </nav>
  );
}
