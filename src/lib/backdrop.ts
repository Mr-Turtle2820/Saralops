import { contrast, mix } from "./color.ts";
import type { Palette } from "./theme.ts";

export const backdrops = {
  "dot-grid": "Dot Grid",
  "web-threads": "Web Threads",
  "floating-lines": "Floating Lines",
  "magnet-lines": "Magnet Lines",
};
export type Backdrop = keyof typeof backdrops;

/**
 * Ink for the animated background: sage on dark, deep green on light. `rest` and `active` are opaque mixes, and `active`
 * is the strongest colour the background ever shows, so it is the one that text has to stay readable on.
 * `quiet` halves it, for pages with a form.
 */
export const backdropInk = ({ scheme, tokens }: Palette, quiet = false) => {
  const dark = scheme === "dark";
  const ink = dark ? tokens.accent : tokens["orb-1"];
  const strength = (dark ? 0.26 : 0.14) * (quiet ? 0.5 : 1);
  return { ink, strength, rest: mix(tokens.bg, ink, strength * 0.85), active: mix(tokens.bg, ink, strength) };
};

/** The weakest text that can sit on the bare page, against the strongest background colour behind it. */
export const backdropContrast = (palette: Palette) => contrast(palette.tokens["text-muted"], backdropInk(palette).active);
