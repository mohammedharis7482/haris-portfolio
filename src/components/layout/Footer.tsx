import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site, socials } from "@/data/site";
import { Container, Button } from "@/components/ui/primitives";
import { Magnetic } from "@/components/motion/Magnetic";

const pages = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="bg-invert-bg text-invert-ink">
      <Container className="pb-8 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] opacity-70">
              <span className="size-2 rounded-full bg-accent" aria-hidden />
              Stay connected
            </p>
            <a
              href={`mailto:${site.email}`}
              className="block break-all text-2xl font-medium underline decoration-current/30 underline-offset-8 transition-colors hover:text-accent-on-invert sm:text-3xl md:text-4xl"
            >
              {site.email}
            </a>
            <p className="max-w-md opacity-70">
              {site.title}. {site.location} · {site.origin}.
            </p>
            <Magnetic>
              <Button href={site.cv.href} variant="accent" download className="hover:bg-invert-ink! hover:text-invert-bg!">
                Download CV
              </Button>
            </Magnetic>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] opacity-60">Pages</p>
              <ul className="space-y-3">
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className="link-underline transition-colors hover:text-accent-on-invert">
                      {p.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] opacity-60">Socials</p>
              <ul className="space-y-3">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="link-underline transition-colors hover:text-accent-on-invert">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] opacity-60">Contact</p>
              <ul className="space-y-3">
                <li>
                  <a href={site.phoneHref} className="link-underline transition-colors hover:text-accent-on-invert">
                    {site.phone}
                  </a>
                </li>
                <li className="opacity-70">Qatar</li>
              </ul>
            </div>
          </nav>
        </div>

        <p
          className="display mt-20 select-none whitespace-nowrap text-center text-[clamp(2.5rem,12.2vw,13.5rem)] leading-[0.8] md:mt-28"
          aria-hidden
        >
          Mohammed Haris
        </p>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-current/15 pt-6 text-sm opacity-80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <a href="#main" className="inline-flex min-h-11 items-center gap-2 font-semibold uppercase tracking-[0.14em] hover:text-accent-on-invert">
            Back to top <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
