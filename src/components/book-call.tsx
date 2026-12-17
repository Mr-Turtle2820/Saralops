import { site } from "@/config/site";
import { CTAButton } from "./cta";
import { Tba } from "./tba";

/** Opens our booking page in a new tab. Looks the same, but goes nowhere, until `bookingUrl` is set. */
export function BookCall({ variant = "secondary", full }: { variant?: "primary" | "secondary"; full?: boolean }) {
  const label = `Book a ${site.callMinutes}-min call`;
  if (site.bookingUrl)
    return (
      <CTAButton href={site.bookingUrl} variant={variant} full={full}>
        {label}
      </CTAButton>
    );
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-3 gap-y-2 ${full ? "w-full" : ""}`}>
      <CTAButton variant={variant} full={full} aria-disabled="true">
        {label}
      </CTAButton>
      <span className="text-[0.875rem]">
        Booking link <Tba />
      </span>
    </span>
  );
}
