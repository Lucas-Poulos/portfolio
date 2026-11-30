import { publicPath } from "@/lib/basePath";

/**
 * Site-wide constants: identity, nav, and external link placeholders.
 *
 * Replace the placeholder URLs below with your real profiles/resume before
 * deploying. See README.md → "Things to configure before you deploy".
 */

export const site = {
  name: "Luca Poulos",
  role: "Electrical Engineer",
  // Production URL. Used for metadataBase, OpenGraph/canonical URLs,
  // and the generated sitemap. The path matches next.config basePath.
  url: "https://lucas-poulos.github.io/portfolio",
  tagline:
    "Electrical Engineer focused on embedded systems, PCB design, RF, and power electronics.",
  description:
    "Portfolio of Luca Poulos, an Electrical Engineering student focused on embedded systems, PCB design, power electronics, RF design, high-speed digital hardware, and electromechanical systems.",
  location: "Boston, MA",
  email: "poulos.l@northeastern.edu",

  // TODO (Luca): replace the LinkedIn URL and add public/resume.pdf.
  links: {
    github: "https://github.com/Lucas-Poulos",
    linkedin: "https://www.linkedin.com/in/REPLACE_ME",
    // publicPath adds /portfolio on production builds and leaves / in dev.
    resume: publicPath("/resume.pdf"),
  },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
];
