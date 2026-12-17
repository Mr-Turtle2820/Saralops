"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { prefersReducedMotion } from "@/lib/motion";

/*
 * Navigation runs through React's own view transitions, which Next starts for every link and router.push. This adds
 * the parts the browser and React leave out: animated Back and Forward, scroll restored to the right place before the new
 * page is drawn, focus on the new page's heading, a polite announcement, and the "Get a quote" morph.
 */

type Entry = { key: string };
type Browser = {
  navigation?: EventTarget & { currentEntry?: Entry };
  activeViewTransition?: ViewTransition | null;
  __reactViewTransition?: ViewTransition | null;
};

/** Where each history entry was scrolled to, by the Navigation API's entry key. Without that API, Back goes to the top. */
const positions = new Map<string, number>();
const entryKey = () => (window as Browser).navigation?.currentEntry?.key;
/** Where the page was when a link was clicked: by the time the address changes, Next has already scrolled to the top. */
let leavingY: number | undefined;
let currentPath = "";
let popped = false;
let replaying = false;

const animated = () => typeof document.startViewTransition === "function" && !prefersReducedMotion();
const visible = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)].find((el) => el.checkVisibility());

/* ---------- One element that turns into another across a navigation ---------- */

type Morph = { name: string; from: HTMLElement; to: string };
let morph: Morph | null = null;

const tag = (el: HTMLElement, name: string | null) => {
  el.style.viewTransitionName = name ?? "";
  el.style.setProperty("view-transition-class", name ? "morph" : "");
};

/** Call just before navigating. `from` is snapshotted as it is now; the visible match for `to` on the next page receives it. */
export const prepareMorph = (name: string, from: HTMLElement | null | undefined, to: string) => {
  if (!from?.checkVisibility() || !animated()) return;
  tag(from, name);
  morph = { name, from, to };
};

const finishMorph = () => {
  if (!morph) return;
  const { name, from, to } = morph;
  morph = null;
  tag(from, null);
  const target = visible(to);
  if (!target) return;
  tag(target, name);
  const clear = () => tag(target, null);
  const transition = (document as Browser).activeViewTransition ?? (document as Browser).__reactViewTransition;
  if (transition) transition.finished.finally(clear);
  else setTimeout(clear, 800);
};

/* ---------- Back and Forward ---------- */

const jump = (y: number) => scrollTo({ top: y, behavior: "instant" });

// React won't animate a navigation that happens during the browser's popstate event, so that the browser can restore the
// scroll position at once. Handing the event to Next a moment later makes it an ordinary, animated navigation, and the
// scroll position is restored by hand before the new page is drawn.
const onPop = (event: PopStateEvent) => {
  if (replaying || !animated()) return;
  // A change of #fragment on the same page: no page transition, just the scroll position it had.
  if (location.pathname === currentPath) {
    const y = positions.get(entryKey() ?? "");
    if (y !== undefined) requestAnimationFrame(() => jump(y));
    return;
  }
  event.stopImmediatePropagation();
  popped = true;
  // Back from the quote form: the first step turns back into the header button.
  if (currentPath === "/custom") prepareMorph("quote", visible("[data-quote-step]"), "[data-quote-button]");
  setTimeout(() => {
    replaying = true;
    dispatchEvent(new PopStateEvent("popstate", { state: event.state }));
    replaying = false;
  });
};

const manual = () => {
  if (animated()) history.scrollRestoration = "manual";
};

// Leaving the site, or reloading, hands scrolling back to the browser.
const leave = () => {
  history.scrollRestoration = "auto";
  try {
    sessionStorage.setItem("scroll", JSON.stringify([...positions].slice(-50)));
  } catch {}
};

if (typeof window !== "undefined") {
  // Picked up by the listener `popScript` adds in <head> (src/lib/motion.ts).
  (window as { __onPop?: typeof onPop }).__onPop = onPop;
  try {
    for (const [key, y] of JSON.parse(sessionStorage.getItem("scroll") ?? "[]")) positions.set(key, y);
  } catch {
    // Storage can be blocked. Back then returns to the top.
  }
  manual();
  addEventListener(
    "click",
    (event) => {
      if ((event.target as Element).closest?.("a[href]")) leavingY = scrollY;
    },
    { capture: true },
  );
  // Record where the page being left was. Back and Forward change the entry before anything scrolls; a link has
  // usually scrolled already, hence the position from the click. A replace keeps the same page, so it is left alone.
  (window as Browser).navigation?.addEventListener("currententrychange", (event) => {
    const { from, navigationType } = event as Event & { from?: Entry; navigationType?: string };
    if (from && navigationType !== "replace") positions.set(from.key, navigationType === "push" ? (leavingY ?? scrollY) : scrollY);
    leavingY = undefined;
  });
  addEventListener("pagehide", leave);
  addEventListener("pageshow", manual);
}

export function PageTransitions() {
  const pathname = usePathname();

  // Runs while the new page is in the DOM but before it is drawn, so everything here is in the view transition's snapshot.
  useLayoutEffect(() => {
    const root = document.documentElement;
    // The first page load, or the same page committing again: nothing to do.
    const arrived = currentPath !== "" && pathname !== currentPath;
    if (pathname === currentPath) return;
    currentPath = pathname;
    if (!arrived) return;
    root.dataset.nav = "";
    document.querySelectorAll("[data-shared]").forEach((part) => part.removeAttribute("data-shared"));
    if (popped) {
      popped = false;
      jump(positions.get(entryKey() ?? "") ?? 0);
    } else if (!location.hash) jump(0);

    if (!location.hash) {
      const main = visible("main");
      const heading = main?.querySelector<HTMLElement>("h1") ?? main;
      if (heading) {
        if (!heading.hasAttribute("tabindex")) heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
    // Next announces the new title, but as an interruption. A polite announcement waits for the screen reader.
    const announcer = document.querySelector("next-route-announcer")?.shadowRoot?.getElementById("__next-route-announcer__");
    announcer?.removeAttribute("role");
    announcer?.setAttribute("aria-live", "polite");
    finishMorph();
  }, [pathname]);

  useEffect(() => {
    if (typeof document.startViewTransition !== "function") document.documentElement.dataset.noVt = "";
  }, []);

  return null;
}
