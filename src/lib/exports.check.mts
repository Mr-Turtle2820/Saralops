// Run: npm run check:exports. Also runs by itself after every `npm run build`.
// The n8n exports are the paid product. This takes every value in them that the site has no business showing and looks for
// it in everything a visitor could download.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { stripExport } from "./n8n-graph.ts";

const root = join(import.meta.dirname, "../..");
const folder = join(root, "src/content/workflows");

const filesIn = (dir: string, keep: (path: string) => boolean): string[] =>
  !existsSync(dir)
    ? []
    : readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile())
        .map((entry) => join(entry.parentPath, entry.name))
        .filter(keep);

/** Every string in the file, each line of longer ones on its own, so a piece of code or a prompt is caught too. */
const strings = (value: unknown): string[] =>
  typeof value === "string"
    ? value.split("\n")
    : typeof value === "object" && value !== null
      ? Object.entries(value).flatMap(([key, inner]) => (key === "credentials" ? [...Object.keys(inner), ...strings(inner)] : strings(inner)))
      : [];

// Words we wrote for the site ourselves, such as "true" or a workflow's title, are not leaks.
const ours = filesIn(join(root, "src"), (path) => /\.tsx?$/.test(path))
  .map((path) => readFileSync(path, "utf8"))
  .join("\n");

const secrets = new Map<string, string>();
const exports = readdirSync(folder).filter((file) => file.endsWith(".json"));
for (const file of exports) {
  const raw = JSON.parse(readFileSync(join(folder, file), "utf8"));
  const shown = new Set(stripExport(raw, file).nodes.map(({ name }) => name));
  for (const text of strings(raw)) {
    const value = text.trim();
    if (value.length >= 8 && !shown.has(value) && !ours.includes(value)) secrets.set(value, file);
  }
}

// Everything that can be fetched: static files, prerendered pages with their data, and /public.
const pub = [
  ...filesIn(join(root, ".next/static"), () => true),
  ...filesIn(join(root, ".next/server/app"), (path) => /\.(html|rsc|body|txt|xml|json)$/.test(path)),
  ...filesIn(join(root, "public"), () => true),
];
assert.ok(pub.some((path) => path.endsWith(".html")), "Nothing to check yet. Run npm run build first.");
assert.ok(secrets.size > 0, "Found no private values in the exports, so this check proves nothing.");

const leaks: string[] = [];
for (const path of pub) {
  const body = readFileSync(path, "utf8");
  if (exports.some((file) => path.endsWith(file))) leaks.push(`${path} is a raw export`);
  for (const [secret, file] of secrets) {
    // Pages carry their data as JSON inside JSON, so look for the escaped forms as well.
    const once = JSON.stringify(secret).slice(1, -1);
    const forms = new Set([secret, once, JSON.stringify(once).slice(1, -1), secret.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;").replace(/</g, "&lt;").replace(/>/g, "&gt;")]);
    if ([...forms].some((form) => body.includes(form))) leaks.push(`${path} contains “${secret.slice(0, 60)}” from ${file}`);
  }
}
assert.deepEqual(leaks, []);
console.log(`n8n exports: none of ${secrets.size} private values from ${exports.length} files appear in the ${pub.length} files visitors can download.`);
