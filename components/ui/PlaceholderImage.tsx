import type { GalleryImageKind } from "@/lib/types";
import { GALLERY_KIND_LABELS } from "@/lib/types";

/**
 * Tailwind's static scanner needs literal class names somewhere in the
 * source it reads — this lookup keeps the arbitrary aspect-ratio utilities
 * as real, statically-discoverable classes even though the value is chosen
 * at runtime from content data.
 */
const ASPECT_CLASSES: Record<string, string> = {
  "16/9": "aspect-[16/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-[1/1]",
  "21/9": "aspect-[21/9]",
  "9/16": "aspect-[9/16]",
};

export function PlaceholderImage({
  kind,
  label,
  aspect = "16/9",
  className = "",
}: {
  kind: GalleryImageKind;
  label: string;
  aspect?: string;
  className?: string;
}) {
  const aspectClass = ASPECT_CLASSES[aspect] ?? ASPECT_CLASSES["16/9"];

  return (
    <div
      role="img"
      aria-label={`Placeholder — ${GALLERY_KIND_LABELS[kind]}: ${label}`}
      className={`corner-marks flex ${aspectClass} w-full flex-col items-center justify-center gap-3 border border-dashed border-border-strong bg-surface px-6 text-center ${className}`}
    >
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-2">
        {GALLERY_KIND_LABELS[kind]} — Placeholder
      </span>
      <span className="max-w-xs text-sm font-medium text-muted">{label}</span>
    </div>
  );
}
