"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-12 items-center gap-3 rounded-full border border-ink/80 px-6 text-sm font-semibold uppercase tracking-[0.08em] transition-colors hover:bg-ink hover:text-bg"
    >
      <Printer className="size-4" aria-hidden />
      Print
    </button>
  );
}
