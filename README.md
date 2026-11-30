# Luca Poulos — Portfolio

A static, zero-hosting-cost engineering portfolio built with Next.js (App
Router, static export), TypeScript, and Tailwind CSS. No backend, no
database, no paid APIs, no auth, no CMS — everything is pre-rendered at
build time into plain HTML/CSS/JS in `out/`, deployed for free to
GitHub Pages at https://lucas-poulos.github.io/portfolio/.

## Tech stack

- **Next.js 16** — App Router, `output: "export"` (static site generation)
- **TypeScript** — strict mode
- **Tailwind CSS v4** — design tokens in `app/globals.css`
- **Content as data** — typed TypeScript objects in `content/`, no MDX
  runtime, no CMS
- **next/image** with `unoptimized: true` — works in a static export, no
  image server required

## Directory structure

```
app/                          Routes (App Router)
  layout.tsx                  Root layout, fonts, global <head> metadata
  page.tsx                    Homepage (Hero, Featured Projects, Capability
                               Matrix, Experience preview, About preview)
  sitemap.ts / robots.ts       Generated at build time
  icon.svg                    Favicon / app icon (placeholder mark)
  projects/page.tsx            /projects — full project index
  projects/[slug]/page.tsx     /projects/<slug> — project case-study template
  experience/page.tsx          /experience
  about/page.tsx                /about
  not-found.tsx                 Custom 404

components/
  ui/                          Generic building blocks (Button, Tag, Section,
                               FadeIn, PlaceholderImage, ProjectFigure, Check, …)
  layout/                      Header, Footer
  home/                        Homepage-only sections
  projects/                    ProjectCard, ProjectSection, ProjectSpecs, ProjectGallery
  experience/                  ExperienceTimeline (shared by home + /experience)

content/
  site.ts                      Name, tagline, nav, GitHub/LinkedIn/resume URLs
  experience.ts                 Co-op / leadership entries
  projects/
    index.ts                    Aggregates every project — import new ones here
    _template.ts                 Copy this to add a project
    dshot-esc-100a.ts, …         One file per project

lib/
  types.ts                     Project / ExperienceEntry / image types
  projects.ts                  getAllProjects, getProjectBySlug, etc.

public/
  images/projects/<slug>/      Drop real project images here
```

## Running locally

Requires Node.js **≥ 20.9** (see `.node-version`).

```bash
npm install
npm run dev       # http://localhost:3000
```

Build and export the static site:

```bash
npm run build     # outputs the deployable site to ./out
```

`npm run build` runs the TypeScript check as part of `next build`; there is
also `npm run lint` for ESLint.

## Adding a new project

Content lives entirely in `content/projects/`, so adding a project never
requires touching a component:

1. Copy `content/projects/_template.ts` to `content/projects/<your-slug>.ts`.
2. Rename the exported constant and fill in every field (`title`, `slug`,
   `description`, `tags`, `role`, `tools`, `technicalAreas`, `hero`,
   `content.*`, `specs`, `gallery`). The `technicalAreas` array drives the
   checkmarks in the Technical Project Index / capability matrix on the
   homepage — use any combination of `"pcb" | "firmware" | "rf" | "power" |
   "highSpeed" | "mechanical"`.
3. Import your new project in `content/projects/index.ts` and add it to the
   `allProjects` array (order controls display order; newest first is the
   convention used here).
4. Set `featured: true` if it should appear in the homepage's Featured
   Projects grid.

The new project automatically gets its own page at `/projects/<your-slug>`
(via `generateStaticParams`), shows up on `/projects`, in the capability
matrix, and in the sitemap — no other code changes needed.

5. Create `public/images/projects/<your-slug>/` and add an `images.json`
   there to manage its photos without touching code — see "Replacing
   placeholder images" below.

## Replacing placeholder images

Every image slot (hero images, gallery items, the About photo) renders a
clearly labeled dashed placeholder box until a real file is wired up — the
site never ships a broken `<img>`.

**You do not need to edit any code to add or manage project images.** Each
project has a folder at `public/images/projects/<slug>/` containing an
`images.json.example`. To use it:

1. Rename `images.json.example` to `images.json`.
2. Drop your image files into that same folder.
3. Edit `images.json` — set each `"file"` to match a filename you dropped
   in, and fill in `"caption"` with the description you want shown
   **underneath** that image (this is also how you add more gallery images
   than the placeholder set — the `gallery` array has no length limit).
4. Re-run `npm run dev` / `npm run build`.

