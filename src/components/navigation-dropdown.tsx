"use client";

import Link from "next/link";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";

type NavigationLink = { label: string; href: string };
type NavigationItem = NavigationLink & { children?: readonly NavigationLink[] };
type DropdownItem = { label: string; overview?: NavigationLink; groups: readonly (readonly NavigationItem[])[] };
export type HeaderNavigationItem = NavigationLink | DropdownItem;
type Expansion = "hover" | "expanded" | null;
const dropdownOpened = "cozy-house:navigation-dropdown-opened";

export function NavigationLinks({ items, mobile, onNavigate }: {
  items: readonly HeaderNavigationItem[];
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  return <>{items.map(item => "href" in item
    ? <Link key={item.label} href={item.href} onClick={onNavigate}>{item.label}</Link>
    : <NavigationDropdown key={item.label} {...item} mobile={mobile} onNavigate={onNavigate} />)}</>;
}

function NavigationDropdown({ label, overview, groups, mobile = false, onNavigate }: DropdownItem & {
  mobile?: boolean;
  onNavigate?: () => void;
}) {
  const [expansion, setExpansion] = useState<Expansion>(null);
  const [submenu, setSubmenu] = useState<Expansion>(null);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const submenuItem = useRef<HTMLLIElement>(null);
  const submenuToggle = useRef<HTMLButtonElement>(null);
  const hoverEnter = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverExit = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelId = useId();
  const submenuId = useId();
  const open = expansion !== null;
  const submenuOpen = submenu !== null;

  const cancelHover = useCallback(() => {
    if (hoverEnter.current !== null) clearTimeout(hoverEnter.current);
    if (hoverExit.current !== null) clearTimeout(hoverExit.current);
    hoverEnter.current = null;
    hoverExit.current = null;
  }, []);

  const close = useCallback(() => {
    cancelHover();
    setExpansion(null);
    setSubmenu(null);
  }, [cancelHover]);

  function expand(mode: NonNullable<Expansion>) {
    document.dispatchEvent(new CustomEvent(dropdownOpened, { detail: panelId }));
    setExpansion(mode);
  }

  useEffect(() => cancelHover, [cancelHover]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) close();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !root.current?.contains(document.activeElement)) close();
    }
    function onDropdownOpened(event: Event) {
      if (event instanceof CustomEvent && event.detail !== panelId) close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener(dropdownOpened, onDropdownOpened);
    return () => {
      cancelHover();
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener(dropdownOpened, onDropdownOpened);
    };
  }, [open, panelId, close, cancelHover]);

  function navigate() {
    close();
    onNavigate?.();
  }

  return <div ref={root} className="services-nav-item"
    onPointerEnter={event => {
      if (!mobile && event.pointerType === "mouse") {
        cancelHover();
        if (!open) hoverEnter.current = setTimeout(() => expand("hover"), 100);
      }
    }}
    onPointerLeave={event => {
      if (event.pointerType !== "mouse") return;
      cancelHover();
      if (expansion === "hover" && !panel.current?.contains(document.activeElement)) {
        hoverExit.current = setTimeout(close, 200);
      }
    }}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) close();
    }}
    onKeyDown={event => {
      if (event.key !== "Escape" || !open) return;
      event.stopPropagation();
      if (submenuOpen && submenuItem.current?.contains(event.target as Node)) {
        setSubmenu(null);
        submenuToggle.current?.focus();
      } else {
        close();
        toggle.current?.focus();
      }
    }}>
    <button ref={toggle} type="button" className="services-nav-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => {
      cancelHover();
      if (expansion === "expanded") close();
      else expand("expanded");
    }}>{label} <ChevronDown size={16} aria-hidden="true" /></button>
    <div ref={panel} id={panelId} className={`services-nav-panel${groups.length === 1 ? " services-nav-panel-compact" : ""}`} hidden={!open}>
      {overview && <Link href={overview.href} className="services-nav-overview" onClick={navigate}>{overview.label}</Link>}
      <div className="services-nav-columns">{groups.map(group => <ul key={group[0]?.href}>
        {group.map(item => item.children ? <li key={item.href} ref={submenuItem} className="services-nav-category"
          onPointerEnter={event => {
            if (!mobile && event.pointerType === "mouse") setSubmenu(current => current ?? "hover");
          }}
          onPointerLeave={event => {
            if (event.pointerType === "mouse" && submenu === "hover" && !event.currentTarget.contains(document.activeElement)) setSubmenu(null);
          }}>
          <div className="services-nav-category-row">
            <Link href={item.href} onClick={navigate}>{item.label}</Link>
            <button ref={submenuToggle} type="button" aria-label={`${item.label} services`} aria-expanded={submenuOpen} aria-controls={submenuId} onClick={() => {
              setSubmenu(current => current === "expanded" ? null : "expanded");
            }}><ChevronRight size={16} aria-hidden="true" /></button>
          </div>
          <ul id={submenuId} className="services-nav-submenu" hidden={!submenuOpen}>
            {item.children.map(child => <li key={child.href}><Link href={child.href} onClick={navigate}>{child.label}</Link></li>)}
          </ul>
        </li> : <li key={item.href}><Link href={item.href} onClick={navigate}>{item.label}</Link></li>)}
      </ul>)}</div>
    </div>
  </div>;
}
