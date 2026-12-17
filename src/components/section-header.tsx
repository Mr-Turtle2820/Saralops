import type { ReactNode } from "react";

/** A section's heading, with an optional aside on the far side of the grid. */
/** As a page's h1, the heading and its aside are the first two blocks to arrive after a navigation. */
const enter = (i: number) => ({ "data-enter": "", style: { "--i": i } as React.CSSProperties });

export function SectionHeader({ id, title, children, as: Tag = "h2" }: { id?: string; title: string; children?: ReactNode; as?: "h1" | "h2" }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
      <Tag
        {...(Tag === "h1" && enter(0))}
        id={id}
        className={`max-w-[15em] leading-[1.05] tracking-[-0.035em] text-balance ${Tag === "h1" ? "text-[clamp(2.5rem,6cqw,4.75rem)]" : "text-[clamp(2.25rem,5cqw,4rem)]"}`}
      >
        {title}
      </Tag>
      {children && (
        <p {...(Tag === "h1" && enter(1))} className="max-w-[24rem] leading-relaxed text-muted">
          {children}
        </p>
      )}
    </div>
  );
}
