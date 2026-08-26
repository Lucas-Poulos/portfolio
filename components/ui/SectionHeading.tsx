export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: {
  /** Optional numeric index shown as a datasheet-style tag, e.g. "01". */
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {index && (
          <span className="inline-flex h-5 w-9 items-center justify-center rounded-sm border border-border-strong text-[11px] text-foreground">
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className={`mt-4 max-w-2xl text-base text-muted ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
