// Run: npm run check:site
import assert from "node:assert/strict";
import { filterWorkflows, filtersFrom, filtersToQuery, noFilters } from "./catalog.ts";
import { hoursIn, hoursOn, ourHours } from "./hours.ts";
import { buildGraph, stripExport } from "./n8n-graph.ts";
import { budgets, cleanQuote, emptyQuote, sources, timelines, validateContact, validateQuote } from "./forms.ts";

const item = (title: string, over = {}) => ({
  title,
  pitch: "",
  category: "Sales" as const,
  integrations: ["Email" as const],
  difficulty: "Beginner" as const,
  isFree: false,
  price: 500,
  publishedAt: "2026-01-01",
  popularity: 1,
  ...over,
});
const list = [
  item("Alpha report", { publishedAt: "2026-01-03", popularity: 1 }),
  item("Beta sync", { isFree: true, price: 0, popularity: 9, integrations: ["CRM"] }),
  item("Gamma", { price: 900, category: "Finance", difficulty: "Advanced", publishedAt: "2026-01-02" }),
];
const titles = (over: Partial<typeof noFilters>) => filterWorkflows(list, { ...noFilters, ...over }).map((w) => w.title[0]).join("");

assert.equal(titles({}), "AGB"); // newest first
assert.equal(titles({ sort: "popular" })[0], "B");
assert.equal(titles({ sort: "price-low" }), "BAG");
assert.equal(titles({ sort: "price-high" }), "GAB");
assert.equal(titles({ price: "free" }), "B");
assert.equal(titles({ price: "paid" }), "AG");
assert.equal(titles({ app: "CRM" }), "B");
assert.equal(titles({ category: "Finance", level: "Advanced" }), "G");
assert.equal(titles({ q: "  REPORT alpha " }), "A"); // any order, any case
assert.equal(titles({ q: "nothing" }), "");
assert.equal(filtersToQuery(noFilters), "");
assert.deepEqual(filtersFrom(new URLSearchParams(filtersToQuery({ ...noFilters, q: "a b", sort: "popular" }))), { ...noFilters, q: "a b", sort: "popular" });
assert.equal(filtersFrom(new URLSearchParams("sort=constructor")).sort, "newest");

const good = { ...emptyQuote, name: "A", email: "a@b.co", details: "x".repeat(20), apps: ["Email"], budget: budgets[0], timeline: timelines[0], source: sources[0] };
assert.deepEqual(validateQuote(good), {});
assert.deepEqual(Object.keys(validateQuote(emptyQuote)), ["name", "email", "details", "apps", "budget", "timeline", "source"]);
assert.ok(validateQuote({ ...good, email: "a@b" }).email);
assert.ok(validateQuote({ ...good, budget: "free please" }).budget);
assert.deepEqual(cleanQuote(null), emptyQuote); // hostile input never throws
assert.deepEqual(cleanQuote({ name: 5, apps: "x", details: { a: 1 } }), emptyQuote);
assert.deepEqual(validateContact({ name: "A", email: "a@b.co", message: "Hi" }), {});
const ist = { days: "Mon–Fri", start: "09:00", end: "18:00", timeZone: "Asia/Kolkata", label: "IST" };
const tidy = (value: string | null) => value?.replace(/\u202f/g, " "); // Intl puts a narrow space before AM/PM
const us = hoursIn(ist, "America/New_York", "en-US");
const uk = hoursIn(ist, "Europe/London", "en-US");
assert.equal(tidy(ourHours(ist, "en-US")), "Mon–Fri, 9:00 AM to 6:00 PM IST");
assert.deepEqual([tidy(us.winter), tidy(us.summer), us.startsDayBefore, us.sharedWinter], ["10:30 PM to 7:30 AM", "11:30 PM to 8:30 AM", true, null]);
assert.deepEqual([tidy(uk.winter), tidy(uk.summer), uk.startsDayBefore], ["3:30 AM to 12:30 PM", "4:30 AM to 1:30 PM", false]);
assert.deepEqual([tidy(uk.sharedWinter), tidy(uk.sharedSummer)], ["9:00 AM to 12:30 PM", "9:00 AM to 1:30 PM"]);
// US clocks go forward on 8 March 2026 and UK ones on 29 March, so in between only New York has moved.
const on = (day: string, zone: string) => tidy(hoursOn(new Date(`${day}T12:00:00Z`), ist, zone, "en-US").hours);
assert.deepEqual(["2026-03-07", "2026-03-09", "2026-03-30"].map((day) => on(day, "America/New_York")), ["10:30 PM to 7:30 AM", "11:30 PM to 8:30 AM", "11:30 PM to 8:30 AM"]);
assert.deepEqual(["2026-03-07", "2026-03-09", "2026-03-30"].map((day) => on(day, "Europe/London")), ["3:30 AM to 12:30 PM", "3:30 AM to 12:30 PM", "4:30 AM to 1:30 PM"]);
// The n8n reader: what it keeps, what it drops, and how it reads branches.
const node = (name: string, type: string, x: number, y: number, over = {}) => ({ name, type: `n8n-nodes-base.${type}`, position: [x, y], id: "secret-id", parameters: { path: "secret-path" }, credentials: { api: { id: "secret-cred" } }, webhookId: "secret-hook", ...over });
const to = (...names: string[]) => names.map((name) => ({ node: name, type: "main", index: 0 }));
const sample = {
  nodes: [
    node("Start", "webhook", 0, 0),
    node("Check", "if", 200, 0, { onError: "continueErrorOutput" }),
    node("Yes", "slack", 400, -100, { onError: "continueErrorOutput" }),
    node("No", "noOp", 400, 100),
    node("Broken", "slack", 400, 300),
    node("Join", "merge", 600, 0),
    node("Note", "stickyNote", 0, 300),
  ],
  connections: { Start: { main: [to("Check")] }, Check: { main: [to("Yes"), to("No"), to("Broken")] }, Yes: { main: [to("Join")] }, No: { main: [to("Join")] }, Gone: { main: [to("Yes")] } },
  pinData: { Start: [{ json: { x: "secret-pin" } }] },
};
const stripped = stripExport(sample);
assert.deepEqual(Object.keys(stripped.nodes[0]), ["name", "type", "x", "y"]);
assert.doesNotMatch(JSON.stringify([stripped, buildGraph(stripped)]), /secret/);
assert.deepEqual(stripped.nodes.map(({ name }) => name), ["Start", "Check", "Yes", "No", "Broken", "Join"]); // no sticky note
assert.deepEqual(stripped.lines.map(({ from, to, kind }) => [from, to, kind].join()), ["0,1,main", "1,2,main", "1,3,main", "1,4,error", "2,5,main", "3,5,main"]);
const graph = buildGraph(stripped);
assert.deepEqual(graph.order, [0, 1, 2, 3, 5]); // Join waits for both branches, and the error branch doesn't run
assert.deepEqual(graph.lines.map(({ label }) => label?.text), [undefined, "true", "false", "error", undefined, undefined]);
assert.equal(graph.nodes[4].sample, undefined);
// A loop must end, and junk must say so.
assert.deepEqual(buildGraph(stripExport({ nodes: [node("A", "webhook", 0, 0), node("B", "code", 200, 0), node("C", "code", 400, 0)], connections: { A: { main: [to("B")] }, B: { main: [to("C")] }, C: { main: [to("B")] } } })).order, [0, 1, 2]);
assert.throws(() => stripExport({ hello: 1 }, "x.json"), /x\.json: this isn't an n8n workflow export/);
console.log("ok");
