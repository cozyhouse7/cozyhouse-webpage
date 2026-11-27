"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef } from "react";
import { routes } from "@/content/site";
import { NavigationLinks, type HeaderNavigationItem } from "./navigation-dropdown";

export function MobileMenu({ items }: { items: readonly HeaderNavigationItem[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };

  return <details ref={menu} className="mobile-menu" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  }} onKeyDown={event => {
    if (event.key === "Escape" && menu.current?.open) { close(); toggle.current?.focus(); }
  }}>
    <summary ref={toggle}><Menu className="open-icon" size={22} aria-hidden="true" /><X className="close-icon" size={22} aria-hidden="true" /> Menu</summary>
    <nav aria-label="Mobile navigation">
      <NavigationLinks items={items} mobile onNavigate={close} />
      <Link href={routes.contact} className="button button-primary" onClick={close}>Get a free estimate</Link>
    </nav>
  </details>;
}
