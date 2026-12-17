import type { Workflow } from "@/content/workflows";

export const sorts = { newest: "Newest", popular: "Popular", "price-low": "Price: low to high", "price-high": "Price: high to low" };

export const noFilters = { q: "", category: "", app: "", price: "", level: "", sort: "newest" };
export type Filters = typeof noFilters;

/** Reads filters from a query string. Values that match nothing are harmless: they just return an empty list. */
export const filtersFrom = (params: URLSearchParams): Filters => {
  const filters = { ...noFilters };
  for (const key of Object.keys(noFilters) as (keyof Filters)[]) filters[key] = params.get(key) ?? noFilters[key];
  if (!Object.hasOwn(sorts, filters.sort)) filters.sort = noFilters.sort;
  return filters;
};

/** Only what differs from the defaults, so a plain catalog keeps a plain URL. */
export const filtersToQuery = (filters: Filters) =>
  new URLSearchParams(Object.entries(filters).filter(([key, value]) => value !== noFilters[key as keyof Filters])).toString();

type Searchable = Pick<
  Workflow,
  "title" | "pitch" | "category" | "integrations" | "difficulty" | "isFree" | "price" | "publishedAt" | "popularity"
>;

export const filterWorkflows = <T extends Searchable>(list: T[], { q, category, app, price, level, sort }: Filters): T[] => {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const order: Record<string, (a: T, b: T) => number> = {
    newest: (a, b) => b.publishedAt.localeCompare(a.publishedAt),
    popular: (a, b) => b.popularity - a.popularity,
    "price-low": (a, b) => a.price - b.price,
    "price-high": (a, b) => b.price - a.price,
  };
  return list
    .filter((w) => {
      const text = [w.title, w.pitch, w.category, ...w.integrations].join(" ").toLowerCase();
      return (
        words.every((word) => text.includes(word)) &&
        (!category || w.category === category) &&
        (!app || (w.integrations as string[]).includes(app)) &&
        (!price || w.isFree === (price === "free")) &&
        (!level || w.difficulty === level)
      );
    })
    .sort(order[sort]);
};
