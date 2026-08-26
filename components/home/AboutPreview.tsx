import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function AboutPreview() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <FadeIn>
          <SectionHeading index="04" eyebrow="About" title="About Me" />
          <p className="mt-6 max-w-2xl text-lg text-foreground/80">
            I&rsquo;m an Electrical Engineering student at Northeastern University
            interested in embedded hardware, PCB design, RF, power
            electronics, and electromechanical systems. I particularly enjoy
            projects where hardware architecture, PCB design, firmware, and
            physical testing intersect.
          </p>
          <Link
            href="/about"
            className="link-underline mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
          >
            More about me
            <ArrowUpRightIcon />
          </Link>
        </FadeIn>
        <FadeIn delay={100}>
          <PlaceholderImage kind="photo" label="Portrait photo" aspect="4/3" />
        </FadeIn>
      </div>
    </Section>
  );
}
