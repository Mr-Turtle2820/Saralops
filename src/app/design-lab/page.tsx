import type { Metadata } from "next";
import { Suspense } from "react";
import { Lab } from "./lab";

export const metadata: Metadata = { title: "Palette lab | SaralOps", robots: { index: false } };

export default function DesignLabPage() {
  // The lab reads its palette from the URL, which only exists at request time.
  return (
    <Suspense>
      <Lab />
    </Suspense>
  );
}
