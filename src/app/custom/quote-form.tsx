"use client";

import { ArrowDown01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { submitQuote } from "@/app/actions";
import { CTAButton } from "@/components/cta";
import { ChoiceField, TextAreaField, TextField } from "@/components/form-fields";
import { Icon } from "@/components/icon";
import { NextSteps } from "@/components/next-steps";
import { SectionHeader } from "@/components/section-header";
import { SuccessView } from "@/components/success-view";
import { ConfigLink } from "@/components/tba";
import { WorkingHoursSummary } from "@/components/working-hours-summary";
import { site } from "@/config/site";
import { getWorkflow, integrations, type Workflow } from "@/content/workflows";
import { budgets, emptyQuote, maxDetails, sources, timelines, validateQuote, type Quote } from "@/lib/forms";
import { handoff } from "@/lib/handoff";

/** Each step owns the fields it checks before moving on. */
const steps: { title: string; fields: (keyof Quote)[] }[] = [
  { title: "How do we reach you?", fields: ["name", "email"] },
  { title: "What should we automate?", fields: ["details"] },
  { title: "Which apps are involved?", fields: ["apps"] },
  { title: "What is your budget?", fields: ["budget"] },
  { title: "When do you need it?", fields: ["timeline"] },
  { title: "How did you find us?", fields: ["source"] },
];

export function QuoteFromUrl() {
  const query = useSearchParams();
  const slug = query.get("workflow");
  const setup = query.get("setup") === "1";
  // Keyed, so following a link for a different workflow starts from that workflow.
  return <QuotePageContent key={`${slug}-${setup}`} workflow={slug ? getWorkflow(slug) : undefined} setup={setup} />;
}

export function QuotePageContent({ workflow, setup = false }: { workflow?: Workflow; setup?: boolean }) {
  const [quote, setQuote] = useState<Quote>(() => ({
    ...emptyQuote,
    email: handoff.email,
    ...(workflow && {
      workflow: workflow.slug,
      setup,
      details: `I’m interested in “${workflow.title}”${setup ? " with the done-for-you setup" : ""}. `,
      apps: [...workflow.integrations],
    }),
  }));
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState<Partial<Record<keyof Quote, boolean>>>({});
  const [failed, setFailed] = useState(false);
  const [sent, setSent] = useState<{ delivered: boolean }>();
  const [sending, startSending] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const errors = validateQuote(quote);
  const set = (change: Partial<Quote>) => setQuote((now) => ({ ...now, ...change }));
  const touch = (...fields: (keyof Quote)[]) => setTouched((now) => ({ ...now, ...Object.fromEntries(fields.map((field) => [field, true])) }));
  /** An error shows only once its field has been left, or Continue pressed. */
  const errorFor = (field: keyof Quote) => (touched[field] ? errors[field] : undefined);

  const goTo = (next: number) => {
    moved.current = true;
    setStep(next);
  };

  // After moving, start screen readers and the keyboard at the new question. Not on first load.
  useEffect(() => {
    if (moved.current) heading.current?.focus();
  }, [step]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const { fields } = steps[step];
    if (fields.some((field) => errors[field])) {
      touch(...fields);
      // After the messages render, go to the first field that needs fixing.
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus());
      return;
    }
    if (step < steps.length - 1) return goTo(step + 1);

    setFailed(false);
    startSending(async () => {
      try {
        const result = await submitQuote(quote);
        if (result.ok) {
          handoff.email = "";
          setSent(result);
          window.scrollTo({ top: 0 });
        } else setFailed(true);
      } catch {
        setFailed(true);
      }
    });
  };

  if (sent)
    return (
      <SuccessView
        title={`Thanks, ${quote.name.trim().split(" ")[0]}. That’s all we need.`}
        email={quote.email.trim()}
        delivered={sent.delivered}
        restart={{
          label: "Start another request",
          // Next keeps this page alive when you leave it, so coming back needs a way to begin again.
          onClick: () => {
            setQuote({ ...emptyQuote, name: quote.name, email: quote.email, company: quote.company });
            setTouched({});
            setSent(undefined);
            goTo(0);
          },
        }}
      />
    );

  return (
    <>
      <SectionHeader as="h1" title="Tell us what to automate">
        Six short questions. Plain words are fine, you don&rsquo;t need to know n8n.
      </SectionHeader>
      <div className="mt-14 grid grid-cols-1 gap-x-16 gap-y-10 @4xl:grid-cols-[minmax(0,1fr)_22rem]">
        <details className="group rounded-[12px] card @4xl:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium [&::-webkit-details-marker]:hidden">
            What happens next
            <span className="text-muted transition-transform duration-200 ease-out group-open:-rotate-180 motion-reduce:transition-none">
              <Icon icon={ArrowDown01Icon} size={20} />
            </span>
          </summary>
          <div className="appear px-5 pb-5">
            <PanelContent />
          </div>
        </details>

        <form ref={form} noValidate onSubmit={submit} className="max-w-[44rem]">
          <Progress step={step} />
          {workflow && (
            <p className="mt-8 rounded-[10px] border border-line bg-surface px-4 py-3">
              About <strong className="font-medium">{workflow.title}</strong>
              {setup && ", with the done-for-you setup"}
            </p>
          )}
          <div key={step} className="appear mt-9 min-h-[17rem]">
            <h2 ref={heading} tabIndex={-1} className="mb-7 text-[clamp(1.75rem,3.4cqw,2.5rem)] leading-[1.1] tracking-[-0.03em] outline-none!">
              {steps[step].title}
            </h2>
            {step === 0 && (
              <div className="grid gap-6">
                <TextField
                  label="Your name"
                  autoComplete="name"
                  value={quote.name}
                  error={errorFor("name")}
                  onBlur={() => touch("name")}
                  onChange={(e) => set({ name: e.target.value })}
                />
                <TextField
                  label="Email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={quote.email}
                  error={errorFor("email")}
                  onBlur={() => touch("email")}
                  onChange={(e) => set({ email: e.target.value })}
                />
                <TextField
                  label="Company (optional)"
                  autoComplete="organization"
                  value={quote.company}
                  onChange={(e) => set({ company: e.target.value })}
                />
              </div>
            )}
            {step === 1 && (
              <TextAreaField
                label="Describe the task"
                hint="What starts it, what happens next, and how often it comes up."
                maxLength={maxDetails}
                value={quote.details}
                error={errorFor("details")}
                onBlur={() => touch("details")}
                onChange={(e) => set({ details: e.target.value })}
              />
            )}
            {step === 2 && (
              <ChoiceField
                legend="Apps involved"
                name="apps"
                multiple
                options={[...integrations, "Something else"]}
                value={quote.apps}
                error={errorFor("apps")}
                onLeave={() => touch("apps")}
                onChange={(apps) => set({ apps })}
              />
            )}
            {step === 3 && (
              <ChoiceField
                legend={`Budget in ${site.currency}`}
                name="budget"
                options={budgets}
                value={quote.budget}
                error={errorFor("budget")}
                onLeave={() => touch("budget")}
                onChange={(budget) => set({ budget })}
              />
            )}
            {step === 4 && (
              <ChoiceField
                legend="Timeline"
                name="timeline"
                options={timelines}
                value={quote.timeline}
                error={errorFor("timeline")}
                onLeave={() => touch("timeline")}
                onChange={(timeline) => set({ timeline })}
              />
            )}
            {step === 5 && (
              <ChoiceField
                legend="How you found us"
                name="source"
                options={sources}
                value={quote.source}
                error={errorFor("source")}
                onLeave={() => touch("source")}
                onChange={(source) => set({ source })}
              />
            )}
          </div>
          {failed && (
            <p role="alert" className="mt-6 text-danger">
              That didn&rsquo;t go through. Your answers are still here, so try again
              {site.contactEmail && `, or email us at ${site.contactEmail}`}.
            </p>
          )}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            {/* Not taking focus on press keeps a late error message from moving the button out from under the click. */}
            <CTAButton type="submit" disabled={sending} onMouseDown={(event) => event.preventDefault()}>
              {step < steps.length - 1 ? "Continue" : sending ? "Sending" : "Send request"}
            </CTAButton>
            {step > 0 && (
              <CTAButton variant="secondary" disabled={sending} onMouseDown={(event) => event.preventDefault()} onClick={() => goTo(step - 1)}>
                Back
              </CTAButton>
            )}
          </div>
        </form>

        <aside aria-labelledby="next" className="hidden @4xl:block">
          <div className="sticky top-6 rounded-[16px] card p-6">
            <h2 id="next" className="mb-6 text-[1.375rem] tracking-[-0.02em]">
              What happens next
            </h2>
            <PanelContent />
          </div>
        </aside>
      </div>
    </>
  );
}

