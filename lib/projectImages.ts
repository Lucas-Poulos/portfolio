import fs from "node:fs";
import path from "node:path";
import type { GalleryImageKind, Project, ProjectImage } from "./types";

/**
 * Non-developer-friendly image workflow.
 *
 * Instead of requiring every image path to be typed into a .ts file, each
 * project's real images live in one place:
 *
 *   public/images/projects/<slug>/
 *     images.json   <- filenames + labels/captions (plain JSON, no code)
 *     hero.jpg
 *     pcb-top.jpg
 *     ...
 *
 * This file is read at build/dev time (Node-only, never shipped to the
 * browser) and merged over the placeholder image data defined in
 * content/projects/<slug>.ts. If images.json doesn't exist yet, projects
 * render exactly as before (labeled placeholders) — nothing breaks.
 *
 * See public/images/projects/README.md for the end-user instructions.
 */

interface ImageOverrideEntry {
  /** Filename only, relative to the project's image folder, e.g. "hero.jpg". */
  file: string;
  kind?: GalleryImageKind;
  label?: string;
  /** Shown underneath the image on the project page. */
  caption?: string;
  aspect?: string;
}

interface ImagesJson {
  hero?: ImageOverrideEntry;
  gallery?: ImageOverrideEntry[];
}

function projectImagesDir(slug: string): string {
  return path.join(process.cwd(), "public", "images", "projects", slug);
}

function readImagesJson(slug: string): ImagesJson | null {
  const filePath = path.join(projectImagesDir(slug), "images.json");
  if (!fs.existsSync(filePath)) return null;

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8")) as ImagesJson;
  } catch (error) {
    console.warn(
      `[projectImages] Couldn't parse public/images/projects/${slug}/images.json — check it's valid JSON.`,
      error
    );
    return null;
  }
}

/** Turns "02-pcb-top-copper.jpg" into "Pcb Top Copper" as a fallback label. */
function humanizeFilename(file: string): string {
  const withoutExt = file.replace(/\.[^./]+$/, "");
  const withoutOrderPrefix = withoutExt.replace(/^\d+[-_.\s]*/, "");
  const spaced = withoutOrderPrefix.replace(/[-_]+/g, " ").trim();
  if (!spaced) return file;
  return spaced.replace(/\b\w/g, (c) => c.toUpperCase());
}

function resolveHero(slug: string, entry: ImageOverrideEntry, fallback: ProjectImage): ProjectImage {
  return {
    kind: entry.kind ?? fallback.kind,
    label: entry.label ?? fallback.label,
    caption: entry.caption ?? fallback.caption,
    aspect: entry.aspect ?? fallback.aspect,
    src: `/images/projects/${slug}/${entry.file}`,
  };
}

function resolveGalleryItem(slug: string, entry: ImageOverrideEntry): ProjectImage {
  return {
    kind: entry.kind ?? "photo",
    label: entry.label ?? humanizeFilename(entry.file),
    caption: entry.caption,
    aspect: entry.aspect ?? "4/3",
    src: `/images/projects/${slug}/${entry.file}`,
  };
}

/**
 * Returns `project` with its hero/gallery images replaced by whatever is
 * declared in that project's images.json, if one exists. An images.json
 * with a `gallery` array replaces the placeholder gallery entirely (so it
 * can hold as many images as you want — not limited to the placeholder
 * count). Omit `gallery` in images.json to keep the placeholder gallery
 * while still overriding just the hero image.
 */
export function withImageOverrides(project: Project): Project {
  const overrides = readImagesJson(project.slug);
  if (!overrides) return project;

  const hero = overrides.hero
    ? resolveHero(project.slug, overrides.hero, project.hero)
    : project.hero;

  const gallery =
    overrides.gallery && overrides.gallery.length > 0
      ? overrides.gallery.map((entry) => resolveGalleryItem(project.slug, entry))
      : project.gallery;

  return { ...project, hero, gallery };
}
