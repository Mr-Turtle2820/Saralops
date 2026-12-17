import { onAccent3, type FullPalette } from "./theme.ts";

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const toHex = (rgb: number[]) => "#" + rgb.map((c) => Math.round(c).toString(16).padStart(2, "0")).join("");

/** Blend two #RRGGBB colours; amount 0 = a, 1 = b. */
export const mix = (a: string, b: string, amount: number) => {
  const to = channels(b);
  return toHex(channels(a).map((c, i) => c + (to[i] - c) * amount));
};

/** Flatten #RRGGBBAA over an opaque colour. */
const over = (top: string, under: string) => mix(under, top.slice(0, 7), parseInt(top.slice(7), 16) / 255);

const luminance = (hex: string) => {
  const [r, g, b] = channels(hex).map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

export const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Every text/UI pair the design really uses. Glass is measured at its worst case: over a white (dark mode) or black (light mode) patch of orb. */
export const contrastSpecs = (palette: FullPalette) => {
  const { tokens: t, scheme, chip, number = t.accent } = palette;
  const glass = over(t["surface-glass"], scheme === "dark" ? "#FFFFFF" : "#000000");
  const spark = t["accent-3"];
  return [
    { pair: "text / bg", ratio: contrast(t.text, t.bg), min: 4.5 },
    { pair: "text-muted / bg", ratio: contrast(t["text-muted"], t.bg), min: 4.5 },
    { pair: "accent-fg / accent", ratio: contrast(t["accent-fg"], t.accent), min: 4.5 },
    { pair: "accent-2-fg / accent-2", ratio: contrast(t["accent-2-fg"], t["accent-2"]), min: 4.5 },
    ...(chip ? [{ pair: "chip text / chip", ratio: contrast(chip.fg, chip.bg), min: 4.5 }] : []),
    ...(spark ? [{ pair: "chip hover text / accent-3", ratio: contrast(onAccent3(palette)!, spark), min: 4.5 }] : []),
    { pair: "text-muted / surface", ratio: contrast(t["text-muted"], t.surface), min: 4.5 },
    { pair: "text-muted / accent-soft", ratio: contrast(t["text-muted"], t["accent-soft"]), min: 4.5 },
    { pair: "text / glass over orb", ratio: contrast(t.text, glass), min: 4.5 },
    { pair: "accent / bg (UI)", ratio: contrast(t.accent, t.bg), min: 3 },
    { pair: "key number / bg", ratio: contrast(number, t.bg), min: 3 },
    { pair: "key number / glass", ratio: contrast(number, glass), min: 3 },
  ];
};
