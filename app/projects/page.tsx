import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FadeIn } from "@/components/ui/FadeIn";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Hardware engineering projects spanning embedded systems, PCB design, RF, power electronics, and electromechanical systems.",
};

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Hardware Projects"
        description="Case studies covering system architecture, schematic capture, PCB layout, bring-up, and firmware integration."
      />
      <Section border={false}>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 50}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
