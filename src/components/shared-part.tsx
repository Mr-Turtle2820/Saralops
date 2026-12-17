"use client";

import { ViewTransition, type ReactNode } from "react";

type Part = "title" | "price" | "canvas";

/**
 * One part of a workflow card and its counterpart on the workflow's page share a view transition name, so on a
 * navigation between them the one turns into the other (and back again on Back).
 */
export function SharedPart({ slug, part, children }: { slug: string; part: Part; children: ReactNode }) {
  const id = `workflow-${slug}-${part}`;
  return (
    <ViewTransition
      name={id}
      share={part === "price" ? "morph morph-price" : "morph"}
      // Out of every other transition, such as the page's own entrance.
      default="none"
      // The block it arrives in skips its own entrance and lets the morph do it (data-enter in globals.css). The mark
      // stays until the next navigation: taking it off sooner would start that entrance after the morph.
      onShare={() => document.querySelectorAll(`[data-part="${id}"]`).forEach((part) => part.setAttribute("data-shared", ""))}
    >
      {children}
    </ViewTransition>
  );
}
