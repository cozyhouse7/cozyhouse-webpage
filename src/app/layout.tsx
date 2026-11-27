import type { Metadata } from "next";
import { Suspense } from "react";
import { business } from "@/content/site";
import { Footer, Header } from "@/components/layout";
import { PrivacyRuntime } from "@/components/privacy";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(business.origin),
  title: { default: "Bay Area Heating & Cooling | Cozy House", template: "%s | Cozy House" },
  icons: { icon: "/images/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <Footer />
    <Suspense fallback={null}><PrivacyRuntime /></Suspense>
  </body></html>;
}
