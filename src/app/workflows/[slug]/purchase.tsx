"use client";

import Link from "next/link";
import { createContext, use, useState, type ReactNode } from "react";
import { CTAButton } from "@/components/cta";
import { PriceTag } from "@/components/price-tag";
import { SharedPart } from "@/components/shared-part";
import { supportText } from "@/components/tba";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/format";

/** Only what buying needs, so the whole catalog entry isn't sent twice. */
export type Purchasable = { slug: string; price: number; setupAddonPrice: number };

type Purchase = { item: Purchasable; setup: boolean; setSetup: (setup: boolean) => void };
const PurchaseContext = createContext<Purchase | null>(null);

const usePurchase = () => {
  const { item, setup, setSetup } = use(PurchaseContext)!;
  const query = setup ? "?setup=1" : "";
  return {
    item,
    setup,
    setSetup,
    total: item.price + (setup ? item.setupAddonPrice : 0),
    checkout: `/checkout/${item.slug}${query}`,
    quote: `/custom?workflow=${item.slug}${setup ? "&setup=1" : ""}`,
  };
};

/** Shares the add-on choice between the price card and the bar that replaces it on small screens. */
export function PurchaseProvider({ item, children }: { item: Purchasable; children: ReactNode }) {
  const [setup, setSetup] = useState(false);
  return <PurchaseContext value={{ item, setup, setSetup }}>{children}</PurchaseContext>;
}

export function PurchaseCard({ slug, children }: { slug: string; children: ReactNode }) {
  const { item, setup, setSetup, total, checkout, quote } = usePurchase();
  return (
    <SharedPart slug={slug} part="price">
      <div data-part={`workflow-${slug}-price`} className="rounded-[16px] card p-6 @5xl:sticky @5xl:top-6">
        <p aria-live="polite">
          <PriceTag amount={total} large />
        </p>
        <label className="relative mt-5 flex cursor-pointer items-start gap-3 rounded-[10px] border border-muted p-3.5 text-[0.9375rem] has-checked:border-accent has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-text">
          <input
            type="checkbox"
            checked={setup}
            onChange={(event) => setSetup(event.target.checked)}
            className="mt-0.5 size-4.5 flex-none accent-accent outline-none!"
          />
          <span className="flex-1">
            <span className="flex justify-between gap-3 font-medium">
              Done-for-you setup
              <span className="text-key tabular-nums">+{formatPrice(item.setupAddonPrice)}</span>
            </span>
            <span className="mt-0.5 block text-muted">We install it in your n8n and connect your accounts. Placeholder price.</span>
          </span>
        </label>
        <div className="mt-4 grid gap-3 @md:max-w-[22rem]">
          {/* On small screens this button lives in PurchaseBar. */}
          <div className="hidden @5xl:block">
            <CTAButton full href={checkout}>
              {total === 0 ? "Get it free" : "Buy now"}
            </CTAButton>
          </div>
          <CTAButton full href={quote} variant="secondary">
            Request customization
          </CTAButton>
        </div>
        <ul className="mt-5 grid gap-1.5 text-[0.875rem]">
          {total > 0 && <li>{site.deliveryNote}</li>}
          <li>{supportText(site.supportDays)}</li>
          <li>
            <Link href="/legal/refund-policy" className="underline decoration-muted underline-offset-4 hover:decoration-accent">
              Refund policy
            </Link>
          </li>
        </ul>
        {children}
      </div>
    </SharedPart>
  );
}

/** On small screens the price and the button stay within reach. It rests above the footer instead of covering it. */
export function PurchaseBar() {
  const { setup, total, checkout } = usePurchase();
  return (
    <div className="sticky bottom-0 z-20 mt-16 border-t border-line bg-bg @5xl:hidden">
      <div className="container-page flex items-center justify-between gap-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <span>
          <PriceTag amount={total} />
          {setup && <span className="block text-[0.8125rem] text-muted">with setup</span>}
        </span>
        <CTAButton href={checkout}>{total === 0 ? "Get it free" : "Buy now"}</CTAButton>
      </div>
    </div>
  );
}
