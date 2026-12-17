import Link from "next/link";
import { ViewTransition, type ReactNode } from "react";
import { site } from "@/config/site";
import { legalLinks, navigation } from "@/content/site";
import { Logo } from "./logo";
import { ConfigLink } from "./tba";

/**
 * Main and footer for every public page; the header lives in the root layout so it never re-mounts. On a navigation the
 * old page leaves and the new one arrives as one view transition (see "Page changes" in globals.css).
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div data-page="" className="flex flex-1 flex-col">
        <main id="content" tabIndex={-1} className="@container flex-1 outline-none!">
          {children}
        </main>
        <Footer />
      </div>
    </ViewTransition>
  );
}

const columns: { heading: string; links: { label: string; href: string | null }[] }[] = [
  { heading: "Site", links: navigation },
  {
    heading: "Talk to us",
    links: [
      { label: "Get a quote", href: "/custom" },
      { label: "Contact", href: "/contact" },
      { label: "Upwork", href: site.upworkUrl },
    ],
  },
  { heading: "Legal", links: legalLinks },
];

function Footer() {
  return (
    <footer className="@container mt-24 border-t border-line @3xl:mt-36">
      <div className="container-page grid gap-12 pt-14 pb-14 @3xl:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-[18rem] text-[0.9375rem] leading-relaxed text-muted">
            A two-person studio building n8n workflows. Saral is Hindi for simple.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-10 @3xl:contents">
          {columns.map(({ heading, links }) => (
            <nav key={heading} aria-label={heading} className="text-[0.9375rem]">
              <h2 className="font-medium">{heading}</h2>
              <ul className="mt-3">
                {links.map((link) => (
                  <li key={link.label} className="py-1.5 text-muted">
                    {link.href?.startsWith("/") ? (
                      <Link href={link.href} className="hover:text-text">
                        {link.label}
                      </Link>
                    ) : (
                      <ConfigLink href={link.href} className="hover:text-text">
                        {link.label}
                      </ConfigLink>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}
