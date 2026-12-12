import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import { experience } from "@/data/experience";
import { Container, Button } from "@/components/ui/primitives";
import { Marquee } from "@/components/ui/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { Magnetic } from "@/components/motion/Magnetic";
import portrait from "../../../public/images/profile/haris-cutout.png";

const roles = ["UI/UX Designer", "Full-Stack Developer", "Mobile Apps", "Design → Develop → Deploy"];

/** Circular rotating badge drawn with an SVG textPath. */
function RoleBadge() {
  const text = "UI/UX Designer • Full-Stack Developer • ";
  return (
    <div className="absolute bottom-28 left-3 size-28 rounded-full bg-bg p-2 shadow-sm sm:-left-6 sm:bottom-auto sm:top-[48%] sm:size-32 md:-left-10 md:size-36" aria-hidden>
      <svg viewBox="0 0 100 100" className="size-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
        <defs>
          <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-ink text-[9.4px] font-semibold uppercase tracking-[0.12em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto grid size-10 place-items-center rounded-full bg-accent text-accent-ink">
        <ArrowDown className="size-4" />
      </span>
    </div>
  );
}

export function Hero() {
  const current = experience[0];
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-32">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 lg:pb-6">
            <div className="animate-rise" style={{ animationDelay: "0s" }}>
              <p className="inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                <span className="sm:hidden">Qatar · Open to work</span>
                <span className="hidden sm:inline">{site.location} · Open to opportunities</span>
              </p>
            </div>

            <h1 id="hero-title" className="display mt-8">
              {/* Each line slides up from behind a mask on load (CSS only). */}
              <span className="mask-line text-[clamp(1.5rem,4vw,3.25rem)] text-muted">
                <span className="mask-in" style={{ animationDelay: "0.05s" }}>
                  Hello, I&apos;m
                </span>
              </span>
              <span className="mask-line text-hero">
                <span className="mask-in" style={{ animationDelay: "0.15s" }}>
                  Mohammed
                </span>
              </span>
              <span className="mask-line text-hero">
                <span className="mask-in" style={{ animationDelay: "0.25s" }}>
                  Haris<span className="text-accent-fg">.</span>
                </span>
              </span>
            </h1>

            <div className="animate-rise" style={{ animationDelay: "0.32s" }}>
              <p className="mt-8 max-w-xl text-lg font-medium leading-snug sm:text-xl md:text-2xl">{site.hero}</p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted md:text-lg">{site.intro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Magnetic>
                  <Button href="/projects" variant="accent">
                    Explore my work
                  </Button>
                </Magnetic>
                <Magnetic>
                  <Button href="/contact" variant="outline">
                    Get in touch
                  </Button>
                </Magnetic>
              </div>
            </div>
          </div>

          <div className="animate-rise lg:col-span-5" style={{ animationDelay: "0.2s" }}>
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="@container relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-accent">
                {/* Name behind the cutout, sized to the panel's own width (container units). */}
                <Parallax mode="page" range={[0, 110]} className="absolute inset-x-0 top-[5%]">
                  <span
                    className="display pointer-events-none block select-none text-center text-[37cqw] leading-[0.8] text-accent-ink/15"
                    aria-hidden
                  >
                    Haris
                  </span>
                </Parallax>
                <Parallax mode="page" range={[0, 46]} className="absolute inset-x-0 bottom-0 h-[94%]">
                <Image
                  src={portrait}
                  alt="Mohammed Haris, smiling with arms crossed, wearing a black shirt."
                  priority
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 28rem, 100vw"
                  className="h-full w-full object-contain object-bottom"
                />
                </Parallax>
              </div>
              <RoleBadge />
              <div className="absolute -bottom-5 right-4 rounded-2xl border border-line bg-bg px-5 py-4 shadow-sm md:right-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Currently</p>
                <p className="mt-1 font-semibold">{current.company}</p>
                <p className="text-sm text-muted">{current.role}</p>
                {current.meta && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                    <span className="size-1.5 rounded-full bg-emerald-500" aria-hidden />
                    {current.meta}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="mt-20 border-y border-line bg-bg py-5 md:mt-28 md:py-7">
        <Marquee
          label="Roles"
          items={roles}
          duration={28}
          itemClassName="display text-[clamp(2.5rem,6vw,5rem)] leading-none"
          className="bg-bg"
        />
      </div>
    </section>
  );
}
