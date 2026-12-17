import type { Metadata } from "next";
import Link from "next/link";
import { replyTime, WorkingHours } from "@/components/next-steps";
import { SiteShell } from "@/components/site-shell";
import { ConfigLink, Tba } from "@/components/tba";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { ContactPageContent } from "./contact-form";

export const metadata: Metadata = pageMetadata("Contact", "Send us a message, book a call, or find us on Upwork.", "/contact");

const link =
  "text-[1.25rem] tracking-[-0.02em] break-words underline decoration-muted decoration-1 underline-offset-[6px] hover:decoration-accent";

export default function ContactPage() {
  return (
    <SiteShell>
      <div className="container-page pt-16 @3xl:pt-24">
        <ContactPageContent>
          <p className="text-[1.125rem] leading-relaxed">We reply {replyTime}.</p>
          <div className="mt-6">
            <WorkingHours />
          </div>
          <dl className="grid gap-6 border-t border-line pt-6">
            <div>
              <dt className="text-muted">Email</dt>
              <dd className="mt-1">
                {site.contactEmail ? (
                  <a href={`mailto:${site.contactEmail}`} className={link}>
                    {site.contactEmail}
                  </a>
                ) : (
                  <Tba />
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted">Hire us on Upwork</dt>
              <dd className="mt-1">
                <ConfigLink href={site.upworkUrl} className={link}>
                  Upwork profile
                </ConfigLink>
              </dd>
            </div>
            <div>
              <dt className="text-muted">Have a project in mind?</dt>
              <dd className="mt-1">
                <Link href="/custom" className={link}>
                  Get a quote
                </Link>
              </dd>
            </div>
          </dl>
        </ContactPageContent>
      </div>
    </SiteShell>
  );
}
