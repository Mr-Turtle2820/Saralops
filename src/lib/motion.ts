/**
 * The motion tokens. Every animation on the site takes its timing from here: CSS through the variables `motionCss`
 * writes into <head>, scripts by importing these.
 */

const bezier = (points: readonly number[]) => `cubic-bezier(${points.join(", ")})`;

export const ease = {
  /** Things arriving, and anything that answers the pointer. */
  out: [0.22, 1, 0.36, 1],
  /** Things moving from one place on screen to another. */
  inOut: [0.65, 0, 0.35, 1],
} as const;

/** The same curves as CSS easing strings, for element.animate() (which can't read CSS variables). */
export const easing = { out: bezier(ease.out), inOut: bezier(ease.inOut) };

/** Milliseconds. Leaving is always quicker than arriving. */
export const duration = {
  press: 120,
  hover: 180,
  nav: 280,
  exit: 180,
  enter: 380,
  reveal: 550,
  /** Between the blocks of a page as it arrives. */
  stagger: 40,
  /** The plain fade used where the browser has no view transitions. */
  fallback: 200,
} as const;

/** The nav pill: a spring that settles in the nav time without overshooting. */
export const navSpring = { type: "spring", visualDuration: duration.nav / 1000, bounce: 0 } as const;

export const motionCss = () =>
  `:root{--motion-ease-out:${bezier(ease.out)};--motion-ease-in-out:${bezier(ease.inOut)};${Object.entries(duration)
    .map(([name, ms]) => `--motion-${name}:${ms}ms`)
    .join(";")}}`;

/**
 * For <head>. Listeners run in the order they were added, and Next adds its popstate listener as soon as the router
 * mounts, before the page-transition code has loaded. So this one adds itself first and hands each Back or Forward to
 * `window.__onPop`, set by src/components/page-transitions.tsx.
 */
export const popScript = `addEventListener("popstate",function(e){window.__onPop&&window.__onPop(e)},true)`;

export const prefersReducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
