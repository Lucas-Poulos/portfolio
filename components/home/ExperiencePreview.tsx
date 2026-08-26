import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export function ExperiencePreview() {
  return (
    <Section id="experience">
      <FadeIn>
        <SectionHeading index="03" eyebrow="Experience" title="Where I've Worked" />
      </FadeIn>
      <ExperienceTimeline />
    </Section>
  );
}