```json
{
  "hero": { "file": "hero.jpg", "caption": "Assembled board, top side." },
  "gallery": [
    { "file": "pcb-top.jpg", "kind": "pcb-render", "caption": "Top copper, before solder mask." },
    { "file": "bench-test.jpg", "kind": "test-setup", "caption": "Bring-up on the bench." }
  ]
}
```

Full field reference (all fields except `file` are optional) is in
`public/images/projects/README.md`.

If you'd rather set a path directly in code instead (e.g. for a one-off
image), you still can — set the `src` field on any image object in
`content/projects/<slug>.ts`; see `content/projects/_template.ts` for the
shape. `images.json`, when present, takes precedence for the hero image and
fully replaces the gallery array.

The About-page portrait placeholder lives directly in
`app/about/page.tsx` and `components/home/AboutPreview.tsx` — replace the
`<PlaceholderImage kind="photo" .../>` with a `next/image` `<Image>` once
you have a photo in `public/images/`.

## Things to configure before you deploy

These are intentional placeholders — the site builds and looks correct
without them, but you should fill them in:

| What | Where |
| --- | --- |
| LinkedIn / resume URLs | `content/site.ts` → `site.links` (GitHub is https://github.com/Lucas-Poulos) |
| Production URL | `content/site.ts` → `site.url` is `https://lucas-poulos.github.io/portfolio` (sitemap and OpenGraph). Change it only if the site moves |
| Resume PDF | Add the file at `public/resume.pdf` (the Resume button already links to `/resume.pdf`) |
| Experience dates | `content/experience.ts` — replace every `[Start Date]` / `[End Date]` |
| Experience bullet points | `content/experience.ts` — the bullets are written as plausible, technical-ownership placeholders; swap in your real accomplishments |
| Education graduation year | `app/about/page.tsx` — replace `[Expected graduation year]` |
| Portrait photo | `public/images/` + swap the two `PlaceholderImage kind="photo"` instances (see above) |
| Favicon | `app/icon.svg` is a minimal placeholder mark; `app/favicon.ico` is the default Next.js icon — replace either/both with your own mark |
| Project photos and open TODOs | Case studies in `content/projects/` are written from the public repos linked on each page. Search those files for `TODO (Luca)` — measured results, a few photos, and a couple of role lines are still open. Candle Maker is the only project whose README contained images |

## Deploying to GitHub Pages

The site is a GitHub Pages **project site** for the `portfolio` repo:
https://lucas-poulos.github.io/portfolio/

`.github/workflows/deploy.yml` runs on every push to `main`. It uses Node 20,
`npm ci && npm run build` with `NEXT_PUBLIC_BASE_PATH=/portfolio`, and
publishes `out/` with `actions/configure-pages`, `actions/upload-pages-artifact`,
and `actions/deploy-pages`.

### One-time setup

The workflow asks `actions/configure-pages` to enable Pages (`enablement: true`).
GitHub does not let the default `GITHUB_TOKEN` create a Pages site, so that
step fails until Pages is turned on by hand:

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Re-run the failed workflow (Actions tab), or push any commit to `main`.

After that, every push to `main` deploys on its own. `enablement: true` becomes
a no-op once the site exists.

### Local dev vs the published subpath

`lib/basePath.ts` is what `next.config.ts` reads.

| Command | `basePath` / `assetPrefix` | Where the site lives |
| --- | --- | --- |
| `npm run dev` | unset | `http://localhost:3000/` |
| `npm run build` | `/portfolio` | paths inside `out/` match the Pages URL |

`next/link` picks up `basePath` on its own. Public files do not: `ProjectFigure`
prefixes image `src` values (including paths produced by the `images.json`
workflow), and the Resume link is prefixed in `content/site.ts`. Leave image
paths in content as `/images/...`.

To preview the export the way Pages will serve it, build, then serve `out/`
under a `/portfolio` prefix. To build a copy that is served from `/` instead,
run `NEXT_PUBLIC_BASE_PATH= npm run build`.

### Notes on the static export

- `next.config.ts` sets `output: "export"` and `trailingSlash: true`, so
  `next build` emits a plain static site into `out/` — every route is a
  real `index.html` file.
- `public/.nojekyll` is copied into `out/`. The upload step sets
  `include-hidden-files: true` so that dotfile is in the Pages artifact and
  GitHub does not hide `_next`.
- `images.unoptimized = true` is set because Next's on-demand image
  optimizer needs a server; this keeps the `next/image` API working (fill,
  sizes, priority) while emitting plain `<img>` tags at build time.
- `app/sitemap.ts` and `app/robots.ts` are generated as static
  `sitemap.xml` / `robots.txt` files. Their absolute URLs come from
  `site.url` in `content/site.ts`.
