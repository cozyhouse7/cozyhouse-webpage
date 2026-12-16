"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent, type ReactNode, type TouchEvent } from "react";

export type LightboxPhoto = { src: string; alt: string; title: string };

/**
 * Project grid with a photo lightbox. The cards stay server-rendered (passed as children); any element with
 * `data-lightbox-index` opens that photo full size in a modal dialog. Closes with X, Escape or a click outside
 * the photo; arrows, arrow keys and swipes move between photos; focus returns to the card that opened it.
 */
export function ProjectLightboxGrid({ photos, children }: { photos: LightboxPhoto[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pressedOutside = useRef(false);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = photos.length;

  function open(next: number, from: HTMLElement) {
    opener.current = from;
    setIndex(next);
    document.documentElement.classList.add("modal-open");
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  function close() {
    dialog.current?.close();
    document.documentElement.classList.remove("modal-open");
    opener.current?.focus();
  }

  const step = (direction: number) => setIndex(current => current === null ? current : (current + direction + count) % count);

  // Escape (the dialog's cancel event) goes through close() so the page unlocks and focus returns.
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const onCancel = (event: Event) => { event.preventDefault(); close(); };
    element.addEventListener("cancel", onCancel);
    return () => {
      element.removeEventListener("cancel", onCancel);
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  function onGridClick(event: MouseEvent<HTMLDivElement>) {
    const trigger = (event.target as Element).closest<HTMLElement>("[data-lightbox-index]");
    if (trigger) open(Number(trigger.dataset.lightboxIndex), trigger);
  }

  // A click that starts and ends outside the photo and the buttons closes the viewer.
  const isOutside = (target: EventTarget) => target instanceof Element && !target.closest(".lightbox-image, .lightbox-button");
  const onPointerDown = (event: PointerEvent<HTMLDialogElement>) => { pressedOutside.current = isOutside(event.target); };
  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (pressedOutside.current && isOutside(event.target)) close();
    pressedOutside.current = false;
  };

  const onTouchStart = (event: TouchEvent) => { touchStart.current = event.touches[0]?.clientX ?? null; };
  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    const end = event.changedTouches[0]?.clientX;
    touchStart.current = null;
    if (start === null || end === undefined || count < 2 || Math.abs(end - start) < 50) return;
    step(end < start ? 1 : -1);
  };

  const photo = index === null ? null : photos[index];
  return <>
    <div className="projects-grid" onClick={onGridClick}>{children}</div>
    <dialog ref={dialog} className="lightbox" aria-label="Project photo viewer" onPointerDown={onPointerDown} onClick={onDialogClick}
      onKeyDown={event => {
        if (count < 2) return;
        if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
      }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <button type="button" className="lightbox-button lightbox-close" aria-label="Close photo viewer" onClick={close}><X size={24} aria-hidden="true" /></button>
      {count > 1 && <button type="button" className="lightbox-button lightbox-prev" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft size={28} aria-hidden="true" /></button>}
      {photo && <figure className="lightbox-figure" key={photo.src}>
        <picture>
          {photo.src.endsWith(".webp") && <source srcSet={photo.src.replace(/\.webp$/, ".avif")} type="image/avif" />}
          <Image className="lightbox-image" src={photo.src} alt={photo.alt} width={0} height={0} sizes="90vw" unoptimized />
        </picture>
        <figcaption>{photo.title}{count > 1 && <span aria-hidden="true"> · {(index ?? 0) + 1} / {count}</span>}</figcaption>
      </figure>}
      {count > 1 && <button type="button" className="lightbox-button lightbox-next" aria-label="Next photo" onClick={() => step(1)}><ChevronRight size={28} aria-hidden="true" /></button>}
    </dialog>
  </>;
}
