import type { Metadata } from "next";
import { CTAButton } from "@/components/cta";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Page not found | ${site.name}` };

/** A wire that leads nowhere: the node you asked for isn't there. */
export default function NotFound() {
  return (
    <SiteShell>
      <div className="container-page pt-20 @3xl:pt-32">
        <div className="flex max-w-[26rem] items-center" aria-hidden="true">
          <span className="size-16 flex-none rounded-[24px_10px_10px_24px] bg-accent" />
          <span className="h-0.5 flex-1 bg-line" />
          <span className="size-16 flex-none rounded-[10px] border border-line bg-surface" />
          <span className="h-0.5 flex-1 bg-line" />
          <span className="size-16 flex-none rounded-[10px] border-2 border-dashed border-muted" />
        </div>
        <h1 className="mt-12 text-[clamp(2.5rem,6cqw,4.75rem)] leading-[1.05] tracking-[-0.035em] text-balance">This page isn&rsquo;t here</h1>
        <p className="mt-5 max-w-[32rem] text-[1.125rem] leading-relaxed text-muted">
          The link may be old, or the address mistyped. The catalog is a good place to pick things up.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <CTAButton href="/workflows">Browse workflows</CTAButton>
          <CTAButton href="/custom" variant="secondary">
            Get a quote
          </CTAButton>
        </div>
      </div>
    </SiteShell>
  );
}
