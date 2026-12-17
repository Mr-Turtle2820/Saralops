"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { orbArt, orbInk } from "@/lib/orb-art";
import type { Palette } from "@/lib/theme";

// WebGL loads after first paint. FluidGlass itself pauses off-screen, in hidden tabs and under reduced motion.
const FluidGlass = dynamic(() => import("./react-bits/FluidGlass"), { ssr: false });

/** With `onSettle`, the orb holds still and hands over its canvas once, so a page can keep a picture of it. */
export function GlassOrb({ palette, onSettle }: { palette: Palette; onSettle?: (canvas: HTMLCanvasElement) => void }) {
  const still = Boolean(onSettle);
  const art = useMemo(() => orbArt(palette.tokens), [palette]);
  return (
    <FluidGlass
      key={palette.id}
      src={art}
      background={orbInk(palette.tokens)}
      text=""
      fit="contain"
      shape="folds"
      size={2000}
      interaction="static"
      idle={false}
      morphOnClick={false}
      spin={still ? 0 : 0.16}
      refraction={0.9}
      dispersion={0.2}
      reflection={1.4}
      shadow={0}
      onSettle={onSettle}
      intro={!still}
      maxDevicePixelRatio={still ? 1 : 1.25}
    />
  );
}
