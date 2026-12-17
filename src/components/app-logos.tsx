import { appLogos } from "@/lib/workflow-graphs";

/** The app logos, once per page, for every <NodeIcon /> to point at. Shown only to say which apps a workflow connects to. */
export function AppLogos() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      {appLogos().map(({ slug, path }) => (
        <symbol key={slug} id={`app-${slug}`} viewBox="0 0 24 24">
          <path d={path} />
        </symbol>
      ))}
    </svg>
  );
}
