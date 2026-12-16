import { SiteLink } from "@/components/site-link";
import { Suspense } from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { BayAreaLink } from "@/components/area-links";
import { ContactForm, PrefilledContactForm } from "@/components/contact-form";
import { ContactMethods, TrustList } from "@/components/contact-section";
import { ReviewRatings } from "@/components/review-ratings";
import { JsonLd, Trail } from "@/components/ui";
import { business, diagnosticFee } from "@/content/site";
import { inquiryServices } from "@/content/services";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";
import { graph, webPage } from "@/lib/schema";

const path = "/contact/";
const description = "Have a question or planning an HVAC installation? Tell us about your project, and our team will get back to you.";
export const metadata = pageMetadata("Contact Cozy House for a Free Estimate", description, path);

// Two columns straight under the header: contact details on the left, the inquiry form on the right.
export default function ContactPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Contact", path }])} />
    <JsonLd data={graph(webPage("ContactPage", path, "Contact Cozy House for a Free Estimate | Cozy House", description))} />
    <section className="contact-page" aria-labelledby="contact-title"><div className="container-page contact-page-inner">
      <Trail items={[{ title: "Contact" }]} />
      <div className="contact-page-grid">
        <div className="contact-page-info">
          <h1 id="contact-title">Contact Cozy House</h1>
          <p className="contact-page-lead">{description}</p>
          <div className="action-row">
            <SiteLink className="button button-primary" href={business.booking}><CalendarDays size={17} aria-hidden="true" /> Book Online</SiteLink>
            <Link className="button button-outline" href="#estimate-form">Send an Inquiry</Link>
          </div>
          <p className="contact-page-note mt-4">Online booking is for free installation estimates. For repairs, call us or send the form: diagnostic visits are {diagnosticFee.amount}, {diagnosticFee.note}.</p>
          <ReviewRatings />
          <h2>Talk to the Cozy House Team</h2>
          <p className="contact-page-note">Tell us about the rooms you can’t get comfortable, the equipment that needs attention or the upgrade you’re considering.</p>
          <ContactMethods />
          <BayAreaLink />
          <TrustList />
        </div>
        <div className="contact-form-card" id="estimate-form">
          <h2>Tell Us About Your Project</h2>
          <Suspense fallback={<ContactForm source="contact" services={inquiryServices} />}><PrefilledContactForm services={inquiryServices} /></Suspense>
        </div>
      </div>
    </div></section>
  </>;
}
