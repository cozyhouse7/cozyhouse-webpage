"use client";

import { useSyncExternalStore, type ReactNode } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

// Holds the utility bar and main navigation together at the top of the viewport; adds a soft shadow once the page scrolls.
export function StickyHeader({ children }: { children: ReactNode }) {
  const scrolled = useSyncExternalStore(subscribe, () => window.scrollY > 4, () => false);
  return <div className={scrolled ? "site-header-wrap is-scrolled" : "site-header-wrap"}>{children}</div>;
}
