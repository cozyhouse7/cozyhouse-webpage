"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { routes } from "@/content/site";
import { ContactForm } from "./contact-form";

type ServiceOption = { id: string; name: string };

/** Event other header controls (the mobile menu's estimate link) dispatch to open this modal. */
export const OPEN_CONTACT_MODAL = "cozy:open-contact-modal";

/** Click handler for links that should open the modal: plain clicks open it, modifier-clicks follow the link. */
export function openContactModalFrom(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  event.preventDefault();
  window.dispatchEvent(new CustomEvent(OPEN_CONTACT_MODAL, { detail: event.currentTarget }));
  return true;
}

/**
 * Header "Get a Free Estimate" button: opens the existing contact form (same component, validation and submission)
 * in a modal dialog. Without JavaScript, or with a modifier-click, it still goes to the Contact page.
 */
export function HeaderContactModal({ services }: { services: ServiceOption[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const pressedBackdrop = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const titleId = useId();

  function show(from: HTMLElement | null) {
    returnFocus.current = from;
    setMounted(true);
    document.documentElement.classList.add("modal-open");
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  function open(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(event.currentTarget);
  }

  // Every close path (X, backdrop, Escape) goes through closeModal, which also unlocks the page and returns focus.
  // The native "close" event is only a backup: some browsers fire it late or not at all.
  function closeModal() {
    dialog.current?.close();
    document.documentElement.classList.remove("modal-open");
    // Back to the control that opened it; if that is hidden now (the closed mobile menu), the visible header controls.
    const target = returnFocus.current?.checkVisibility?.() ? returnFocus.current : trigger.current?.checkVisibility?.() ? trigger.current : document.querySelector<HTMLElement>(".mobile-menu summary");
    target?.focus();
  }

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const onCancel = (event: Event) => { event.preventDefault(); closeModal(); };
    const onClose = () => { if (document.documentElement.classList.contains("modal-open")) closeModal(); };
    const onOpenRequest = (event: Event) => show((event as CustomEvent<HTMLElement>).detail ?? null);
    element.addEventListener("cancel", onCancel);
    element.addEventListener("close", onClose);
    window.addEventListener(OPEN_CONTACT_MODAL, onOpenRequest);
    return () => {
      element.removeEventListener("cancel", onCancel);
      element.removeEventListener("close", onClose);
      window.removeEventListener(OPEN_CONTACT_MODAL, onOpenRequest);
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  // Close only when both press and release land on the backdrop, so a text selection dragged out of the form doesn't close it.
  const onPointerDown = (event: PointerEvent<HTMLDialogElement>) => { pressedBackdrop.current = event.target === event.currentTarget; };
  const onClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressedBackdrop.current && event.target === event.currentTarget) closeModal();
    pressedBackdrop.current = false;
  };

  return <>
    <a ref={trigger} href={routes.contact} className="button button-primary header-estimate" aria-haspopup="dialog" onClick={open}>Get a Free Estimate</a>
    <dialog ref={dialog} className="contact-modal" aria-labelledby={titleId} onPointerDown={onPointerDown} onClick={onClick}>
      <div className="contact-modal-inner">
        <div className="contact-modal-head">
          <h2 id={titleId}>Tell Us About Your Project</h2>
          <button type="button" className="icon-button" aria-label="Close contact form" onClick={closeModal}><X size={22} aria-hidden="true" /></button>
        </div>
        {mounted && <ContactForm source="contact" services={services} />}
      </div>
    </dialog>
  </>;
}
