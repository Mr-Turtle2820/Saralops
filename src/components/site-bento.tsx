"use client";

import { useSitePalette } from "@/lib/use-mode";
import MagicBento, { type MagicBentoItem } from "./react-bits/MagicBento";

/** The React Bits bento in the site's current mode. Its edge light wants a plain colour, not a CSS variable. */
export function SiteBento({ items }: { items: MagicBentoItem[] }) {
  const palette = useSitePalette();
  return (
    <MagicBento
      className="mt-12"
      items={items}
      theme={palette.scheme}
      glowColor={palette.tokens["orb-3"]}
      rowHeight={248}
      gap={16}
      radius={16}
      style={
        {
          "--mb-surface": "var(--card)",
          "--mb-pad": "1.25rem",
          "--mb-edge": "var(--border)",
          "--mb-highlight": "transparent",
          "--mb-shadow": "var(--card-shadow)",
          "--mb-ink": "var(--text)",
          "--mb-muted": "var(--text-muted)",
          "--mb-focus": "var(--text)",
        } as React.CSSProperties
      }
    />
  );
}
