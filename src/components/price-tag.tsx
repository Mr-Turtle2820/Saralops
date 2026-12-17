import { formatPrice } from "@/lib/format";

export function PriceTag({ amount, large = false }: { amount: number; large?: boolean }) {
  return (
    <span className={`leading-none tracking-[-0.02em] text-key tabular-nums ${large ? "text-[2.75rem]" : "text-[1.375rem]"}`}>
      {amount === 0 ? "Free" : formatPrice(amount)}
    </span>
  );
}
