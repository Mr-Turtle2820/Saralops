"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import { startCheckout } from "@/app/actions";
import { CTAButton } from "@/components/cta";
import { TextField } from "@/components/form-fields";
import { MiniCanvas } from "@/components/mini-canvas";
import { PriceTag } from "@/components/price-tag";
import { supportText } from "@/components/tba";
import { site } from "@/config/site";
import { getWorkflow, orderTotal } from "@/content/workflows";
import { emailError } from "@/lib/forms";
import { formatPrice } from "@/lib/format";
import { handoff } from "@/lib/handoff";
import type { MiniGraph } from "@/lib/n8n-graph";
import type { Addon } from "@/lib/payments";

type Props = { slug: string; paymentsReady: boolean; mini?: MiniGraph };

export function OrderFromUrl(props: Props) {
  return <Order {...props} setup={useSearchParams().get("setup") === "1"} />;
}

export function Order({ slug, paymentsReady, mini, setup = false }: Props & { setup?: boolean }) {
  const workflow = getWorkflow(slug)!;
  const { title, price, setupAddonPrice, includes } = workflow;
  const total = orderTotal(workflow, setup);
  const free = total === 0;
  const asksEmail = !free || site.requireEmailForFree;
  const addons: Addon[] = setup ? ["setup"] : [];

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [paying, startPaying] = useTransition();
  const form = useRef<HTMLFormElement>(null);
  const error = asksEmail ? emailError(email) : undefined;

  const pay = (event: FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (error) {
      requestAnimationFrame(() => form.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus());
      return;
    }
    startPaying(async () => {
      const url = await startCheckout(slug, addons, email.trim()).catch(() => null);
      if (url) window.location.assign(url);
      else setUnavailable(true);
    });
  };

  return (
    <div className="mt-12 grid grid-cols-1 gap-6 @4xl:grid-cols-[3fr_2fr] @4xl:gap-10">
      <section aria-labelledby="item" className="self-start rounded-[16px] card p-6 @3xl:p-8">
        {mini && <MiniCanvas graph={mini} className="h-40" />}
        <h2 id="item" className="mt-7 text-[1.75rem] leading-tight tracking-[-0.02em]">
          <Link href={`/workflows/${slug}`} className="underline-offset-4 hover:underline">
            {title}
          </Link>
        </h2>
        <ul className="mt-4 leading-relaxed text-muted">
          {includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
          <li>{supportText(site.supportDays)}</li>
        </ul>
        <dl className="mt-8 border-t border-line">
          {[
            ["Workflow", price === 0 ? "Free" : formatPrice(price)],
            ...(setup ? [["Done-for-you setup", formatPrice(setupAddonPrice)]] : []),
          ].map(([term, amount]) => (
            <div key={term} className="flex justify-between gap-4 border-b border-line py-4">
              <dt>{term}</dt>
              <dd className="tabular-nums">{amount}</dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-4 pt-6">
            <dt className="text-[1.125rem]">Total {!free && `in ${site.currency}`}</dt>
            <dd>
              <PriceTag amount={total} large />
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-[0.875rem] text-muted">Sample listing: prices are placeholders.</p>
      </section>

      <form ref={form} noValidate onSubmit={pay} className="card self-start rounded-[16px] p-6 @3xl:p-8">
        <h2 className="text-[1.75rem] leading-tight tracking-[-0.02em]">{free ? "Get the file" : "Payment"}</h2>
        {asksEmail && (
          <div className="mt-6">
            <TextField
              label="Email"
              hint="Where we’ll send the workflow."
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              error={touched ? error : undefined}
              onBlur={() => setTouched(true)}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
        )}
        <button
          type="submit"
          disabled={!paymentsReady || paying}
          aria-describedby={paymentsReady ? undefined : "soon"}
          className="press mt-6 flex h-12 w-full items-center justify-center rounded-[10px] border border-muted bg-surface px-5 font-medium text-muted enabled:border-transparent enabled:bg-accent enabled:text-accent-fg disabled:cursor-not-allowed"
        >
          {free ? "Download" : "Pay with card"}
        </button>
        {!paymentsReady && (
          <p id="soon" className="mt-3 text-center font-medium">
            {free ? "Downloads coming soon" : "Payments coming soon"}
          </p>
        )}
        {unavailable && (
          <p role="alert" className="mt-4 text-danger">
            We couldn&rsquo;t open the payment page. Nothing was charged. Try again, or request the workflow below.
          </p>
        )}

        <div className="mt-8 border-t border-line pt-6">
          <h3 className="font-medium">Want it now?</h3>
          <p className="mt-1.5 leading-relaxed text-muted">Send us a request and we&rsquo;ll arrange it with you directly.</p>
          <div className="mt-5">
            <CTAButton
              full
              onClick={() => {
                handoff.email = emailError(email) ? "" : email.trim();
                router.push(`/custom?workflow=${slug}${setup ? "&setup=1" : ""}`);
              }}
            >
              Request this workflow
            </CTAButton>
          </div>
        </div>
      </form>
    </div>
  );
}
