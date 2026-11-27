import { SiteLink } from "@/components/site-link";
import { Suspense } from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { ContactForm, PrefilledContactForm } from "@/components/contact-form";
import { ContactSection } from "@/components/contact-section";
import { JsonLd, PageHero } from "@/components/ui";
import { business } from "@/content/site";
import { inquiryServices } from "@/content/services";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

const path = "/contact/";
const description = "Have a question or planning an HVAC installation? Tell us about your project, and our team will get back to you.";
export const metadata = pageMetadata("Contact Cozy House for a Free Estimate", description, path);

export default function ContactPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Contact", path }])} />
    <PageHero label="FREE ESTIMATES" title="Contact Cozy House" description={description} items={[{ title: "Contact" }]}>
      <SiteLink className="button button-primary" href={business.booking}><CalendarDays size={17} aria-hidden="true" /> Book online</SiteLink>
      <Link className="button button-outline" href="#estimate-form">Send an inquiry</Link>
    </PageHero>
    <ContactSection titled={false}><Suspense fallback={<ContactForm source="contact" services={inquiryServices} />}><PrefilledContactForm services={inquiryServices} /></Suspense></ContactSection>
  </>;
}
