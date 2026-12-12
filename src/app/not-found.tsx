import type { Metadata } from "next";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[85svh] items-center pb-20 pt-32">
      <Container>
        <SectionLabel>Error 404</SectionLabel>
        <h1 className="display mt-8 text-[clamp(7rem,30vw,24rem)] leading-[0.8]">
          4<span className="text-accent-fg">0</span>4
        </h1>
        <div className="mt-10 grid gap-8 md:grid-cols-12 md:items-end">
          <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg md:col-span-6 md:text-xl">
            This page doesn&apos;t exist or has moved. Try the homepage, or have a look at the projects.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-6 md:justify-end">
            <Button href="/">Back to home</Button>
            <Button href="/projects" variant="outline">
              View projects
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
