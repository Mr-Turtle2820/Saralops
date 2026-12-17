"use client";

import { usePathname } from "next/navigation";
import { PageTransitions } from "./page-transitions";
import { SiteHeader } from "./site-header";

/** The parts every page shares, kept in the root layout so navigating never re-mounts them. The palette lab has its own. */
export function SiteChrome() {
  const lab = usePathname().startsWith("/design-lab");
  return (
    <>
      <PageTransitions />
      {!lab && (
        <>
          <a
            href="#content"
            // Pages you have left stay in the document, hidden, so jump to the one on screen.
            onClick={(event) => {
              event.preventDefault();
              [...document.querySelectorAll<HTMLElement>("main")].find((main) => main.checkVisibility())?.focus();
            }}
            className="sr-only z-50 rounded-[8px] bg-accent font-medium text-accent-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:px-4 focus:py-2.5"
          >
            Skip to content
          </a>
          {/* Named, so a page change leaves it exactly where it is. */}
          <div className="@container" style={{ viewTransitionName: "site-header" }}>
            <SiteHeader />
          </div>
        </>
      )}
    </>
  );
}
