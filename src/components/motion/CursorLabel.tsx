"use client";

import { AnimatePresence, motion, useSpring } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * A "View" bubble that follows the mouse over elements marked [data-cursor].
 * Mouse/trackpad only; never shown for touch or reduced motion.
 */
export function CursorLabel() {
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  const x = useSpring(0, { stiffness: 500, damping: 40, mass: 0.5 });
  const y = useSpring(0, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const mq = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const el = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(el ? el.getAttribute("data-cursor") : null);
    };
    const onLeave = () => setLabel(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[70]" style={{ x, y }}>
      <AnimatePresence>
        {label && (
          <motion.div
            key="bubble"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className="-ml-12 -mt-12 grid size-24 place-items-center rounded-full bg-accent text-accent-ink shadow-xl"
          >
            <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em]">
              {label} <ArrowUpRight className="size-3.5" />
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
