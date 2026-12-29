import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { PrivacyChoices } from "@/components/privacy";
import { business, routes } from "@/content/site";
import { SMS_USE_CASES } from "@/lib/inquiry";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Privacy Policy";
const description = "How Cozy House handles inquiries, customer and project records, SMS consent, cookies, and your privacy choices.";
export const metadata = pageMetadata(title, description, routes.privacy);

export default function PrivacyPage() {
  return <LegalPage title={title} path={routes.privacy} description={description}>
    <p>Cozy House Forever Corporation, doing business as Cozy House, provides residential HVAC and electrical services. This policy covers information collected through this website and when you contact us about a project.</p>
    <h2 id="notice-at-collection">Notice at collection</h2>
    <ul>
      <li><strong>Contact and project details.</strong> We collect your name, phone number, email, ZIP code, service requested, and optional project details to respond, prepare estimates, schedule work, and provide customer service. Customer records may also include a service address, appointment history, estimates, and work performed.</li>
      <li><strong>SMS preferences.</strong> We record whether you opted in, the form source, time, submission reference, and disclosure version and wording to document your choice. The form can be submitted without SMS consent.</li>
      <li><strong>Website and network information.</strong> Network information can help enforce inquiry rate limits. Security records can include time and coded request identifiers to help prevent spam and duplicate inquiries.</li>
      <li><strong>Optional measurement.</strong> With the appropriate choice enabled, analytics and advertising services may receive cookie or device identifiers, site activity, and advertising conversion signals. Advertising disclosures may qualify as sharing under California law. Manage those settings in <a href="#privacy-choices">Your Privacy Choices</a>.</li>
    </ul>
    <h2>How we use and store information</h2>
    <p>We use contact, customer, and project information to answer inquiries, provide or schedule services, maintain records, and address security, disputes, or legal obligations. Where configured, our CRM and email providers process request and service details on our behalf. The form’s server record keeps the SMS choice and submission metadata in restricted storage. SMS opt-in evidence is kept out of marketing, analytics, and form-delivery payloads.</p>
    <h2 id="sms">Mobile communication and SMS</h2>
    <p>By checking the SMS box on our contact form, you consent to receive text messages from Cozy House at the number you provide. We send {SMS_USE_CASES} messages. Consent is optional and is not a condition of purchase. Cozy House uses Phone.com to handle business messaging, and Phone.com processes message traffic and supports opt-out handling.</p>
    <p>No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with third parties.</p>
    <p>Message frequency may vary. Message and data rates may apply. You can opt out at any time by replying <strong>STOP</strong>. Reply <strong>HELP</strong> for more information. See our <Link href={`${routes.terms}#sms-terms`}>SMS Messaging Terms & Conditions</Link>.</p>
    <h2>Cookies, analytics, and advertising</h2>
    <p>First-party browser storage remembers your privacy preferences. Where configured and enabled by your choices, Google Analytics 4 measures website activity, Google Ads Conversion Tracking measures advertising outcomes, and Meta Pixel measures advertising and website activity. Optional measurement is off by default. This site’s conversion events report a successful request without passing the inquiry fields or SMS choice. Vendors may process identifiers and technical information for their services.</p>
    <p>Google and Meta have their own privacy information. <SiteLink href="https://policies.google.com/privacy">Google Privacy Policy</SiteLink> · <SiteLink href="https://www.facebook.com/privacy/policy/">Meta Privacy Policy</SiteLink></p>
    <h2>Other providers and external links</h2>
    <p>We may share relevant information with hosting and security providers, CRM and email providers, booking services, and service providers assisting with a request. Our links to Housecall Pro, Google, social profiles, and rebate providers open other services with their own privacy terms. We may disclose information when required by law or to protect our rights or safety.</p>
    <h2>Retention</h2>
    <p>We retain information for the period appropriate to the purpose, such as responding to your request, providing service, documenting messaging choices, addressing disputes, and meeting recordkeeping obligations. The form service uses a configurable retention period for local submission and consent records. CRM, email, booking, and measurement platforms may have their own retention settings.</p>
    <h2 id="privacy-choices">Your Privacy Choices</h2>
    <PrivacyChoices />
    <h2>Privacy rights and contact</h2>
    <p>Depending on the law that applies, you may have rights to know or access information, correct it, request deletion, opt out of sale or sharing, or exercise other applicable rights. We recognize Global Privacy Control for optional advertising measurement on this website. You may contact us to submit a privacy request or ask about information held in our service systems. We may need to verify your identity and an agent’s authority, where applicable.</p>
    <p>Email <a href={`mailto:${business.email}`}>{business.email}</a> or call <a href={`tel:${business.telephone}`}>{business.phone}</a>.</p>
  </LegalPage>;
}
