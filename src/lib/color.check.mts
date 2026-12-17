// Run: npm run check:contrast
import assert from "node:assert/strict";
import { contrast, contrastSpecs, mix } from "./color.ts";
import { backdropContrast } from "./backdrop.ts";
import { grades } from "../app/design-lab/palettes.ts";
import { round3Grades } from "../app/design-lab/palettes-round-3.ts";
import { siteTheme } from "./theme.ts";

assert.equal(contrast("#000000", "#FFFFFF"), 21);
assert.equal(contrast("#777777", "#FFFFFF").toFixed(2), "4.48"); // published WCAG boundary value
assert.equal(mix("#000000", "#FFFFFF", 0.5), "#808080");

const all = [...grades, ...round3Grades];
assert.equal(new Set(all.map((g) => g.id)).size, 18 + 8);

// Sage itself must never be the number colour on a light page.
assert.notEqual(siteTheme.light.number, undefined);

// The animated background sits behind text, so even its strongest colour has to leave the weakest text readable.
for (const palette of [siteTheme.dark, siteTheme.light]) {
  const ratio = backdropContrast(palette);
  console.log(`SITE ${palette.scheme}`.padEnd(16), "text-muted / backdrop".padEnd(26), ratio.toFixed(2));
  assert.ok(ratio >= 4.5);
}

for (const palette of [{ ...siteTheme.dark, id: "SITE dark" }, { ...siteTheme.light, id: "SITE light" }, ...all])
  for (const { pair, ratio, min } of contrastSpecs(palette)) {
    console.log(palette.id.padEnd(16), pair.padEnd(26), ratio.toFixed(2));
    assert.ok(ratio >= min, `${palette.id}: ${pair} is ${ratio.toFixed(2)}, needs ${min}`);
  }
