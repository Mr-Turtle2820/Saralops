/**
 * Turns an n8n export into the drawing on the site. Build time only, and pure, so `npm run check:site` can test it.
 *
 * The export is the product, so `stripExport` is the safety line: it builds new objects from a list of allowed fields
 * (name, type, position, connections, and whether a node has an error output). Everything else in the file, such as
 * parameters, credentials, IDs, webhook paths and pinned data, is never copied, so it can't reach the browser.
 */

import { describeNode, type NodeIcon } from "./n8n-nodes.ts";

type StrippedNode = { name: string; type: string; x: number; y: number };
/** `output` is which of the node's outputs the line leaves from. `main` lines carry data, `sub` ones plug in a helper. */
type StrippedLine = { from: number; to: number; output: number; kind: "main" | "error" | "sub" };
export type StrippedExport = { nodes: StrippedNode[]; lines: StrippedLine[] };

/** What a node did in the made-up run shown on the site. */
export type Sample = { items: number; ms: number; columns?: string[]; rows?: string[][] };
/** Our own words about a node, keyed by its name. Everything is optional: the node type supplies defaults. */
export type NodeNote = { operation?: string; does?: string; outputs?: string[]; sample?: Partial<Sample> };

export type GraphNode = {
  name: string;
  /** "Gmail Trigger", "IF". */
  kind: string;
  icon: NodeIcon;
  shape: "trigger" | "step" | "sub";
  x: number;
  y: number;
  operation: string;
  does: string;
  /** Missing on nodes the sample run never reaches, such as an error branch. */
  sample?: Sample;
  /** How the run gets here when it isn't simply the next step: "If “Read details” fails". */
  when?: string;
  /** Off the main line: a "false" branch, an error branch or a helper. */
  aside: boolean;
  /** The name goes on top where helper lines come out underneath. */
  nameOnTop: boolean;
};
export type GraphLine = { from: number; to: number; kind: StrippedLine["kind"]; path: string; label?: { text: string; x: number; y: number } };
export type Graph = { width: number; height: number; nodes: GraphNode[]; lines: GraphLine[]; order: number[]; summary: string };

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

/** How many ordinary outputs a node type has. Anything after them is its error output. */
const outputCount: Record<string, number> = { if: 2, splitInBatches: 2, compareDatasets: 4 };
const shortType = (type: string) => type.slice(type.lastIndexOf(".") + 1);

export function stripExport(raw: unknown, file = "export"): StrippedExport {
  const fail = (why: string): never => {
    throw new Error(`${file}: ${why}. Export it again from n8n with Download.`);
  };
  if (!isRecord(raw) || !Array.isArray(raw.nodes) || !isRecord(raw.connections)) return fail("this isn't an n8n workflow export");

  const nodes: StrippedNode[] = [];
  const hasErrorOutput = new Set<string>();
  for (const node of raw.nodes) {
    if (!isRecord(node) || typeof node.name !== "string" || typeof node.type !== "string" || !Array.isArray(node.position))
      return fail("a node has no name, type or position");
    if (shortType(node.type) === "stickyNote") continue;
    nodes.push({ name: node.name, type: node.type, x: Number(node.position[0]), y: Number(node.position[1]) });
    if (node.onError === "continueErrorOutput") hasErrorOutput.add(node.name);
  }
  if (nodes.length === 0) fail("the workflow has no nodes");

  const indexOf = new Map(nodes.map(({ name }, i) => [name, i]));
  const lines: StrippedLine[] = [];
  for (const [name, byType] of Object.entries(raw.connections)) {
    const from = indexOf.get(name);
    if (from === undefined || !isRecord(byType)) continue;
    for (const [type, outputs] of Object.entries(byType)) {
      if (!Array.isArray(outputs)) continue;
      const short = shortType(nodes[from].type);
      // shortcut: a Switch's output count is in its parameters, which we don't read, so its last connected output is taken
      // as the error one. If that output isn't connected in a real export, name the outputs in canvas-notes.ts instead.
      const errorAt = !hasErrorOutput.has(name) ? -1 : short === "switch" ? outputs.length - 1 : (outputCount[short] ?? 1);
      outputs.forEach((targets, output) => {
        for (const target of Array.isArray(targets) ? targets : []) {
          const to = isRecord(target) ? indexOf.get(String(target.node)) : undefined;
          if (to !== undefined) lines.push({ from, to, output, kind: type !== "main" ? "sub" : output === errorAt ? "error" : "main" });
        }
      });
    }
  }
  return { nodes, lines };
}

