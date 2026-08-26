export function Check({ active, label }: { active: boolean; label: string }) {
  return (
    <span
      aria-label={active ? `${label}: yes` : `${label}: no`}
      className="flex h-5 w-5 items-center justify-center"
    >
      {active ? (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-accent" aria-hidden="true">
          <path
            d="M3 8.5L6.2 11.7L13 4.3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <span aria-hidden="true" className="h-px w-2.5 bg-border-strong" />
      )}
    </span>
  );
}
