import { SiteLink } from "@/components/site-link";
import type { ReactNode } from "react";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/content/site";
import { BayAreaLink } from "./area-links";

// Phone, email and office address: shared by the home contact section and the Contact page.
export function ContactMethods() {
  return <ul className="contact-methods">
    <li><Phone size={21} aria-hidden="true" /><div><strong>Talk to our team</strong><a href={`tel:${business.telephone}`}>{business.phone}</a></div></li>
    <li><Mail size={21} aria-hidden="true" /><div><strong>Email us</strong><a href={`mailto:${business.email}`}>{business.email}</a></div></li>
    <li><MapPin size={21} aria-hidden="true" /><div><strong>San Jose office</strong><SiteLink href={business.map}>{business.address}, San Jose, CA {business.postalCode}</SiteLink></div></li>
  </ul>;
}

export function ContactSection({ children, titled = true }: { children: ReactNode; titled?: boolean }) {
  return <section className="section contact-section" id="contacts"><div className="container-page split contact-layout">
    <div className="contact-intro">
      {titled ? <h2>Let’s talk about your home.</h2> : <h2>Talk to the Cozy House team</h2>}
      <p>Tell us about the rooms you can’t get comfortable, the equipment that needs attention or the upgrade you’re considering.</p>
      <ContactMethods />
      {titled && <SiteLink className="button button-outline" href={business.booking}><CalendarDays size={17} aria-hidden="true" /> Book with Cozy House</SiteLink>}
      <BayAreaLink />
    </div>
    <div className="contact-form-card" id="estimate-form"><h2>Tell Us About Your Project</h2>{children}</div>
  </div></section>;
}
