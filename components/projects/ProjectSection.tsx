import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/FadeIn";

export function ProjectSection({
  index,
  title,
  paragraphs,
  children,
}: {
  index: string;
  title: string;
  paragraphs?: string[];
  children?: ReactNode;
}) {
  return (
    <div className="border-t border-border py-12 sm:py-14">
      <FadeIn>
        <div className="grid gap-6 lg:grid-cols-[16rem_1fr] lg:gap-16">
          <div className="flex items-start gap-3">
            <span className="inline-flex h-5 w-9 shrink-0 items-center justify-center rounded-sm border border-border-strong font-mono text-[11px] text-foreground">
              {index}
            </span>
            <h2 className="text-base font-medium tracking-tight text-foreground">{title}</h2>
          </div>
          <div className="max-w-3xl">
            {paragraphs && (
              <div className="space-y-4 text-base leading-relaxed text-foreground/80">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
            {children}
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
