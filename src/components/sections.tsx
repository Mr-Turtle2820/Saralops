import { ArrowUpRight01Icon, UserIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import { site } from "@/config/site";
import { getWorkflow, integrationIcons, workflows } from "@/content/workflows";
import { filterWorkflows, noFilters } from "@/lib/catalog";
import { formatPrice } from "@/lib/format";
import { getGraph, getMini } from "@/lib/workflow-graphs";
import { CTAButton } from "./cta";
import { Icon } from "./icon";
import LogoLoop from "./react-bits/LogoLoop";
import { SectionHeader } from "./section-header";
import { SiteBento } from "./site-bento";
import { ConfigLink, orTba, Tba } from "./tba";
import { WorkflowCanvas } from "./workflow-canvas";
import { WorkflowCardBody } from "./workflow-card";

const section = "container-page pt-24 @3xl:pt-36";

const loopItems = Object.entries(integrationIcons).map(([title, icon]) => ({ title, node: <Icon icon={icon} size={26} /> }));

export function TrustStrip() {
  return (
    <section aria-label="Where to find us and what we connect" className="container-page pt-6">
      <div className="flex flex-col gap-8 rounded-[16px] border border-line p-5 @3xl:flex-row @3xl:items-center @3xl:gap-10">
        <div className="flex-none rounded-[10px] bg-surface px-4 py-3">
          <p className="flex items-center gap-2 font-medium whitespace-nowrap">
            <ConfigLink href={site.upworkUrl} className="underline-offset-4 hover:underline">
              Available on Upwork
            </ConfigLink>
            {site.upworkUrl && <Icon icon={ArrowUpRight01Icon} />}
          </p>
          <p className="mt-1 text-[0.875rem] text-muted">Rating: {orTba(site.upworkRating)}</p>
        </div>
        <LogoLoop
          className="min-w-0 flex-1 text-muted"
          logos={loopItems}
          labels="inline"
          logoHeight={30}
          gap={52}
          speed={36}
          ariaLabel="Kinds of apps we connect"
        />
      </div>
    </section>
  );
}

/** One workflow, large, running by itself the first time it comes into view. */
export function FeaturedRun() {
  const workflow = getWorkflow(site.featuredWorkflow);
  const graph = workflow && getGraph(workflow.slug);
  if (!graph) return null;
  return (
    <section className={section}>
      <SectionHeader title="Watch one run">
        {workflow.title}, step by step. Point at any step, or tab to it, to see what it does.
      </SectionHeader>
      <div className="mt-12">
        <WorkflowCanvas graph={graph} autoPlay />
      </div>
      <div className="mt-8">
        <CTAButton href={`/workflows/${workflow.slug}`} variant="secondary">
          See this workflow
        </CTAButton>
      </div>
    </section>
  );
}

const spans = [2, 1, 1, 1, 1, 2];

/** The six newest, so a new entry in the catalog shows up here by itself. */
export function FeaturedWorkflows() {
  return (
    <section id="workflows" className={section}>
      <SectionHeader title="Workflows you can import">
        Sample listings for now. Titles, prices and details are placeholders until our real workflows replace them.
      </SectionHeader>
      <SiteBento
        items={filterWorkflows(workflows, noFilters)
          .slice(0, spans.length)
          .map((workflow, i) => ({
            id: workflow.slug,
            colSpan: spans[i],
            href: `/workflows/${workflow.slug}`,
            content: <WorkflowCardBody workflow={workflow} mini={getMini(workflow.slug)} />,
          }))}
      />
      <div className="mt-10">
        <CTAButton href="/workflows" variant="secondary">
          See all workflows
        </CTAButton>
      </div>
    </section>
  );
}

export function ServiceCards() {
  return (
    <section id="services" className={section}>
      <SectionHeader title="Need one built for you?">
        We also build from scratch, set n8n up for you, and look after it once it&rsquo;s running.
      </SectionHeader>
      <div className="mt-12 grid gap-4 @3xl:grid-cols-2 @3xl:grid-rows-2">
        {services.map(({ id, title, summary, icon, covers, tiers }, i) => (
          <article
            key={id}
            className={`press relative flex flex-col rounded-[16px] card p-6 @3xl:p-8 ${i === 0 ? "@3xl:row-span-2" : ""}`}
          >
            <Icon icon={icon} size={i === 0 ? 36 : 28} />
            <h3 className={`mt-5 leading-tight tracking-[-0.025em] ${i === 0 ? "text-[clamp(1.75rem,3cqw,2.5rem)]" : "text-[1.5rem]"}`}>
              <Link
                href={`/services#${id}`}
                className="after:absolute after:inset-0 after:rounded-[16px] focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-text"
              >
                {title}
              </Link>
            </h3>
            <p className="mt-3 max-w-[34rem] leading-relaxed text-muted">{summary}</p>
            {i === 0 && (
              <ul className="mt-8 grid gap-3 border-t border-line pt-6">
                {covers.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            <p className="mt-auto pt-8">
              From <span className="text-[1.375rem] tracking-[-0.02em] text-key">{formatPrice(tiers[0].from)}</span>
              {tiers[0].per && ` a ${tiers[0].per}`} <span className="text-muted">(placeholder)</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function CaseStudies() {
  return (
    <section className={section}>
      <SectionHeader title="What it looks like in practice">
        Two client stories go here once the clients have approved them.
      </SectionHeader>
      <div className="mt-12 grid gap-12 @3xl:grid-cols-2 @3xl:gap-16">
        {site.caseStudies.map(({ title, problem, automated, result }, i) => (
          <article key={i}>
            <h3 className="text-[1.5rem] tracking-[-0.02em]">{title ?? <>Case study {i + 1} <Tba /></>}</h3>
            <dl className="mt-5">
              {Object.entries({ Problem: problem, "What we automated": automated, Result: result }).map(([term, detail]) => (
                <div key={term} className="grid gap-1 border-t border-line py-4 @lg:grid-cols-[10rem_1fr]">
                  <dt className="font-medium">{term}</dt>
                  <dd className="leading-relaxed text-muted">{orTba(detail)}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Team({ title = "Who does the work" }: { title?: string }) {
  return (
    <section className={section}>
      <SectionHeader title={title}>The person you talk to is the person who builds your workflow.</SectionHeader>
      <ul className="mt-12 grid grid-cols-2 gap-4">
        {site.founders.map(({ name, role, photo, links }) => (
          <li key={name} className="flex flex-col gap-5 @4xl:flex-row @4xl:items-end">
            {photo ? (
              <Image
                src={photo}
                alt={name}
                width={544}
                height={680}
                className="aspect-[4/5] w-full flex-none rounded-[16px] object-cover @4xl:w-[17rem]"
              />
            ) : (
              <span className="grid aspect-[4/5] w-full flex-none place-content-center justify-items-center gap-2 rounded-[16px] bg-surface text-[0.875rem] text-muted @4xl:w-[17rem]">
                <Icon icon={UserIcon} size={40} />
                Photo
                <Tba />
              </span>
            )}
            <span>
              <span className="block text-[1.1875rem] leading-tight tracking-[-0.02em] @2xl:text-[1.5rem]">{name}</span>
              <span className="mt-1 block text-muted">{role}</span>
              <span className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-muted">
                {links.length > 0
                  ? links.map((link) => (
                      <ConfigLink key={link.href} href={link.href} className="underline underline-offset-4 hover:text-text">
                        {link.label}
                      </ConfigLink>
                    ))
                  : <span>Links <Tba /></span>}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
