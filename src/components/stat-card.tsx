"use client";

import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import type { Palette } from "@/lib/theme";
import { Icon, type IconSvgElement } from "./icon";
import CountUp from "./react-bits/CountUp";
import SpotlightCard from "./react-bits/SpotlightCard";

type Stat = { icon: IconSvgElement; to: number; prefix?: string; suffix?: string; label: string };

export function StatCard({
  stat,
  palette,
  className,
  spark = false,
}: {
  stat: Stat;
  palette: Palette;
  className: string;
  /** Take accent-3 on the icon, where the palette has one. */
  spark?: boolean;
}) {
  return (
    <SpotlightCard
      className={`settle !absolute flex flex-col justify-between gap-4 @7xl:aspect-[1.31] !rounded-[14px] !p-4 backdrop-blur-lg ${className}`}
      spotlightColor={palette.tokens["accent-2"] ?? palette.tokens["orb-3"]}
      theme={palette.scheme}
      style={
        {
          "--spotlight-card-surface": "var(--surface-glass)",
          "--spotlight-card-border": "var(--border)",
          // Light glass over a bright orb needs an edge of its own; on black, the glass is edge enough.
          "--spotlight-card-shadow": `var(--card-shadow, ${
            palette.scheme === "light"
              ? "0 1px 2px color-mix(in srgb, var(--text) 10%, transparent), 0 12px 32px color-mix(in srgb, var(--text) 14%, transparent)"
              : "none"
          })`,
        } as React.CSSProperties
      }
    >
      <div className="flex items-start justify-between">
        <span
          className={`grid size-9 place-items-center rounded-[8px] ${spark ? "bg-spark text-spark-fg" : "bg-accent-2 text-accent-2-fg"}`}
        >
          <Icon icon={stat.icon} />
        </span>
        <span className="text-muted">
          <Icon icon={ArrowUpRight01Icon} />
        </span>
      </div>
      <div>
        <CountUp
          to={stat.to}
          prefix={stat.prefix}
          suffix={stat.suffix}
          duration={1.2}
          className="block text-[2rem] text-key leading-none tracking-[-0.03em] @5xl:text-[2.5rem]"
        />
        <p className="mt-2 text-[0.8125rem] leading-snug">{stat.label}</p>
      </div>
    </SpotlightCard>
  );
}
