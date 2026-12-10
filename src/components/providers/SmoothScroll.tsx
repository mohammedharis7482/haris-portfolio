"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis smooth scrolling, skipped for visitors who prefer reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    // Signals that React is running (ThemeScript un-hides content if this never happens).
    document.documentElement.dataset.hydrated = "";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.2 });
    // Exposed so the site menu can pause smooth scrolling while open.
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    return () => {
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      lenis.destroy();
    };
  }, []);
  return null;
}
