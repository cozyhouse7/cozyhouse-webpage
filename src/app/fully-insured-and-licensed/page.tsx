import { SiteLink } from "@/components/site-link";
import { business, routes } from "@/content/site";
import { JsonLd, PageHero } from "@/components/ui";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Contractor License & Insurance", "Find Cozy House Forever Corporation’s California contractor license number and link to the state license record.", routes.license);

export default function LicensePage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "License & Insurance", path: routes.license }])} />
    <PageHero label={business.legalName} title="License & insurance" description={`California contractor license #${business.license}.`} items={[{ title: "License & Insurance" }]}><SiteLink href={business.licenseUrl} className="button button-primary">Search the CSLB license lookup</SiteLink></PageHero>
    <section className="section"><div className="container-page content-copy"><h2>Verify before work starts</h2><p>Use the Contractors State License Board record to confirm current license status, classifications, bond and workers’ compensation information. For current insurance documentation, call <a href={`tel:${business.telephone}`}>{business.phone}</a> or email <a href={`mailto:${business.email}`}>{business.email}</a>.</p></div></section>
  </>;
}
