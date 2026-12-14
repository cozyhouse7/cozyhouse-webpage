"use client";

import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Search } from "lucide-react";
import { broaderPrograms, lookupZip } from "@/content/rebates";

const doNotSubscribe = () => () => {};

export function ZipLookup() {
  const active = useSyncExternalStore(doNotSubscribe, () => true, () => false);
  const [rawZip, setRawZip] = useState("");
  const [checkedZip, setCheckedZip] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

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
  const programCount = result?.programs.length ?? 0;
  const localTitle = programCount ? result!.cities.join(" & ") : result?.inCalifornia === false ? "Outside California" : "Check your electricity provider";
  // One plain-language answer per case: matched programs, a California ZIP we could not match, or a ZIP outside California.
  const hint = !result ? "" : programCount
    ? `Match the provider on your electricity bill, then check ${programCount === 1 ? "its" : "their"} current rebates.`
    : !result.inCalifornia
      ? `${checkedZip} is outside California. The programs on this page are for California homes, and Cozy House serves homes around San Jose.`
      : result.served
        ? "We couldn’t match a local utility program for this ZIP code. Check your electricity bill for the provider’s name, or explore the statewide resources below."
        : "This ZIP code isn’t on our service area list, so we couldn’t match a local utility program. Check your electricity bill for the provider’s name, or explore the statewide resources below.";
  const status = !result ? "" : !result.inCalifornia
    ? `${checkedZip} is outside California.`
    : `${programCount} local utility ${programCount === 1 ? "program" : "programs"} for ${checkedZip}. Regional and statewide resources follow.`;
  return <div className="zip-lookup">
    <div className="zip-search-panel">
      <div><h2 id="finder-title">Find rebates near you</h2><p>Enter your home’s ZIP code to find local utility programs for your upgrade.</p></div>
      <form onSubmit={submit} noValidate method="post" aria-labelledby="finder-title">
        <label htmlFor="rebate-zip">Service ZIP code</label>
        <div className="zip-controls">
          <div className="zip-input"><MapPin size={17} aria-hidden="true" /><input ref={input} id="rebate-zip" autoComplete="postal-code" inputMode="numeric" value={rawZip} onChange={event => { setRawZip(event.target.value); setError(""); setCheckedZip(""); }} maxLength={5} placeholder="e.g. 95136" aria-invalid={!!error} aria-describedby={error ? "zip-error" : undefined} /></div>
          <button className="button button-primary" type="submit" disabled={!active}><Search size={16} aria-hidden="true" />Find programs</button>
        </div>
        {error && <p className="field-error" id="zip-error" role="alert">{error}</p>}
      </form>
    </div>
    <p role="status" className="sr-only">{status}</p>
    {result && <div className="zip-results" key={checkedZip}>
      <div className="zip-location"><h3>{localTitle}</h3><span><MapPin size={14} aria-hidden="true" />{checkedZip}</span></div>
      <p className="zip-hint">{hint}</p>
      {(!result.served || !result.inCalifornia) && <Link className="text-link" href="/service-areas/">See where Cozy House works</Link>}
      {result.programs.length > 0 && <ul className="zip-matches">{result.programs.map(program => <li key={program.href}>
        <SiteLink className="zip-program" href={program.href} aria-label={`View official programs from ${program.name}`}>
          {program.logo && <span className="zip-logo"><Image src={`/images/rebates/${program.logo.file}`} alt="" width={112} height={60} /></span>}
          <span className="zip-program-copy"><strong>{program.name}</strong><span>{program.description}</span><span className="zip-action">View official programs <ArrowUpRight size={16} aria-hidden="true" /></span></span>
        </SiteLink>
      </li>)}</ul>}
      {result.inCalifornia && <>
        <h4 className="zip-resource-title">Regional &amp; statewide resources</h4>
        <ul className="zip-resources">{broaderPrograms.map(program => <li key={program.href}><SiteLink href={program.href}>{program.name}<ArrowRight size={15} aria-hidden="true" /></SiteLink></li>)}</ul>
      </>}
      <p className="zip-hint zip-footnote">Eligibility and funding depend on your address, equipment and the program’s current rules.</p>
    </div>}
  </div>;
}
