import Link from "next/link";
import { serviceCities } from "@/content/cities";
import { routes, serviceRegion } from "@/content/site";
import { AreaLinks, ServiceAreaSection } from "@/components/area-links";
import { CustomerReviews } from "@/components/projects";
import { ServiceCards } from "@/components/service-cards";
import { ContactBand, DetailsGrid, EstimateLink, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";
import { absolute, graph, webPage } from "@/lib/schema";
import { services } from "@/content/services";

const description = "Cozy House provides professional HVAC installation, heat pump systems, mini splits, furnace and air conditioning services, and electrical panel upgrades throughout Santa Clara County and San Mateo County.";
export const metadata = pageMetadata("Heating, Cooling & Electrical Services in San Jose, CA", description, "/services/");

export default function ServicesPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Services", path: "/services/" }])} />
    <JsonLd data={graph(webPage("CollectionPage", "/services/", "Heating, Cooling & Electrical Services in San Jose, CA | Cozy House", description, { mainEntity: { "@type": "ItemList", itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, url: absolute(service.path), name: service.name })) } }))} />
    <PageHero label="COZY HOUSE SERVICES" title={`Heating, Cooling & Electrical Services in ${serviceRegion}`} description={description} items={[{ title: "Services" }]}><EstimateLink /></PageHero>
    <section className="section" id="services"><div className="container-page"><SectionHeading title="Find the service you need" /><ServiceCards />
      <Link className="text-link mt-4" href={routes.repairGuide}>Help me choose an HVAC repair service</Link>
    </div></section>
    <section className="section service-advantages"><div className="container-page">
      <SectionHeading title="Why Choose Cozy House?" />
      <DetailsGrid items={[
        { title: "Licensed & insured", description: "Cozy House Forever Corporation holds California contractor license #1119224. See our license page for verification and insurance contact details." },
        { title: "Permits & inspections", description: "For work that requires permits, such as an electrical service upgrade, we can discuss permit coordination and inspection steps with you." },
        { title: "Clear communication", description: "We explain what’s included in the estimate and discuss any decisions before work begins." },
        { title: "Local Bay Area service", description: "Our San Jose team works with homeowners in Santa Clara and San Mateo counties, plus San Francisco." },
      ]} />
      <Link className="text-link mt-4" href="/fully-insured-and-licensed/">License & insurance details</Link>
    </div></section>
    <CustomerReviews />
    <ServiceAreaSection><div className="container-page split">
      <div><SectionHeading title="Service Areas">Explore heating, cooling, and electrical services in your Santa Clara County or San Mateo County community.</SectionHeading><Link className="text-link mt-4" href="/service-areas/">See all service areas</Link></div>
      <AreaLinks items={serviceCities} />
    </div></ServiceAreaSection>
    <ContactBand title="Let’s Talk About Your Home" description="Planning a new HVAC installation, replacing an older system, or upgrading your electrical panel? Contact Cozy House for a free estimate." />
  </>;
}
