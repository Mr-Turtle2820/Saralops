import type { ReactNode } from "react";

/** A gap we haven't filled yet. Obvious on purpose, so it can't be mistaken for real content. */
export function Tba() {
  return (
    <span className="inline-block rounded-[5px] border border-dashed border-current px-1.5 align-baseline text-[0.875em] leading-normal font-normal tracking-normal whitespace-nowrap">
      [to be added]
    </span>
  );
}

/** A value from the site config, or the gap where it will go. */
export const orTba = (value: ReactNode) => value ?? <Tba />;

/** A link whose address comes from the site config. Until there is one, it is plain text with the gap marked. */
export function ConfigLink({ href, className, children }: { href: string | null; className?: string; children: ReactNode }) {
  if (!href)
    return (
      <span>
        {children} <Tba />
      </span>
    );
  return (
    <a href={href} target="_blank" rel="noopener" className={className}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/** "14 days of email support", or the gap. */
export const supportText = (days: number | null) => <>{orTba(days)} days of email support</>;
