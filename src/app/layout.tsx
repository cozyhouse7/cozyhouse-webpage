import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { business } from "@/content/site";
import { Footer, Header } from "@/components/layout";
import { PrivacyRuntime } from "@/components/privacy";
import { JsonLd } from "@/components/ui";
import { businessNode, graph, websiteNode } from "@/lib/schema";
import "./globals.css";

// Self-hosted, Latin-subset fonts (SIL OFL, licenses in ./fonts), loaded with next/font for preload + metric-matched fallbacks.
// One neutral sans family (DESIGN.md): Manrope, a listed substitute for Universal Sans Display/Text, at weights 400 and 500.
const bodyFont = localFont({ src: "./fonts/manrope.woff2", weight: "200 800", style: "normal", display: "swap", variable: "--font-body", fallback: ["Segoe UI", "system-ui", "sans-serif"] });

export const metadata: Metadata = {
  metadataBase: new URL(business.origin),
  title: { default: "Bay Area Heating & Cooling | Cozy House", template: "%s | Cozy House" },
  // The ?v number changes with the artwork, so browsers drop the copy they keep for a week.
  icons: { icon: "/images/icon.svg?v=2" },
};

export const viewport: Viewport = { themeColor: "#241811" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${bodyFont.variable}`}><body>
    <JsonLd data={graph(businessNode, websiteNode)} />
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
    <Suspense fallback={null}><PrivacyRuntime /></Suspense>
  </body></html>;
}
