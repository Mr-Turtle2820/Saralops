import { CTAButton } from "./cta";

export function FinalCta({ title, label, href }: { title: string; label: string; href: string }) {
  return (
    <section id="hire" className="container-page pt-24 @3xl:pt-36">
      <div className="flex flex-col items-start justify-between gap-10 rounded-[20px] bg-accent p-7 text-accent-fg @3xl:flex-row @3xl:items-end @3xl:p-14">
        <h2 className="max-w-[12em] text-[clamp(2.25rem,5cqw,4rem)] leading-[1.05] tracking-[-0.035em] text-balance">{title}</h2>
        <CTAButton href={href} variant="inverse">
          {label}
        </CTAButton>
      </div>
    </section>
  );
}
