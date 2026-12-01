import type { SpecItem } from "@/lib/types";

export function ProjectSpecs({
  specs,
  columns = true,
}: {
  specs: SpecItem[];
  /** Two columns from the sm breakpoint. Off when the list already sits in a narrow column. */
  columns?: boolean;
}) {
  return (
    <dl className={`grid grid-cols-1 gap-x-8 gap-y-4 ${columns ? "sm:grid-cols-2" : ""}`}>
      {specs.map((spec) => (
        <div key={spec.label} className="flex justify-between gap-6 border-b border-border pb-3">
          <dt className="text-sm text-muted">{spec.label}</dt>
          <dd className="text-right font-mono text-sm text-foreground">{spec.value}</dd>
        </div>
      ))}
    </dl>
  );
}
