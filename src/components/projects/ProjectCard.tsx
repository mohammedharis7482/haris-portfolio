import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { kindLabel, type Project } from "@/data/projects";
import { CoverFrame } from "./CoverFrame";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { cover } = project;
  return (
    <Link href={`/projects/${project.slug}`} className="group block" data-cursor="View">
      <CoverFrame
        slug={project.slug}
        cover={cover}
        sizes="(min-width: 768px) 50vw, 100vw"
        className="aspect-[4/3] rounded-[1.75rem]"
      >
        <span className="absolute left-4 top-4 rounded-full bg-bg/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
          {kindLabel[project.kind]}
        </span>
        <span
          className="absolute bottom-4 right-4 grid size-14 translate-y-3 place-items-center rounded-full bg-accent text-accent-ink opacity-0 transition-all duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          aria-hidden
        >
          <ArrowUpRight className="size-6" />
        </span>
      </CoverFrame>
      <div className="mt-5 flex items-start gap-4 border-b border-line pb-5">
        <span className="pt-1 text-sm font-semibold tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>
        <div className="flex-1">
          <h3 className="display text-[clamp(1.75rem,3vw,2.6rem)] transition-colors group-hover:text-accent-fg">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-muted">
            {project.category}
            {project.scope ? ` · ${project.scope}` : ""}
          </p>
        </div>
      </div>
    </Link>
  );
}
