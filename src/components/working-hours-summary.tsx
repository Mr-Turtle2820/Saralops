"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/config/site";
import { hoursOn, ourHours } from "@/lib/hours";
import { clientZones } from "./next-steps";

const never = () => () => {};
const today = () => new Date().toISOString().slice(0, 10);

/** Our hours where the client is, today. The short version, for the panel beside the quote form. */
export function WorkingHoursSummary() {
  // The page is built ahead of time and can't know the date, so until the browser says, it shows winter hours and says so.
  const day = useSyncExternalStore(never, today, () => null);
  const date = new Date(`${day ?? "2026-01-15"}T12:00:00Z`);
  const zones = clientZones.map((zone) => ({ ...zone, ...hoursOn(date, site.workingHours, zone.timeZone, site.locale) }));
  const none = zones.filter((zone) => !zone.shared).map((zone) => zone.label);
  return (
    <div className="border-t border-line pt-4 text-[0.9375rem]">
      <h3 className="font-medium">Working hours</h3>
      <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-muted">
        <dt>Ours</dt>
        <dd>{ourHours(site.workingHours, site.locale)}</dd>
        {zones.map(({ label, hours }) => (
          <div key={label} className="contents">
            <dt>{label}</dt>
            <dd>{hours}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 max-w-[68ch] leading-relaxed text-muted">
        {zones.filter((zone) => zone.shared).map((zone) => `We share ${zone.shared} with ${zone.label} offices. `)}
        {none.length > 0 && `Calls with ${none.join(" and ")} need an early or late slot. `}
        {day ? "These are today\u2019s times. They move by an hour when your clocks change." : "These are winter times. In summer they are an hour later."}
      </p>
    </div>
  );
}
