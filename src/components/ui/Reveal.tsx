"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Fades and lifts its children in once they scroll into view.
 *
 * Progressive: content is only hidden when <html> has the `js` class (added
 * before paint by ThemeScript), so it stays visible without JavaScript and
 * for crawlers. Styles live in globals.css under [data-reveal].
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
  variant = "fade",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
  /** fade: fade + lift. mask: lines slide up from behind a mask. image: clip unveil + settle. */
  variant?: "fade" | "mask" | "image";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.setAttribute("data-revealed", "");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      data-reveal={variant === "fade" ? "" : variant}
      className={className}
      style={{ "--reveal-delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
