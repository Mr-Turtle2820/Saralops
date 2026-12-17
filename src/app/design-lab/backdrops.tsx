import { BackdropLayer } from "@/components/backdrop";
import { Hero } from "@/components/hero";
import { homeHero } from "@/components/home-hero";
import { SiteHeader } from "@/components/site-header";
import { backdrops, type Backdrop } from "@/lib/backdrop";
import { paletteStyle, siteTheme, type Mode } from "@/lib/theme";
import { RoundSegments, Segments } from "./segments";

const toSegments = (entries: Record<string, string>) => Object.entries(entries).map(([value, label]) => ({ value, label }));

/** Round 4: the animated backgrounds behind the real hero. ?round=4&background=web-threads&mode=light */
export function Backdrops({ background, mode }: { background: string | null; mode: string | null }) {
  const kind = (Object.hasOwn(backdrops, background ?? "") ? background : "dot-grid") as Backdrop;
  const scheme: Mode = mode === "light" ? "light" : "dark";
  const palette = siteTheme[scheme];
  const go = (change: { background?: string; mode?: string }) =>
    window.history.pushState(null, "", `?${new URLSearchParams({ round: "4", background: kind, mode: scheme, ...change })}`);

  return (
    <div
      className="relative isolate min-h-screen bg-bg text-text"
      style={
        {
          ...paletteStyle(palette),
          "--card": palette.tokens.card,
          "--card-shadow": palette.cardShadow,
          "--hero-height": "clamp(40rem, 100svh - 9.25rem, 54rem)",
        } as React.CSSProperties
      }
    >
      <BackdropLayer key={kind} kind={kind} palette={palette} />
      <div className="sticky top-0 z-30 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-bg px-4 py-3 md:px-8">
        <RoundSegments value="4" />
        <Segments label="Background" segments={toSegments(backdrops)} value={kind} onChange={(next) => go({ background: next })} />
        <Segments label="Mode" segments={toSegments({ dark: "Dark", light: "Light" })} value={scheme} onChange={(next) => go({ mode: next })} />
      </div>
      <main>
        {/* For looks only: its links would leave the lab and its toggle would change the site, not this preview. */}
        <div inert className="@container">
          <SiteHeader />
        </div>
        <Hero palette={palette} nav={null} copy={homeHero} />
      </main>
    </div>
  );
}
