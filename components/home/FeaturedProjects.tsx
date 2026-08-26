import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function FeaturedProjects() {
  const projects = getFeaturedProjects();

  return (
    <Section id="projects">
      <FadeIn>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            index="01"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Hardware projects spanning embedded systems, RF, power electronics, and high-speed digital design."
          />
          <Link
            href="/projects"
            className="link-underline inline-flex items-center gap-1.5 text-sm font-medium text-foreground"
          >
            View all projects
            <ArrowUpRightIcon />
          </Link>
        </div>
      </FadeIn>

      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={i * 60}>
            <ProjectCard project={project} />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
