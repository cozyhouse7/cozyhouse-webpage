"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { ArrowRight, Check, ChevronsDownUp, ChevronsUpDown, MapPin, RotateCcw, Search } from "lucide-react";
import { SiteLink } from "@/components/site-link";
import { lookupZip } from "@/content/rebates";
import type { FitItem } from "@/content/types";
import { assess, defaultDisclaimer, emptyMessage, type AssessmentConfig } from "@/lib/assessment";

const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** Height of the sticky site header plus the section bar, read from the page so it matches every breakpoint. */
function stickyOffset() {
  const header = document.querySelector(".site-header-wrap")?.getBoundingClientRect().height ?? 0;
  const bar = document.querySelector(".section-nav")?.getBoundingClientRect().height ?? 0;
  return header + bar;
}

/* ----------------------------------------------------------------------------------------------------------------
 * "On this page" bar: plain anchor links (they work without JavaScript), highlighted as the visitor scrolls.
 * ------------------------------------------------------------------------------------------------------------- */
export function SectionNav({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState<string | null>(null);
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = stickyOffset() + 24;
      let active: string | null = null;
      for (const { id } of items) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) active = id;
      }
      // At the very bottom of the page the last short sections can't reach the line: mark the last one.
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = items.at(-1)?.id ?? active;
      setCurrent(active);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    return () => { removeEventListener("scroll", schedule); removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, [items]);

  // Keep the highlighted chip in view when the row scrolls sideways (phones).
  useEffect(() => {
    const list = row.current;
    const chip = current ? list?.querySelector<HTMLElement>(`a[href="#${current}"]`) : null;
    if (!list || !chip || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: chip.offsetLeft - 16, behavior: reducedMotion() ? "auto" : "smooth" });
  }, [current]);

  function go(event: MouseEvent<HTMLAnchorElement>, id: string) {
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    section.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", `#${id}`);
    const heading = section.querySelector<HTMLElement>("h2");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
  }

  return <nav className="section-nav" aria-label="On this page"><div className="container-page section-nav-inner">
    <span className="section-nav-label" aria-hidden="true">On this page</span>
    <ul ref={row}>{items.map(item => <li key={item.id}>
      <a href={`#${item.id}`} aria-current={current === item.id ? "true" : undefined} onClick={event => go(event, item.id)}>{item.label}</a>
    </li>)}</ul>
  </div></nav>;
}

/* ----------------------------------------------------------------------------------------------------------------
 * Phone action bar: the page's booking action and phone link, shown once the top banner's buttons have scrolled away.
 * ------------------------------------------------------------------------------------------------------------- */
