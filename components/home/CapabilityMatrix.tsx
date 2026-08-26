import Link from "next/link";
import { getAllProjects } from "@/lib/projects";
import { TECHNICAL_AREA_ORDER, TECHNICAL_AREA_LABELS } from "@/lib/types";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check } from "@/components/ui/Check";
import { FadeIn } from "@/components/ui/FadeIn";

export function CapabilityMatrix() {
  const projects = getAllProjects();

  return (
    <Section id="capability-matrix">
      <FadeIn>
        <SectionHeading
          index="02"
          eyebrow="Engineering Capability Matrix"
          title="Technical Project Index"
          description="A compact index of which engineering disciplines each project touches."
        />
      </FadeIn>

      <FadeIn delay={80} className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border-strong">
              <th scope="col" className="py-3 pr-4 font-mono text-xs uppercase tracking-wide text-muted">
                Project
              </th>
              {TECHNICAL_AREA_ORDER.map((area) => (
                <th
                  key={area}
                  scope="col"
                  className="py-3 pl-4 text-center font-mono text-xs uppercase tracking-wide text-muted"
                >
                  {TECHNICAL_AREA_LABELS[area]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.slug} className="border-b border-border">
                <th scope="row" className="py-3.5 pr-4 font-normal text-foreground">
                  <Link href={`/projects/${project.slug}`} className="link-underline">
                    {project.title}
                  </Link>
                </th>
                {TECHNICAL_AREA_ORDER.map((area) => (
                  <td key={area} className="py-3.5 pl-4">
                    <div className="flex justify-center">
                      <Check
                        active={project.technicalAreas.includes(area)}
                        label={TECHNICAL_AREA_LABELS[area]}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </FadeIn>
    </Section>
  );
}
