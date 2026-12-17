import type { Metadata } from "next";
import { BookCall } from "@/components/book-call";
import { CTAButton } from "@/components/cta";
import { FinalCta } from "@/components/final-cta";
import { Icon } from "@/components/icon";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";
import { services } from "@/content/services";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "n8n services",
  "Custom n8n workflow builds, setup and self-hosting, and monthly maintenance from a two-person studio.",
  "/services",
);

export default function ServicesPage() {
  return (
    <SiteShell>
      <div className="container-page pt-16 @3xl:pt-24">
        <SectionHeader as="h1" title="Have us build it, run it, or both">
          The starting prices below are placeholders while we settle the real ones.
        </SectionHeader>
        <div data-enter="" style={{ "--i": 2 } as React.CSSProperties} className="mt-8 flex flex-wrap items-center gap-3">
          <CTAButton href="/custom">Get a quote</CTAButton>
          <BookCall />
        </div>
        <div className="mt-16 grid gap-20 @3xl:mt-24 @3xl:gap-28">
          {services.map(({ id, title, summary, icon, covers, tiers }) => (
            <section key={id} id={id} className="grid gap-10 @4xl:grid-cols-2 @4xl:gap-16">
              <div>
                <Icon icon={icon} size={36} />
                <h2 className="mt-5 text-[clamp(2rem,4cqw,3rem)] leading-[1.08] tracking-[-0.03em] text-balance">{title}</h2>
                <p className="mt-4 max-w-[32rem] text-[1.0625rem] leading-relaxed text-muted">{summary}</p>
                <h3 className="mt-8 font-medium">What it covers</h3>
                <ul className="mt-3 grid list-disc gap-2 pl-5 leading-relaxed marker:text-muted">
                  {covers.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="self-start rounded-[16px] card p-6 @3xl:p-8">
                <h3 className="font-medium">
                  Starting from <span className="font-normal text-muted">(placeholder prices)</span>
                </h3>
                <ul className="mt-3">
                  {tiers.map(({ name, description, from, per }) => (
                    <li key={name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-5">
                      <span>
                        <span className="block text-[1.125rem]">{name}</span>
                        <span className="block text-[0.9375rem] text-muted">{description}</span>
                      </span>
                      <span className="text-muted">
                        <span className="text-[1.5rem] tracking-[-0.02em] text-key tabular-nums">{formatPrice(from)}</span>
                        {per && ` a ${per}`}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <CTAButton href="/custom">Get a quote</CTAButton>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
      <section className="container-page pt-24 @3xl:pt-36">
        <SectionHeader title="How a project runs" />
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </section>
      <FinalCta title="Not sure which one you need?" label="Ask us" href="/contact" />
    </SiteShell>
  );
}
