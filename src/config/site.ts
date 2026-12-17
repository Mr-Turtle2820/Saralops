import type { Backdrop } from "@/lib/backdrop";

/**
 * Company facts, in one place. `null` means we don't know it yet: the site then shows "[to be added]"
 * wherever it would appear, and filling it in here updates every page.
 */
export const site = {
  name: "SaralOps",
  description: "SaralOps is a two-person studio that builds n8n workflows: ready-made ones you can import, and custom ones built for you.",
  /** Set NEXT_PUBLIC_SITE_URL in production: canonical links, the sitemap and share images are built from it. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  /** The animated page background: "dot-grid", "web-threads", "floating-lines", "magnet-lines" or "none". */
  background: "dot-grid" as Backdrop | "none",
  /** The workflow shown running on the home page. */
  featuredWorkflow: "invoice-emails-to-spreadsheet",

  currency: "USD",
  locale: "en-US",

  contactEmail: null as string | null,
  upworkUrl: null as string | null,
  /** Our Upwork rating, as shown on the profile, e.g. "5.0 from 12 reviews". */
  upworkRating: null as string | null,
  /** Cal.com or Calendly link. Opens in a new tab. */
  bookingUrl: null as string | null,
  callMinutes: 20,

  /** Days of email support that come with a workflow. */
  supportDays: null as number | null,
  /** How quickly we promise a first reply. */
  replyTimeHours: null as number | null,
  deliveryNote: "Instant download after payment",

  /** Our hours in our own time zone. US Eastern and UK equivalents are worked out from these. */
  workingHours: { days: "Mon–Fri", start: "09:00", end: "18:00", timeZone: "Asia/Kolkata", label: "IST" },

  /** `photo` is a path in /public, such as "/team/gulvinder.jpg". */
  founders: [
    { name: "Gulvinder Singh", role: "Co-founder", photo: null, links: [] },
    { name: "Saksham Tomar", role: "Co-founder", photo: null, links: [] },
  ] as { name: string; role: string; photo: string | null; links: { label: string; href: string }[] }[],

  /** Real projects only, and only results the client has approved. */
  caseStudies: [
    { title: null, problem: null, automated: null, result: null },
    { title: null, problem: null, automated: null, result: null },
  ] as { title: string | null; problem: string | null; automated: string | null; result: string | null }[],

  /** Ask for an email address before handing over a free workflow. */
  requireEmailForFree: false,
};
