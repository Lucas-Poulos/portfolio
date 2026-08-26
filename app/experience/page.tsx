import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ExperienceTimeline } from "@/components/experience/ExperienceTimeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Co-op and project leadership experience in electrical engineering, hardware testing, and product development.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Where I've Worked"
        description="Co-ops and project leadership roles focused on hands-on electrical engineering and technical ownership."
      />
      <Section border={false}>
        <ExperienceTimeline />
      </Section>
    </>
  );
}
