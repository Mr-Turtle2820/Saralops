"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSitePalette } from "@/lib/use-mode";
import MagicBento, { type MagicBentoItem } from "./react-bits/MagicBento";

/** The React Bits bento in the site's current mode. Its edge light wants a plain colour, not a CSS variable. */
export function SiteBento({ items }: { items: MagicBentoItem[] }) {
  const palette = useSitePalette();
  const router = useRouter();
  // The bento's cards are plain links, which would reload the whole site. Going through the router keeps the page
  // transition, and lets each card turn into its workflow's page. Prefetching the whole page, not just its shell, means it is ready to morph into.
  useEffect(() => items.forEach(({ href }) => href && router.prefetch(href, { kind: "full" })), [items, router]);
  const routed = items.map((item) => ({
    ...item,
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      if (!item.href || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      router.push(item.href);
    },
  }));
  return (
    <MagicBento
      className="mt-12"
      items={routed}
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