export function ActionBar({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const phone = matchMedia("(max-width: 767px)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const heroActions = document.querySelector(".page-hero .action-row");
      const heroGone = !heroActions || heroActions.getBoundingClientRect().bottom < stickyOffset();
      const endInView = [...document.querySelectorAll(".contact-band, .site-footer")].some(element => element.getBoundingClientRect().top < innerHeight);
      // The checklist summary already shows the same actions; a focused field means the visitor is typing.
      const summaryInView = [...document.querySelectorAll(".fit-result .action-row")].some(element => { const box = element.getBoundingClientRect(); return box.bottom > 0 && box.top < innerHeight; });
      const typing = Boolean(document.activeElement?.matches("input, select, textarea"));
      const blocked = document.documentElement.classList.contains("modal-open")
        || Boolean(document.querySelector(".mobile-menu[open], dialog[open], .privacy-banner"));
      setVisible(phone.matches && heroGone && !endInView && !summaryInView && !typing && !blocked);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const watcher = new MutationObserver(schedule);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    watcher.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["open"] });
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("focusin", schedule);
    addEventListener("focusout", schedule);
    phone.addEventListener("change", schedule);
    return () => {
      removeEventListener("focusin", schedule);
      removeEventListener("focusout", schedule);
      watcher.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      phone.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Room at the bottom of the page so the bar never covers content or form fields.
  useEffect(() => {
    document.documentElement.classList.toggle("has-action-bar", visible);
    return () => document.documentElement.classList.remove("has-action-bar");
  }, [visible]);

  return <div className="action-bar" data-visible={visible ? "true" : "false"} aria-hidden={visible ? undefined : true} inert={!visible}>
    <div className="action-bar-inner">{children}</div>
  </div>;
}

/* ----------------------------------------------------------------------------------------------------------------
 * "Is it right for your home?" checklist: each situation is a toggle; picked ones are summarised with the actions.
 * ------------------------------------------------------------------------------------------------------------- */
export function FitChecklist({ items, config, children }: { items: FitItem[]; config: AssessmentConfig; children: ReactNode }) {
  const [picked, setPicked] = useState<string[]>([]);
  const base = useId();
  const list = useRef<HTMLUListElement>(null);
  const toggle = (id: string) => setPicked(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id]);
  const reset = () => {
    setPicked([]);
    list.current?.querySelector("button")?.focus();
  };
  // Keep question order for the summary, whatever order the situations were picked in.
  const chosen = items.filter(item => picked.includes(item.id));
  const result = assess(config, chosen.map(item => item.id));
  // Announce only the new heading, not the whole panel, each time the answers change.
  const announcement = result.kind === "empty" ? (picked.length === 0 ? "" : emptyMessage) : `Recommendation: ${result.outcome.title}`;
  return <div className="fit-assessment">
    <ul ref={list} className="fit-list fit-list--interactive">{items.map((item, index) => {
      const on = picked.includes(item.id);
      return <li key={item.id} className={on ? "is-picked" : undefined}>
        <h3><button type="button" aria-pressed={on} aria-describedby={`${base}-${index}`} data-fit={item.id} onClick={() => toggle(item.id)}>
          <span className="fit-check" aria-hidden="true">{on && <Check size={14} strokeWidth={3} />}</span>{item.title}
        </button></h3>
        <p id={`${base}-${index}`}>{item.description}</p>
      </li>;
    })}</ul>
    <div className="fit-result" data-state={result.kind} data-rule={result.kind === "empty" ? undefined : result.rule}>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
      {result.kind === "empty" ? <p className="fit-result-empty">{emptyMessage}</p> : <>
        <p className="eyebrow">Preliminary recommendation</p>
        <h3 className="fit-result-title">{result.outcome.title}</h3>
        <p className="fit-result-body">{result.outcome.body}</p>
        <p className="fit-result-next"><ArrowRight size={18} aria-hidden="true" /><span><strong>Recommended next step:</strong> {result.outcome.next}</span></p>
        {result.also.length > 0 && <div className="fit-result-also">
          <p>Also worth discussing at the visit:</p>
          <ul>{result.also.map(title => <li key={title}>{title}</li>)}</ul>
        </div>}
        <p className="fit-result-basis"><span>Based on:</span> {chosen.map(item => item.title).join(" · ")}</p>
        <div className="action-row">{children}</div>
        <div className="fit-result-footer">
          <p>{config.disclaimer ?? defaultDisclaimer}</p>
          <button type="button" className="fit-reset" onClick={reset}><RotateCcw size={15} aria-hidden="true" />Reset</button>
        </div>
      </>}
    </div>
  </div>;
}

/* ----------------------------------------------------------------------------------------------------------------
 * FAQ tools: expand or collapse every answer, open the answer a #faq-… link points to, copy a link to a question.
 * ------------------------------------------------------------------------------------------------------------- */
