"use client";

import { ArrowDown01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { ChoiceChip } from "@/components/chip";
import { CTAButton } from "@/components/cta";
import { Icon } from "@/components/icon";
import { WorkflowCard } from "@/components/workflow-card";
import { categories, difficulties, integrations, workflows } from "@/content/workflows";
import { filtersFrom, filtersToQuery, filterWorkflows, noFilters, sorts, type Filters } from "@/lib/catalog";
import type { MiniGraph } from "@/lib/n8n-graph";

/** The card pictures, by slug. They come from the server, which is the only place that reads the n8n files. */
type Minis = Record<string, MiniGraph | undefined>;

export function CatalogFromUrl({ minis }: { minis: Minis }) {
  return <Catalog minis={minis} initial={filtersFrom(new URLSearchParams(useSearchParams()))} />;
}

export function Catalog({ minis, initial = noFilters }: { minis: Minis; initial?: Filters }) {
  const [filters, setFilters] = useState(initial);
  const set = (change: Partial<Filters>) => setFilters((now) => ({ ...now, ...change }));
  const query = filtersToQuery(filters);

  // Keep the URL shareable without adding a history entry per keystroke. Safari blocks rapid calls, hence the delay.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (query !== window.location.search.slice(1))
        window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  const found = filterWorkflows(workflows, filters);
  const { sort, ...narrowing } = filters;
  const narrowed = Object.values(narrowing).some(Boolean);

  return (
    <>
      <form role="search" aria-label="Filter workflows" className="mt-12 grid gap-5" onSubmit={(event) => event.preventDefault()}>
        <div className="grid grid-cols-2 gap-3 @5xl:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <SearchField value={filters.q} onChange={(q) => set({ q })} />
          <Select label="App" value={filters.app} onChange={(app) => set({ app })} options={[["", "Any app"], ...pairs(integrations)]} />
          <Select
            label="Price"
            value={filters.price}
            onChange={(price) => set({ price })}
            options={[
              ["", "Free and paid"],
              ["free", "Free"],
              ["paid", "Paid"],
            ]}
          />
          <Select
            label="Difficulty"
            value={filters.level}
            onChange={(level) => set({ level })}
            options={[["", "Any level"], ...pairs(difficulties)]}
          />
          <Select label="Sort by" value={sort} onChange={(next) => set({ sort: next })} options={Object.entries(sorts)} />
        </div>
        <fieldset>
          <legend className="sr-only">Category</legend>
          <div className="flex flex-wrap gap-2.5">
            {["", ...categories].map((category) => (
              <ChoiceChip
                key={category}
                type="radio"
                name="category"
                label={category || "All categories"}
                value={category}
                checked={filters.category === category}
                onChange={() => set({ category })}
              />
            ))}
          </div>
        </fieldset>
      </form>

      <div className="mt-10 flex min-h-11 items-center justify-between gap-4">
        <p aria-live="polite" className="text-muted">
          {found.length === 1 ? "1 workflow" : `${found.length} workflows`}
        </p>
        {narrowed && found.length > 0 && (
          <button type="button" onClick={() => set({ ...noFilters, sort })} className="press rounded-[8px] px-3 py-2 underline underline-offset-4">
            Clear filters
          </button>
        )}
      </div>

      {found.length > 0 ? (
        <ul className="mt-4 grid grid-cols-1 gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3 @min-[1900px]:grid-cols-4!">
          {found.map((workflow) => (
            <li key={workflow.slug}>
              <WorkflowCard workflow={workflow} mini={minis[workflow.slug]} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-[16px] card px-6 py-16 text-center">
          <h2 className="text-[1.75rem] tracking-[-0.02em]">No workflow matches that yet</h2>
          <p className="mx-auto mt-3 max-w-[30rem] leading-relaxed text-muted">
            Try fewer filters. If it doesn&rsquo;t exist, tell us what you need and we can build it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTAButton href="/custom">Request a custom build</CTAButton>
            <CTAButton variant="secondary" onClick={() => setFilters(noFilters)}>
              Clear filters
            </CTAButton>
          </div>
        </div>
      )}
    </>
  );
}

const pairs = (values: readonly string[]) => values.map((value): [string, string] => [value, value]);

const control =
  "h-12 w-full rounded-[10px] border border-muted bg-surface text-text outline-none! focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)]";

function SearchField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const id = useId();
  return (
    <div className="col-span-2 @5xl:col-span-1">
      <label htmlFor={id} className="text-[0.875rem] text-muted">
        Search
      </label>
      <div className="relative mt-1.5">
        <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-muted">
          <Icon icon={Search01Icon} />
        </span>
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Invoices, leads, backups"
          className={`${control} pr-4 pl-11 placeholder:text-muted`}
        />
      </div>
    </div>
  );
}

type SelectProps = { label: string; value: string; onChange: (value: string) => void; options: [string, string][] };

function Select({ label, value, onChange, options }: SelectProps) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="text-[0.875rem] text-muted">
        {label}
      </label>
      <div className="relative mt-1.5">
        <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={`${control} appearance-none pr-10 pl-4`}>
          {options.map(([option, text]) => (
            <option key={option} value={option}>
              {text}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3.5 grid place-items-center text-muted">
          <Icon icon={ArrowDown01Icon} />
        </span>
      </div>
    </div>
  );
}
