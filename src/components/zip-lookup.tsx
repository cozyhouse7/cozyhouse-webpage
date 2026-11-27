"use client";

import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type FormEvent } from "react";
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
  const localTitle = result?.programs.length ? result.cities.join(" & ") : "Check your electricity provider";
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
    <p role="status" className="sr-only">{result && `${result.programs.length} local utility programs for ${checkedZip}. Regional and statewide resources follow.`}</p>
    {result && <div className="zip-results" key={checkedZip}>
      <div className="zip-location"><h3>{localTitle}</h3><span><MapPin size={14} aria-hidden="true" />{checkedZip}</span></div>
      <p className="zip-hint">{result.programs.length ? "Match the provider on your electricity bill, then check its current rebates." : "We couldn’t identify a utility program for this ZIP code. Check your bill for your provider, or explore the resources below."}</p>
      {result.programs.length > 0 && <ul className="zip-matches">{result.programs.map(program => <li key={program.href}>
        <SiteLink className="zip-program" href={program.href} aria-label={`View official programs from ${program.name}`}>
          {program.logo && <span className="zip-logo"><Image src={`/images/rebates/${program.logo.file}`} alt="" width={112} height={60} /></span>}
          <span className="zip-program-copy"><strong>{program.name}</strong><span>{program.description}</span><span className="zip-action">View official programs <ArrowUpRight size={16} aria-hidden="true" /></span></span>
        </SiteLink>
      </li>)}</ul>}
      <h4 className="zip-resource-title">Regional &amp; statewide resources</h4>
      <ul className="zip-resources">{broaderPrograms.map(program => <li key={program.href}><SiteLink href={program.href}>{program.name}<ArrowRight size={15} aria-hidden="true" /></SiteLink></li>)}</ul>
      <p className="zip-hint zip-footnote">Eligibility and funding depend on your address, equipment and the program’s current rules.</p>
    </div>}
  </div>;
}