export function FaqTools({ listId }: { listId: string }) {
  const [allOpen, setAllOpen] = useState(false);
  const [copied, setCopied] = useState("");

  useEffect(() => {
    const list = document.getElementById(listId);
    if (!list) return;
    const details = () => [...list.querySelectorAll("details")];
    const sync = () => setAllOpen(details().every(item => item.open));
    list.querySelectorAll<HTMLElement>(".faq-tools").forEach(tools => { tools.hidden = false; });

    const openFromHash = () => {
      const target = location.hash.startsWith("#faq-") ? document.getElementById(location.hash.slice(1)) : null;
      if (!(target instanceof HTMLDetailsElement) || !list.contains(target)) return;
      target.open = true;
      target.scrollIntoView({ block: "start", behavior: reducedMotion() ? "auto" : "smooth" });
      target.querySelector("summary")?.focus({ preventScroll: true });
    };

    let timer = 0;
    const copy = async (event: Event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>("[data-faq-copy]");
      if (!button) return;
      const id = button.dataset.faqCopy!;
      const url = `${location.origin}${location.pathname}#${id}`;
      try { await navigator.clipboard.writeText(url); } catch { history.replaceState(null, "", `#${id}`); }
      setCopied(id);
      list.querySelectorAll<HTMLButtonElement>("[data-faq-copy]").forEach(item => { item.textContent = item === button ? "Link copied" : "Copy link to this question"; });
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        button.textContent = "Copy link to this question";
        setCopied("");
      }, 2500);
    };

    list.addEventListener("toggle", sync, true);
    list.addEventListener("click", copy);
    addEventListener("hashchange", openFromHash);
    sync();
    openFromHash();
    return () => {
      list.removeEventListener("toggle", sync, true);
      list.removeEventListener("click", copy);
      removeEventListener("hashchange", openFromHash);
      clearTimeout(timer);
    };
  }, [listId]);

  function toggleAll() {
    const next = !allOpen;
    document.getElementById(listId)?.querySelectorAll("details").forEach(item => { item.open = next; });
    setAllOpen(next);
  }

  return <div className="faq-controls">
    <button type="button" className="button button-outline faq-expand" aria-controls={listId} aria-expanded={allOpen} onClick={toggleAll}>
      {allOpen ? <ChevronsDownUp size={17} aria-hidden="true" /> : <ChevronsUpDown size={17} aria-hidden="true" />}{allOpen ? "Collapse all" : "Expand all"}
    </button>
    <span className="sr-only" aria-live="polite">{copied && "Link copied"}</span>
  </div>;
}

/* ----------------------------------------------------------------------------------------------------------------
 * Rebate ZIP check inside the rebates callout: the same lookup and wording as the full finder on Rebates & Financing.
 * ------------------------------------------------------------------------------------------------------------- */
