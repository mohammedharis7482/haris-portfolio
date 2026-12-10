"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { kindLabel, type Project, type ProjectKind } from "@/data/projects";
import { cn } from "@/lib/cn";

type Filter = "all" | ProjectKind;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "client", label: "Client" },
  { value: "personal", label: "Personal" },
];

/** Filterable list of large numbered project rows. */
export function ProjectList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.kind === filter);
  const count = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.kind === f).length);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={filter === f.value}
              onClick={() => setFilter(f.value)}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold uppercase tracking-[0.1em] transition-colors",
                filter === f.value
                  ? "border-ink bg-ink text-bg"
                  : "border-line text-ink hover:border-ink",
              )}
            >
              {f.label}
              <span className="tabular-nums opacity-60">{String(count(f.value)).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          Showing {shown.length} of {projects.length} projects
        </p>
      </div>

      <ol>
        {shown.map((p) => {
          const n = projects.indexOf(p) + 1;
          return (
            <li key={p.slug} className="border-b border-line">
              <Link
                href={`/projects/${p.slug}`}
                className="group grid gap-8 py-10 md:py-14 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                <div className="flex flex-col gap-5 lg:col-span-5">
                  <div className="flex items-center gap-4">
                    <span className="display text-2xl tabular-nums text-accent-fg">{String(n).padStart(2, "0")}</span>
                    <span className="rounded-full border border-line px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {kindLabel[p.kind]}
                    </span>
                  </div>
                  <h2 className="display text-[clamp(2.5rem,5vw,4.75rem)] transition-colors duration-300 group-hover:text-accent-fg">
                    {p.title}
                  </h2>
                  <p className="text-sm font-semibold uppercase tracking-[0.1em]">
                    {p.category}
                    {p.scope ? <span className="text-muted"> · {p.scope}</span> : null}
                  </p>
                  <p className="max-w-md leading-relaxed text-muted">{p.description}</p>
                  <span className="mt-2 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.1em]">
                    View case study
                    <span className="grid size-9 place-items-center rounded-full bg-ink text-bg transition-[transform,background-color,color] duration-500 ease-out-expo group-hover:rotate-45 group-hover:bg-accent group-hover:text-accent-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </span>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-surface lg:col-span-7">
                  {p.cover && (
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      priority={n <= 2}
                      className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                      style={{ objectPosition: p.cover.focus ?? "center" }}
                    />
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
