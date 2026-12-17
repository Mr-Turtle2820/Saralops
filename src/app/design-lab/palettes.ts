import type { Accent2, FullPalette, Mode, Tokens } from "../../lib/theme.ts";

/** The lab's own palettes. The site theme is in src/lib/theme.ts and doesn't read anything from here. */

/* ---------- Round 2: 3 families x 2 modes x 3 accent options ---------- */

export const families = ["lime", "saffron", "rose"] as const;
export const modes = ["dark", "light"] as const;
export const options = ["a", "b", "c"] as const;

type Family = (typeof families)[number];
type Option = (typeof options)[number];

export type Grade = FullPalette & { family: string; mode: Mode; option?: Option; optionName: string };

type ModeSpec = {
  mood: string;
  notes: string[];
  base: Omit<Tokens, keyof Accent2>;
  accents: Record<Option, Accent2 & { note?: string }>;
};

const spec: Record<Family, { name: string; options: Record<Option, string>; modes: Record<Mode, ModeSpec> }> = {
  lime: {
    name: "Lime",
    options: { a: "Lime only", b: "Lime + Forest", c: "Lime + Lilac" },
    modes: {
      dark: {
        mood: "Black room, one bright light.",
        notes: [
          "Surface lifted from #0A0A0A to #101110 so cards and the nav group separate from pure black.",
          "Muted text lightened from #8E918B to #A6A9A3, to make small captions easier to read.",
        ],
        base: {
          bg: "#000000",
          surface: "#101110",
          "surface-glass": "#101210CC",
          border: "#FFFFFF1F",
          text: "#F2F2F2",
          "text-muted": "#A6A9A3",
          accent: "#A5FF3C",
          "accent-fg": "#0B0B0B",
          "accent-soft": "#142B04",
          "orb-1": "#1F5A2E",
          "orb-3": "#A6DB5E",
          glow: "#A5FF3C1F",
        },
        accents: {
          a: { "accent-2": "#24470E", "accent-2-fg": "#CBFF8F", "orb-2": "#3E9A4E" },
          b: { "accent-2": "#2F6B4A", "accent-2-fg": "#F0FFE6", "orb-2": "#2F6B4A" },
          c: { "accent-2": "#C8B6FF", "accent-2-fg": "#160F2E", "orb-2": "#C8B6FF" },
        },
      },
      light: {
        mood: "Bone paper, black ink, lime as the highlighter.",
        notes: [],
        base: {
          bg: "#F3F1EC",
          surface: "#FBFAF7",
          "surface-glass": "#FBFAF7E6",
          border: "#0B0B0B24",
          text: "#0B0B0B",
          "text-muted": "#5F5C55",
          accent: "#0B0B0B",
          "accent-fg": "#A5FF3C",
          "accent-soft": "#C6FF86",
          "orb-1": "#12702C",
          "orb-3": "#A5FF3C",
          glow: "#A5FF3C4D",
        },
        accents: {
          a: { "accent-2": "#CDF5A0", "accent-2-fg": "#1B3300", "orb-2": "#36B23A" },
          b: { "accent-2": "#1F3D2B", "accent-2-fg": "#D9FFB0", "orb-2": "#0C5E34" },
          c: { "accent-2": "#C8B6FF", "accent-2-fg": "#1B1236", "orb-2": "#A98BFF" },
        },
      },
    },
  },
  saffron: {
    name: "Saffron",
    options: { a: "Saffron only", b: "Saffron + Antique Gold", c: "Saffron + Peacock Teal" },
    modes: {
      dark: {
        mood: "Embers on warm black.",
        notes: [],
        base: {
          bg: "#0A0806",
          surface: "#15110C",
          "surface-glass": "#17120DCC",
          border: "#FFF1DF1F",
          text: "#F5EFE8",
          "text-muted": "#A09280",
          accent: "#FF8A3D",
          "accent-fg": "#1E0D01",
          "accent-soft": "#351A07",
          "orb-1": "#7A2E08",
          "orb-3": "#FFB45C",
          glow: "#FF8A3D26",
        },
        accents: {
          a: { "accent-2": "#4E260B", "accent-2-fg": "#FFC79E", "orb-2": "#D4701F" },
          b: { "accent-2": "#F2C14E", "accent-2-fg": "#211500", "orb-2": "#F2C14E" },
          c: { "accent-2": "#1FA39A", "accent-2-fg": "#011B19", "orb-2": "#1FA39A" },
        },
      },
      light: {
        mood: "Morning light through amber.",
        notes: ["Accent darkened from #E2661A to #C74F08. The start value was 2.67:1 as a stat number on glass (needs 3) and 3.4:1 under white button text (needs 4.5)."],
        base: {
          bg: "#FBF6EF",
          surface: "#FFFCF8",
          "surface-glass": "#FFFCF8E6",
          border: "#1A120B24",
          text: "#1A120B",
          "text-muted": "#6B5D50",
          accent: "#C74F08",
          "accent-fg": "#FFFFFF",
          "accent-soft": "#FFDFC4",
          "orb-1": "#B83C04",
          "orb-3": "#FFA42E",
          glow: "#FF8A3D4D",
        },
        accents: {
          a: { "accent-2": "#FFCFA8", "accent-2-fg": "#4A1D02", "orb-2": "#F26A10" },
          b: { "accent-2": "#F2C14E", "accent-2-fg": "#211500", "orb-2": "#FFC629" },
          c: { "accent-2": "#1FA39A", "accent-2-fg": "#011B19", "orb-2": "#0AA89D" },
        },
      },
    },
  },
  rose: {
    name: "Rose",
    options: { a: "Rose only", b: "Rose + Royal Plum", c: "Rose + Peach" },
    modes: {
      dark: {
        mood: "Coral signal in a plum-black room.",
        notes: [],
        base: {
          bg: "#0A0608",
          surface: "#160E12",
          "surface-glass": "#180F14CC",
          border: "#FFE6EC1F",
          text: "#F7EEF0",
          "text-muted": "#A28D94",
          accent: "#FF4F6D",
          "accent-fg": "#1F0309",
          "accent-soft": "#380E18",
          "orb-1": "#661438",
          "orb-3": "#FF9A94",
          glow: "#FF4F6D26",
        },
        accents: {
          a: { "accent-2": "#511527", "accent-2-fg": "#FFB8C4", "orb-2": "#D23F60" },
          b: { "accent-2": "#9D6BFF", "accent-2-fg": "#0D0422", "orb-2": "#9D6BFF" },
          c: { "accent-2": "#FFB199", "accent-2-fg": "#2B0C03", "orb-2": "#FFB199" },
        },
      },
      light: {
        mood: "Petal paper with a bright pulse.",
        notes: ["Accent darkened from #E8365A to #DC2B50: white button text on the start value was 4.11:1 (needs 4.5)."],
        base: {
          bg: "#FBF5F6",
          surface: "#FFFCFC",
          "surface-glass": "#FFFCFCE6",
          border: "#1A0B1024",
          text: "#1A0B10",
          "text-muted": "#6E5A61",
          accent: "#DC2B50",
          "accent-fg": "#FFFFFF",
          "accent-soft": "#FFDAE1",
          "orb-1": "#AE1040",
          "orb-3": "#FF7088",
          glow: "#FF4F6D40",
        },
        accents: {
          a: { "accent-2": "#FFC7D1", "accent-2-fg": "#5C0A20", "orb-2": "#F02A58" },
          b: { "accent-2": "#6B2FA0", "accent-2-fg": "#FFFFFF", "orb-2": "#7A28C2" },
          c: { "accent-2": "#FFB199", "accent-2-fg": "#2B0C03", "orb-2": "#FF8A66" },
        },
      },
    },
  },
};

export const grades: Grade[] = families.flatMap((family) =>
  modes.flatMap((mode) =>
    options.map((option) => {
      const { name, options: names, modes: byMode } = spec[family];
      const { mood, notes, base, accents } = byMode[mode];
      const { note, ...accent2 } = accents[option];
      return {
        id: `${family}-${mode}-${option}`,
        name: `${name} · ${mode === "dark" ? "Dark" : "Light"} · ${option.toUpperCase()}`,
        family,
        mode,
        option,
        optionName: names[option],
        scheme: mode,
        mood,
        notes: note ? [...notes, note] : notes,
        tokens: { ...base, ...accent2 },
      };
    }),
  ),
);
