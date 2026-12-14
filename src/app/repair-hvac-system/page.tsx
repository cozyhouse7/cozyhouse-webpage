import { LegacyPage } from "@/components/legacy-page";
import { JsonLd } from "@/components/ui";
import Link from "next/link";
import { business, diagnosticFee, routes } from "@/content/site";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

const description = "Choose a Cozy House repair service for your furnace, air conditioner or ductwork in the Bay Area.";
export const metadata = pageMetadata("HVAC Diagnostics & Repair in San Jose", description, routes.repairGuide);

export default function Page() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "HVAC diagnostics & repair", path: routes.repairGuide }])} />
    <LegacyPage title="HVAC diagnostics & repair" description="If your home has lost heat or cooling, start with the service that best describes the problem. Call our San Jose team if you’re unsure which to choose." items={["furnace-repair", "ac-repair", "ductwork"]} href={routes.contact} linkTitle="Contact Cozy House" />
    <section className="section section-tint"><div className="container-page content-copy">
      <h2>Diagnostic visits</h2>
      <p>A furnace or AC diagnostic visit is {diagnosticFee.amount}, {diagnosticFee.note} if you go ahead. Schedule a repair visit by calling <a href={`tel:${business.telephone}`}>{business.phone}</a> or through the <Link href="/contact/">contact form</Link>. Online booking is for free installation estimates.</p>
      <h2>What to tell us when you call</h2>
      <p>If your furnace stops heating, tell us whether it starts and shuts off or never starts at all. For an air conditioner that runs without cooling, let us know whether you can feel air at the vents.</p>
      <p>If one room stays uncomfortable while the rest of the house reaches the thermostat setting, tell us which rooms are affected and whether the problem occurs during heating, cooling or both. This helps us decide whether to look at the equipment, ductwork or airflow during the visit.</p>
    </div></section>
  </>;
}
