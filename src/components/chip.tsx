import type { InputHTMLAttributes, ReactNode } from "react";

/** A label. */
export function Chip({ children, quiet = false }: { children: ReactNode; quiet?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-[6px] px-2.5 py-1 text-[0.8125rem] font-medium whitespace-nowrap ${quiet ? "border border-line text-muted" : "bg-chip text-chip-fg"}`}
    >
      {children}
    </span>
  );
}

/** A choice: a real radio or checkbox that looks like a chip. */
export function ChoiceChip({ label, ...input }: { label: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="press relative inline-flex h-11 cursor-pointer items-center rounded-[10px] border border-muted px-4 text-[0.9375rem] whitespace-nowrap has-checked:border-transparent has-checked:bg-accent has-checked:font-medium has-checked:text-accent-fg has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-text has-[[aria-invalid]]:border-danger has-[[aria-invalid]]:outline-danger">
      <input className="absolute inset-0 cursor-pointer opacity-0" {...input} />
      {label}
    </label>
  );
}
