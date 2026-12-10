import { Plus } from "lucide-react";
import { faq } from "@/data/faq";
import { Container, Button, SectionLabel } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { MaskText } from "@/components/ui/MaskText";

export function Faq() {
  return (
    <section aria-labelledby="faq-title" className="py-16 sm:py-24 md:py-36">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <SectionLabel index="06">FAQ</SectionLabel>
          <h2 id="faq-title" className="display text-section">
            <MaskText>
              <>
                Common
                <br />
                questions
              </>
            </MaskText>
          </h2>
          <p className="max-w-sm text-muted">Something else on your mind? I&apos;m happy to answer it directly.</p>
          <Button href="/contact" variant="outline">
            Ask me anything
          </Button>
        </div>
        <div className="border-t border-line lg:col-span-7">
          {faq.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.05}>
              <details name="faq" className="group border-b border-line" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold md:text-xl [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-accent group-open:text-accent-ink">
                    <Plus className="size-4" aria-hidden />
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pr-14 leading-relaxed text-muted">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
