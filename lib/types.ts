/**
 * Shared content types for the portfolio.
 *
 * Project content lives as plain TypeScript objects in `content/projects/`
 * rather than MDX so that every field is type-checked at build time and new
 * projects can be added by copying `content/projects/_template.ts` without
 * touching any component.
 */

export type TechnicalArea =
  | "pcb"
  | "firmware"
  | "rf"
  | "power"
  | "highSpeed"
  | "mechanical";

export const TECHNICAL_AREA_LABELS: Record<TechnicalArea, string> = {
  pcb: "PCB",
  firmware: "Firmware",
  rf: "RF",
  power: "Power",
  highSpeed: "High Speed",
  mechanical: "Mechanical",
};

/** Fixed display order for the capability matrix columns. */
export const TECHNICAL_AREA_ORDER: TechnicalArea[] = [
  "pcb",
  "firmware",
  "rf",
  "power",
  "highSpeed",
  "mechanical",
];

export type GalleryImageKind =
  | "pcb-render"
  | "schematic"
  | "block-diagram"
  | "oscilloscope"
  | "vna-plot"
  | "test-setup"
  | "cad-render"
  | "photo";

export const GALLERY_KIND_LABELS: Record<GalleryImageKind, string> = {
  "pcb-render": "PCB Render",
  schematic: "Schematic",
  "block-diagram": "Block Diagram",
  oscilloscope: "Oscilloscope Capture",
  "vna-plot": "VNA Plot",
  "test-setup": "Test Setup Photo",
  "cad-render": "CAD Render",
  photo: "Photograph",
};

export interface ProjectImage {
  /** Category of image, used to render a labeled placeholder until a real asset exists. */
  kind: GalleryImageKind;
  /** Short label shown on the placeholder / as the image caption title. */
  label: string;
  /** Optional longer caption shown beneath the image on the project page. */
  caption?: string;
  /**
   * Path to a real image under /public, e.g. "/images/projects/dshot-esc-100a/hero.jpg".
   * Leave undefined to render a labeled placeholder instead.
   */
  src?: string;
  /** Aspect ratio as a Tailwind arbitrary value, e.g. "16/9" or "4/3". Defaults to "16/9". */
  aspect?: string;
}

export interface SpecItem {
  label: string;
  value: string;
}

/** External source for a project, rendered on the case-study page. */
export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectContent {
  overview: string[];
  systemArchitecture: string[];
  myContribution: string[];
  technicalChallenges: string[];
  engineeringDecisions: string[];
  schematicDesign: string[];
  pcbDesign: string[];
  firmwareSoftware: string[];
  bringUpValidation: string[];
  results: string[];
  revision2: string[];
}

export interface Project {
  title: string;
  slug: string;
  /** One-sentence summary used on cards and in <meta description>. */
  description: string;
  /** Design goal, in the project's own terms. Shown above the long sections. */
  goal: string;
  year: string;
  featured: boolean;
  tags: string[];
  role: string;
  tools: string[];
  technicalAreas: TechnicalArea[];
  hero: ProjectImage;
  content: ProjectContent;
  specs: SpecItem[];
  gallery: ProjectImage[];
  /** Public source repositories. Shown under the role line on the case-study page. */
  links?: ProjectLink[];
  /** Files inside those repositories. Paths are verified against the trees. */
  references?: ProjectLink[];
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  /** Display string, e.g. "July 2026 — present". Not parsed. */
  when: string;
  location: string;
  /** Work versus a student team. Shown as a small label, not a ranking. */
  kind: "Work" | "Involvement";
  summary: string;
  highlights: string[];
}
