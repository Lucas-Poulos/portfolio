import Image from "next/image";
import type { ProjectImage } from "@/lib/types";
import { publicPath } from "@/lib/basePath";
import { PlaceholderImage } from "./PlaceholderImage";

const ASPECT_CLASSES: Record<string, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-[1/1]",
  "21/9": "aspect-[21/9]",
  "9/16": "aspect-[9/16]",
};

/**
 * Renders a project image if `image.src` is set, otherwise a clearly
 * labeled placeholder of the right category (PCB render, schematic, VNA
 * plot, etc). This is the single place that needs to change once real
 * photography/renders exist — set `src` on the project's image data and
 * this component switches over automatically.
 */
export function ProjectFigure({
  image,
  className = "",
  priority = false,
  sizes,
}: {
  image: ProjectImage;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const aspect = image.aspect ?? "16/9";
  const aspectClass = ASPECT_CLASSES[aspect] ?? ASPECT_CLASSES["16/9"];

  if (!image.src) {
    return (
      <PlaceholderImage
        kind={image.kind}
        label={image.label}
        aspect={aspect}
        className={className}
      />
    );
  }

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden border border-border bg-surface ${className}`}
    >
      <Image
        src={publicPath(image.src)}
        alt={image.label}
        fill
        priority={priority}
        sizes={sizes ?? "100vw"}
        className="object-cover"
      />
    </div>
  );
}
