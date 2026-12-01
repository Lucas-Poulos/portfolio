import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { publicPath } from "@/lib/basePath";

const facts = [
  { label: "Degree", value: "B.S. Electrical Engineering" },
  { label: "School", value: "Northeastern University" },
  { label: "Graduation", value: "May 2027" },
  { label: "GPA", value: "3.3" },
];

export function Hero() {
  return (
    <section className="border-b border-border pt-14 pb-16 sm:pt-20 sm:pb-24">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
              {site.location} — Electrical Engineering
            </p>
            <h1 className="mt-5 text-5xl font-medium tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              {site.name}
            </h1>
            <p className="mt-6 max-w-2xl text-xl text-foreground/85 sm:text-2xl">
              {site.tagline}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              Electrical engineering student at Northeastern University, expected
              graduation May 2027. Electrical engineering co-op at GreenSight in
              Boston since July 2026. The case studies are the public hardware
              repositories.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-px border border-border bg-border sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-surface px-4 py-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/projects">
                View Projects
                <ArrowUpRightIcon />
              </Button>
              <Button href="/experience" variant="secondary">
                Experience
              </Button>
              <Button href={site.links.github} variant="ghost" external>
                GitHub
                <ArrowUpRightIcon />
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <Link href="/projects/candle-maker-pcb" className="group block">
              <div className="relative aspect-square w-full border border-border">
                <Image
                  src={publicPath("/images/projects/candle-maker-pcb/hero.png")}
                  alt="Altium 3D view of Candle Maker S25 Rev 1.0.0, the board render attached to that project's README."
                  fill
                  priority
                  sizes="(min-width: 1024px) 22rem, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 text-sm text-muted">
                <span className="text-foreground group-hover:text-accent">Candle Maker PCB</span>
                {" — "}
                Rev 1.0.0 render from the repository README.
              </p>
            </Link>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
