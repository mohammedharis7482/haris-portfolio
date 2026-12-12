"use client";

import { RotateCcw } from "lucide-react";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[85svh] items-center pb-20 pt-32">
      <Container>
        <SectionLabel>Error</SectionLabel>
        <h1 className="display mt-8 text-section">
          Something went
          <br />
          wrong<span className="text-accent-fg">.</span>
        </h1>
        <p className="mt-8 max-w-md text-base leading-relaxed sm:text-lg text-muted">
          An unexpected error occurred while loading this page. You can try again or go back to the homepage.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-12 items-center gap-3 rounded-full bg-accent px-6 text-sm font-semibold uppercase tracking-[0.08em] text-accent-ink transition-colors hover:bg-ink hover:text-bg"
          >
            <RotateCcw className="size-4" aria-hidden />
            Try again
          </button>
          <Button href="/" variant="outline">
            Back to home
          </Button>
        </div>
      </Container>
    </section>
  );
}
