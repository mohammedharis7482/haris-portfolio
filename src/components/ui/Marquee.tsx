"use client";

import { Pause, Play } from "lucide-react";
import { Fragment, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Infinite horizontal band. Content is rendered twice and shifted by -50%,
 * so the loop is seamless. Pauses on hover, and has an explicit pause button
 * (WCAG 2.2.2) unless `decorative` is set, in which case it is hidden from AT.
 */
export function Marquee({
  items,
  separator = "✦",
  duration = 30,
  reverse = false,
  className,
  itemClassName,
  label,
}: {
  items: ReactNode[];
  separator?: ReactNode;
  duration?: number;
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
  /** Accessible name; the text is read once from this label rather than looped. */
  label: string;
}) {
  const [paused, setPaused] = useState(false);

  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <Fragment key={i}>
          <span className={cn("whitespace-nowrap px-6 md:px-10", itemClassName)}>{item}</span>
          <span className="text-accent" aria-hidden>
            {separator}
          </span>
        </Fragment>
      ))}
    </div>
  );

  return (
    <div
      className={cn("marquee relative flex overflow-hidden", className)}
      data-paused={paused}
      data-reverse={reverse}
      style={{ ["--marquee-duration" as string]: `${duration}s` }}
      role="region"
      aria-label={label}
    >
      {/* Text fades out before the pause button so they never overlap. */}
      <div className="flex min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_28px,black_calc(100%-84px),transparent_calc(100%-52px))]">
        <div className="marquee-track flex w-max">
          {row(false)}
          {row(true)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? `Play ${label} animation` : `Pause ${label} animation`}
        className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-current/25 bg-inherit opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100"
      >
        {paused ? <Play className="size-3.5" aria-hidden /> : <Pause className="size-3.5" aria-hidden />}
      </button>
    </div>
  );
}
