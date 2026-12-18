import type { Metadata } from "next";
import { FinalCta } from "@/components/final-cta";
import { SectionHeader } from "@/components/section-header";
import { Team } from "@/components/sections";
import { SiteShell } from "@/components/site-shell";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata(
  "About the studio",
  "SaralOps is Gulvinder Singh and Saksham Tomar, a two-person studio building n8n workflows. Saral is Hindi for simple.",
  "/about",
);

const values = [
  { title: "Simple beats clever", body: "The workflow with fewer nodes is easier to trust, easier to fix and easier to hand over." },
  {
    title: "You should be able to leave",
    body: "It runs in your n8n, with your accounts, and every node has a note. Nothing depends on us being around.",
  },
  { title: "Say what it won’t do", body: "We tell you the limits before you pay, including when a task is better left to a person." },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="container-page pt-16 @3xl:pt-24">
        <SectionHeader as="h1" title="A small studio for work nobody should do twice" />
        <div data-enter="" style={{ "--i": 1 } as React.CSSProperties} className="mt-14 grid gap-12 @3xl:mt-20 @3xl:grid-cols-2 @3xl:gap-16">
          <div className="max-w-[36rem] space-y-5 text-[1.125rem] leading-relaxed min-[1920px]:max-w-[68ch]">
            <p>
              SaralOps is Gulvinder Singh and Saksham Tomar. We build workflows in n8n, a tool that connects apps and runs the steps between
              them.
            </p>
            <p>
              Some of what we build is ready-made: import it, connect your accounts and it runs. The rest is built for one team and the way
              they already work.
            </p>
            <p>We are two people, so whoever answers your first message also builds the thing and hands it over.</p>
          </div>
          <div className="rounded-[20px] bg-accent p-7 text-accent-fg @3xl:p-10">
            <p lang="hi" className="text-[clamp(4rem,9cqw,7.5rem)] leading-[1.15]">
              सरल
            </p>
            <h2 className="mt-4 text-[1.75rem] tracking-[-0.02em]">Why &ldquo;Saral&rdquo;?</h2>
            <p className="mt-2 max-w-[28rem] leading-relaxed">
              Saral means simple in Hindi. Automation often adds one more system to look after. Ours should leave you with less to think about.
            </p>
          </div>
        </div>
      </div>
      <section className="container-page pt-24 @3xl:pt-36">
        <SectionHeader title="What we hold to" />
        <ul className="mt-12">
          {values.map(({ title, body }) => (
            <li key={title} className="grid gap-2 border-t border-line py-7 @3xl:grid-cols-2 @3xl:gap-16">
              <h3 className="text-[1.5rem] leading-tight tracking-[-0.02em]">{title}</h3>
              <p className="max-w-[36rem] leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>
      </section>
      <Team title="Who you’ll work with" />
      <FinalCta title="Tell us about the task you keep repeating" label="Get a quote" href="/custom" />
    </SiteShell>
  );
}
