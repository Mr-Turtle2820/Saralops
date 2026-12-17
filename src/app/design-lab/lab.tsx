"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Hero } from "@/components/hero";
import { paletteStyle } from "@/lib/theme";
import { Compare } from "./compare";
import { families, grades, modes, options, type Grade } from "./palettes";
import { baseline, round3Families, round3Grades } from "./palettes-round-3";
import { Backdrops } from "./backdrops";
import { PreviewStrip } from "./preview-strip";
import { RoundSegments, Segments } from "./segments";
import { SpecCard } from "./spec-card";

const title = (value: string) => value[0].toUpperCase() + value.slice(1);
const toSegments = (values: readonly string[]) => values.map((value) => ({ value, label: title(value) }));

const rounds = {
  "2": {
    grades,
    families: toSegments(families),
    compare: families.map((family) => ({ heading: title(family), grades: grades.filter((g) => g.family === family) })),
  },
  "3": {
    grades: round3Grades,
    families: round3Families,
    compare: [{ grades: [{ ...baseline, name: `${baseline.name} (baseline)` }, ...round3Grades] }],
  },
};

type Choice = { round: string; palette: string; mode: string; accent?: string };

const pick = (allowed: readonly string[], value: string | null) =>
  allowed.find((option) => option === value) ?? allowed[0];

/**
 * ?round=3&palette=nature&mode=light, or ?round=2&palette=saffron&mode=dark&accent=c, plus &view=compare.
 * No round means round 2, so links shared before round 3 existed still work. Unknown values fall back to the first option.
 */
export function Lab() {
  const query = useSearchParams();
  return query.get("round") === "4" ? <Backdrops background={query.get("background")} mode={query.get("mode")} /> : <Palettes />;
}

function Palettes() {
  const query = useSearchParams();
  const round = query.get("round") === "3" ? "3" : "2";
  const { grades: choices, families: palettes, compare } = rounds[round];
  const choice: Choice = {
    round,
    palette: pick(palettes.map((p) => p.value), query.get("palette")),
    mode: pick(modes, query.get("mode")),
    ...(round === "2" && { accent: pick(options, query.get("accent")) }),
  };
  const comparing = query.get("view") === "compare";
  const grade = choices.find(
    (g) => g.family === choice.palette && g.mode === choice.mode && g.option === choice.accent,
  )!;
  // Kept here so leaving and reopening Compare doesn't redraw every orb.
  const [stills, setStills] = useState<Record<string, string>>({});

  const go = (next: Choice, view?: "compare") => {
    const params = new URLSearchParams({ ...next, ...(view && { view }) });
    window.history.pushState(null, "", `?${params}`);
  };
  const open = ({ family, mode, option }: Grade) =>
    go(option ? { round: "2", palette: family, mode, accent: option } : { round: "3", palette: family, mode });

  return (
    <div
      className="min-h-screen bg-bg text-text"
      style={{ ...paletteStyle(grade), "--hero-height": "clamp(44rem, 100svh - 4.25rem, 60rem)" } as React.CSSProperties}
    >
      <div className="sticky top-0 z-30 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line bg-bg px-4 py-3 md:px-8">
        <RoundSegments value={round} />
        <Segments
          label="Palette"
          segments={palettes}
          value={choice.palette}
          onChange={(palette) => go({ ...choice, palette })}
        />
        <Segments
          label="Mode"
          segments={toSegments(modes)}
          value={choice.mode}
          onChange={(mode) => go({ ...choice, mode })}
        />
        {choice.accent && (
          <Segments
            label="Accent"
            segments={toSegments(options)}
            value={choice.accent}
            onChange={(accent) => go({ ...choice, accent })}
          />
        )}
        <button
          type="button"
          aria-pressed={comparing}
          onClick={() => go(choice, comparing ? undefined : "compare")}
          className="press h-11 rounded-[10px] border border-line px-4 text-[0.875rem] aria-pressed:border-transparent aria-pressed:bg-accent aria-pressed:text-accent-fg md:ml-auto"
        >
          Compare all {compare.flatMap((group) => group.grades).length}
        </button>
      </div>

      {comparing ? (
        <Compare
          title={`Round ${round}, all combinations`}
          groups={compare}
          stills={stills}
          onStill={(id, url) => setStills((known) => ({ ...known, [id]: url }))}
          onSelect={open}
        />
      ) : (
        <main>
          <Hero palette={grade} />
          <PreviewStrip grade={grade} />
          <SpecCard grade={grade} />
        </main>
      )}
    </div>
  );
}
