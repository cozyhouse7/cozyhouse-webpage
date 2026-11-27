import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import { business } from "@/content/site";
import { Footer, Header } from "@/components/layout";
import { PrivacyRuntime } from "@/components/privacy";
import "./globals.css";

// Self-hosted, Latin-subset variable fonts (SIL OFL, licenses in ./fonts). next/font preloads them and adds a metric-matched fallback to avoid layout shift.
const bodyFont = localFont({ src: "./fonts/source-sans-3.woff2", weight: "400 700", style: "normal", display: "swap", variable: "--font-body", fallback: ["Segoe UI", "Arial", "sans-serif"] });
const displayFont = localFont({ src: "./fonts/bitter.woff2", weight: "500 800", style: "normal", display: "swap", variable: "--font-display", fallback: ["Georgia", "Times New Roman", "serif"] });

export const metadata: Metadata = {
  metadataBase: new URL(business.origin),
  title: { default: "Bay Area Heating & Cooling | Cozy House", template: "%s | Cozy House" },
  icons: { icon: "/images/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
    <Suspense fallback={null}><PrivacyRuntime /></Suspense>
  </body></html>;
}
