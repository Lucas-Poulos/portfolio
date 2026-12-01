import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { FadeIn } from "@/components/ui/FadeIn";
import { Skills } from "@/components/home/Skills";
import { Portrait } from "@/components/ui/Portrait";
import { site } from "@/content/site";
import { getAllProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "About",
  description:
    "Luca Poulos, B.S. Electrical Engineering at Northeastern University, expected graduation May 2027. Co-op at GreenSight, project lead in Generate, member of Forge.",
};

export default function AboutPage() {
  const projects = getAllProjects();

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="About"
        description="The biography below is limited to what was supplied for this page and to the public repositories linked from the projects."
      />

      <Section border={false}>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          <FadeIn>
            <p className="text-lg leading-relaxed text-foreground/85">
              Luca Poulos is an electrical engineering student at Northeastern
              University in Boston. Expected graduation is May 2027. GPA is 3.3.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted">
              He is an electrical engineering co-op at GreenSight in Boston,
              from July 2026 to the present. He is project lead in Generate at
              Northeastern. In Fall 2026 he is a member of the Forge Silicon
              Design Team, Northeastern&rsquo;s analog integrated-circuit club.
            </p>
            <p className="mt-5 text-base leading-relaxed text-muted">
              Based in {site.location}. Email{" "}
              <a href={`mailto:${site.email}`} className="link-underline text-foreground">
                {site.email}
              </a>
              .
            </p>
            <p className="mt-5 border-l-2 border-accent bg-surface px-4 py-3 text-sm leading-relaxed text-foreground">
              TODO (Luca): a LinkedIn URL and a resume PDF. The header still
              points at a placeholder LinkedIn profile and at /resume.pdf,
              which is not in the repository.
            </p>
          </FadeIn>

          <FadeIn delay={80}>
            <Portrait priority className="mb-6" sizes="(min-width: 1024px) 18rem, 80vw" />
            <dl className="border border-border bg-surface">
              <div className="border-b border-border px-5 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Education
                </dt>
                <dd className="mt-2 text-base font-medium text-foreground">
                  Northeastern University
                </dd>
                <dd className="mt-1 text-sm text-muted">Boston, MA</dd>
              </div>
              <div className="border-b border-border px-5 py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  Degree
                </dt>
                <dd className="mt-2 text-sm text-foreground">B.S. Electrical Engineering</dd>
              </div>
              <div className="grid grid-cols-2">
                <div className="border-r border-border px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    Graduation
                  </dt>
                  <dd className="mt-2 text-sm text-foreground">May 2027</dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">GPA</dt>
                  <dd className="mt-2 text-sm text-foreground">3.3</dd>
                </div>
              </div>
            </dl>
          </FadeIn>
        </div>
      </Section>

      <Section>
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Public projects
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            These are the repositories the case studies are written from. Each
            page says what that repository actually contains, including what
            has not been built or measured.
          </p>
        </FadeIn>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {projects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:items-baseline sm:gap-8"
              >
                <span className="font-mono text-xs text-muted">{project.year}</span>
                <span>
                  <span className="text-base font-medium text-foreground group-hover:text-accent">
                    {project.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {project.goal}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <Skills index="02" embedded />
      </Section>
    </>
  );
}
