import { SiteLink } from "@/components/site-link";
import type { ReactNode } from "react";
import Link from "next/link";
import { BadgeCheck, CalendarDays, Mail, Map, MapPin, Phone, ShieldCheck } from "lucide-react";
import { business, routes } from "@/content/site";
import { BayAreaLink } from "./area-links";

// Phone, email and office address: shared by the home contact section and the Contact page.
export function ContactMethods() {
  return <ul className="contact-methods">
    <li><Phone size={21} aria-hidden="true" /><div><strong>Talk to our team</strong><a href={`tel:${business.telephone}`}>{business.phone}</a></div></li>
    <li><Mail size={21} aria-hidden="true" /><div><strong>Email us</strong><a href={`mailto:${business.email}`}>{business.email}</a></div></li>
    <li><MapPin size={21} aria-hidden="true" /><div><strong>San Jose office</strong><SiteLink href={business.map}>{business.address}, San Jose, CA {business.postalCode}</SiteLink></div></li>
  </ul>;
}

// Small credential lines under the contact details (home contact section and the Contact page).
export function TrustList() {
  return <ul className="trust-list" aria-label="Credentials and service area">
    <li><ShieldCheck size={17} aria-hidden="true" /><Link href={routes.license}>Licensed &amp; Insured</Link></li>
    <li><BadgeCheck size={17} aria-hidden="true" /><SiteLink href={business.licenseUrl}>California CSLB #{business.license}</SiteLink></li>
    <li><Map size={17} aria-hidden="true" /><span>Serving Santa Clara &amp; San Mateo Counties</span></li>
  </ul>;
}

// Homepage contact band: same layout as the Contact page (details 40%, form card 60%, light-blue background).
export function ContactSection({ children, titled = true }: { children: ReactNode; titled?: boolean }) {
  return <section className="section section-band contact-section" id="contacts"><div className="container-page contact-layout">
    <div className="contact-intro">
      {titled ? <h2>Let’s talk about your home.</h2> : <h2>Talk to the Cozy House team</h2>}
      <p>Tell us about the rooms you can’t get comfortable, the equipment that needs attention or the upgrade you’re considering.</p>
      <ContactMethods />
      {titled && <SiteLink className="button button-outline" href={business.booking}><CalendarDays size={17} aria-hidden="true" /> Book with Cozy House</SiteLink>}
      <BayAreaLink />
      <TrustList />
    </div>
    <div className="contact-form-card" id="estimate-form"><h2>Tell Us About Your Project</h2>{children}</div>
  </div></section>;
}
