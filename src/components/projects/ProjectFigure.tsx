import Image from "next/image";
import { Maximize2 } from "lucide-react";
import type { ProjectImage } from "@/data/projects";
import { imageSizes } from "@/data/image-sizes";
import { cn } from "@/lib/cn";

/**
 * A project screen at its natural proportions (no cropping of UI).
 * Portrait screens (e.g. mobile) sit centred in a landscape frame so the
 * grid stays even. Clicking opens the full-resolution file.
 */
export function ProjectFigure({
  image,
  sizes,
  priority,
  className,
  frame = true,
  natural = false,
}: {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Surface-coloured frame behind the image. */
  frame?: boolean;
  /** Always render at natural proportions (no landscape frame for portrait images). */
  natural?: boolean;
}) {
  const dims = imageSizes[image.src] ?? (image.width && image.height ? { width: image.width, height: image.height } : null);
  const portrait = !natural && (dims ? dims.height > dims.width : false);

  return (
    <figure className={className}>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "group relative block overflow-hidden rounded-[1.5rem] border border-line",
          frame && "bg-surface",
          portrait && "aspect-[16/10] p-6",
        )}
        aria-label={`Open full-size image: ${image.caption ?? image.alt}`}
      >
        {dims && !portrait ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={dims.width}
            height={dims.height}
            sizes={sizes}
            priority={priority}
            className="h-auto w-full"
          />
        ) : (
          <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-contain p-6" />
        )}
        <span
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-bg/90 text-ink opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden
        >
          <Maximize2 className="size-4" />
        </span>
      </a>
      {image.caption && (
        <figcaption className="mt-3 text-sm font-semibold uppercase tracking-[0.1em] text-muted">{image.caption}</figcaption>
      )}
    </figure>
  );
}
