"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { site } from "@/config/site";
import { backdropInk, type Backdrop } from "@/lib/backdrop";
import { siteTheme, type Palette } from "@/lib/theme";
import { useSitePalette } from "@/lib/use-mode";

// Each one is its own chunk, so a page only downloads the one in use. All four stop drawing in hidden tabs by themselves.
const DotGrid = dynamic(() => import("./react-bits/DotGrid"), { ssr: false });
const WebThreads = dynamic(() => import("./react-bits/WebThreads"), { ssr: false });
const FloatingLines = dynamic(() => import("./react-bits/FloatingLines"), { ssr: false });
const MagnetLines = dynamic(() => import("./react-bits/MagnetLines"), { ssr: false });

/** No animation under reduced motion, or on touch devices narrower than 768px. */
const motionAllowed =
  "(prefers-reduced-motion: no-preference) and (min-width: 768px), (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)";

const subscribe = (listener: () => void) => {
  const query = matchMedia(motionAllowed);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

/** True once the page has loaded and the browser has a free moment, so the canvas never competes with first paint. */
const useIdle = () => {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    let cancel = () => {};
    const wait = () => {
      if (!("requestIdleCallback" in window)) {
        const timer = setTimeout(() => setIdle(true), 300);
        cancel = () => clearTimeout(timer);
        return;
      }
      const request = requestIdleCallback(() => setIdle(true), { timeout: 2000 });
      cancel = () => cancelIdleCallback(request);
    };
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
    return () => {
      window.removeEventListener("load", wait);
      cancel();
    };
  }, []);
  return idle;
};

const dot = 3;
const cell = 24;

/**
 * Dot Grid centres its dots. Giving it room for an odd number each way, on whole pixels, means the still version below
 * can put its dots in exactly the same places, so nothing moves when one replaces the other.
 */
const grid: CSSProperties = {
  position: "absolute",
  ...Object.fromEntries(
    [
      ["width", "left"],
      ["height", "top"],
    ].flatMap(([size, side]) => {
      const length = `(round(up, 100%, ${cell * 2}px) + ${dot}px)`;
      return [
        [size, `calc${length}`],
        [side, `round(down, (100% - ${length}) / 2, 1px)`],
      ];
    }),
  ),
};

/** The same grid as Dot Grid at rest, in plain CSS. */
function StillDots({ palette, quiet, className = "" }: { palette: Palette; quiet: boolean; className?: string }) {
  return (
    <div
      className={className}
      style={{
        ...grid,
        background: `radial-gradient(circle, ${backdropInk(palette, quiet).rest} ${dot / 2 - 0.5}px, transparent ${dot / 2 + 0.5}px) ${(dot - cell) / 2}px ${(dot - cell) / 2}px / ${cell}px ${cell}px`,
      }}
    />
  );
}

type Props = { kind: Backdrop; palette: Palette; quiet?: boolean; still?: React.ReactNode; className?: string; name?: string };

/** One animated background, behind everything in its stacking context. `quiet` is fainter and ignores the pointer. */
export function BackdropLayer({ kind, palette, quiet = false, still, className = "absolute", name }: Props) {
  const allowed = useSyncExternalStore(
    subscribe,
    () => matchMedia(motionAllowed).matches,
    () => null,
  );
  const live = useIdle() && allowed;
  // Dots are what Dot Grid looks like at rest, so they can be in the first paint. Before any other kind they would flash.
  const showDots = live ? false : kind === "dot-grid" || allowed === false;
  return (
    <div aria-hidden="true" data-backdrop={kind} className={`pointer-events-none inset-0 -z-10 overflow-hidden ${className}`} style={{ viewTransitionName: name }}>
      {showDots && (still ?? <StillDots palette={palette} quiet={quiet} />)}
      {live && <Live kind={kind} palette={palette} quiet={quiet} />}
    </div>
  );
}

function Live({ kind, palette, quiet }: { kind: Backdrop; palette: Palette; quiet: boolean }) {
  const { ink, strength, rest, active } = backdropInk(palette, quiet);
  const dpr = Math.min(window.devicePixelRatio, 1.5);
  switch (kind) {
    case "dot-grid":
      return (
        <div style={grid}>
          <DotGrid
            dotSize={dot}
            gap={cell - dot}
            baseColor={rest}
            activeColor={active}
            proximity={150}
            strength={0.55}
            swell={0.9}
            stretch={0.35}
            glow={0.4}
            bounce={0.35}
            intro={false}
            clickShock={false}
            mouseInteraction={!quiet}
            dpr={dpr}
          />
        </div>
      );
    // `lightMode` draws both line backgrounds as plain ink. The glowing version adds up to white where lines cross,
    // which would make text unreadable; ink can never get stronger than `opacity`.
    case "web-threads":
      return (
        <WebThreads
          colors={[ink]}
          coreColor={ink}
          lightMode
          opacity={strength}
          speed={0.12}
          threadCount={7}
          spread={0.24}
          grain={0}
          pulseOnClick={false}
          mouseInteraction={!quiet}
          paused={quiet}
          dpr={dpr}
        />
      );
    case "floating-lines":
      return (
        <FloatingLines
          linesGradient={[ink]}
          lightMode
          opacity={strength}
          lineCount={5}
          lineWidth={2.5}
          depthOfField={0}
          animationSpeed={quiet ? 0 : 0.5}
          glow={0}
          interactive={!quiet}
          parallax={false}
          clickSwirl={false}
          dpr={dpr}
        />
      );
    case "magnet-lines":
      return (
        <MagnetLines
          lineColor={rest}
          accentColor={active}
          spacing={44}
          lineWidth={1.5}
          lineHeight={16}
          fade={0}
          clickPulse={false}
          radius={quiet ? 1 : 240}
          maxDevicePixelRatio={dpr}
        />
      );
  }
}

const formPages = ["/custom", "/contact", "/checkout"];

/** The site's background, chosen in src/config/site.ts. It lives in the root layout, so there is one for the whole visit. */
export function SiteBackdrop() {
  const pathname = usePathname();
  const palette = useSitePalette();
  const { background } = site;
  // The lab shows its own.
  if (background === "none" || pathname.startsWith("/design-lab")) return null;
  const quiet = formPages.some((page) => pathname.startsWith(page));
  return (
    <BackdropLayer
      kind={background}
      palette={palette}
      quiet={quiet}
      className="fixed"
      // Named, so it stays put and keeps drawing through a page change instead of being pictured and swapped.
      name="backdrop"
      still={
        // Both modes are in the HTML and CSS picks one, so it is right from the first paint.
        <>
          <StillDots palette={siteTheme.dark} quiet={quiet} className="only-dark" />
          <StillDots palette={siteTheme.light} quiet={quiet} className="only-light" />
        </>
      }
    />
  );
}
