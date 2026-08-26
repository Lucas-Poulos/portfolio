import Link from "next/link";
import type { Project } from "@/lib/types";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { ProjectFigure } from "@/components/ui/ProjectFigure";
import { Tag } from "@/components/ui/Tag";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border border-border bg-surface transition-colors hover:border-border-strong"
    >
      <div className="overflow-hidden">
        <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {project.hero.src ? (
            <ProjectFigure image={project.hero} sizes="(min-width: 1024px) 50vw, 100vw" />
          ) : (
            <PlaceholderImage
              kind={project.hero.kind}
              label={project.hero.label}
              aspect={project.hero.aspect}
            />
          )}
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-medium text-foreground">{project.title}</h3>
          <span className="mt-1 shrink-0 font-mono text-xs text-muted">{project.year}</span>
        </div>
        <p className="mt-2 text-sm text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
          View project
          <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
