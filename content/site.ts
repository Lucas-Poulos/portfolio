/**
 * Site-wide constants: identity, nav, and external link placeholders.
 *
 * Replace the placeholder URLs below with your real profiles/resume before
 * deploying. See README.md → "Things to configure before you deploy".
 */

export const site = {
  name: "Luca Poulos",
  role: "Electrical Engineer",
  // TODO: replace with your production URL (custom domain or the
  // *.pages.dev URL Cloudflare gives you) — used for metadataBase,
  // OpenGraph/canonical URLs, and the generated sitemap.
  url: "https://luca-poulos.pages.dev",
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
    resume: "/resume.pdf",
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
