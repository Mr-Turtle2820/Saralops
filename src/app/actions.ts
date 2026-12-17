"use server";

import { site } from "@/config/site";
import { getWorkflow, orderTotal } from "@/content/workflows";
import {
  cleanContact,
  cleanQuote,
  emailError,
  validateContact,
  validateQuote,
  type ContactMessage,
  type Errors,
  type Quote,
} from "@/lib/forms";
import { payments, type Addon } from "@/lib/payments";

/** `delivered: false` means "valid, but this is still a stub". The forms tell the visitor so. */
export type SubmitResult<T> = { ok: true; delivered: boolean } | { ok: false; errors: Errors<T> };

export async function submitQuote(input: Quote): Promise<SubmitResult<Quote>> {
  const quote = cleanQuote(input);
  const errors = validateQuote(quote);
  if (Object.keys(errors).length) return { ok: false, errors };

  // TODO: POST `quote` as JSON to process.env.N8N_QUOTE_WEBHOOK_URL, throw if the response isn't ok,
  // then return delivered: true. Keep the variable server-only: never prefix it with NEXT_PUBLIC_.
  // Add spam protection (a rate limit or honeypot) at the same time.
  return { ok: true, delivered: false };
}

export async function submitContact(input: ContactMessage): Promise<SubmitResult<ContactMessage>> {
  const errors = validateContact(cleanContact(input));
  if (Object.keys(errors).length) return { ok: false, errors };

  // TODO: same pattern as submitQuote, once we choose where contact messages go.
  return { ok: true, delivered: false };
}

/** Where to send the buyer to pay, or null if that isn't possible. The browser only ever sends a slug, never a price. */
export async function startCheckout(slug: string, addons: Addon[], email: string): Promise<string | null> {
  const workflow = typeof slug === "string" ? getWorkflow(slug) : undefined;
  if (!workflow) return null;
  const setup = Array.isArray(addons) && addons.includes("setup");
  const address = typeof email === "string" ? email.trim().slice(0, 200) : "";
  const needsEmail = orderTotal(workflow, setup) > 0 || site.requireEmailForFree;
  if (needsEmail && emailError(address)) return null;
  return payments.createCheckout(workflow.slug, setup ? ["setup"] : [], address);
}
