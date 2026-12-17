"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { duration, ease, prefersReducedMotion } from "./motion";
import { siteTheme, themeKey, type Mode } from "./theme";

const listeners = new Set<() => void>();
const current = (): Mode => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

const apply = (mode: Mode) => {
  document.documentElement.dataset.theme = mode;
  listeners.forEach((listener) => listener());
};

const saved = () => {
  try {
    return localStorage.getItem(themeKey);
  } catch {
    return null; // Storage can be blocked. The system preference still works.
  }
};

// Follow the system while the visitor hasn't chosen for themselves. Once per page load, whatever the page shows.
if (typeof window !== "undefined") {
  const system = matchMedia("(prefers-color-scheme: light)");
  system.addEventListener("change", () => {
    if (!saved()) apply(system.matches ? "light" : "dark");
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/**
 * The palette in use, for things CSS can't recolour, such as the WebGL orb. The server can't know the mode and says dark,
 * so anything that is in the HTML must get its colours from CSS variables instead, or light visitors would see it flash.
 */
export const useSitePalette = () => siteTheme[useSyncExternalStore(subscribe, current, () => "dark" as const)];

let revealing = false;

/**
 * The new mode grows as a circle from the button that was pressed, over the whole page, orb and canvases included.
 * Instant under reduced motion; a short cross-fade where the browser has no view transitions.
 */
export const toggleMode = (from?: Element) => {
  // A click during the reveal is ignored rather than starting a second one over the first.
  if (revealing) return;
  const next = current() === "dark" ? "light" : "dark";
  try {
    localStorage.setItem(themeKey, next);
  } catch {
    // The choice still applies to this visit.
  }
  const root = document.documentElement;
  if (prefersReducedMotion()) return apply(next);
  if (typeof document.startViewTransition !== "function") {
    root.dataset.themeFade = "";
    apply(next);
    setTimeout(() => delete root.dataset.themeFade, duration.fallback);
    return;
  }
  const box = from?.getBoundingClientRect();
  const x = box ? box.left + box.width / 2 : innerWidth - 40;
  const y = box ? box.top + box.height / 2 : 40;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  revealing = true;
  // Only the page as a whole takes part, so the circle uncovers everything, header and background included.
  root.dataset.reveal = "";
  // The swap happens inside the callback, so the browser's picture of the new state is exactly the new mode.
  const transition = document.startViewTransition(() => flushSync(() => apply(next)));
  transition.ready.then(() =>
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: duration.reveal, easing: `cubic-bezier(${ease.inOut.join(",")})`, pseudoElement: "::view-transition-new(root)" },
    ),
  );
  transition.finished.finally(() => {
    delete root.dataset.reveal;
    revealing = false;
  });
};
