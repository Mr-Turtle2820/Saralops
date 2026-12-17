import { Tick02Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { AppLogos } from "@/components/app-logos";
import { Chip } from "@/components/chip";
import { Faq } from "@/components/faq";
import { Icon } from "@/components/icon";
import { SectionHeader } from "@/components/section-header";
import { SharedPart } from "@/components/shared-part";
import { SiteShell } from "@/components/site-shell";
import { supportText } from "@/components/tba";
import { WorkflowCanvas } from "@/components/workflow-canvas";
import { WorkflowCard } from "@/components/workflow-card";
import { site } from "@/config/site";
import { buildQualities, getWorkflow, relatedWorkflows, workflows, type Workflow } from "@/content/workflows";
import { pageMetadata } from "@/lib/metadata";
import { paymentsReady } from "@/lib/payments";
import { getGraph, getMini } from "@/lib/workflow-graphs";
import { PurchaseBar, PurchaseCard, PurchaseProvider } from "./purchase";

// Fully static, so an unknown slug answers with a real 404 instead of a 200 that streams one in.
export const ensureStatic = "navigation";

export const generateStaticParams = () => workflows.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/workflows/[slug]">): Promise<Metadata> {
  const workflow = getWorkflow((await params).slug);
  return workflow ? pageMetadata(`${workflow.title}, n8n workflow`, workflow.pitch, `/workflows/${workflow.slug}`) : {};
}

