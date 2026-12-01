import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProjects, getAllProjectSlugs, getProjectBySlug } from "@/lib/projects";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import { FadeIn } from "@/components/ui/FadeIn";
import { ProjectFigure } from "@/components/ui/ProjectFigure";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { ProjectSpecs } from "@/components/projects/ProjectSpecs";
import { ProjectGallery } from "@/components/projects/ProjectGallery";

// Static export requires every dynamic path to be known at build time.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
    },
    twitter: {
      title: project.title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const previous = allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(currentIndex + 1) % allProjects.length];

  const { content } = project;

  return (
    <article className="border-b border-border pb-24">
      <div className="border-b border-border py-16 sm:py-20">
        <Container>
          <FadeIn>
            <Link href="/projects" className="link-underline text-sm text-muted">
              ← All Projects
            </Link>

            <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">
              Case Study — {project.year}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg text-muted">{project.description}</p>
            <p className="mt-5 max-w-2xl border-l-2 border-foreground pl-4 text-base leading-relaxed text-foreground">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                Design goal
              </span>
              <span className="mt-2 block">{project.goal}</span>
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>

            <p className="mt-6 text-sm text-muted">
              <span className="text-foreground">Role — </span>
              {project.role}
            </p>
            {project.links && project.links.length > 0 && (
              <p className="mt-3 text-sm text-muted">
                <span className="text-foreground">Source — </span>
                {project.links.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 && <span> · </span>}
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline"
                    >
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </FadeIn>
        </Container>
      </div>

      <Container className="pt-12 sm:pt-16">
        <FadeIn>
          <ProjectFigure image={project.hero} priority sizes="100vw" />
          {project.hero.caption && (
            <p className="mt-3 text-sm text-muted">{project.hero.caption}</p>
          )}
        </FadeIn>

        <div className="mt-12 grid gap-10 border-t border-border pt-10 lg:grid-cols-2">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Specifications
            </h2>
            <div className="mt-4">
              <ProjectSpecs specs={project.specs} columns={false} />
            </div>
          </div>
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Files in the repository
            </h2>
            {project.references && project.references.length > 0 ? (
              <ul className="mt-4 divide-y divide-border border-y border-border">
                {project.references.map((ref) => (
                  <li key={ref.href}>
                    <a
                      href={ref.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-baseline justify-between gap-4 py-2.5 text-sm text-foreground hover:text-accent"
                    >
                      <span>{ref.label}</span>
                      <span className="shrink-0 font-mono text-[11px] text-muted">source</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-muted">No file links recorded.</p>
            )}
          </div>
        </div>

        <div>
          <ProjectSection index="01" title="Overview" paragraphs={content.overview} />
          <ProjectSection
            index="02"
            title="System Architecture"
            paragraphs={content.systemArchitecture}
          />
          <ProjectSection
            index="03"
            title="My Contribution"
            paragraphs={content.myContribution}
          />
          <ProjectSection
            index="04"
            title="Technical Challenges"
            paragraphs={content.technicalChallenges}
          />
          <ProjectSection
            index="05"
            title="Engineering Decisions"
            paragraphs={content.engineeringDecisions}
          />
          <ProjectSection
            index="06"
            title="Schematic / Electrical Design"
            paragraphs={content.schematicDesign}
          />
          <ProjectSection index="07" title="PCB Design" paragraphs={content.pcbDesign} />
          <ProjectSection
            index="08"
            title="Firmware / Software"
            paragraphs={content.firmwareSoftware}
          />
          <ProjectSection
            index="09"
            title="Bring-Up & Validation"
            paragraphs={content.bringUpValidation}
          />
          <ProjectSection index="10" title="Results" paragraphs={content.results} />
          <ProjectSection
            index="11"
            title="What I Would Change in Revision 2"
            paragraphs={content.revision2}
          />
          <ProjectSection index="12" title="Tools Used">
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <Tag key={tool}>{tool}</Tag>
              ))}
            </div>
          </ProjectSection>
          <ProjectSection index="13" title="Gallery">
            <ProjectGallery items={project.gallery} />
          </ProjectSection>
        </div>
      </Container>

      <Container className="mt-16">
        <div className="grid gap-4 border-t border-border pt-10 sm:grid-cols-2">
          <Link
            href={`/projects/${previous.slug}`}
            className="group border border-border p-6 transition-colors hover:border-border-strong"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-muted">Previous</p>
            <p className="mt-2 text-lg font-medium text-foreground group-hover:text-accent">
              {previous.title}
            </p>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="group border border-border p-6 text-right transition-colors hover:border-border-strong"
          >
            <p className="font-mono text-xs uppercase tracking-wide text-muted">Next</p>
            <p className="mt-2 text-lg font-medium text-foreground group-hover:text-accent">
              {next.title}
            </p>
          </Link>
        </div>
      </Container>
    </article>
  );
}
