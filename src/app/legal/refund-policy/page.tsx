import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata("Refund policy", "When and how SaralOps refunds workflow purchases and custom work.", "/legal/refund-policy");

export default function Page() {
  return (
    <LegalPage
      title="Refund policy"
      headings={["Ready-made workflows", "Custom builds", "Monthly maintenance", "How to ask for a refund", "How long refunds take", "Contact"]}
    />
  );
}
