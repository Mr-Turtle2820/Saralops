import { SectionHeader } from "./section-header";
import { SiteShell } from "./site-shell";
import { Tba } from "./tba";

/** Headings only. TODO: have the real text written or checked by someone qualified before taking payments. */
export function LegalPage({ title, headings }: { title: string; headings: string[] }) {
  return (
    <SiteShell>
      <div className="container-page pt-16 @3xl:pt-24">
        <SectionHeader as="h1" title={title}>
          Draft outline. This page isn&rsquo;t in force yet.
        </SectionHeader>
        <div className="mt-14 max-w-[44rem]">
          {headings.map((heading) => (
            <section key={heading} className="border-t border-line py-7">
              <h2 className="text-[1.375rem] tracking-[-0.02em]">{heading}</h2>
              <p className="mt-2 text-muted">
                <Tba />
              </p>
            </section>
          ))}
        </div>
      </div>
    </SiteShell>
  );
}
