import type { CSSProperties } from "react";
import { nodeSize, type MiniGraph } from "@/lib/n8n-graph";
import { dotted, lineStyle } from "./canvas-style";
import { NodeIcon } from "./node-icon";

const size = nodeSize * 1.16;

/** A workflow's real shape as a small, still picture. Decorative: the title beside it says what it is. */
export function MiniCanvas({ graph, className = "" }: { graph: MiniGraph; className?: string }) {
  const { width, height, nodes, lines } = graph;
  const units = (n: number) => `calc(var(--u) * ${n})`;
  return (
    <div className={`grid place-items-center overflow-hidden rounded-[10px] border border-line bg-bg [container-type:size] ${dotted} ${className}`} aria-hidden="true">
      {/* --u is one canvas unit, as large as fits both ways. */}
      <div
        className="relative"
        style={{ "--u": `min(100cqw / ${width}, 100cqh / ${height}, 0.5px)`, width: units(width), height: units(height), fontSize: units(58) } as CSSProperties}
      >
        <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full" fill="none">
          {lines.map(({ kind, path }, i) => (
            <path key={i} d={path} {...lineStyle[kind]} strokeWidth={5} />
          ))}
        </svg>
        {nodes.map(({ icon, shape, x, y }, i) => (
          <span
            key={i}
            className={`absolute grid place-items-center ${shape === "trigger" ? "bg-accent text-accent-fg" : "bg-surface inset-ring inset-ring-line"}`}
            style={{
              left: units(x - (size - nodeSize) / 2),
              top: units(y - (size - nodeSize) / 2),
              width: units(size),
              height: units(size),
              borderRadius: shape === "trigger" ? `${units(44)} ${units(20)} ${units(20)} ${units(44)}` : shape === "sub" ? "50%" : units(20),
            }}
          >
            <NodeIcon icon={icon} />
          </span>
        ))}
      </div>
    </div>
  );
}
