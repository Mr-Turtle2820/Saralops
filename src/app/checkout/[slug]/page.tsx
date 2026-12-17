import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppLogos } from "@/components/app-logos";
import { SectionHeader } from "@/components/section-header";
import { SiteShell } from "@/components/site-shell";
import { getWorkflow, workflows } from "@/content/workflows";
import { pageMetadata } from "@/lib/metadata";
import { paymentsReady } from "@/lib/payments";
import { getMini } from "@/lib/workflow-graphs";
import { Order, OrderFromUrl } from "./order";

// Fully static, so an unknown slug answers with a real 404 instead of a 200 that streams one in.
export const ensureStatic = "navigation";

export const generateStaticParams = () => workflows.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/checkout/[slug]">): Promise<Metadata> {
  const workflow = getWorkflow((await params).slug);
  if (!workflow) return {};
  return {
    ...pageMetadata(`Order: ${workflow.title}`, `Order summary for ${workflow.title}.`, `/checkout/${workflow.slug}`),
    robots: { index: false },
  };
}

export default async function CheckoutPage({ params }: PageProps<"/checkout/[slug]">) {
  const { slug } = await params;
  if (!getWorkflow(slug)) notFound();
  const order = { slug, paymentsReady, mini: getMini(slug) };

  return (
    <SiteShell>
      <AppLogos />
      <div className="container-page pt-16 @3xl:pt-24">
        <SectionHeader as="h1" title="Order summary" />
        <Suspense fallback={<Order {...order} />}>
          <OrderFromUrl {...order} />
        </Suspense>
      </div>
    </SiteShell>
  );
}
