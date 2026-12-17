import Link from "next/link";
import type { ReactNode } from "react";
import type { Workflow } from "@/content/workflows";
import type { MiniGraph } from "@/lib/n8n-graph";
import { Chip } from "./chip";
import { MiniCanvas } from "./mini-canvas";
import { PriceTag } from "./price-tag";
import { SharedPart } from "./shared-part";
import SpotlightCard from "./react-bits/SpotlightCard";

/** What every workflow card shows. The frame around it belongs to whoever renders it. */
type BodyProps = { workflow: Workflow; mini?: MiniGraph; title?: ReactNode; pitch?: boolean };

export function WorkflowCardBody({ workflow, mini, title = workflow.title, pitch = false }: BodyProps) {
  return (
    <>
      {mini && (
        <SharedPart slug={workflow.slug} part="canvas">
          <MiniCanvas graph={mini} className="min-h-28 flex-1" />
        </SharedPart>
      )}
      <SharedPart slug={workflow.slug} part="title">
        <h3 className="self-start text-[1.1875rem] leading-snug font-medium tracking-[-0.01em]">{title}</h3>
      </SharedPart>
      {pitch && <p className="-mt-1 text-[0.9375rem] leading-relaxed text-muted">{workflow.pitch}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex flex-wrap gap-1.5">
          <Chip>{workflow.category}</Chip>
          {pitch && <Chip quiet>{workflow.difficulty}</Chip>}
        </span>
        <SharedPart slug={workflow.slug} part="price">
          <span className="inline-block">
            <PriceTag amount={workflow.price} />
          </span>
        </SharedPart>
      </div>
    </>
  );
}

export function WorkflowCard({ workflow, mini }: { workflow: Workflow; mini?: MiniGraph }) {
  return (
    <SpotlightCard
      className="flex h-full flex-col gap-4 !rounded-[16px] !p-5"
      spotlightColor="var(--spotlight)"
      style={
        {
          "--spotlight-card-surface": "var(--card)",
          "--spotlight-card-border": "var(--border)",
          "--spotlight-card-shadow": "var(--card-shadow)",
        } as React.CSSProperties
      }
    >
      <WorkflowCardBody
        workflow={workflow}
        mini={mini}
        pitch
        title={
          // The link's ::after covers the card, so the whole card is clickable but reads as one link.
          <Link
            href={`/workflows/${workflow.slug}`}
            // The whole page, not just its shell, so the card has something to turn into the moment it is clicked.
            prefetch
            className="after:absolute after:inset-0 after:rounded-[16px] focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-text"
          >
            {workflow.title}
          </Link>
        }
      />
    </SpotlightCard>
  );
}
