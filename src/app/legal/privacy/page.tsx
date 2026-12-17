import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Privacy policy", "What personal data SaralOps collects, why, and how to have it removed.", "/legal/privacy");

export default function Page() {
  return (
    <LegalPage
      title="Privacy policy"
      headings={["What we collect", "Why we collect it", "Who we share it with", "How long we keep it", "Cookies", "Your rights", "Contact"]}
    />
  );
}
