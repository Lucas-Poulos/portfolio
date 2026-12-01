import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export function ExperiencePreview() {
  return (
    <Section id="experience">
      <FadeIn>
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Work and involvement"
          description="Co-op, Generate, and Forge. Titles and dates only — the open lines are still blank on purpose."
        />
      </FadeIn>
      <ExperienceTimeline />
    </Section>
  );
}
