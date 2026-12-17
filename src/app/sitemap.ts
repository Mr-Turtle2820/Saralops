import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { workflows } from "@/content/workflows";

const pages = ["", "/workflows", "/services", "/custom", "/about", "/contact", "/legal/terms", "/legal/refund-policy", "/legal/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: site.url + path })),
    ...workflows.map(({ slug, publishedAt }) => ({ url: `${site.url}/workflows/${slug}`, lastModified: publishedAt })),
  ];
}
