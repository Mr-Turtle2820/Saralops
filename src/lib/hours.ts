/** Working hours in another time zone, worked out with Intl. Pure: whoever calls it brings the date. */

export type WorkingHours = { days: string; start: string; end: string; timeZone: string; label: string };
type Range = { from: number; to: number };

/** Minutes a zone is ahead of UTC on a date. */
const offset = (timeZone: string, date: Date) => {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric" }).formatToParts(date);
  const get = (type: string) => Number(parts.find((part) => part.type === type)!.value);
  return (Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute")) - date.getTime()) / 60000;
};

const minutes = (clock: string) => {
  const [hour, minute] = clock.split(":").map(Number);
  return hour * 60 + minute;
};

const clock = (total: number, locale: string) =>
  new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(new Date(Date.UTC(2026, 0, 2, 0, total)));

const show = ({ from, to }: Range, locale: string) => `${clock(from, locale)} to ${clock(to, locale)}`;

/** A normal 9 to 5 in the client's own zone. */
const office: Range = { from: 9 * 60, to: 17 * 60 };

const inZone = (ours: WorkingHours, timeZone: string, date: Date) => {
  const shift = offset(timeZone, date) - offset(ours.timeZone, date);
  const hours = { from: minutes(ours.start) + shift, to: minutes(ours.end) + shift };
  const shared = { from: Math.max(hours.from, office.from), to: Math.min(hours.to, office.to) };
  return { hours, shared: shared.from < shared.to ? shared : null };
};

// Any mid-winter and mid-summer day will do: they only pick the two sides of daylight saving.
const winter = new Date("2026-01-15T12:00:00Z");
const summer = new Date("2026-07-15T12:00:00Z");

export const hoursIn = (ours: WorkingHours, timeZone: string, locale: string) => {
  const [w, s] = [winter, summer].map((date) => inZone(ours, timeZone, date));
  return {
    winter: show(w.hours, locale),
    summer: show(s.hours, locale),
    /** Our day starts on their previous evening. */
    startsDayBefore: w.hours.from < 0,
    sharedWinter: w.shared && show(w.shared, locale),
    sharedSummer: s.shared && show(s.shared, locale),
  };
};

/** Our hours in their zone on one date, so daylight saving is already right for that day. */
export const hoursOn = (date: Date, ours: WorkingHours, timeZone: string, locale: string) => {
  const { hours, shared } = inZone(ours, timeZone, date);
  return { hours: show(hours, locale), shared: shared && show(shared, locale) };
};

export const ourHours = (ours: WorkingHours, locale: string) =>
  `${ours.days}, ${show({ from: minutes(ours.start), to: minutes(ours.end) }, locale)} ${ours.label}`;
