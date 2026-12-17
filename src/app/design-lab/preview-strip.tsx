import { useId } from "react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import type { Grade } from "./palettes";

/** Where accent-2 and the light modes get stress-tested: chips, a price, a buy button and a field. */
export function PreviewStrip({ grade }: { grade: Grade }) {
  return (
    <section className="@container" aria-label="Component preview">
      <div className="container-page grid gap-6 pb-16 @3xl:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] @3xl:gap-16">
        <SpotlightCard
          className="!rounded-[16px] !p-6"
          spotlightColor={grade.tokens["accent-2"]}
          theme={grade.scheme}
          style={
            {
              "--spotlight-card-surface": "var(--surface)",
              "--spotlight-card-border": "var(--border)",
              "--spotlight-card-shadow": "none",
            } as React.CSSProperties
          }
        >
          <div className="flex gap-2 text-[0.8125rem]">
            {["Finance", "AI"].map((chip) => (
              <span key={chip} className="rounded-[6px] bg-chip px-2.5 py-1 font-medium text-chip-fg transition-colors duration-150 hover:bg-[var(--accent-3,var(--chip))] hover:text-[var(--on-accent-3,var(--chip-fg))]">
                {chip}
              </span>
            ))}
          </div>
          <h3 className="mt-5 text-[1.375rem] leading-snug tracking-[-0.02em]">Invoice emails to a spreadsheet</h3>
          <p className="mt-1.5 text-[0.9375rem] text-muted">Reads each invoice and files it. Placeholder listing.</p>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-[1.75rem] leading-none tracking-[-0.02em] text-key tabular-nums">$29</span>
            <button type="button" className="press h-11 rounded-[10px] bg-accent px-6 font-medium text-accent-fg">
              Buy
            </button>
          </div>
        </SpotlightCard>
        <div className="grid content-center gap-6 @5xl:grid-cols-2">
          <Field label="Work email" />
          <Field label="Work email, focused" focused />
        </div>
      </div>
    </section>
  );
}

const ring = "border-accent shadow-[0_0_0_3px_var(--accent-soft)]";

/** `focused` pins the focus look on a non-interactive copy, so it can be judged without clicking. */
function Field({ label, focused = false }: { label: string; focused?: boolean }) {
  const id = useId();
  return (
    <div inert={focused}>
      <label htmlFor={id} className="text-[0.9375rem]">
        {label}
      </label>
      <input
        id={id}
        type="email"
        placeholder="you@company.com"
        className={`mt-2 block h-12 w-full rounded-[10px] border bg-surface px-4 text-text outline-none placeholder:text-muted focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)] ${focused ? ring : "border-muted"}`}
      />
    </div>
  );
}
