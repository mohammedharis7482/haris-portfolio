"use client";

import Image from "next/image";
import Link from "next/link";
import avatar from "../../../public/images/profile/haris-avatar.png";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Magnetic } from "@/components/motion/Magnetic";
import { useEffect, useRef, useState } from "react";
import { site, socials } from "@/data/site";
import { Container, Button } from "@/components/ui/primitives";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/cn";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 40,
    mass: 0.3,
  });

  // Hide while scrolling down (more room to read), reveal on any scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on route change.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock scroll + Escape to close while the menu is open.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const lenis = (
      window as unknown as { __lenis?: { stop(): void; start(): void } }
    ).__lenis;
    lenis?.stop();
    html.style.overflow = "hidden";
    // Move focus into the menu once it has rendered.
    const t = window.setTimeout(
      () => document.querySelector<HTMLElement>("#site-menu a")?.focus(),
      60,
    );
    // Everything outside the header is inert: Tab can't wander into the hidden page.
    const behind = [
      document.getElementById("main"),
      document.querySelector("body > footer"),
      document.querySelector('body > a[href="#main"]'),
    ].filter(Boolean) as HTMLElement[];
    behind.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      lenis?.start();
      html.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        onFocus={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter,translate] duration-500 ease-out-expo",
          scrolled && !open
            ? "border-b border-line bg-bg/80 backdrop-blur-md"
            : "border-b border-transparent",
          hidden && !open && "-translate-y-full",
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-4 md:h-20">
          <Link href="/" className="relative z-10 flex items-center gap-3">
            <span
              className="relative size-11 shrink-0 overflow-hidden rounded-full bg-accent ring-2 ring-bg"
              aria-hidden
            >
              <Image
                src={avatar}
                alt=""
                fill
                sizes="44px"
                priority
                className="object-cover"
              />
            </span>
            {/* Visible from sm up; still the link's accessible name on mobile. */}
            <span className="sr-only text-sm font-semibold uppercase tracking-[0.14em] sm:not-sr-only">
              {site.name}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-1 lg:flex"
          >
            {links.slice(1, 4).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={cn(
                  "link-underline mx-3 py-1 text-sm font-semibold uppercase tracking-[0.1em] transition-colors hover:text-ink",
                  isActive(l.href) ? "text-ink" : "text-muted",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <ThemeToggle />
            <div className="hidden md:block">
              <Magnetic strength={0.22}>
                <Button href="/contact" variant="solid">
                  Let&apos;s talk
                </Button>
              </Magnetic>
            </div>
            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex h-11 items-center gap-3 rounded-full border border-line px-4 text-sm font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-ink hover:text-bg"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span className="relative block h-2.5 w-4" aria-hidden>
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-transform duration-300",
                    open ? "top-1/2 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-px w-full bg-current transition-transform duration-300",
                    open ? "top-1/2 -rotate-45" : "bottom-0",
                  )}
                />
              </span>
            </button>
          </div>
        </Container>

        {/* Reading progress */}
        <motion.div
          aria-hidden
          className={cn(
            "absolute inset-x-0 -bottom-px h-[2px] origin-left bg-accent transition-opacity duration-300",
            scrolled && !open ? "opacity-100" : "opacity-0",
          )}
          style={{ scaleX: progress }}
        />
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-label="Site menu"
            className="fixed inset-0 z-40 overflow-y-auto bg-bg pt-24 md:pt-28"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            data-lenis-prevent
          >
            <Container className="flex min-h-full flex-col justify-between gap-12 pb-10">
              <nav aria-label="Site">
                <ol className="divide-y divide-line border-y border-line">
                  {links.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.6, delay: 0.25 + i * 0.06, ease: [0.16, 1, 0.3, 1] }
                      }
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(l.href) ? "page" : undefined}
                        className="group flex items-baseline gap-5 py-3 md:py-4"
                      >
                        <span className="w-8 text-sm font-semibold tabular-nums text-muted">
                          0{i + 1}
                        </span>
                        <span
                          className={cn(
                            "display text-[clamp(2.625rem,10vw,7.5rem)] transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-3 group-hover:text-accent-fg",
                            isActive(l.href) && "text-accent-fg",
                          )}
                        >
                          {l.label}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ol>
              </nav>
              <div className="flex flex-col gap-6 text-sm md:flex-row md:items-end md:justify-between">
                <div className="space-y-1">
                  <p className="font-semibold uppercase tracking-[0.14em] text-muted">
                    Get in touch
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="block text-lg hover:text-accent-fg"
                  >
                    {site.email}
                  </a>
                  <a
                    href={site.phoneHref}
                    className="block text-lg hover:text-accent-fg"
                  >
                    {site.phone}
                  </a>
                </div>
                <ul className="flex gap-6">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold uppercase tracking-[0.14em] hover:text-accent-fg"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
