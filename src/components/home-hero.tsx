import { site } from "@/config/site";
import { BookCall } from "./book-call";
import type { HeroCopy } from "./hero";

/** Shared with the design lab, so backgrounds are judged behind the real hero. */
export const homeHero: HeroCopy = {
  badge: "Browse the workflow catalog",
  badgeHref: "/workflows",
  title: "We automate the busywork. You run the business.",
  lines: [["We automate"], ["the", "[pill]", "busywork."], ["You run"], ["the business."]],
  headlineSize: "text-[clamp(2rem,10.4cqw,5rem)] @5xl:text-[clamp(3.25rem,5.3cqw,4.75rem)]",
  sub: "Import a ready-made n8n workflow, or have us build the one your team needs.",
  primary: { label: "Browse workflows", href: "/workflows" },
  secondary: { label: "Request a custom build", href: "/custom" },
  proof: (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
      <Founders />
      <BookCall />
    </div>
  ),
};

/** Who is behind the company: true today, unlike a customer count. */
function Founders() {
  return (
    <div className="flex items-center gap-4">
      <span className="flex" aria-hidden="true">
        {site.founders.map(({ name }, i) => (
          <span
            key={name}
            className={`grid size-11 place-items-center rounded-full border-2 border-bg font-medium ${i ? "-ml-3 bg-accent-2 text-accent-2-fg" : "bg-accent text-accent-fg"}`}
          >
            {name[0]}
          </span>
        ))}
      </span>
      <p className="max-w-[10rem] text-[0.9375rem] leading-snug text-muted">
        Built by {site.founders.map(({ name }) => name.split(" ")[0]).join(" and ")}
      </p>
    </div>
  );
}
