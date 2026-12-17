import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { motionCss, popScript } from "@/lib/motion";
import { themeCss, themeScript } from "@/lib/theme";
import { Suspense } from "react";
import { SiteBackdrop } from "@/components/backdrop";
import { SiteChrome } from "@/components/site-chrome";
import { InlineScript } from "@/components/inline-script";
import "./globals.css";

const generalSans = localFont({
  src: "./fonts/GeneralSans-Variable.woff2",
  weight: "200 700",
  variable: "--font-general-sans",
});

export const metadata: Metadata = {
  ...pageMetadata("n8n workflows and custom automation", site.description, "/"),
  metadataBase: new URL(site.url),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The script sets data-theme before React sees the page, which is the one difference React should accept here.
    // data-scroll-behavior lets Next turn smooth scrolling off while it moves to the top of a new page.
    <html lang="en" className={`${generalSans.variable} antialiased`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() + motionCss() }} />
        <InlineScript html={themeScript + ";" + popScript} />
      </head>
      <body className="flex min-h-svh flex-col font-sans">
        {/* These read the path, which isn't known ahead of time for an address that doesn't exist. */}
        <Suspense>
          <SiteBackdrop />
          <SiteChrome />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
