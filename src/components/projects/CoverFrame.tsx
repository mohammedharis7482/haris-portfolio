import Image from "next/image";
import { ViewTransition, type ReactNode } from "react";
import type { ProjectImage } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { cn } from "@/lib/cn";

/**
 * A project cover used on cards, the projects list, the case-study header and
 * "Next project". Three layers of motion:
 *  - shared-element morph between pages (same `cover-<slug>` view-transition name)
 *  - clip "unveil" when it scrolls into view
 *  - gentle parallax drift while scrolling (image is overscanned so no gaps show)
 */
export function CoverFrame({
  slug,
  cover,
  sizes,
  className,
  priority,
  alt,
  hoverZoom = true,
  reveal = "scroll",
  children,
}: {
  slug: string;
  cover?: ProjectImage;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Override the image alt (e.g. "" when decorative). */
  alt?: string;
  hoverZoom?: boolean;
  /** scroll: unveil when scrolled into view. load: for first-screen covers, animate in on page load. */
  reveal?: "scroll" | "load";
  children?: ReactNode;
}) {
  const frameClass = cn("relative overflow-hidden bg-surface", className);
  const media = (
    <>
      {cover && (
        <Parallax range={[28, -28]} className="reveal-media absolute inset-x-0 -inset-y-[7%]">
          <Image
            src={cover.src}
            alt={alt ?? cover.alt}
            fill
            priority={priority}
            sizes={sizes}
            className={cn(
              "object-cover",
              hoverZoom && "transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]",
            )}
            style={{ objectPosition: cover.focus ?? "center" }}
          />
        </Parallax>
      )}
      {children}
    </>
  );
  if (reveal === "load") {
    return (
      <ViewTransition name={`cover-${slug}`} share="morph" default="none">
        <div className={cn(frameClass, "animate-rise")} style={{ animationDelay: "0.25s" }}>
          {media}
        </div>
      </ViewTransition>
    );
  }
  return (
    <ViewTransition name={`cover-${slug}`} share="morph" default="none">
      <Reveal variant="image" className={frameClass}>
        {media}
      </Reveal>
    </ViewTransition>
  );
}
