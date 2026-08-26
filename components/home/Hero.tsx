import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function Hero() {
  return (
    <section className="border-b border-border pt-14 pb-20 sm:pt-20 sm:pb-28">
      <Container>
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {site.location} — Electrical Engineering
          </p>
          <h1 className="mt-5 text-5xl font-medium tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-foreground/80 sm:text-2xl">
            {site.tagline}
          </p>
          <p className="mt-5 max-w-2xl text-base text-muted">
            I design and build hardware from system architecture through
            schematic capture, PCB layout, bring-up, validation, and firmware
            integration.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/projects">
              View Projects
              <ArrowUpRightIcon />
            </Button>
            <Button href={site.links.resume} variant="secondary" external>
              Resume
            </Button>
            <Button href={site.links.github} variant="ghost" external>
              GitHub
              <ArrowUpRightIcon />
            </Button>
            <Button href={site.links.linkedin} variant="ghost" external>
              LinkedIn
              <ArrowUpRightIcon />
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={120} className="mt-14 sm:mt-20">
          <PlaceholderImage
            kind="pcb-render"
            label="Featured hardware — swap in a large PCB render or hero engineering photograph"
            aspect="21/9"
          />
        </FadeIn>
      </Container>
    </section>
  );
}
