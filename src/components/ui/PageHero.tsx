import type { ReactNode } from "react";
import { Container, SectionLabel } from "@/components/ui/primitives";
import { MaskTextOnLoad } from "@/components/ui/MaskText";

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
        <h1 className="display mt-8 text-mega leading-[0.85]">
          <MaskTextOnLoad delay={0.05} stagger={0.1}>
            {title}
          </MaskTextOnLoad>
        </h1>
        {(children || aside) && (
          <div
            className="animate-rise mt-12 grid gap-8 md:mt-16 md:grid-cols-12 md:items-end"
            style={{ animationDelay: "0.16s" }}
          >
            <div className="md:col-span-5">{aside}</div>
            <div className="max-w-xl text-base leading-relaxed text-muted sm:text-lg md:col-span-6 md:col-start-7 md:text-xl">
              {children}
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}
