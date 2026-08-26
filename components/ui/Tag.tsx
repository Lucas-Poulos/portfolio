export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-border-strong bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-wide text-muted">
      {children}
    </span>
  );
}
