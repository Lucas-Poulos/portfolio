"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { site, primaryNav } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { GitHubIcon, LinkedInIcon, MenuIcon, CloseIcon } from "@/components/ui/icons";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu on route change. Adjusting state during render
  // (rather than in an effect) avoids an extra render pass — this is the
  // pattern React recommends for resetting state when a prop changes.
  const [renderedPathname, setRenderedPathname] = useState(pathname);
  if (pathname !== renderedPathname) {
    setRenderedPathname(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-mono text-sm font-medium tracking-tight text-foreground"
          >
            Luca Poulos
            <span className="text-accent">.</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-sm transition-colors ${
                  isActive(item.href) ? "text-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              Resume
            </a>
            <div className="flex items-center gap-4 border-l border-border pl-6 text-muted">
              <a
                href={site.links.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub"
                className="transition-colors hover:text-foreground"
              >
                <GitHubIcon />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="transition-colors hover:text-foreground"
              >
                <LinkedInIcon />
              </a>
            </div>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex items-center justify-center rounded-sm p-2 text-foreground md:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          aria-label="Primary mobile"
          className="border-t border-border bg-background md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-sm px-2 py-3 text-base ${
                  isActive(item.href) ? "text-foreground" : "text-muted"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-sm px-2 py-3 text-base text-muted"
            >
              Resume
            </a>
            <div className="mt-2 flex items-center gap-5 px-2 pt-2 text-muted">
              <a href={site.links.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub">
                <GitHubIcon className="h-5 w-5" />
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn">
                <LinkedInIcon className="h-5 w-5" />
              </a>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
