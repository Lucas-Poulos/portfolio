import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Electrical engineering co-op at GreenSight (July 2026–present), project lead in Generate at Northeastern, and member of the Forge Silicon Design Team.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Work and involvement"
        description="Three entries, and only the facts that were supplied: title, place, and dates. Open lines are marked for Luca rather than filled in."
      />
      <Section border={false}>
        <ExperienceTimeline />
      </Section>
    </>
  );
}