function PanelContent() {
  return (
    <>
      <NextSteps />
      <div className="mt-6">
        <WorkingHoursSummary />
      </div>
      <p className="mt-4 border-t border-line pt-4 text-[0.9375rem]">
        <ConfigLink href={site.upworkUrl} className="underline decoration-muted underline-offset-4 hover:decoration-accent">
          Prefer to hire through Upwork?
        </ConfigLink>
      </p>
    </>
  );
}

/** The form's own workflow: a node per question, filled in as you go. */
function Progress({ step }: { step: number }) {
  return (
    <div>
      <div className="flex items-center" aria-hidden="true">
        {steps.map(({ title }, i) => (
          <div key={title} className="contents">
            {i > 0 && <span className={`h-0.5 flex-1 ${i <= step ? "bg-accent" : "bg-line"}`} />}
            <span
              // The header's "Get a quote" button turns into this first step on the way here.
              data-quote-step={i === 0 ? "" : undefined}
              className={`grid size-9 flex-none place-items-center text-[0.875rem] font-medium tabular-nums ${i === 0 ? "rounded-[14px_7px_7px_14px]" : "rounded-[7px]"} ${i <= step ? "bg-accent text-accent-fg" : "border border-line bg-surface text-muted"}`}
            >
              {i < step ? <Icon icon={Tick02Icon} size={16} /> : i + 1}
            </span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[0.9375rem] text-muted">
        Question {step + 1} of {steps.length}
      </p>
    </div>
  );
}
