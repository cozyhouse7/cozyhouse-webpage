import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { business, routes } from "@/content/site";
import { metadata as pageMetadata } from "@/lib/seo";

const title = "Terms & Conditions";
const description = "Website, estimates, appointments, and informational SMS terms for Cozy House Forever Corporation.";
export const metadata = pageMetadata(title, description, routes.terms);

export default function TermsPage() {
  return <LegalPage title={title} path={routes.terms} description={description}>
    <h2>Company and website use</h2>
    <p>Cozy House Forever Corporation does business as Cozy House. Our California contractor license number is {business.license}. Use this site for lawful purposes and provide accurate contact and project details when requesting service.</p>
    <h2>Estimates, appointments, and services</h2>
    <p>An online request starts a conversation about your project. An appointment becomes scheduled when Cozy House confirms it. Service descriptions are general. Equipment, scope, timing, pricing, and responsibilities are set for the specific job and confirmed in the applicable estimate or agreement.</p>
    <h2>Rebates and incentives</h2>
    <p>Program administrators set eligibility, funding, and deadlines. Check the administrator’s current terms before relying on an incentive or proceeding with work.</p>
    <h2>Third-party links and intellectual property</h2>
    <p>Third-party booking, review, social, and program pages have their own terms and privacy policies. Website content, logos, and trademarks belong to their respective owners. Obtain any necessary permission before reusing protected material.</p>
    <h2 id="sms-terms">SMS Messaging Terms & Conditions</h2>
    <p><strong>Program.</strong> Cozy House Customer Communications.</p>
    <p>With your optional consent, messages may include estimates, scheduling, appointment confirmations or reminders, installation updates, service notifications, and customer support. Message frequency varies. Message and data rates may apply.</p>
    <p>Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for assistance. You can also request help by calling <a href={`tel:${business.telephone}`}>{business.phone}</a> or emailing <a href={`mailto:${business.email}`}>{business.email}</a>. SMS consent is optional and is not a condition of purchase. See our <Link href={routes.privacy}>Privacy Policy</Link>.</p>
    <h2>Contact Cozy House</h2>
    <p>{business.legalName} · {business.address}, {business.locality}, {business.region} {business.postalCode}. Call <a href={`tel:${business.telephone}`}>{business.phone}</a> or email <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
  </LegalPage>;
}
