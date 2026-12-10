import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { MaskText } from "./MaskText";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10", className)} {...props} />;
}

/** Small uppercase eyebrow shown above section headings, e.g. "01 — Selected work". */
export function SectionLabel({ index, children, className }: { index?: string; children?: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted", className)}>
      <span className="size-2 rounded-full bg-accent" aria-hidden />
      {index && <span className="tabular-nums text-ink">{index}</span>}
      {index && children && <span aria-hidden>—</span>}
      {children && <span>{children}</span>}
    </p>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "accent";
  className?: string;
  external?: boolean;
  download?: boolean;
};

const variants = {
  solid: "bg-ink text-bg hover:bg-accent hover:text-accent-ink",
  accent: "bg-accent text-accent-ink hover:bg-ink hover:text-bg",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-bg",
};

/** Pill button with an arrow that nudges on hover. Renders a Next Link for internal paths. */
export function Button({ href, children, variant = "solid", className, external, download }: ButtonProps) {
  const cls = cn(
    "group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-sm font-semibold uppercase tracking-[0.08em] transition-colors duration-300",
    variants[variant],
    className,
  );
  const inner = (
    <>
      <span>{children}</span>
      <span className="grid size-8 place-items-center rounded-full bg-current/10 transition-transform duration-300 ease-out-expo group-hover:rotate-45">
        <ArrowUpRight className="size-4" aria-hidden />
      </span>
    </>
  );
  if (external || download || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={cls}
        download={download || undefined}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Section heading row: label + big display title, optional action on the right. */
export function SectionHeading({
  index,
  label,
  title,
  action,
  id,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="space-y-5">
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 id={id} className="display text-section">
          <MaskText>{title}</MaskText>
        </h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
