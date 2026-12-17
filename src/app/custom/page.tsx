import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteShell } from "@/components/site-shell";
import { pageMetadata } from "@/lib/metadata";
import { QuoteFromUrl, QuotePageContent } from "./quote-form";

export const metadata: Metadata = pageMetadata(
  "Get a quote",
  "Tell us what you want to automate and which apps are involved, and we’ll come back with a fixed-price quote.",
  "/custom",
);

export default function CustomPage() {
  return (
    <SiteShell>
      <div className="container-page pt-16 @3xl:pt-24">
        <Suspense fallback={<QuotePageContent />}>
          <QuoteFromUrl />
        </Suspense>
      </div>
    </SiteShell>
  );
}
