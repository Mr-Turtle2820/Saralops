/**
 * The only place that will know about a payment provider. To connect one, write a PaymentProvider that returns the URL
 * of its hosted checkout and assign it to `payments`. The checkout page switches on by itself.
 * Work prices out from the slug here, on the server: never accept an amount from the browser.
 */

export type Addon = "setup";

export interface PaymentProvider {
  /** Resolves to the URL to send the buyer to, or null when payment isn't possible. */
  createCheckout(slug: string, addons: Addon[], email: string): Promise<string | null>;
}

const notConnected: PaymentProvider = { createCheckout: async () => null };

// TODO: choose a provider. The candidates are in README.md.
export const payments: PaymentProvider = notConnected;

export const paymentsReady = payments !== notConnected;