/* ---------- Layout, in n8n's own units: a node is 96 wide and its name goes underneath ---------- */

export const nodeSize = 96;
/** Room under a node for its name and operation. */
export const labelSpace = 96;
const margin = { x: 72, top: 48 };
const clearance = { x: 190, y: nodeSize + labelSpace };

/** Spreads the canvas just enough that no two neighbours touch, however tightly the original was packed. */
const spread = (nodes: StrippedNode[], helpers: Set<number>) => {
  let x = 1;
  let y = 1;
  nodes.forEach((a, i) =>
    nodes.slice(i + 1).forEach((b, j) => {
      // Helpers hang under another node, side by side, and n8n packs them closer.
      const near = helpers.has(i) && helpers.has(i + 1 + j) ? 140 : clearance.x;
      const dx = Math.abs(a.x - b.x);
      const dy = Math.abs(a.y - b.y);
      if (dx < nodeSize && dy > 0) y = Math.max(y, clearance.y / dy);
      else if (dy < nodeSize && dx > 0) x = Math.max(x, near / dx);
    }),
  );
  return { x: Math.min(x, 3), y: Math.min(y, 3) };
};

/** Everything the data can reach without something failing, in the order n8n runs it: a branch at a time, top first. */
const runOrder = ({ nodes, lines }: StrippedExport) => {
  const data = lines.filter(({ kind }) => kind === "main");
  const helpers = new Set(lines.filter(({ kind }) => kind === "sub").map(({ from }) => from));
  const hasInput = new Set(lines.filter(({ kind }) => kind !== "sub").map(({ to }) => to));
  const starts = nodes.map((_, i) => i).filter((i) => !hasInput.has(i) && !helpers.has(i));
  const follow = (from: number) => data.filter((line) => line.from === from).sort((a, b) => a.output - b.output || nodes[a.to].y - nodes[b.to].y);

  const reachable = new Set<number>();
  const reach = (i: number) => {
    if (reachable.has(i)) return;
    reachable.add(i);
    follow(i).forEach(({ to }) => reach(to));
  };
  starts.forEach(reach);

  const order: number[] = [];
  const waiting = [...starts];
  while (waiting.length > 0) {
    // A node with several inputs runs after all of them. In a loop nothing is ever ready, so take the next one anyway.
    const ready = waiting.findIndex((i) => data.every((line) => line.to !== i || !reachable.has(line.from) || order.includes(line.from)));
    const [i] = waiting.splice(Math.max(ready, 0), 1);
    if (order.includes(i)) continue;
    order.push(i);
    waiting.unshift(...follow(i).map(({ to }) => to).filter((to) => !order.includes(to)));
  }
  return order;
};

