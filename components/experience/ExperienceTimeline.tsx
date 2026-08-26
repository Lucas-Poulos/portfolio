import { experience } from "@/content/experience";
import { FadeIn } from "@/components/ui/FadeIn";

export function ExperienceTimeline() {
  return (
    <ol className="mt-12 space-y-12">
      {experience.map((entry, i) => (
        <FadeIn key={entry.organization} delay={i * 60}>
          <li className="grid gap-4 border-t border-border pt-8 first:border-t-0 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                {entry.start} — {entry.end}
              </p>
              <h3 className="mt-2 text-lg font-medium text-foreground">{entry.organization}</h3>
              <p className="mt-1 text-sm text-muted">{entry.role}</p>
              <p className="mt-1 font-mono text-xs text-muted-2">{entry.location}</p>
            </div>
            <div>
              <p className="text-base text-foreground/80">{entry.summary}</p>
              <ul className="mt-4 space-y-2.5">
                {entry.highlights.map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-muted">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </FadeIn>
      ))}
    </ol>
  );
}
