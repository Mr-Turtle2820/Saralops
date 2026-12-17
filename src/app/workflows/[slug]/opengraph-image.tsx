import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement } from "react";
import { glyphs } from "@/components/node-icon";
import { site } from "@/config/site";
import { getWorkflow, workflows } from "@/content/workflows";
import { formatPrice } from "@/lib/format";
import { mix } from "@/lib/color";
import type { NodeIcon } from "@/lib/n8n-nodes";
import { siteTheme } from "@/lib/theme";
import { appLogos, getGraph } from "@/lib/workflow-graphs";

export const alt = "The workflow’s name, its price and its main steps";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export const generateStaticParams = () => workflows.map(({ slug }) => ({ slug }));

const font = await readFile(join(process.cwd(), "src/app/fonts/GeneralSans-Medium.ttf"));
// Share images are always dark: the sites that show them don't say which mode the reader uses.
const t = siteTheme.dark.tokens;
const wire = mix(t.bg, t.text, 0.22);

/** The image renderer can't use the icon components, so this draws the same path data directly. */
function Glyph({ icon, color }: { icon: NodeIcon; color: string }) {
  if ("letter" in icon) return <span style={{ fontSize: 44, color }}>{icon.letter}</span>;
  if ("app" in icon)
    return (
      <svg width="40" height="40" viewBox="0 0 24 24" fill={color}>
        <path d={appLogos().find(({ slug }) => slug === icon.app)!.path} />
      </svg>
    );
  return (
    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" color={color}>
      {glyphs[icon.glyph].map(([tag, attributes], i) => createElement(tag, { ...attributes, key: i, stroke: color, strokeWidth: 1.5 }))}
    </svg>
  );
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const workflow = getWorkflow((await params).slug);
  if (!workflow) notFound();
  const graph = getGraph(workflow.slug);
  const steps = graph ? graph.order.map((i) => graph.nodes[i]).filter((node) => !node.aside).slice(0, 7) : [];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: t.bg,
          color: t.text,
          fontFamily: "General Sans",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 34 }}>
          <span>{site.name}</span>
          <span style={{ color: t["text-muted"] }}>n8n workflow</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
          {steps.map(({ name, icon }, i) => (
            <div key={name} style={{ display: "flex", alignItems: "center", flexGrow: i ? 1 : 0 }}>
              {i > 0 && <div style={{ height: 4, flexGrow: 1, background: wire }} />}
              <div
                style={{
                  width: 104,
                  height: 104,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: i ? 16 : "40px 16px 16px 40px",
                  background: i ? t.surface : t.accent,
                  border: `2px solid ${i ? wire : t.accent}`,
                }}
              >
                <Glyph icon={icon} color={i ? t.text : t["accent-fg"]} />
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40 }}>
          <span style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5, maxWidth: 780 }}>{workflow.title}</span>
          <span style={{ fontSize: 76, lineHeight: 1.05, letterSpacing: -2.5, color: t.accent }}>
            {workflow.isFree ? "Free" : formatPrice(workflow.price)}
          </span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "General Sans", data: font, weight: 500, style: "normal" }] },
  );
}
