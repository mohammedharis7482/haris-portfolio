"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis smooth scrolling, skipped for visitors who prefer reduced motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085, wheelMultiplier: 1, touchMultiplier: 1.2 });
    return () => lenis.destroy();
  }, []);
  return null;
}
