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
          <SectionHeading index="05" eyebrow="About" title="About" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/85">
            B.S. Electrical Engineering at Northeastern University in Boston.
            Expected graduation May 2027. GPA 3.3. Co-op at GreenSight, project
            lead in Generate, and a member of the Forge Silicon Design Team.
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
          <PlaceholderImage
            kind="photo"
            label="TODO (Luca): a portrait. None is in the repository."
            aspect="4/3"
          />
        </FadeIn>
      </div>
    </Section>
  );
}
