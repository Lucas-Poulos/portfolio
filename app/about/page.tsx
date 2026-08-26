import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/ui/FadeIn";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Luca Poulos is an Electrical Engineering student at Northeastern University focused on embedded hardware, PCB design, RF, power electronics, and electromechanical systems.",
};

const focusAreas = [
  "Embedded Systems",
  "PCB Design",
  "Power Electronics",
  "RF Design",
  "High-Speed Digital Hardware",
  "Firmware / Hardware Integration",
  "Electromechanical Systems",
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="About Me" />

      <Section border={false}>
        <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <FadeIn>
            <p className="text-lg text-foreground/80">
              I&rsquo;m an Electrical Engineering student at Northeastern
              University interested in embedded hardware, PCB design, RF,
              power electronics, and electromechanical systems. I
              particularly enjoy projects where hardware architecture, PCB
              design, firmware, and physical testing intersect.
            </p>
            <p className="mt-5 text-base text-muted">
              My work tends to start at the system level — figuring out how a
              board&rsquo;s interfaces, power budget, and mechanical constraints
              fit together — before moving into schematic capture, layout,
              and finally the bench, where a design either holds up under
              real measurement or it doesn&rsquo;t. I like staying close to
              that full loop rather than handing a design off after
              schematics.
            </p>
            <p className="mt-5 text-base text-muted">
              Based in {site.location}. Reach me at{" "}
              <a href={`mailto:${site.email}`} className="link-underline text-foreground">
                {site.email}
              </a>
              .
            </p>
          </FadeIn>

          <FadeIn delay={100}>
            <PlaceholderImage kind="photo" label="Portrait photo" aspect="4/3" />
          </FadeIn>
        </div>
      </Section>

      <Section>
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Focus Areas
          </p>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-3 border border-border px-4 py-3 text-sm text-foreground"
              >
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-accent" />
                {area}
              </li>
            ))}
          </ul>
        </FadeIn>
      </Section>

      <Section>
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Education
          </p>
          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
            <h3 className="text-lg font-medium text-foreground">
              Northeastern University
            </h3>
            <span className="font-mono text-sm text-muted">[Expected graduation year]</span>
          </div>
          <p className="mt-3 text-base text-muted">
            B.S. in Electrical Engineering.
          </p>
        </FadeIn>
      </Section>
    </>
  );
}
