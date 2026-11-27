"use client";

import { useId, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { business, routes } from "@/content/site";
import { SMS_DISCLOSURE, SMS_LABEL, SMS_OPTIONAL, validateInquiry, type Inquiry, type InquiryErrors, type InquirySource } from "@/lib/inquiry";

const doNotSubscribe = () => () => {};
const acceptedMessage = "Thank you! We've received your request and will contact you shortly.";
const unavailableMessage = "Your request could not be completed. Please try again or contact Cozy House.";

type ServiceOption = { id: string; name: string };

export function ContactForm({ source, services, defaultService = "" }: { source: InquirySource; services: ServiceOption[]; defaultService?: string }) {
  const id = useId();
  const active = useSyncExternalStore(doNotSubscribe, () => true, () => false);
  const form = useRef<HTMLFormElement>(null);
  const inProgress = useRef(false);
  const attempt = useRef<{ payload: string; id: string }>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [failure, setFailure] = useState("");

  function clear(field: keyof InquiryErrors) {
    setErrors(previous => ({ ...previous, [field]: undefined }));
    setFailure("");
    setSuccess(false);
  }

  function showErrors(nextErrors: InquiryErrors) {
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    const field = firstError ? form.current?.elements.namedItem(firstError) : null;
    if (field instanceof HTMLElement) field.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inProgress.current) return;
    setFailure("");
    setSuccess(false);
    const data = new FormData(event.currentTarget);
    const value = (key: keyof Inquiry | "website") => String(data.get(key) ?? "").trim();
    const inquiry = {
      name: value("name"), phone: value("phone"), email: value("email"), zip: value("zip"),
      service: value("service"), message: value("message"), sms: data.has("sms"),
    };
    const nextErrors = validateInquiry(inquiry, services);
    if (Object.keys(nextErrors).length) {
      showErrors(nextErrors);
      return;
    }
    setErrors({});
    inProgress.current = true;
    setPending(true);
    try {
      const payload = JSON.stringify(inquiry);
      if (attempt.current?.payload !== payload) attempt.current = { payload, id: crypto.randomUUID() };
      const response = await fetch("/api/inquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...inquiry, source, requestKey: attempt.current.id, website: value("website") }),
        signal: AbortSignal.timeout(15_000),
      });
      const result: { id?: string; fresh?: boolean; errors?: InquiryErrors; error?: string } = await response.json();
      if (!response.ok || !result.id) {
        if (result.errors) showErrors(result.errors);
        else setFailure(result.error ?? unavailableMessage);
        return;
      }
      form.current?.reset();
      attempt.current = null;
      setSuccess(true);
      if (result.fresh) window.dispatchEvent(new Event("cozy:inquiry-accepted"));
    } catch {
      setFailure(unavailableMessage);
    } finally {
      inProgress.current = false;
      setPending(false);
    }
  }

  function fieldProps(field: keyof InquiryErrors) {
    return { id: `${id}-${field}`, name: field, required: field !== "message", "aria-invalid": errors[field] ? true : undefined, "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined, onChange: () => clear(field) };
  }

  function errorText(field: keyof InquiryErrors) {
    return errors[field] && <p className="field-error" id={`${id}-${field}-error`}>{errors[field]}</p>;
  }

  return <form className="contact-form" noValidate method="post" ref={form} onSubmit={submit} aria-label="Contact Cozy House" aria-busy={pending}>
    <p className="form-privacy-note">We use your contact and project details to respond to your request. <Link href={`${routes.privacy}#notice-at-collection`}>Notice at collection</Link></p>
    <div className="fields-grid">
      <div><label htmlFor={`${id}-name`}>Full Name</label><input {...fieldProps("name")} autoComplete="name" maxLength={100} />{errorText("name")}</div>
      <div><label htmlFor={`${id}-phone`}>Phone Number</label><input {...fieldProps("phone")} type="tel" autoComplete="tel" maxLength={30} />{errorText("phone")}</div>
      <div><label htmlFor={`${id}-email`}>Email Address</label><input {...fieldProps("email")} type="email" autoComplete="email" maxLength={254} />{errorText("email")}</div>
      <div><label htmlFor={`${id}-zip`}>ZIP Code</label><input {...fieldProps("zip")} inputMode="numeric" autoComplete="postal-code" maxLength={5} />{errorText("zip")}</div>
      <div className="full-field"><label htmlFor={`${id}-service`}>Service Requested</label><select {...fieldProps("service")} defaultValue={defaultService}><option value="">Choose a service</option>{services.map(service => <option key={service.id} value={service.id}>{service.name}</option>)}<option value="other">Other / I’m not sure</option></select>{errorText("service")}</div>
    </div>
    <div><label htmlFor={`${id}-message`}>Project Details (optional)</label><textarea {...fieldProps("message")} rows={4} maxLength={2000} placeholder="Tell us what you need help with." />{errorText("message")}</div>
    <div hidden><label htmlFor={`${id}-website`}>Leave this field blank</label><input id={`${id}-website`} name="website" autoComplete="off" tabIndex={-1} /></div>
    <div className="sms-box">
      <label className="consent-label"><input type="checkbox" name="sms" aria-describedby={`${id}-sms-details`} onChange={() => { setSuccess(false); setFailure(""); }} /> <span>{SMS_LABEL}</span></label>
      <div id={`${id}-sms-details`}><p>{SMS_DISCLOSURE}</p><p>{SMS_OPTIONAL}</p></div>
      <p><Link href={routes.privacy}>Privacy Policy</Link> · <Link href={routes.terms}>Terms & Conditions</Link></p>
    </div>
    <button className="button button-primary" type="submit" disabled={!active || pending || success}>{pending ? "Sending…" : "Send Request"}</button>
    <noscript><p className="form-note">Enable JavaScript to use the form, or call <a href={`tel:${business.telephone}`}>{business.phone}</a>.</p></noscript>
    <div aria-live="polite" aria-atomic="true">
      {success && <p className="form-success"><CircleCheck size={20} aria-hidden="true" /> {acceptedMessage}</p>}
      {failure && <p className="field-error">{failure} <a href={`tel:${business.telephone}`}>{business.phone}</a> · <a href={`mailto:${business.email}`}>Email Cozy House</a></p>}
      {Object.values(errors).some(Boolean) && <p className="sr-only">Please correct the highlighted fields.</p>}
    </div>
  </form>;
}

export function PrefilledContactForm({ services }: { services: ServiceOption[] }) {
  const service = useSearchParams().get("service") ?? "";
  const initial = services.some(item => item.id === service) ? service : "";
  return <ContactForm key={initial} source="contact" services={services} defaultService={initial} />;
}