export function RebateZipCheck() {
  const [rawZip, setRawZip] = useState("");
  const [checkedZip, setCheckedZip] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const id = useId();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const zip = rawZip.trim();
    if (!/^\d{5}$/.test(zip)) {
      setCheckedZip("");
      setError("Enter a five-digit ZIP code.");
      input.current?.focus();
      return;
    }
    setError("");
    setCheckedZip(zip);
  }

  const result = checkedZip ? lookupZip(checkedZip) : null;
  const localTitle = result?.programs.length ? result.cities.join(" & ") : "Check your electricity provider";
  return <div className="rebate-check">
    <form onSubmit={submit} noValidate action="/financing-rebates/" method="get">
      <label htmlFor={`${id}-zip`}>Service ZIP code</label>
      <div className="zip-controls">
        <div className="zip-input"><MapPin size={17} aria-hidden="true" /><input ref={input} id={`${id}-zip`} name="zip" autoComplete="postal-code" inputMode="numeric" maxLength={5} value={rawZip}
          aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-error` : undefined}
          onChange={event => { setRawZip(event.target.value.replace(/\D/g, "").slice(0, 5)); setError(""); }} /></div>
        <button className="button button-outline" type="submit"><Search size={16} aria-hidden="true" />Find programs</button>
      </div>
      {error && <p className="field-error" id={`${id}-error`} role="alert">{error}</p>}
    </form>
    <p role="status" className="sr-only">{result && `${result.programs.length} local utility programs for ${checkedZip}.`}</p>
    {result && <div className="rebate-check-results" key={checkedZip}>
      <div className="zip-location"><h3>{localTitle}</h3><span><MapPin size={14} aria-hidden="true" />{checkedZip}</span></div>
      <p className="zip-hint">{result.programs.length ? "Match the provider on your electricity bill, then check its current rebates." : "We couldn’t identify a utility program for this ZIP code. Check your bill for your provider, or explore the resources below."}</p>
      {result.programs.length > 0 && <ul className="zip-matches">{result.programs.map(program => <li key={program.href}>
        <SiteLink className="zip-program" href={program.href}>
          {program.logo && <span className="zip-logo"><Image src={`/images/rebates/${program.logo.file}`} alt="" width={112} height={60} /></span>}
          <span className="zip-program-copy"><strong>{program.name}</strong><span className="zip-action">View official programs</span></span>
        </SiteLink>
      </li>)}</ul>}
      <Link className="text-link" href="/financing-rebates/#zip-lookup">Find rebates near you</Link>
    </div>}
  </div>;
}

/* ----------------------------------------------------------------------------------------------------------------
 * "Service near you" city check: a combobox (ARIA Authoring Practices list autocomplete) over the cities we serve.
 * ------------------------------------------------------------------------------------------------------------- */
type CityOption = { name: string; href: string; county: string; zipCodes: string[] };

export function CitySearch({ cities }: { cities: CityOption[] }) {
  const router = useRouter();
  const id = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [missed, setMissed] = useState(false);

  const matches = useMemo(() => {
    const text = query.trim().toLowerCase();
    if (!text) return [];
    if (/^\d+$/.test(text)) return text.length < 3 ? [] : cities.filter(city => city.zipCodes.some(zip => zip.startsWith(text))).slice(0, 6);
    return cities.filter(city => city.name.toLowerCase().includes(text))
      .sort((a, b) => Number(!a.name.toLowerCase().startsWith(text)) - Number(!b.name.toLowerCase().startsWith(text)) || a.name.localeCompare(b.name))
      .slice(0, 6);
  }, [cities, query]);

  const choose = (city: CityOption) => { setOpen(false); router.push(city.href); };

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" && matches.length) { event.preventDefault(); setOpen(true); setActive(index => (index + 1) % matches.length); }
    else if (event.key === "ArrowUp" && matches.length) { event.preventDefault(); setOpen(true); setActive(index => (index <= 0 ? matches.length : index) - 1); }
    else if (event.key === "Escape") { if (open) { event.preventDefault(); setOpen(false); setActive(-1); } else setQuery(""); }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const exact = matches.find(city => city.name.toLowerCase() === query.trim().toLowerCase() || city.zipCodes.includes(query.trim()));
    const pick = active >= 0 ? matches[active] : exact ?? (matches.length === 1 ? matches[0] : undefined);
    if (pick) { choose(pick); return; }
    setMissed(Boolean(query.trim()) && !matches.length);
    setOpen(matches.length > 0);
  }

  const listId = `${id}-list`;
  const expanded = open && matches.length > 0;
  return <form className="city-search" role="search" onSubmit={submit} aria-label="Service area">
    <label htmlFor={`${id}-input`}>Find your city or ZIP code</label>
    <div className="city-search-field">
      <Search size={17} aria-hidden="true" />
      <input id={`${id}-input`} type="text" role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={expanded} aria-controls={listId}
        aria-activedescendant={expanded && active >= 0 ? `${id}-option-${active}` : undefined} aria-describedby={missed ? `${id}-missed` : undefined}
        value={query} onKeyDown={onKeyDown} onBlur={() => setTimeout(() => setOpen(false), 120)}
        onChange={event => { setQuery(event.target.value); setOpen(true); setActive(-1); setMissed(false); }} />
      <ul id={listId} role="listbox" aria-label="Matching cities" hidden={!expanded}>{matches.map((city, index) => <li key={city.href} id={`${id}-option-${index}`} role="option" aria-selected={index === active}
        onMouseDown={event => event.preventDefault()} onClick={() => choose(city)} onMouseEnter={() => setActive(index)}>
        <MapPin size={15} aria-hidden="true" /><span>{city.name}</span><small>{city.county}</small>
      </li>)}</ul>
    </div>
    <p className="city-search-status" id={`${id}-missed`} role="status">{missed ? "That city or ZIP code isn’t on our service area list. See all service areas above." : ""}</p>
  </form>;
}