export function buildGraph(stripped: StrippedExport, notes: Record<string, NodeNote> = {}): Graph {
  const { nodes, lines } = stripped;
  const helpers = new Set(lines.filter(({ kind }) => kind === "sub").map(({ from }) => from));
  const scale = spread(nodes, helpers);
  const left = Math.min(...nodes.map(({ x }) => x * scale.x));
  const top = Math.min(...nodes.map(({ y }) => y * scale.y));
  const at = nodes.map(({ x, y }) => ({ x: Math.round(x * scale.x - left + margin.x), y: Math.round(y * scale.y - top + (helpers.size > 0 ? labelSpace + 8 : margin.top)) }));
  const order = runOrder(stripped);
  const described = nodes.map(({ type }) => describeNode(type));

  /** Outputs sit on the right edge, evenly spaced. */
  const outputs = nodes.map((_, i) => Math.max(described[i].outputs?.length ?? 1, 1 + Math.max(0, ...lines.filter((l) => l.from === i && l.kind !== "sub").map((l) => l.output))));
  const outputName = ({ from, output, kind }: StrippedLine) => {
    if (kind === "error") return "error";
    const names = notes[nodes[from].name]?.outputs ?? described[from].outputs;
    return names?.[output] ?? (outputs[from] > 1 && !lines.some((l) => l.from === from && l.kind === "error") ? String(output) : undefined);
  };

  const half = nodeSize / 2;
  const drawn = lines.map((line): GraphLine => {
    const { from, to, output, kind } = line;
    const a = at[from];
    const b = at[to];
    if (kind === "sub") {
      const [sx, sy, tx, ty] = [a.x + half, a.y, b.x + half, b.y + nodeSize];
      const pull = Math.max(30, (sy - ty) / 2);
      return { from, to, kind, path: `M${sx} ${sy}C${sx} ${sy - pull} ${tx} ${ty + pull} ${tx} ${ty}` };
    }
    const sx = a.x + nodeSize;
    const sy = a.y + half + (output - (outputs[from] - 1) / 2) * 34;
    const [tx, ty] = [b.x, b.y + half];
    const text = outputName(line);
    const label = text ? { text, x: sx + 14, y: sy } : undefined;
    // A line that goes back, as in a loop, swings below the nodes.
    const path =
      tx < sx
        ? `M${sx} ${sy}C${sx + 130} ${sy + 210} ${tx - 130} ${ty + 210} ${tx} ${ty}`
        : `M${sx} ${sy}C${sx + Math.max(40, (tx - sx) * 0.55)} ${sy} ${tx - Math.max(40, (tx - sx) * 0.55)} ${ty} ${tx} ${ty}`;
    return { from, to, kind, path, label };
  });

  const samples = new Map<number, Sample>();
  for (const i of order) {
    const into = lines.find((line) => line.to === i && line.kind === "main" && samples.has(line.from));
    const note = notes[nodes[i].name]?.sample;
    samples.set(i, { ...note, items: note?.items ?? (into ? samples.get(into.from)!.items : 1), ms: note?.ms ?? described[i].ms });
  }

  const when = (i: number) => {
    const helped = lines.find((line) => line.from === i && line.kind === "sub");
    if (helped) return `Used by “${nodes[helped.to].name}”`;
    const [only, ...others] = lines.filter((line) => line.to === i && line.kind !== "sub");
    if (!only || others.length > 0) return undefined;
    const from = `“${nodes[only.from].name}”`;
    return only.kind === "error" ? `If ${from} fails` : outputName(only) && `If ${from} is ${outputName(only)}`;
  };
  const aside = (i: number) => {
    const into = lines.filter((line) => line.to === i && line.kind !== "sub");
    return helpers.has(i) || (into.length > 0 && into.every(({ kind, output }) => kind === "error" || output > 0));
  };

  const names = order.filter((i) => !aside(i)).map((i) => nodes[i].name);
  const errors = lines.some(({ kind }) => kind === "error") ? " It also has a path for errors." : "";
  return {
    width: Math.max(...at.map(({ x }) => x)) + nodeSize + margin.x,
    height: Math.max(...at.map(({ y }) => y)) + nodeSize + labelSpace,
    nodes: nodes.map(({ name }, i) => ({
      name,
      kind: described[i].kind,
      icon: described[i].icon,
      shape: helpers.has(i) ? "sub" : described[i].trigger ? "trigger" : "step",
      ...at[i],
      operation: notes[name]?.operation ?? described[i].operation,
      does: notes[name]?.does ?? described[i].does,
      sample: samples.get(i),
      when: when(i),
      aside: aside(i),
      nameOnTop: lines.some((line) => line.to === i && line.kind === "sub"),
    })),
    lines: drawn,
    order,
    summary: `${names.length}-step workflow: ${names.join(", ")}.${errors}`,
  };
}

/** The little picture on cards: no words, so none of them are sent. */
export type MiniGraph = { width: number; height: number; nodes: Pick<GraphNode, "icon" | "shape" | "x" | "y">[]; lines: Pick<GraphLine, "kind" | "path">[] };

export const toMini = ({ width, height, nodes, lines }: Graph): MiniGraph => ({
  width,
  height: height - labelSpace + margin.top,
  nodes: nodes.map(({ icon, shape, x, y }) => ({ icon, shape, x, y })),
  lines: lines.map(({ kind, path }) => ({ kind, path })),
});
