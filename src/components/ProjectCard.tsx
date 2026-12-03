import Link from "next/link";
import { ArrowRight } from "lucide-react";
import IconTile from "@/components/ui/IconTile";
import { TagList } from "@/components/ui/Tag";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";
import { card, cardHover, stretchedLink } from "@/lib/styles";

interface ProjectCardProps {
  project: Project;
  index: number;
  className?: string;
}

export default function ProjectCard({ project, index, className }: ProjectCardProps) {
  return (
    <article className={cn(card, cardHover, "group flex flex-col p-6 sm:p-7", className)}>
      <div className="flex items-start justify-between gap-4">
        <IconTile name={project.icon} />
        <span aria-hidden="true" className="font-mono text-xs text-fg-subtle">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-accent">
        {project.category}
      </p>
      <h3 className="mt-2.5 text-xl font-semibold leading-snug tracking-tight text-fg dark:text-white">
        <Link href={`/projects/${project.slug}/`} className={stretchedLink}>
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-fg-muted">{project.summary}</p>

      <TagList items={project.stack.map((item) => item.name)} className="mt-5" />

      <p
        aria-hidden="true"
        className="mt-auto flex items-center gap-1.5 pt-7 text-sm font-medium text-accent transition-colors group-hover:text-fg dark:text-white"
      >
        Read case study
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </p>
    </article>
  );
}
