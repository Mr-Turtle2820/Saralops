"use client";

import { ArrowRight02Icon, ChartHistogramIcon, FlashIcon, UserIcon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { Fragment, useMemo, type ReactNode } from "react";
import { strandArt } from "@/lib/orb-art";
import type { Palette } from "@/lib/theme";
import { CTAButton } from "./cta";
import { GlassOrb } from "./glass-orb";
import { Icon } from "./icon";
import { Nav } from "./nav";
import BlurText from "./react-bits/BlurText";
import CountUp from "./react-bits/CountUp";
import ShinyText from "./react-bits/ShinyText";
import { StatCard } from "./stat-card";

const reveal = { trigger: "load", direction: "bottom", distance: 24, blur: 8, delay: 70, stepDuration: 0.25 } as const;

export type HeroCopy = {
  badge: string;
  badgeHref: string;
  /** Read out by screen readers in place of the split-up visual headline. */
  title: string;
  /** One array per line. "[pill]" marks where the braided glass pill sits. */
  lines: string[][];
  headlineSize: string;
  sub: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  proof: ReactNode;
};

const labCopy: HeroCopy = {
  badge: "Weekly n8n workflow drops",
  badgeHref: "/#workflows",
  title: "Automation, made saral.",
  lines: [["Automation,"], ["Made", "[pill]", "Saral."]],
  headlineSize: "text-[clamp(2.25rem,12.4cqw,6rem)] @5xl:text-[clamp(4rem,6.1cqw,5.75rem)]",
  sub: "Production-ready n8n workflows, explained step by step. Import, tweak, ship.",
  primary: { label: "Browse Workflows", href: "/#workflows" },
  secondary: { label: "Hire me", href: "/#hire" },
  proof: <LabProof />,
};

/**
 * Nav + hero. Sized by its container, not the viewport, so the lab can show it at any scale.
 * `orb` swaps the live WebGL orb for something else, such as a still.
 */
export function Hero({
  palette,
  still = false,
  orb,
  nav = <Nav />,
  pill,
  copy = labCopy,
}: {
  palette: Palette;
  still?: boolean;
  orb?: ReactNode;
  nav?: ReactNode;
  /** Replaces the glass pill in the headline. */
  pill?: ReactNode;
  copy?: HeroCopy;
}) {
  const strands = useMemo(() => strandArt(palette.tokens), [palette]);
  return (
    <div className="@container overflow-x-clip text-text">
      <div className="flex flex-col @5xl:min-h-[var(--hero-height,clamp(44rem,100svh,60rem))]">
        {nav}
        <section className="container-page relative grid flex-1 grid-cols-1 gap-y-10 pt-14 pb-12 @5xl:grid-cols-2 @5xl:grid-rows-[1fr_auto] @5xl:pt-0 @5xl:pb-14">
          <div className="relative z-10 self-center">
            <Link
              href={copy.badgeHref}
              className="press inline-flex h-9 items-center gap-2.5 rounded-[8px] bg-accent-soft pr-3 pl-1.5 text-[0.875rem]"
            >
              <span
                className={`rounded-[5px] bg-accent px-2 py-0.5 font-medium text-accent-fg ${palette.tokens["accent-3"] ? "relative" : ""}`}
              >
                New
                {palette.tokens["accent-3"] && (
                  <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-spark ring-2 ring-accent-soft" />
                )}
              </span>
              <ShinyText
                text={copy.badge}
                color={palette.tokens["text-muted"]}
                shineColor={palette.tokens.text}
                speed={1.6}
                delay={5}
                disabled={still}
                // The first paint, before the script takes over: from CSS, so it is right in either mode.
                style={{ backgroundImage: "linear-gradient(var(--text-muted), var(--text-muted))" }}
              />
              <span className="text-muted">
                <Icon icon={ArrowRight02Icon} size={16} />
              </span>
            </Link>

            <h1 className="sr-only">{copy.title}</h1>
            <div
              aria-hidden="true"
              className={`mt-6 leading-[1.02] tracking-[-0.04em] @5xl:mt-7 ${copy.headlineSize}`}
            >
              {copy.lines.map((line, i) => {
                const parts = line.map((part, j) => (
                  <Fragment key={j}>
                    {part !== "[pill]" ? (
                      <BlurText text={part} {...reveal} />
                    ) : (
                      pill ?? (
                        // eslint-disable-next-line @next/next/no-img-element -- inline SVG data URL, nothing to optimise
                        <img src={strands} alt="" className="settle h-[0.74em] w-[1.5em] rounded-[0.14em] object-cover" />
                      )
                    )}
                  </Fragment>
                ));
                return parts.length === 1 ? (
                  parts
                ) : (
                  <div key={i} className="flex flex-nowrap items-center gap-[0.2em]">
                    {parts}
                  </div>
                );
              })}
            </div>

            <p className="mt-6 max-w-[24rem] text-[1.0625rem] leading-relaxed text-muted">
              {copy.sub}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <CTAButton href={copy.primary.href}>{copy.primary.label}</CTAButton>
              <Link href={copy.secondary.href} className="py-3 font-medium underline-offset-4 hover:underline">
                {copy.secondary.label}
              </Link>
            </div>
          </div>

          <div className="relative mx-auto aspect-[5/6] w-full max-w-[34rem] @md:aspect-square self-center @5xl:absolute @5xl:top-1/2 @5xl:right-[var(--page-pad)] @5xl:w-[42%] @5xl:max-w-[max(37rem,calc(37rem_+_(100cqw_-_1440px)_*_0.1))] @5xl:-translate-y-[54%]">
            <div className="absolute -inset-[12%] bg-[radial-gradient(closest-side,var(--glow),transparent)]" />
            {/* The glass only fills part of its canvas, so on small screens the canvas outgrows the box. */}
            <div className="absolute -inset-[10%] @5xl:inset-0" aria-hidden="true">
              {orb ?? <GlassOrb palette={palette} />}
            </div>
            <StatCard
              palette={palette}
              className="top-0 right-0 w-[42%] max-w-60 min-w-[9.75rem] [animation-delay:350ms]"
              stat={{ icon: ChartHistogramIcon, to: 80, prefix: "−", suffix: "%", label: "Manual steps (placeholder)" }}
            />
            <StatCard
              palette={palette}
              className="bottom-0 left-0 w-[42%] max-w-60 min-w-[9.75rem] [animation-delay:430ms]"
              spark
              stat={{ icon: FlashIcon, to: 12, prefix: "+", suffix: "h", label: "Saved each week (placeholder)" }}
            />
          </div>

          <div className="relative z-10 @5xl:col-start-1 @5xl:row-start-2">{copy.proof}</div>
        </section>
      </div>
    </div>
  );
}

function LabProof() {
  return (
    <>
      <div className="flex items-center gap-4">
        <div className="flex" aria-hidden="true">
          {(["orb-1", "orb-2", "orb-3"] as const).map((tone, i) => (
            <span
              key={tone}
              className="-ml-3 grid size-11 place-items-center rounded-full border-2 border-bg first:ml-0"
              style={{ background: i === 1 ? "var(--avatar-2, var(--orb-2))" : `var(--${tone})`, color: i === 2 ? "#0b0b0b" : "#ffffff" }}
            >
              <Icon icon={UserIcon} />
            </span>
          ))}
        </div>
        <CountUp to={1234} separator="," suffix="+" duration={1.2} className="text-[2.5rem] text-key leading-none tracking-[-0.03em]" />
      </div>
      <p className="mt-3 max-w-[15rem] text-[0.9375rem] leading-snug text-muted">
        builders importing these workflows (placeholder)
      </p>
    </>
  );
}
