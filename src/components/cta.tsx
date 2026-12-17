"use client";

import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import type { ButtonHTMLAttributes } from "react";
import { Icon } from "./icon";
import Magnet from "./react-bits/Magnet";

const looks = {
  primary: ["bg-accent text-accent-fg", "bg-accent-fg text-accent"],
  /** For sitting on an accent-coloured field. */
  inverse: ["bg-accent-fg text-accent", "bg-accent text-accent-fg"],
};

type Props = {
  children: string;
  variant?: "primary" | "inverse" | "secondary";
  href?: string;
  /** Fill the width of the container. */
  full?: boolean;
} & Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "className"
>;

/** A link when it has an href, otherwise a real button. Links to other sites open in a new tab. */
export function CTAButton({ href, children, variant = "primary", full = false, ...button }: Props) {
  const newTab = href?.startsWith("http") ? { target: "_blank", rel: "noopener" } : undefined;
  const hint = <span className="sr-only"> (opens in a new tab)</span>;
  if (variant === "secondary") {
    const className = `press inline-flex h-12 items-center justify-center rounded-[10px] border border-line bg-surface px-5 font-medium whitespace-nowrap disabled:opacity-60 aria-disabled:cursor-not-allowed ${full ? "w-full" : ""}`;
    return href ? (
      <Link href={href} className={className} {...newTab}>
        {children}
        {newTab && hint}
      </Link>
    ) : (
      <button type="button" className={className} {...button}>
        {children}
      </button>
    );
  }
  const [look, square] = looks[variant];
  const className = `press inline-flex h-12 items-center gap-4 rounded-[10px] pr-1.5 pl-4 font-medium whitespace-nowrap ${look} ${full ? "w-full justify-between" : ""}`;
  const content = (
    <>
      {children}
      <span className={`grid size-9 place-items-center rounded-[6px] ${square}`}>
        <Icon icon={ArrowUpRight01Icon} />
      </span>
    </>
  );
  return (
    <Magnet padding={40} magnetStrength={8} maxOffset={6} style={full ? { display: "block" } : undefined}>
      {href ? (
        <Link href={href} className={className} {...newTab}>
          {content}
          {newTab && hint}
        </Link>
      ) : (
        <button type="button" className={`${className} disabled:opacity-60 aria-disabled:cursor-not-allowed`} {...button}>
          {content}
        </button>
      )}
    </Magnet>
  );
}
