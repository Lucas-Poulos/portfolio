import type { ProjectImage } from "@/lib/types";
import { ProjectFigure } from "@/components/ui/ProjectFigure";

export function ProjectGallery({ items }: { items: ProjectImage[] }) {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {items.map((item, i) => (
        <figure key={i}>
          <ProjectFigure image={item} sizes="(min-width: 640px) 50vw, 100vw" />
          {item.caption && (
            <figcaption className="mt-3 text-sm text-muted">{item.caption}</figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}
