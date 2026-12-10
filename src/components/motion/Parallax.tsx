"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Moves its content vertically as it scrolls through the viewport.
 * `range` is in px: [start, end] translateY across the element's journey.
 * `whileOnScreen` (default) measures from entering to leaving the viewport;
 * `fromTop` measures from the page top until the element scrolls away (for heroes).
 */
export function Parallax({
  children,
  range = [40, -40],
  mode = "whileOnScreen",
  distance = 800,
  className,
}: {
  children: ReactNode;
  range?: [number, number];
  /** page: maps page scroll 0→`distance` px to `range` (for hero elements). */
  mode?: "whileOnScreen" | "fromTop" | "page";
  distance?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll(
    mode === "page"
      ? {}
      : { target: ref, offset: mode === "fromTop" ? ["start start", "end start"] : ["start end", "end start"] },
  );
  const fromPage = useTransform(scrollY, [0, distance], range);
  const fromElement = useTransform(scrollYProgress, [0, 1], range);
  const y = mode === "page" ? fromPage : fromElement;
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y }}>
      {children}
    </motion.div>
  );
}
