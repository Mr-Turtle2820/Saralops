/** Two nodes joined by an S-shaped wire. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-2 text-[1.375rem] font-medium tracking-[-0.03em]">
      <svg viewBox="0 0 28 24" className="h-6 w-7" aria-hidden="true">
        <path d="M8 5h7.5a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 0 0 7H20" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <rect x="0" y="1" width="8" height="8" rx="2.5" fill="currentColor" />
        <rect x="20" y="15" width="8" height="8" rx="2.5" fill="currentColor" />
      </svg>
      SaralOps
    </span>
  );
}