export default async function WorkflowPage({ params }: PageProps<"/workflows/[slug]">) {
  const workflow = getWorkflow((await params).slug);
  if (!workflow) notFound();

  const { price, setupAddonPrice } = workflow;
  const graph = getGraph(workflow.slug);
  const facts = [
    ["Apps required", workflow.integrations.join(", ")],
    ["Setup time", `About ${workflow.setupMinutes} minutes`],
    ["Difficulty", workflow.difficulty],
  ];

  return (
    <SiteShell>
      <AppLogos />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: productJsonLd(workflow) }} />
      <PurchaseProvider item={{ slug: workflow.slug, price, setupAddonPrice }}>
        <div className="container-page pt-12 @3xl:pt-16">
          <Link href="/workflows" data-enter="" className="inline-block py-2 text-muted underline-offset-4 hover:underline">
            All workflows
          </Link>
          <div className="mt-4 grid grid-cols-1 gap-x-16 gap-y-10 @5xl:grid-cols-[minmax(0,1fr)_22rem]">
            <header data-enter="" style={{ "--i": 1 } as React.CSSProperties}>
              <SharedPart slug={workflow.slug} part="title">
                <h1 data-part={`workflow-${workflow.slug}-title`} className="max-w-[12em] text-[clamp(2.25rem,5.2cqw,4.25rem)] leading-[1.05] tracking-[-0.035em] text-balance">
                  {workflow.title}
                </h1>
              </SharedPart>
              <p className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-muted">{workflow.pitch}</p>
              <div className="mt-6 flex gap-2">
                <Chip>{workflow.category}</Chip>
                <Chip quiet>Sample listing</Chip>
              </div>
            </header>

            <aside aria-label="Buy this workflow" data-enter="" style={{ "--i": 2 } as React.CSSProperties} className="@5xl:col-start-2 @5xl:row-span-2 @5xl:row-start-1">
              <PurchaseCard slug={workflow.slug}>
                <dl className="mt-5 text-[0.9375rem]">
                  {facts.map(([term, detail]) => (
                    <div key={term} className="grid grid-cols-[7.5rem_1fr] gap-3 border-t border-line py-2.5 last:pb-0">
                      <dt className="text-muted">{term}</dt>
                      <dd>{detail}</dd>
                    </div>
                  ))}
                </dl>
              </PurchaseCard>
            </aside>

            <div className="min-w-0" data-enter="" style={{ "--i": 3 } as React.CSSProperties}>
              {graph && <WorkflowCanvas graph={graph} slug={workflow.slug} />}
              {workflow.builtProperly.length > 0 && (
                <section aria-labelledby="built" className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <h2 id="built" className="font-medium">
                    Built properly
                  </h2>
                  <ul className="flex flex-wrap gap-2">
                    {workflow.builtProperly.map((quality) => (
                      <li key={quality} className="inline-flex items-center gap-1.5 rounded-[6px] bg-chip py-1 pr-2.5 pl-2 text-[0.8125rem] font-medium text-chip-fg">
                        <Icon icon={Tick02Icon} size={14} />
                        {buildQualities[quality]}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <div className="mt-16 grid gap-14 @3xl:grid-cols-2">
                <section>
                  <h2 className={heading}>What it does</h2>
                  <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed marker:text-muted">
                    {workflow.does.map((step) => (
                      <li key={step} className="pl-2">
                        {step}
                      </li>
                    ))}
                  </ol>
                </section>
                <section>
                  <h2 className={heading}>What you get</h2>
                  <Rows items={[...workflow.includes, supportText(site.supportDays)]} />
                </section>
              </div>

              <section className="mt-16">
                <h2 className={heading}>Who it&rsquo;s for</h2>
                <ul className="mt-6 grid gap-4 @3xl:grid-cols-3">
                  {workflow.useCases.map((useCase) => (
                    <li key={useCase} className="card rounded-[12px] p-5 leading-relaxed">
                      {useCase}
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-16 grid gap-14 @3xl:grid-cols-2">
                <section>
                  <h2 className={heading}>Before you buy</h2>
                  <p className="mt-4 text-muted">Accounts and keys to have ready:</p>
                  <Rows items={workflow.prerequisites} />
                  <h3 className="mt-6 font-medium">Costs from other companies</h3>
                  <p className="mt-2 leading-relaxed text-muted">{workflow.thirdPartyCosts}</p>
                </section>
                <section>
                  <h2 className={heading}>Compatibility</h2>
                  <dl className="mt-5">
                    {[
                      ["n8n Cloud", workflow.hosting.includes("Cloud") ? "Works" : "Not supported"],
                      ["Self-hosted n8n", workflow.hosting.includes("Self-hosted") ? "Works" : "Not supported"],
                      ["Minimum version", workflow.n8nVersion],
                    ].map(([term, detail]) => (
                      <div key={term} className="flex justify-between gap-6 border-b border-line py-3 first:pt-0">
                        <dt className="text-muted">{term}</dt>
                        <dd>{detail}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              </div>

              <section className="mt-16">
                <h2 className={`${heading} mb-5`}>Questions</h2>
                <Faq items={workflow.faq} name="workflow-faq" />
              </section>
            </div>
          </div>
        </div>

      <section className="container-page pt-24 @3xl:pt-32">
        <SectionHeader title="Related workflows" />
        <ul className="mt-10 grid grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
          {relatedWorkflows(workflow).map((related) => (
            <li key={related.slug}>
              <WorkflowCard workflow={related} mini={getMini(related.slug)} />
            </li>
          ))}
        </ul>
      </section>
      <PurchaseBar />
      </PurchaseProvider>
    </SiteShell>
  );
}

const heading = "text-[1.75rem] tracking-[-0.02em]";

function Rows({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 leading-relaxed">
      {items.map((item, i) => (
        <li key={i} className="border-b border-line py-3 first:pt-0">
          {item}
        </li>
      ))}
    </ul>
  );
}

/** For search results. Marked out of stock until payments work, so nobody is told they can buy something they can't. */
function productJsonLd({ slug, title, pitch, category, price }: Workflow) {
  const url = `${site.url}/workflows/${slug}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    name: title,
    description: pitch,
    category,
    image: `${url}/opengraph-image`,
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      url,
      price: price.toFixed(2),
      priceCurrency: site.currency,
      availability: `https://schema.org/${paymentsReady ? "InStock" : "OutOfStock"}`,
    },
  }).replace(/</g, "\\u003c");
}
