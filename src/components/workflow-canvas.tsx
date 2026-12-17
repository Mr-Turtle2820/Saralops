"use client";

import { PauseIcon, PlayIcon, RefreshIcon, Tick02Icon } from "@hugeicons/core-free-icons";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { nodeSize, type Graph, type GraphNode } from "@/lib/n8n-graph";
import { dotted, errorInk, lineStyle } from "./canvas-style";
import { Icon } from "./icon";
import { NodeIcon } from "./node-icon";
import { SharedPart } from "./shared-part";

const stepTime = 800;
/** The dots take this long over each stage, then rest before the next lap. */
const stageTime = 1400;
const restTime = 1800;

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (listener: () => void) => {
  const query = matchMedia(reducedQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
};

type Status = "idle" | "running" | "done" | "skipped";
type Tip = { node: number; left: number; top?: number; bottom?: number };

const count = (items: number) => `${items.toLocaleString("en-US")} ${items === 1 ? "item" : "items"}`;
const time = (ms: number) => (ms < 1000 ? `${ms} ms` : `${(ms / 1000).toFixed(1)} s`);

/**
 * A workflow on an n8n-style canvas. Run lights the nodes up in the order n8n would, with made-up data.
 * On narrow screens it becomes a list of the same steps. `autoPlay` runs it once, when it scrolls into view.
 */
/** `slug` lets the card picture of this workflow turn into this canvas when you open it. */
export function WorkflowCanvas({ graph, slug, autoPlay = false }: { graph: Graph; slug?: string; autoPlay?: boolean }) {
  const { width, height, nodes, lines, order, summary } = graph;
  const tipId = useId();
  const figure = useRef<HTMLElement>(null);
  const reduced = useSyncExternalStore(subscribeReduced, () => matchMedia(reducedQuery).matches, () => false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  /** Position in `order` of the node that is running. Null before a run, `order.length` after it. */
  const [step, setStep] = useState<number | null>(null);
  const [tip, setTip] = useState<Tip | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const finished = step !== null && step >= order.length;
  const busy = step !== null && !finished;
  const run = () => !busy && setStep(reduced ? order.length : 0);

  const autoRun = useRef(autoPlay);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (autoRun.current && entry.intersectionRatio >= 0.5) {
          autoRun.current = false;
          setStep(matchMedia(reducedQuery).matches ? order.length : 0);
        }
      },
      { threshold: [0, 0.5] },
    );
    observer.observe(figure.current!);
    return () => observer.disconnect();
  }, [order.length]);

  useEffect(() => {
    if (step === null || step >= order.length) return;
    const timer = setTimeout(() => setStep(step + 1), stepTime);
    return () => clearTimeout(timer);
  }, [step, order.length]);

  const status = (node: number): Status => {
    if (step === null) return "idle";
    const at = order.indexOf(node);
    if (at === -1) {
      // A helper works while the node it belongs to does.
      const helped = lines.find((line) => line.from === node && line.kind === "sub");
      return helped ? status(helped.to) : finished ? "skipped" : "idle";
    }
    return at < step ? "done" : at === step ? "running" : "idle";
  };

  const show = (node: number, target: HTMLElement) => {
    clearTimeout(hideTimer.current);
    const frame = figure.current!.getBoundingClientRect();
    const box = target.getBoundingClientRect();
    const half = tipWidth / 2;
    const middle = box.left + box.width / 2 - frame.left;
    setTip({
      node,
      left: Math.min(Math.max(middle - half, 8), frame.width - tipWidth - 8),
      // Away from whichever edge is nearer, so it never covers the node it explains.
      ...(nodes[node].y < height / 3 ? { top: box.bottom - frame.top + 8 } : { bottom: frame.bottom - box.top + 8 }),
    });
  };
  // A short wait lets the pointer travel from the node onto the tooltip.
  const hide = () => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setTip(null), 120);
  };

  const units = (n: number) => `calc(var(--u) * ${n})`;
  const total = order.reduce((sum, i) => sum + nodes[i].sample!.ms, 0);
  const tooltip = (
    <>
      {tip && (
        <div
          id={tipId}
          role="tooltip"
          className="appear absolute z-20 hidden rounded-[12px] border border-line bg-surface p-4 text-[0.875rem] shadow-[0_8px_28px_#0000002e] @2xl:block"
          style={{ ...tip, width: tipWidth }}
          onPointerEnter={() => clearTimeout(hideTimer.current)}
          onPointerLeave={hide}
        >
          <NodeDetails node={nodes[tip.node]} />
        </div>
      )}
    </>
  );

  return (
    <figure
      ref={figure}
      role="group"
      aria-label={summary}
      className="@container relative"
      onKeyDown={(event) => event.key === "Escape" && setTip(null)}
    >
      <Shared slug={slug}>
      <div data-part={slug && `workflow-${slug}-canvas`} className="card overflow-hidden rounded-[16px]">
        {/* Wide: the canvas. --u is one n8n unit; it stops shrinking before the words get too small, and scrolls instead. */}
        <div className={`hidden overflow-x-auto overflow-y-hidden @2xl:block ${dotted}`} tabIndex={-1} onScroll={() => setTip(null)}>
          <div
            className="mx-auto [container-type:inline-size]"
            style={{ width: `clamp(${width * 0.54}px, 100%, ${width * 0.86}px)` }}
          >
            <div className="relative" style={{ "--u": `calc(100cqw / ${width})`, height: units(height) } as CSSProperties}>
              <svg viewBox={`0 0 ${width} ${height}`} className="absolute inset-0 size-full" fill="none" aria-hidden="true">
                {lines.map(({ from, to, kind, path }, i) => {
                  const used = kind !== "error" && status(from) === "done" && ["running", "done"].includes(status(to));
                  return (
                    <path
                      key={i}
                      d={path}
                      {...lineStyle[kind]}
                      {...(used && { stroke: "var(--key-number)" })}
                      strokeWidth={3}
                      className="transition-[stroke] duration-300 motion-reduce:transition-none"
                    />
                  );
                })}
              </svg>
              {step === null && !reduced && <Packets graph={graph} playing={inView && !paused} />}
              {lines.map(
                ({ label, kind }, i) =>
                  label && (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="absolute -translate-y-1/2 rounded-[4px] bg-card px-1 text-[0.6875rem] leading-[1.3] text-muted"
                      style={{ left: units(label.x), top: units(label.y), ...(kind === "error" && { color: errorInk }) }}
                    >
                      {label.text}
                    </span>
                  ),
              )}
              <ol>
                {listed(graph).map((i) => {
                  const node = nodes[i];
                  const state = status(i);
                  return (
                    <li key={node.name} className="contents">
                      <button
                        type="button"
                        aria-label={`${node.name}. ${node.kind}, ${node.operation}.${node.when ? ` ${node.when}.` : ""}${spoken(state, node)}`}
                        aria-describedby={tip?.node === i ? tipId : undefined}
                        onPointerEnter={(event) => event.pointerType === "mouse" && show(i, event.currentTarget)}
                        onPointerLeave={hide}
                        onFocus={(event) => show(i, event.currentTarget)}
                        onBlur={hide}
                        onClick={(event) => show(i, event.currentTarget)}
                        className={nodeLook(node, state)}
                        style={{
                          left: units(node.x),
                          top: units(node.y),
                          width: units(nodeSize),
                          height: units(nodeSize),
                          fontSize: units(42),
                          borderRadius: node.shape === "trigger" ? `${units(38)} ${units(14)} ${units(14)} ${units(38)}` : node.shape === "sub" ? "50%" : units(14),
                          ...(isError(node) && { borderColor: errorInk }),
                        }}
                      >
                        <NodeIcon icon={node.icon} />
                        {state === "done" && <Check className="-top-1.5 -right-1.5 size-5" />}
                      </button>
                      <span
                        aria-hidden="true"
                        className={`absolute flex -translate-x-1/2 flex-col items-center text-center ${node.nameOnTop ? "-translate-y-full" : ""}`}
                        style={{ left: units(node.x + nodeSize / 2), top: units(node.nameOnTop ? node.y - 10 : node.y + nodeSize + 10), width: units(node.shape === "sub" ? 150 : 196) }}
                      >
                        <span className="line-clamp-2 text-[clamp(0.75rem,calc(var(--u)*21),0.9375rem)] leading-[1.25] font-medium">{node.name}</span>
                        <span className="mt-0.5 line-clamp-2 text-[clamp(0.6875rem,calc(var(--u)*18),0.8125rem)] leading-[1.3] text-muted tabular-nums">
                          <Result node={node} state={state} />
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>

        {/* Narrow: the same steps, top to bottom. */}
        <ol className={`p-5 @2xl:hidden ${dotted}`}>
          {listed(graph).map((i, row, all) => {
            const node = nodes[i];
            const state = status(i);
            return (
              <li key={node.name} className={`relative flex gap-4 pb-7 last:pb-0 ${node.aside ? "ml-8" : ""}`}>
                {/* The main line, running on past any side branches. */}
                {all.slice(row + 1).some((next) => !nodes[next].aside) && (
                  <span
                    className={`absolute bottom-0 w-0.5 -translate-x-1/2 ${node.aside ? "top-0 -left-2" : "top-12 left-6"} ${status(all.slice(0, row + 1).findLast((i) => !nodes[i].aside) ?? i) === "done" ? "bg-key" : "bg-muted/60"}`}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`${nodeLook(node, state)} !relative size-12 flex-none text-[1.25rem] ${node.shape === "trigger" ? "rounded-[18px_8px_8px_18px]" : node.shape === "sub" ? "rounded-full" : "rounded-[8px]"}`}
                  style={isError(node) ? { borderColor: errorInk } : undefined}
                  aria-hidden="true"
                >
                  <NodeIcon icon={node.icon} />
                  {state === "done" && <Check className="-top-1.5 -right-1.5 size-5" />}
                </span>
                <span className="min-w-0 pt-0.5">
                  {node.when && (
                    <span className="mb-0.5 block text-[0.8125rem] text-muted" style={isError(node) ? { color: errorInk } : undefined}>
                      {node.when}
                    </span>
                  )}
                  <span className="block leading-snug font-medium">{node.name}</span>
                  <span className="block text-[0.875rem] text-muted tabular-nums">
                    <Result node={node} state={state} />
                  </span>
                  <span className="sr-only">{spoken(state, node)}</span>
                </span>
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-center gap-2.5 border-t border-line px-4 py-3">
          <button
            type="button"
            onClick={run}
            // Not `disabled`, and the same for Reset: a disabled button drops the keyboard focus it has.
            aria-disabled={busy}
            className="press inline-flex h-11 items-center gap-2 rounded-[8px] bg-accent pr-5 pl-4 font-medium text-accent-fg aria-disabled:cursor-default"
          >
            <Icon icon={PlayIcon} />
            {step === null ? "Run" : finished ? "Run again" : "Running"}
          </button>
          <button
            type="button"
            onClick={() => setStep(null)}
            aria-disabled={step === null}
            className="press inline-flex h-11 items-center gap-2 rounded-[8px] border border-line px-4 aria-disabled:cursor-default aria-disabled:text-muted"
          >
            <Icon icon={RefreshIcon} />
            Reset
          </button>
          {!reduced && step === null && (
            <button
              type="button"
              aria-pressed={paused}
              aria-label="Pause the moving dots"
              title={paused ? "Let the dots move" : "Pause the moving dots"}
              onClick={() => setPaused(!paused)}
              className="press hidden size-11 place-items-center rounded-[8px] border border-line @2xl:grid"
            >
              <Icon icon={paused ? PlayIcon : PauseIcon} />
            </button>
          )}
          <p role="status" className="ml-auto text-[0.875rem] text-muted tabular-nums">
            {finished
              ? `Finished in ${time(total)}`
              : step !== null && <span aria-hidden="true">{`Step ${step + 1} of ${order.length}`}</span>}
          </p>
        </div>
      </div>
      </Shared>
      {tooltip}
      <figcaption className="mt-3 text-[0.875rem] leading-relaxed text-muted">
        Drawn from the n8n file. The run is a sample with made-up data. App names and logos belong to their owners.
      </figcaption>
    </figure>
  );
}

const tipWidth = 288;

const Shared = ({ slug, children }: { slug?: string; children: React.ReactNode }) =>
  slug ? (
    <SharedPart slug={slug} part="canvas">
      {children}
    </SharedPart>
  ) : (
    children
  );

const isError = (node: GraphNode) => !node.sample && node.shape !== "sub";

const nodeLook = (node: GraphNode, state: Status) =>
  [
    "absolute grid place-items-center border transition-[border-color,box-shadow,opacity] duration-300 motion-reduce:transition-none",
    node.shape === "trigger" ? "bg-accent text-accent-fg" : "bg-bg text-text",
    isError(node) ? "border-dashed" : state === "running" || state === "done" ? "border-key" : node.shape === "trigger" ? "border-transparent" : "border-line",
    state === "running" && "shadow-[0_0_0_4px_var(--accent-soft),0_0_0_5px_var(--key-number)]",
    state === "skipped" && "opacity-60",
  ]
    .filter(Boolean)
    .join(" ");

const spoken = (state: Status, { sample }: GraphNode) =>
  state === "done" && sample ? ` Done, ${count(sample.items)}, ${time(sample.ms)}.` : state === "skipped" ? " Not needed in this run." : "";

/** The line under a node's name: what it does, then how it went. */
function Result({ node, state }: { node: GraphNode; state: Status }) {
  if (state === "done" && node.sample) return `${count(node.sample.items)}, ${time(node.sample.ms)}`;
  return state === "skipped" ? "Not needed this time" : node.operation;
}

function Check({ className }: { className: string }) {
  return (
    <span className={`appear absolute grid place-items-center rounded-full bg-key text-bg ${className}`}>
      <Icon icon={Tick02Icon} size={14} />
    </span>
  );
}

function NodeDetails({ node }: { node: GraphNode }) {
  const { columns, rows, items } = node.sample ?? {};
  return (
    <>
      <p className="text-[0.8125rem] text-muted">{node.kind}</p>
      <p className="mt-1 leading-relaxed">{node.does}</p>
      {node.sample && (
        <div className="mt-3 border-t border-line pt-3 text-[0.8125rem]">
          <p className="font-medium">
            {count(items!)} <span className="font-normal text-muted">in the sample run</span>
          </p>
          {columns && rows && (
            <table className="mt-1.5 w-full table-fixed text-left">
              <thead className="text-muted">
                <tr>
                  {columns.map((column) => (
                    <th key={column} className="truncate py-1 pr-2 font-normal">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i} className="border-t border-line">
                    {row.map((value, j) => (
                      <td key={j} className="truncate py-1 pr-2">
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </>
  );
}

/** Nodes as you would explain them: the main line, with each side branch right after the step it leaves from. */
const listed = ({ nodes, lines, order }: Graph) => {
  const list: number[] = [];
  const visit = (i: number) => {
    if (list.includes(i)) return;
    list.push(i);
    for (const { from, to, kind } of lines) {
      const next = kind === "sub" ? (to === i ? from : undefined) : from === i ? to : undefined;
      if (next !== undefined && (nodes[next].aside || !order.includes(next))) visit(next);
    }
  };
  order.filter((i) => !nodes[i].aside).forEach(visit);
  nodes.forEach((_, i) => visit(i));
  return list;
};

/** Small dots that travel the lines in running order, stage by stage, then rest. */
function Packets({ graph: { width, height, lines, order }, playing }: { graph: Graph; playing: boolean }) {
  const group = useRef<SVGGElement>(null);
  const moving = useMemo(() => {
    const stage = new Map<number, number>();
    for (const i of order) {
      const before = lines.filter((line) => line.to === i && line.kind === "main" && stage.has(line.from)).map((line) => stage.get(line.from)! + 1);
      stage.set(i, Math.max(0, ...before));
    }
    return lines.filter(({ kind, from }) => kind === "main" && stage.has(from)).map(({ path, from }) => ({ path, stage: stage.get(from)! }));
  }, [lines, order]);

  useEffect(() => {
    if (!playing) return;
    const lap = (Math.max(...moving.map(({ stage }) => stage)) + 1) * stageTime + restTime;
    const running = [...group.current!.children].map((path, i) => {
      const start = (moving[i].stage * stageTime) / lap;
      const end = start + stageTime / lap;
      return path.animate(
        [
          { offset: 0, opacity: 0, strokeDashoffset: 0 },
          { offset: start, opacity: 0, strokeDashoffset: 0 },
          { offset: start + 0.004, opacity: 1, strokeDashoffset: 0, easing: "cubic-bezier(0.45, 0, 0.55, 1)" },
          { offset: end - 0.004, opacity: 1, strokeDashoffset: -100 },
          { offset: end, opacity: 0, strokeDashoffset: -100 },
          { offset: 1, opacity: 0, strokeDashoffset: -100 },
        ],
        { duration: lap, iterations: Infinity },
      );
    });
    return () => running.forEach((animation) => animation.cancel());
  }, [playing, moving]);

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="pointer-events-none absolute inset-0 size-full" fill="none" aria-hidden="true">
      <g ref={group}>
        {moving.map(({ path }, i) => (
          // A dash of no length with round ends is a dot, and moving the dash moves the dot along the line.
          <path key={i} d={path} pathLength={100} opacity={0} stroke="var(--key-number)" strokeWidth={12} strokeLinecap="round" strokeDasharray="0.01 200" />
        ))}
      </g>
    </svg>
  );
}
