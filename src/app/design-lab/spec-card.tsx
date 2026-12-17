import { contrastSpecs } from "@/lib/color";
import type { Grade } from "./palettes";

export function SpecCard({ grade }: { grade: Grade }) {
  // Roles only appear when a palette sets them apart from the token they normally follow.
  const swatches = {
    ...grade.tokens,
    ...(grade.chip && { "chip (role)": grade.chip.bg, "chip-fg (role)": grade.chip.fg }),
    ...(grade.number && { "key-number (role)": grade.number }),
  };
  return (
    <section className="container-page pb-24" aria-label={`${grade.name} specification`}>
      <div className="rounded-[16px] border border-line bg-surface p-6 md:p-10">
        <h2 className="text-[1.75rem] tracking-[-0.02em]">{grade.name}</h2>
        <p className="mt-1 text-muted">
          {grade.optionName}. {grade.mood}
        </p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[3fr_2fr]">
          <dl className="grid content-start gap-x-6 gap-y-4 [grid-template-columns:repeat(auto-fill,minmax(11rem,1fr))]">
            {Object.entries(swatches).map(([token, value]) => (
              <div key={token} className="flex items-center gap-3">
                <span className="size-10 flex-none rounded-[8px] border border-line" style={{ background: value }} />
                <div className="text-[0.875rem]">
                  <dt>--{token}</dt>
                  <dd className="text-muted">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <table className="w-full self-start text-left text-[0.875rem] tabular-nums">
            <caption className="sr-only">WCAG contrast ratios</caption>
            <thead className="text-muted">
              <tr>
                <th className="py-2 font-normal">Contrast pair</th>
                <th className="py-2 text-right font-normal">Ratio</th>
                <th className="py-2 text-right font-normal">Needs</th>
                <th className="py-2 pl-3 text-right font-normal">AA</th>
              </tr>
            </thead>
            <tbody>
              {contrastSpecs(grade).map(({ pair, ratio, min }) => (
                <tr key={pair} className="border-t border-line">
                  <td className="py-2">{pair}</td>
                  <td className="py-2 text-right">{ratio.toFixed(2)}</td>
                  <td className="py-2 text-right text-muted">{min}</td>
                  <td className="py-2 pl-3 text-right">{ratio >= min ? "Pass" : "Fail"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {grade.option === "a" && (
          <p className="mt-8 text-[0.9375rem] text-muted">
            Option A adds no second hue. Its --accent-2 is a shade of the main accent, so chips and icons still have a colour.
          </p>
        )}
        {grade.notes.length > 0 && (
          <div className="mt-8 text-[0.9375rem]">
            <h3 className="font-medium">Adjusted from the brief</h3>
            {grade.notes.map((note) => (
              <p key={note} className="mt-1 text-muted">
                {note}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
