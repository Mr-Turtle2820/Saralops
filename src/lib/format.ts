import { site } from "@/config/site";

const money = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  trailingZeroDisplay: "stripIfInteger",
});

export const formatPrice = (amount: number) => money.format(amount);
