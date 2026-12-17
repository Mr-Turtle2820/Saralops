import type { Metadata } from "next";
import { site } from "@/config/site";

/** Title, description, canonical and Open Graph for one page. */
export const pageMetadata = (title: string, description: string, path: string): Metadata => ({
  title: `${title} | ${site.name}`,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, siteName: site.name, type: "website", locale: site.locale.replace("-", "_") },
});
