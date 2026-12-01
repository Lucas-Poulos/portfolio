import Image from "next/image";
import { publicPath } from "@/lib/basePath";

/**
 * Luca's headshot. The file is a vertical portrait with the face in the
 * upper middle, so object-position pulls that point into the frame.
 * publicPath adds /portfolio on a production build.
 */
export function Portrait({
  className = "",
  priority = false,
  sizes = "(min-width: 1024px) 20rem, 70vw",
}: {
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-surface ${className}`}
    >
      <Image
        src={publicPath("/headshot-640.jpg")}
        alt="Portrait of Lucas Poulos"
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-[center_22%]"
      />
    </div>
  );
}
