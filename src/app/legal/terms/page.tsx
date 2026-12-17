import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Terms of service", "Terms for using SaralOps and buying its workflows.", "/legal/terms");

export default function Page() {
  return (
    <LegalPage
      title="Terms of service"
      headings={["Who we are", "What you are buying", "License and allowed use", "Prices and payment", "Support", "Custom work", "Liability", "Changes to these terms", "Contact"]}
    />
  );
}
