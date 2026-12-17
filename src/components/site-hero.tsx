"use client";

import { useEffect, type ReactNode } from "react";
import { orbArt, strandArt } from "@/lib/orb-art";
import { siteTheme } from "@/lib/theme";
import { useSitePalette } from "@/lib/use-mode";
import { Hero, type HeroCopy } from "./hero";

const pills = [
  { src: strandArt(siteTheme.dark.tokens), shownIn: "only-dark" },
  { src: strandArt(siteTheme.light.tokens), shownIn: "only-light" },
];

/** The hero in the site's current mode. */
export function SiteHero({ copy }: { copy: HeroCopy }): ReactNode {
  const palette = useSitePalette();
  // Decode both modes' orb pictures ahead of time, so switching modes recolours the orb at once.
  useEffect(() => {
    const images = Object.values(siteTheme).map(({ tokens }) => Object.assign(new Image(), { src: orbArt(tokens) }));
    images.forEach((image) => image.decode().catch(() => {}));
  }, []);
  return (
    <Hero
      palette={palette}
      nav={null}
      copy={copy}
      // Both pills are in the HTML and CSS picks one, so the right one is there from the first paint.
      pill={pills.map(({ src, shownIn }) => (
        // eslint-disable-next-line @next/next/no-img-element -- inline SVG data URL, nothing to optimise
        <img key={shownIn} src={src} alt="" className={`settle h-[0.74em] w-[1.5em] rounded-[0.14em] object-cover ${shownIn}`} />
      ))}
    />
  );
}
