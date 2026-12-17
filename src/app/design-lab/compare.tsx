"use client";

import { useEffect, useRef, useState } from "react";
import { GlassOrb } from "@/components/glass-orb";
import { Hero } from "@/components/hero";
import { paletteStyle } from "@/lib/theme";
import type { Grade } from "./palettes";

const tile = { width: 1440, height: 900 };

type Props = {
  title: string;
  groups: { heading?: string; grades: Grade[] }[];
  stills: Record<string, string>;
  onStill: (id: string, url: string) => void;
  onSelect: (grade: Grade) => void;
};

export function Compare({ title, groups, stills, onStill, onSelect }: Props) {
  // Browsers allow about 16 WebGL contexts, so one hidden orb draws each grade in turn and the tiles show pictures of it.
  const next = groups.flatMap((group) => group.grades).find((grade) => !stills[grade.id]);
  return (
    <main className="px-4 pt-8 pb-24 md:px-8">
      <h1 className="sr-only">{title}</h1>
      {groups.map(({ heading, grades }, i) => (
        <section key={heading ?? i} className="mb-16">
          {heading && <h2 className="mb-5 text-[1.75rem] tracking-[-0.02em]">{heading}</h2>}
          <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {grades.map((grade) => (
              <Tile key={grade.id} grade={grade} still={stills[grade.id]} onSelect={() => onSelect(grade)} />
            ))}
          </div>
        </section>
      ))}
      {next && (
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden opacity-0" aria-hidden="true">
          <div className="size-[37rem]">
            <GlassOrb palette={next} onSettle={(canvas) => onStill(next.id, canvas.toDataURL("image/webp", 0.92))} />
          </div>
        </div>
      )}
    </main>
  );
}

function Tile({ grade, still, onSelect }: { grade: Grade; still?: string; onSelect: () => void }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / tile.width));
    observer.observe(frame.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <article className="press relative">
      <div
        ref={frame}
        className="relative overflow-hidden rounded-[12px] border border-line"
        style={{ aspectRatio: tile.width / tile.height }}
      >
        <div
          inert
          className="absolute top-0 left-0 origin-top-left bg-bg"
          style={
            {
              ...paletteStyle(grade),
              ...tile,
              "--hero-height": `${tile.height}px`,
              transform: `scale(${scale})`,
            } as React.CSSProperties
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- a data URL drawn in this tab, nothing to optimise */}
          <Hero palette={grade} still orb={still ? <img src={still} alt="" className="size-full" /> : <span />} />
        </div>
      </div>
      <h3 className="mt-3 text-[0.9375rem] font-medium">
        {/* The button's ::after covers the tile, so the whole preview is clickable. */}
        <button
          type="button"
          onClick={onSelect}
          className="cursor-pointer after:absolute after:inset-0 after:rounded-[12px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-text"
        >
          {grade.name}
        </button>
      </h3>
      <p className="text-[0.8125rem] text-muted">{grade.optionName}</p>
    </article>
  );
}
