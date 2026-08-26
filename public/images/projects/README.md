# Project images

Each project has a folder here named after its slug (matching the file in
`content/projects/`). Drop real images in the matching folder, using
whatever filenames you like, for example:

```
public/images/projects/cm4-carrier-board/hero.jpg
public/images/projects/cm4-carrier-board/pcb-top.jpg
public/images/projects/cm4-carrier-board/schematic-power.png
```

Then point the corresponding `src` field in
`content/projects/<slug>.ts` at the file, using the path starting with `/images/...`:

```ts
hero: {
  kind: "pcb-render",
  label: "CM4 Carrier Board — PCB Render",
  src: "/images/projects/cm4-carrier-board/hero.jpg",
  aspect: "16/9",
},
```

Until `src` is set, that image slot renders a clearly labeled placeholder
box instead — nothing will look broken. See the "Adding a new project /
replacing images" section of the root `README.md` for the full workflow.
