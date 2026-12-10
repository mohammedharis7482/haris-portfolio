import type { ReactNode } from "react";
import { Container, SectionLabel } from "@/components/ui/primitives";

/** Top-of-page header for inner pages: eyebrow, giant title, supporting copy. */
export function PageHero({
  label,
  title,
  children,
  aside,
}: {
  label: string;
  title: ReactNode;
  children?: ReactNode;
  /** Bottom-left slot, e.g. counts or meta. */
  aside?: ReactNode;
}) {
  return (
    <header className="border-b border-line pb-14 pt-32 md:pb-20 md:pt-40">
      <Container>
        <div className="animate-rise">
          <SectionLabel>{label}</SectionLabel>
        </div>
        <h1 className="display animate-rise mt-8 text-mega leading-[0.85]" style={{ animationDelay: "0.08s" }}>
          {title}
        </h1>
        {(children || aside) && (
          <div
            className="animate-rise mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end"
            style={{ animationDelay: "0.16s" }}
          >
            <div className="md:col-span-5">{aside}</div>
            <div className="max-w-xl text-lg leading-relaxed text-muted md:col-span-6 md:col-start-7 md:text-xl">
              {children}
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
