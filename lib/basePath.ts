/**
 * Subpath for the GitHub Pages project site
 * (https://lucas-poulos.github.io/portfolio/).
 *
 * `next dev` leaves this empty so the app stays at `/`.
 * Production builds (`next build` sets NODE_ENV=production) default to
 * `/portfolio`. Set NEXT_PUBLIC_BASE_PATH to override — empty string
 * builds a site that is served from the domain root.
 */
const fromEnv = process.env.NEXT_PUBLIC_BASE_PATH;

export const basePath = (
  fromEnv !== undefined
    ? fromEnv
    : process.env.NODE_ENV === "production"
      ? "/portfolio"
      : ""
).replace(/\/$/, "");

/** Prefix a root-relative public URL (`/images/...`, `/resume.pdf`). Absolute URLs are unchanged. */
export function publicPath(path: string): string {
  if (!basePath || !path.startsWith("/") || path.startsWith("//")) return path;
  if (path === basePath || path.startsWith(`${basePath}/`)) return path;
  return `${basePath}${path}`;
}
