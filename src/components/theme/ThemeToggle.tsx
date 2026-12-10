"use client";

import { Moon, Sun } from "lucide-react";
import { THEME_KEY } from "./ThemeScript";

/** Flips data-theme on <html>. The icon is CSS-driven so it never mismatches on hydration. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className={`grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-ink hover:text-bg ${className}`}
    >
      <Moon className="size-[18px] dark:hidden" aria-hidden />
      <Sun className="hidden size-[18px] dark:block" aria-hidden />
    </button>
  );
}
