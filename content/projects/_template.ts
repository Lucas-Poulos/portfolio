import type { Project } from "@/lib/types";

/**
 * TEMPLATE — copy this file to add a new project.
 *
 * 1. Rename the file and the exported constant to match your project's slug.
 * 2. Fill in every field below, including `links` (delete this comment block when done).
 * 3. Import the new project and add it to the array in `content/projects/index.ts`.
 * 4. Drop real images in `public/images/projects/<slug>/` and point `src`
 *    fields at them, e.g. "/images/projects/<slug>/hero.jpg". Leave `src`
 *    undefined to keep rendering a labeled placeholder.
 *
 * This file is intentionally not imported anywhere, so it will not appear
 * on the site and will not break the build.
 */
export const templateProject: Project = {
  title: "Project Title",
  slug: "project-slug",
  description: "One-sentence description shown on cards and in search results.",
  goal: "The design goal, in one or two sentences, using only what the source says.",
  year: "2025",
  featured: false,
  tags: ["Tag One", "Tag Two", "KiCad"],
  role: "Your role on the project",
  tools: ["KiCad", "Oscilloscope"],
  // Any combination of: "pcb" | "firmware" | "rf" | "power" | "highSpeed" | "mechanical"
  technicalAreas: ["pcb", "firmware"],
  hero: {
    kind: "pcb-render",
    label: "Project Title — PCB Render",
    caption: "Optional one-line caption shown under the hero image.",
    aspect: "16/9",
    // src: "/images/projects/project-slug/hero.jpg",
  },
  content: {
    overview: ["One or two paragraphs framing what the project is and why it exists."],
    systemArchitecture: ["How the system is structured: major blocks and how they connect."],
    myContribution: ["What you specifically owned and did."],
    technicalChallenges: ["The hard parts, and why they were hard."],
    engineeringDecisions: ["Key decisions and the trade-offs behind them."],
    schematicDesign: ["Notes on schematic organization and key circuit choices."],
    pcbDesign: ["Stackup, impedance control, layout decisions."],
    firmwareSoftware: ["What the firmware/software does and how it's structured."],
    bringUpValidation: ["How you brought the board up and validated it."],
    results: ["What worked, measured outcomes."],
    revision2: ["What you'd change in a second revision."],
  },
  specs: [{ label: "Spec label", value: "Spec value" }],
  gallery: [{ kind: "pcb-render", label: "Image label", aspect: "4/3" }],
  links: [{ label: "github.com/you/project", href: "https://github.com/you/project" }],
  references: [{ label: "README", href: "https://github.com/you/project/blob/main/README.md" }],
};
