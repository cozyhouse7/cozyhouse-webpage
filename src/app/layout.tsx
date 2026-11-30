import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { business } from "@/content/site";
import { Footer, Header } from "@/components/layout";
import { PrivacyRuntime } from "@/components/privacy";
import "./globals.css";

// Self-hosted, Latin-subset fonts (SIL OFL, licenses in ./fonts), loaded with next/font for preload + metric-matched fallbacks.
// Source Sans 3 carries UI, headings and body (headings stay at weight 400); Crimson Text is the editorial serif for selected prose.
const bodyFont = localFont({ src: "./fonts/source-sans-3.woff2", weight: "400 600", style: "normal", display: "swap", variable: "--font-body", fallback: ["Segoe UI", "system-ui", "sans-serif"] });
const serifFont = localFont({ src: "./fonts/crimson-text-regular.woff2", weight: "400", style: "normal", display: "swap", variable: "--font-serif", fallback: ["Iowan Old Style", "Palatino Linotype", "Georgia", "serif"] });

export const metadata: Metadata = {
  metadataBase: new URL(business.origin),
  title: { default: "Bay Area Heating & Cooling | Cozy House", template: "%s | Cozy House" },
  icons: { icon: "/images/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#f7f7f4" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${bodyFont.variable} ${serifFont.variable}`}><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
    <Suspense fallback={null}><PrivacyRuntime /></Suspense>
  </body></html>;
}
