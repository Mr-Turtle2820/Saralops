"use client";

import { ArrowUpRight01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import { AnimatePresence, LazyMotion, m, MotionConfig } from "motion/react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import { navigation } from "@/content/site";
import { duration, easing, navSpring, prefersReducedMotion } from "@/lib/motion";
import { Icon } from "./icon";
import { Logo } from "./logo";
import { prepareMorph } from "./page-transitions";
import { ThemeMenuItem, ThemeToggle } from "./theme-toggle";

const loadFeatures = () => import("./motion-features").then((module) => module.default);

/** The section a path belongs to: /workflows/some-slug is in Workflows. */
const sectionOf = (pathname: string) =>
  [...navigation, { href: "/custom" }, { href: "/contact" }].find(({ href }) => pathname === href || pathname.startsWith(`${href}/`))?.href;

export function SiteHeader() {
  const current = sectionOf(usePathname());
  const menuId = useId();
  const menu = useRef<HTMLDivElement>(null);
  const mark = (href: string) => (href === current ? ("page" as const) : undefined);
  return (
    <header className="container-page relative z-10 flex items-center justify-between gap-3 pt-6 @3xl:pt-8">
      <Link href="/" aria-label="SaralOps home" className="press">
        <Logo />
      </Link>
      <div className="flex items-center gap-2.5">
        <NavLinks current={current} />
        <ThemeToggle />
        <QuoteButton current={current === "/custom"} />
        <button
          type="button"
          popoverTarget={menuId}
          className="press flex h-12 items-center gap-2.5 rounded-[10px] bg-accent px-4 font-medium text-accent-fg @4xl:hidden"
        >
          <Icon icon={Menu01Icon} />
          Menu
        </button>
      </div>
      <div
        id={menuId}
        ref={menu}
        popover="auto"
        className="menu-panel fixed top-20 right-[clamp(1.25rem,4.3vw,3.875rem)] left-auto m-0 w-64 rounded-[14px] border border-line bg-surface p-2 text-text"
      >
        <nav aria-label="Menu">
          {[...navigation, { label: "Contact", href: "/contact" }, { label: "Get a quote", href: "/custom" }].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={mark(link.href)}
              // A link to a section of this same page wouldn't close the menu by itself.
              onClick={() => menu.current?.hidePopover()}
              className="block rounded-[8px] px-3 py-2.5 hover:bg-accent-soft focus-visible:bg-accent-soft aria-[current]:bg-accent-soft"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="mt-2 border-t border-line pt-2">
          <ThemeMenuItem />
        </div>
      </div>
    </header>
  );
}

/**
 * One pill behind the links. It marks the page you're on, follows the pointer or keyboard focus at reduced strength,
 * and goes back to the current page when they leave.
 */
function NavLinks({ current }: { current?: string }) {
  const [pointed, setPointed] = useState<string | null>(null);
  const target = pointed ?? current;
  return (
    // "user": under reduced motion the pill jumps instead of sliding.
    <MotionConfig reducedMotion="user">
      <LazyMotion features={loadFeatures} strict>
        <nav
          aria-label="Main"
          className="hidden h-12 items-center rounded-[10px] bg-surface px-2 @4xl:flex"
          onPointerLeave={() => setPointed(null)}
          onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setPointed(null)}
        >
          {navigation.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={href === current ? "page" : undefined}
              onPointerEnter={(event) => event.pointerType === "mouse" && setPointed(href)}
              onFocus={(event) => event.currentTarget.matches(":focus-visible") && setPointed(href)}
              className="press relative rounded-[6px] px-4 py-1.5 text-[0.9375rem]"
            >
              <AnimatePresence>
                {target === href && (
                  <m.span
                    layoutId="nav-pill"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-[6px] bg-accent-soft"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: href === current ? 1 : 0.6 }}
                    exit={{ opacity: 0, transition: { duration: duration.press / 1000 } }}
                    transition={{ layout: navSpring, opacity: { duration: duration.hover / 1000 } }}
                  />
                )}
              </AnimatePresence>
              <span className="relative">{label}</span>
            </Link>
          ))}
        </nav>
      </LazyMotion>
    </MotionConfig>
  );
}

const arrowOut = [{ transform: "none" }, { transform: "translate(140%, -140%)" }];
const arrowIn = [{ transform: "translate(-140%, 140%)" }, { transform: "none" }];

/** On hover its arrow leaves through the top right and a new one comes in from the bottom left. A click plays that once more, then goes. */
function QuoteButton({ current }: { current: boolean }) {
  const router = useRouter();
  const square = useRef<HTMLSpanElement>(null);
  const surface = useRef<HTMLAnchorElement>(null);
  return (
    <Link
      ref={surface}
      href="/custom"
      data-quote-button=""
      aria-current={current ? "page" : undefined}
      onNavigate={(event) => {
        prepareMorph("quote", surface.current, "[data-quote-step]");
        if (prefersReducedMotion() || !square.current) return;
        event.preventDefault();
        const [out, back] = square.current.children;
        const timing = { duration: duration.hover, easing: easing.out };
        out.animate(arrowOut, timing);
        back.animate(arrowIn, timing).finished.then(() => router.push("/custom"));
      }}
      className="press group hidden h-12 items-center gap-3 rounded-[10px] bg-accent pr-1.5 pl-4 font-medium whitespace-nowrap text-accent-fg @lg:flex"
    >
      Get a quote
      <span ref={square} className="relative grid size-9 place-items-center overflow-hidden rounded-[6px] bg-accent-fg text-accent">
        <span className="quote-arrow transition-transform duration-[var(--motion-hover)] ease-[var(--motion-ease-out)] group-hover:translate-x-[140%] group-hover:-translate-y-[140%]">
          <Icon icon={ArrowUpRight01Icon} />
        </span>
        <span
          aria-hidden="true"
          className="quote-arrow absolute -translate-x-[140%] translate-y-[140%] transition-transform duration-[var(--motion-hover)] ease-[var(--motion-ease-out)] group-hover:translate-0"
        >
          <Icon icon={ArrowUpRight01Icon} />
        </span>
      </span>
    </Link>
  );
}
