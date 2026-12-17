import { site } from "@/config/site";
import { hoursIn, ourHours } from "@/lib/hours";
import { orTba } from "./tba";

export const replyTime = <>within {orTba(site.replyTimeHours)} hours</>;

const steps = [
  { title: "We reply", body: <>You hear from one of us {replyTime}.</> },
  { title: "Free scoping call", body: <>{site.callMinutes} minutes to agree what the workflow should do.</> },
  { title: "Fixed-price quote", body: <>One price in {site.currency}, before any work starts.</> },
  { title: "Build and handover", body: <>We build and test it, then hand over the file with notes on every node.</> },
];

/** What a client can expect after writing to us, on the same wire as everything else. */
export function NextSteps() {
  return (
    <ol>
      {steps.map(({ title, body }, i) => (
        <li key={title} className="relative flex gap-4 pb-6 last:pb-0">
          {i < steps.length - 1 && <span className="absolute top-8 bottom-0 left-4 w-0.5 -translate-x-1/2 bg-line" aria-hidden="true" />}
          <span
            aria-hidden="true"
            className={`grid size-8 flex-none place-items-center text-[0.875rem] font-medium tabular-nums ${i === 0 ? "rounded-[12px_6px_6px_12px] bg-accent text-accent-fg" : "rounded-[6px] border border-line bg-bg"}`}
          >
            {i + 1}
          </span>
          <div>
            <h3 className="pt-1 leading-snug font-medium">{title}</h3>
            <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export const clientZones = [
  { label: "US Eastern", timeZone: "America/New_York" },
  { label: "UK", timeZone: "Europe/London" },
];

/** Our hours, and what they mean where the client is. Both sides of daylight saving are shown, so it is right all year. */
export function WorkingHours() {
  return (
    <dl className="text-[0.9375rem]">
      <div className="border-t border-line py-3">
        <dt className="font-medium">Our working hours</dt>
        <dd className="mt-1 text-muted">{ourHours(site.workingHours, site.locale)}</dd>
      </div>
      {clientZones.map(({ label, timeZone }) => {
        const hours = hoursIn(site.workingHours, timeZone, site.locale);
        return (
          <div key={label} className="border-t border-line py-3">
            <dt className="font-medium">{label}</dt>
            <dd className="mt-1 leading-relaxed text-muted">
              {hours.winter}
              {hours.startsDayBefore && ", starting the evening before"}
              <br />
              In summer, {hours.summer}
              <br />
              {hours.sharedWinter
                ? `Shared office hours: ${hours.sharedWinter}${hours.sharedSummer !== hours.sharedWinter ? ` (${hours.sharedSummer} in summer)` : ""}`
                : "No shared 9 to 5 hours, so calls need an early or late slot"}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
