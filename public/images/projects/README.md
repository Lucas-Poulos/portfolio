# Project images

Every project has a folder here named after its slug. To add real photos,
renders, schematics, etc. to a project, **you only ever touch this folder —
no code editing required.**

## Quick start

1. Open the project's folder, e.g. `public/images/projects/dshot-esc-100a/`.
2. Rename `images.json.example` to `images.json`.
3. Drop your image files into that same folder.
4. In `images.json`, make sure each `"file"` matches a filename you actually
   dropped in, and fill in the `"caption"` fields — that text is what shows
   up **underneath** each image on the project page.
5. Save. Restart `npm run dev` (or just re-run `npm run build`) and the
   images appear automatically. Keep `"file"` as a filename only — the site
   prefixes `/portfolio` on a production build, and leaves it off in `npm run dev`.

That's it — no imports, no paths to type into `.ts` files, no JSX.

## The `images.json` format

```json
{
  "hero": {
    "file": "hero.jpg",
    "caption": "Assembled board, top side, before conformal coating."
  },
  "gallery": [
    {
      "file": "pcb-top.jpg",
      "kind": "pcb-render",
      "label": "Top copper render",
      "caption": "Routed 4-layer top copper, before solder mask."
    },
    {
      "file": "bench-test.jpg",
      "kind": "test-setup",
      "caption": "Bring-up on the bench with the protocol analyzer attached."
    }
  ]
}
```

- **`file`** (required) — the image's filename, in the same folder.
- **`caption`** (optional) — shown underneath the image. Leave it out (or
  empty) if you don't want a caption on that image.
- **`label`** (optional) — short internal name used for accessibility text;
  falls back to a title-cased version of the filename if omitted.
- **`kind`** (optional) — one of `pcb-render`, `schematic`, `block-diagram`,
  `oscilloscope`, `vna-plot`, `test-setup`, `cad-render`, `photo`. Only
  affects the label shown on placeholder boxes if the file is ever missing —
  safe to leave out.
- **`aspect`** (optional) — `"16/9"`, `"4/3"`, `"1/1"`, `"3/2"`, or `"21/9"`.
  Defaults to `"4/3"` for gallery images.

**`gallery` has no length limit** — add as many images (each with its own
description) as you want; they render in the order listed. If you only
want to override the hero image and leave the placeholder gallery as-is,
just omit `"gallery"` entirely from `images.json`.

Each project's `images.json.example` is already pre-filled with that
project's real gallery layout (matching what's currently placeholder
content) — renaming it is the fastest way to start replacing images
one at a time.

## Adding images to a brand-new project

If you add a new project via `content/projects/_template.ts` (see the root
`README.md`), create a matching folder here —
`public/images/projects/<your-slug>/` — with your own `images.json` using
the format above. There's no example file to copy from in that case; just
write one following the schema.

## Advanced: setting image paths directly in code

If you'd rather manage a specific image from the `.ts` file instead of
`images.json` (e.g. for one-off cases), you can still set `src` directly on
any image object in `content/projects/<slug>.ts` — see the comments in
`content/projects/_template.ts`. `images.json`, when present, takes
precedence for the hero image and fully replaces the gallery array.
