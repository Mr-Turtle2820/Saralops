import type { GraphLine } from "@/lib/n8n-graph";

/** The faint dotted paper every canvas is drawn on. */
export const dotted = "bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-[size:18px_18px]";

/** Quieter than the red used for form errors: an error branch is a feature here, not a problem. */
export const errorInk = "color-mix(in oklab, var(--danger) 72%, var(--text-muted))";

export const lineStyle: Record<GraphLine["kind"], { stroke: string; strokeDasharray?: string }> = {
  main: { stroke: "color-mix(in oklab, var(--text-muted) 75%, transparent)" },
  error: { stroke: errorInk, strokeDasharray: "10 9" },
  sub: { stroke: "color-mix(in oklab, var(--text-muted) 75%, transparent)", strokeDasharray: "3 7" },
};
