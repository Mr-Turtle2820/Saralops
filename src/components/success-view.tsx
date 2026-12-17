"use client";

import { Tick02Icon } from "@hugeicons/core-free-icons";
import { useEffect, useRef } from "react";
import { BookCall } from "./book-call";
import { CTAButton } from "./cta";
import { Icon } from "./icon";
import { NextSteps, replyTime } from "./next-steps";

type Props = {
  title: string;
  email: string;
  /** False while the forms are stubs: the visitor must not think we have their message. */
  delivered: boolean;
  restart: { label: string; onClick: () => void };
};

/** Replaces the whole page content once a form has been sent. */
export function SuccessView({ title, email, delivered, restart }: Props) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), []);
  return (
    <div className="appear grid grid-cols-1 gap-x-16 gap-y-12 @4xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        <span className="grid size-16 place-items-center rounded-[24px_10px_10px_24px] bg-accent text-accent-fg">
          <Icon icon={Tick02Icon} size={28} />
        </span>
        <h1
          ref={heading}
          tabIndex={-1}
          className="mt-8 max-w-[12em] text-[clamp(2.5rem,6cqw,4.75rem)] leading-[1.05] tracking-[-0.035em] text-balance outline-none!"
        >
          {title}
        </h1>
        <p className="mt-5 max-w-[34rem] text-[1.125rem] leading-relaxed text-muted">
          We&rsquo;ll reply to <span className="break-words text-text">{email}</span> {replyTime}. If you&rsquo;d rather talk it through, pick a time now.
        </p>
        {!delivered && (
          <p className="mt-6 max-w-[34rem] rounded-[10px] border border-dashed border-muted px-4 py-3 text-[0.9375rem] leading-relaxed">
            Preview only: this form isn&rsquo;t connected yet, so nothing was sent or saved.
          </p>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
          <BookCall variant="primary" />
          <CTAButton variant="secondary" onClick={restart.onClick}>
            {restart.label}
          </CTAButton>
        </div>
      </div>
      <section aria-labelledby="next" className="self-start rounded-[16px] card p-6">
        <h2 id="next" className="mb-6 text-[1.375rem] tracking-[-0.02em]">
          What happens next
        </h2>
        <NextSteps />
      </section>
    </div>
  );
}
