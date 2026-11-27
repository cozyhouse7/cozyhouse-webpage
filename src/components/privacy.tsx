"use client";

import { useEffect, useRef, useSyncExternalStore, type FormEvent } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { routes } from "@/content/site";
import type { PrivacyChoice, PrivacyConfig } from "@/lib/privacy";

const storageKey = "cozy-house:privacy-v1";
const changed = "cozy-house:privacy-changed";
let choiceInMemory: string | null = null;
let policy: PrivacyConfig | null = null;
let loading: Promise<void> | undefined;

function publish() {
  window.dispatchEvent(new Event(changed));
}

function subscribe(listener: () => void) {
  window.addEventListener(changed, listener);
  window.addEventListener("storage", listener);
  window.addEventListener("hashchange", listener);
  return () => {
    window.removeEventListener(changed, listener);
    window.removeEventListener("storage", listener);
    window.removeEventListener("hashchange", listener);
  };
}

function currentChoice() {
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved && /^[01]{2}$/.test(saved) ? saved : null;
  }
  catch { return choiceInMemory; }
}

function saveChoice(choice: PrivacyChoice) {
  choiceInMemory = `${Number(choice.analytics)}${Number(choice.advertising)}`;
  try { window.localStorage.setItem(storageKey, choiceInMemory); } catch { /* Use the choice in memory for this visit. */ }
  publish();
}

function browserGpc() {
  return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

function loadPolicy() {
  loading ??= fetch("/api/privacy/", { cache: "no-store" })
    .then(async response => {
      if (!response.ok) throw new Error("Privacy settings unavailable");
      const result: PrivacyConfig = await response.json();
      policy = { ...result, globalPrivacyControl: result.globalPrivacyControl || browserGpc() };
      const saved = currentChoice();
      if (policy.globalPrivacyControl && saved?.[1] === "1") saveChoice({ analytics: saved[0] === "1", advertising: false });
    })
    .catch(() => { policy = { analyticsId: "", adsConversion: "", metaPixel: "", globalPrivacyControl: true }; })
    .then(publish);
}

function usePrivacy() {
  const config = useSyncExternalStore(subscribe, () => policy, () => null);
  const choice = useSyncExternalStore(subscribe, currentChoice, () => null);
  return { config, choice };
}

export function PrivacyRuntime() {
  const { config, choice } = usePrivacy();
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => "");
  const tracker = useRef<typeof import("@/lib/tracking")>(null);
  useEffect(loadPolicy, []);

  useEffect(() => {
    if (!config || !(config.analyticsId || config.adsConversion || config.metaPixel)) return;
    let current = true;
    void import("@/lib/tracking").then(module => {
      if (!current) return;
      tracker.current = module;
      module.updateTracking(config, {
        analytics: choice?.[0] === "1", advertising: choice?.[1] === "1",
      }, pathname, search);
    });
    return () => { current = false; };
  }, [config, choice, pathname, search, hash]);

  useEffect(() => {
    const report = () => tracker.current?.trackAcceptedInquiry();
    window.addEventListener("cozy:inquiry-accepted", report);
    return () => window.removeEventListener("cozy:inquiry-accepted", report);
  }, []);

  if (!config || choice !== null || !(config.analyticsId || config.adsConversion || config.metaPixel)) return null;
  return <aside className="privacy-banner" aria-label="Optional cookies">
    <p>Optional cookies help us measure website traffic and advertising. You can change your choice at any time.</p>
    <div className="privacy-actions">
      <button type="button" className="button button-outline" onClick={() => saveChoice({ analytics: false, advertising: false })}>Reject optional cookies</button>
      <button type="button" className="button button-outline" onClick={() => saveChoice({ analytics: true, advertising: !config.globalPrivacyControl })}>Accept optional cookies</button>
      <Link className="text-link" href={`${routes.privacy}#privacy-choices`}>Privacy choices</Link>
    </div>
  </aside>;
}

export function PrivacyChoices() {
  const { config, choice } = usePrivacy();
  const gpc = config?.globalPrivacyControl;
  const [analytics, advertising] = [choice?.[0] === "1", choice?.[1] === "1" && !gpc];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    saveChoice({ analytics: data.has("analytics"), advertising: data.has("advertising") && !gpc });
  }

  return <form className="privacy-choices" onSubmit={submit} key={`${choice}-${gpc}`}>
    <p>Optional measurement is off unless you enable it. You can request an estimate with both settings off.</p>
    {gpc && <p>Your Global Privacy Control signal has turned off advertising measurement.</p>}
    <label className="consent-label"><input type="checkbox" name="analytics" defaultChecked={analytics} /> Allow optional analytics</label>
    <label className="consent-label"><input type="checkbox" name="advertising" defaultChecked={advertising} disabled={!config || gpc} /> Allow optional advertising measurement</label>
    <button type="submit" className="button button-primary">Save privacy choices</button>
    {choice !== null && <p aria-live="polite" role="status">Saved. Analytics {analytics ? "on" : "off"} · Advertising {advertising ? "on" : "off"}.</p>}
  </form>;
}
