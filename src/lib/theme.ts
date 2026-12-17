import type { CSSProperties } from "react";
import { contrast, mix } from "./color.ts";

/** The colour tokens every palette has. Each key becomes a CSS variable (--bg, --accent, ...). */
export type Tokens = {
  bg: string;
  surface: string;
  "surface-glass": string;
  border: string;
  text: string;
  "text-muted": string;
  accent: string;
  "accent-fg": string;
  "accent-soft": string;
  "orb-1": string;
  "orb-2": string;
  "orb-3": string;
  glow: string;
  /** At most 10%: orb-2, category chips, the headline pill, hover glows, the stat-card icon. Never a CTA. */
  "accent-2"?: string;
  "accent-2-fg"?: string;
  /** A spark, at most 5%: the "New" badge dot, one stat-card icon, the chip hover. Never a CTA. */
  "accent-3"?: string;
};

export type Mode = "dark" | "light";
export type Accent2 = { "accent-2": string; "accent-2-fg": string; "orb-2": string };

export type Palette = {
  id: string;
  name: string;
  scheme: Mode;
  mood: string;
  /** What moved away from the brief's starting values, and why. */
  notes: string[];
  tokens: Tokens;
  /** Chips use accent-2 unless a palette gives them their own colour. */
  chip?: { bg: string; fg: string };
  /** Key numbers use accent unless accent is too dark or too light to read as text. */
  number?: string;
};

export type FullPalette = Palette & { tokens: Tokens & Accent2 };

/* ---------- The site theme: Green Back ---------- */

type SiteTokens = Tokens & Accent2 & { card: string };
export type SitePalette = FullPalette & { tokens: SiteTokens; cardShadow: string };

/** Change the site's colours here. Both modes share an id, so the orb recolours in place instead of starting over. */
export const siteTheme: Record<Mode, SitePalette> = {
  dark: {
    id: "green-back",
    name: "Green Back",
    scheme: "dark",
    mood: "A quiet room with the lights low.",
    notes: [],
    cardShadow: "none",
    tokens: {
      bg: "#000000",
      surface: "#0B0F0D",
      card: "#0B110F",
      "surface-glass": "#0E1513CC",
      border: "#DDEBE321",
      text: "#F2F4F3",
      "text-muted": "#8B948F",
      accent: "#81A692",
      "accent-fg": "#000000",
      "accent-soft": "#1E2B25",
      "accent-2": "#2B4136",
      "accent-2-fg": "#CFE3D8",
      "orb-1": "#1D4A36",
      "orb-2": "#5E9179",
      "orb-3": "#A6CBB7",
      glow: "#81A69221",
    },
  },
  light: {
    id: "green-back",
    name: "Green Back",
    scheme: "light",
    mood: "Clean paper, black ink, a leaf pressed in it.",
    notes: [],
    cardShadow: "0 1px 2px #0000000F, 0 12px 32px #00000012",
    // Sage is too light to read on white, so numbers use a darkened one.
    number: "#4F7A63",
    tokens: {
      bg: "#F6F7F6",
      surface: "#FFFFFF",
      card: "#FFFFFF",
      "surface-glass": "#FFFFFFE6",
      border: "#0000001F",
      text: "#000000",
      "text-muted": "#5A625D",
      accent: "#000000",
      "accent-fg": "#81A692",
      "accent-soft": "#D3DED7",
      "accent-2": "#C6DACE",
      "accent-2-fg": "#1A3226",
      "orb-1": "#14593B",
      "orb-2": "#3F9C71",
      "orb-3": "#8AD8AE",
      glow: "#81A69240",
    },
  },
};

/* ---------- Palette to CSS ---------- */

/** Ink for anything sitting on accent-3: whichever of the palette's own text or background reads better. */
export const onAccent3 = ({ tokens: t }: Palette) =>
  t["accent-3"] && (contrast(t.bg, t["accent-3"]) > contrast(t.text, t["accent-3"]) ? t.bg : t.text);

/**
 * Tokens plus the roles worked out from them. Every role is always set, with `initial` meaning "none":
 * lab tiles nest inside another palette, and a missing variable would inherit that palette's colour.
 */
const variables = (palette: FullPalette): Record<string, string> => ({
  ...Object.fromEntries(Object.entries(palette.tokens).map(([key, value]) => [`--${key}`, value])),
  "--accent-3": palette.tokens["accent-3"] ?? "initial",
  "--on-accent-3": onAccent3(palette) ?? "initial",
  "--chip": palette.chip?.bg ?? palette.tokens["accent-2"],
  "--chip-fg": palette.chip?.fg ?? palette.tokens["accent-2-fg"],
  "--key-number": palette.number ?? palette.tokens.accent,
  "--avatar-2": mix(palette.tokens["orb-1"], palette.tokens["orb-3"], 0.4),
  // Form errors.
  "--danger": palette.scheme === "dark" ? "#FF8A80" : "#B42318",
});

/** For palette previews, which set their colours on one element. They must not inherit the site's own card look. */
export const paletteStyle = (palette: FullPalette) =>
  ({ ...variables(palette), "--card": "initial", "--card-shadow": "initial", colorScheme: palette.scheme }) as CSSProperties;

/** The stylesheet for both modes. Without JavaScript the system preference decides. */
export const themeCss = () => {
  const rules = (palette: SitePalette) =>
    Object.entries({
      ...variables(palette),
      "--card-shadow": palette.cardShadow,
      // The hover light on cards. At full strength it would stain a white card.
      "--spotlight": mix(palette.tokens["orb-3"], palette.tokens.card, palette.scheme === "light" ? 0.55 : 0),
      "color-scheme": palette.scheme,
    })
      .map(([name, value]) => `${name}:${value}`)
      .join(";");
  const { dark, light } = siteTheme;
  return `:root{${rules(dark)}}@media (prefers-color-scheme:light){:root:not([data-theme]){${rules(light)}}}:root[data-theme=light]{${rules(light)}}`;
};

/* ---------- Choosing a mode ---------- */

export const themeKey = "theme";

/** Runs in <head> before anything is painted. The saved choice wins, then the system preference. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${themeKey}")}catch(e){}if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";document.documentElement.dataset.theme=t})()`;
