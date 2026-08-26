import Link from "next/link";
import { site, primaryNav } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-sm text-foreground">
            Luca Poulos<span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-xs text-sm text-muted">{site.tagline}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
          {primaryNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground">
              {item.label}
            </Link>
          ))}
          <a href={site.links.resume} target="_blank" rel="noreferrer noopener" className="hover:text-foreground">
            Resume
          </a>
        </nav>

        <div className="flex items-center gap-5 text-muted">
          <a href={site.links.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub" className="hover:text-foreground">
            <GitHubIcon />
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn" className="hover:text-foreground">
            <LinkedInIcon />
          </a>
        </div>
      </Container>
      <Container className="flex flex-col gap-1 border-t border-border py-6 text-xs text-muted-2 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} {site.name}. Built with Next.js.</span>
        <span className="font-mono">{site.location}</span>
      </Container>
    </footer>
  );
}
