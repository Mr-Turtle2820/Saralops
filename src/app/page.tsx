import type { Metadata } from "next";
import { Faq } from "@/components/faq";
import { FinalCta } from "@/components/final-cta";
import { homeHero } from "@/components/home-hero";
import { ProcessSteps } from "@/components/process-steps";
import { SectionHeader } from "@/components/section-header";
import { AppLogos } from "@/components/app-logos";
import { CaseStudies, FeaturedRun, FeaturedWorkflows, ServiceCards, Team, TrustStrip } from "@/components/sections";
import { SiteHero } from "@/components/site-hero";
import { SiteShell } from "@/components/site-shell";
import { site } from "@/config/site";
import { generalFaq } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("We automate the busywork", site.description, "/");

export default function Home() {
  return (
    <SiteShell>
      <AppLogos />
      <div style={{ "--hero-height": "clamp(40rem, 100svh - 5rem, 54rem)" } as React.CSSProperties}>
        <SiteHero copy={homeHero} />
      </div>
      <TrustStrip />
      <FeaturedRun />
      <FeaturedWorkflows />
      <ServiceCards />
      <section id="how" className="container-page pt-24 @3xl:pt-36">
        <SectionHeader title="How we work">Every custom build moves through the same four steps.</SectionHeader>
        <div className="mt-14">
          <ProcessSteps />
        </div>
      </section>
      <CaseStudies />
      <Team />
      <section className="container-page grid items-start gap-10 pt-24 @3xl:grid-cols-[2fr_3fr] @3xl:gap-16 @3xl:pt-36">
        <SectionHeader title="Questions people ask" />
        <Faq items={generalFaq} name="home-faq" />
      </section>
      <FinalCta title="What would you stop doing by hand?" label="Get a quote" href="/custom" />
    </SiteShell>
  );
}
