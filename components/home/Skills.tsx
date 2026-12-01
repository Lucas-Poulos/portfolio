import { skillGroups } from "@/content/skills";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/FadeIn";

export function Skills({
  index = "03",
  embedded = false,
}: {
  index?: string;
  /** Render without the homepage section chrome, for the About page. */
  embedded?: boolean;
}) {
  const body = (
    <>
      <FadeIn>
        <SectionHeading
          index={index}
          eyebrow="Tools"
          title="What the repositories use"
          description="Each tool is named because it appears in a public project. There is no rating attached."
        />
      </FadeIn>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <FadeIn key={group.title} delay={i * 60}>
            <div className="h-full border border-border bg-surface p-6">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-4">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.evidence}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        ))}
      </div>
    </>
  );

  if (embedded) return body;
  return <Section id="tools">{body}</Section>;
}
