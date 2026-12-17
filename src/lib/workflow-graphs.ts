import "server-only";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { canvasNotes } from "@/content/canvas-notes";
import { getWorkflow, workflows } from "@/content/workflows";
import { buildGraph, stripExport, toMini, type Graph, type MiniGraph } from "./n8n-graph";
import type { NodeIcon } from "./n8n-nodes";

// Read while the pages are being built. The ignore comments keep these folders out of the server bundle as well:
// every page that draws a workflow is prerendered, so nothing needs them afterwards.
const read = (...path: string[]) => readFileSync(join(/*turbopackIgnore: true*/ process.cwd(), ...path), "utf8");
const logoFile = (slug: string) => join(/*turbopackIgnore: true*/ process.cwd(), "node_modules/simple-icons/icons", `${slug}.svg`);

const hasLogo = (slug: string) => /^[a-z0-9]+$/.test(slug) && existsSync(logoFile(slug));

/** Simple Icons leaves out brands that asked it to, so an app without a logo gets a lettered tile. */
const withFallback = (icon: NodeIcon, kind: string): NodeIcon => ("app" in icon && !hasLogo(icon.app) ? { letter: kind[0].toUpperCase() } : icon);

const graphs = new Map<string, Graph>();

/** The stripped drawing of a workflow's n8n export, or undefined while it has none. */
export function getGraph(slug: string): Graph | undefined {
  const file = getWorkflow(slug)?.n8nExport;
  if (!file) return undefined;
  let graph = graphs.get(slug);
  // Not cached in development, so saving a new export shows up on reload.
  if (!graph || process.env.NODE_ENV === "development") {
    graph = buildGraph(stripExport(JSON.parse(read("src/content/workflows", file)), file), canvasNotes[slug]);
    graph.nodes = graph.nodes.map((node) => ({ ...node, icon: withFallback(node.icon, node.kind) }));
    graphs.set(slug, graph);
  }
  return graph;
}

export const getMini = (slug: string): MiniGraph | undefined => {
  const graph = getGraph(slug);
  return graph && toMini(graph);
};

export const allMinis = (): Record<string, MiniGraph | undefined> => Object.fromEntries(workflows.map(({ slug }) => [slug, getMini(slug)]));

/** Path data for every app logo the catalog uses. */
export const appLogos = (): { slug: string; path: string }[] => {
  const used = new Set(workflows.flatMap(({ slug }) => (getGraph(slug)?.nodes ?? []).flatMap(({ icon }) => ("app" in icon ? [icon.app] : []))));
  return [...used].sort().map((slug) => ({ slug, path: /<path d="([^"]+)"/.exec(readFileSync(logoFile(slug), "utf8"))![1] }));
};
