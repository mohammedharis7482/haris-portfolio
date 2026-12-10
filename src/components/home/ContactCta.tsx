import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allTools } from "@/data/profile";
import { Marquee } from "@/components/ui/Marquee";

const toolList = allTools;

/** Tools strip followed by a large accent call-to-action band. */
export function ContactCta({ showTools = true }: { showTools?: boolean }) {
  return (
    <section aria-labelledby="cta-title">
      {showTools && (
      <div className="border-y border-line bg-bg py-6">
        <Marquee
          label="Tools"
          items={toolList}
          separator="/"
          duration={40}
          reverse
          itemClassName="text-xl font-semibold uppercase tracking-[0.12em] text-muted md:text-2xl"
          className="bg-bg"
        />
      </div>
      )}

      <div className="relative overflow-hidden bg-accent py-14 text-accent-ink md:py-20">
        <h2 id="cta-title" className="sr-only">
          Have a project or opportunity in mind? Let&apos;s talk.
        </h2>
        {/* Full-cover link sits under the marquee's pause button (no nested interactive elements). */}
        <Link href="/contact" className="absolute inset-0 z-[1] focus-visible:outline-accent-ink focus-visible:outline-offset-[-6px]" aria-label="Contact me" />
        <Marquee
          label="Contact call to action"
          items={["Let's work together", "Have a project in mind?"]}
          separator={<ArrowUpRight className="inline size-[0.8em] align-middle" strokeWidth={2.5} />}
          duration={22}
          itemClassName="display text-[clamp(4rem,11vw,10rem)] leading-none"
          className="pointer-events-none bg-accent [&_button]:pointer-events-auto [&_button]:z-[2] [&_button]:border-accent-ink/40 [&_button]:focus-visible:outline-accent-ink"
        />
      </div>
    </section>
  );
}
