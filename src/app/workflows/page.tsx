import type { Metadata } from "next";
import { Suspense } from "react";
import { AppLogos } from "@/components/app-logos";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";
import { pageMetadata } from "@/lib/metadata";
import { allMinis } from "@/lib/workflow-graphs";
import { Catalog, CatalogFromUrl } from "./catalog";

export const metadata: Metadata = pageMetadata(
  "n8n workflow catalog",
  "Browse ready-made n8n workflows by category, app, price and difficulty.",
  "/workflows",
);

export default function WorkflowsPage() {
  const minis = allMinis();
  return (
    <SiteShell>
      <AppLogos />
      <div className="container-page pt-16 @3xl:pt-24">
        <SectionHeader as="h1" title="Workflow catalog">
          Import one, connect your accounts, switch it on. These are sample listings, so titles and prices are placeholders.
        </SectionHeader>
        {/* The plain catalog is in the HTML; filters from a shared link apply once the URL can be read. */}
        <Suspense fallback={<Catalog minis={minis} />}>
          <CatalogFromUrl minis={minis} />
        </Suspense>
      </div>
    </SiteShell>
  );
}
