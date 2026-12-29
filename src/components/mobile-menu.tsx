"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { routes } from "@/content/site";
import { NavigationLinks, type HeaderNavigationItem } from "./navigation-dropdown";
import { openContactModalFrom } from "./header-contact-modal";

export function MobileMenu({ items }: { items: readonly HeaderNavigationItem[] }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const close = () => { if (menu.current) menu.current.open = false; };

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) menu.current.open = false;
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  // Safari doesn't focus a tapped button or link, so a tap inside the menu blurs with no relatedTarget: that isn't leaving it.
  return <details ref={menu} className="mobile-menu" onBlur={event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
  }} onKeyDown={event => {
    if (event.key === "Escape" && menu.current?.open) { close(); toggle.current?.focus(); }
  }}>
    <summary ref={toggle}><Menu className="open-icon" size={22} aria-hidden="true" /><X className="close-icon" size={22} aria-hidden="true" /> Menu</summary>
    <nav aria-label="Mobile navigation">
      <NavigationLinks items={items} mobile onNavigate={close} />
      <Link href={routes.contact} className="button button-primary" aria-haspopup="dialog" onClick={event => { close(); openContactModalFrom(event); }}>Get a free estimate</Link>
    </nav>
  </details>;
}
