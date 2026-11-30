# Luca Poulos — Portfolio

A static, zero-hosting-cost engineering portfolio built with Next.js (App
Router, static export), TypeScript, and Tailwind CSS. No backend, no
database, no paid APIs, no auth, no CMS — everything is pre-rendered at
build time into plain HTML/CSS/JS in `out/`, deployable for free on
Cloudflare Pages.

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
| Production URL (custom domain or `*.pages.dev`) | `content/site.ts` → `site.url` (used for the sitemap and OpenGraph URLs) |
| Resume PDF | Add the file at `public/resume.pdf` (the Resume button already links to `/resume.pdf`) |
| Experience dates | `content/experience.ts` — replace every `[Start Date]` / `[End Date]` |
| Experience bullet points | `content/experience.ts` — the bullets are written as plausible, technical-ownership placeholders; swap in your real accomplishments |
| Education graduation year | `app/about/page.tsx` — replace `[Expected graduation year]` |
| Portrait photo | `public/images/` + swap the two `PlaceholderImage kind="photo"` instances (see above) |
| Favicon | `app/icon.svg` is a minimal placeholder mark; `app/favicon.ico` is the default Next.js icon — replace either/both with your own mark |
| Project photos and open TODOs | Case studies in `content/projects/` are written from the public repos linked on each page. Search those files for `TODO (Luca)` — measured results, a few photos, and a couple of role lines are still open. Candle Maker is the only project whose README contained images |

## Deploying to Cloudflare Pages (via GitHub)

This produces a fully static site with **no server, no database, and no
ongoing hosting cost** beyond an optional custom domain you buy separately.

### 1. Push this repo to GitHub

```bash
git remote add origin git@github.com:<your-username>/<repo-name>.git
git branch -M main
git push -u origin main
```

(A local git repo has already been initialized and committed for you — see
the note in the project handoff. You just need to add a remote and push.)

### 2. Connect the repo in Cloudflare Pages

1. Go to the [Cloudflare dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**.
2. Authorize Cloudflare's GitHub app and select this repository.
3. Configure the build:

   | Setting | Value |
   | --- | --- |
   | Framework preset | `Next.js (Static HTML Export)` (or "None") |
   | Build command | `npm run build` |
   | Build output directory | `out` |
   | Root directory | `/` (or the repo subfolder this project lives in) |

4. Under **Environment variables**, add:

   | Variable | Value |
   | --- | --- |
   | `NODE_VERSION` | `20` |

5. Click **Save and Deploy**. Cloudflare builds the site and gives you a
   `https://<project-name>.pages.dev` URL immediately — this is your free
   production URL.

### 3. Every future push auto-deploys

Once connected, every push to `main` triggers a new Cloudflare Pages build
and deploy automatically (and pushes to other branches get their own
preview URLs). There is nothing else to run — no server to keep alive, no
database to provision.

### 4. (Optional) Custom domain

In the Pages project → **Custom domains**, add a domain you own and follow
Cloudflare's DNS instructions. This is the **only** cost this project ever
introduces, and it's entirely optional — the `*.pages.dev` URL works fine
on its own.

### Notes on the static export

- `next.config.ts` sets `output: "export"` and `trailingSlash: true`, so
  `next build` emits a plain static site into `out/` — every route is a
  real `index.html` file, which is what Cloudflare Pages (and any static
  host) expects.
- `images.unoptimized = true` is set because Next's on-demand image
  optimizer needs a server; this keeps the `next/image` API working (fill,
  sizes, priority) while emitting plain `<img>` tags at build time.
- `app/sitemap.ts` and `app/robots.ts` are generated as static
  `sitemap.xml` / `robots.txt` files at build time — update `site.url` in
  `content/site.ts` once you know your final URL so they (and OpenGraph
  tags) point to the right place.
