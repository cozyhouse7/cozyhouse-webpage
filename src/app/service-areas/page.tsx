import { MapPin } from "lucide-react";
import { AreaLinks } from "@/components/area-links";
import { ContactBand, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";
import { cityUrl, graph, webPage } from "@/lib/schema";
import { cities } from "@/content/cities";
import styles from "./service-areas.module.css";

const path = "/service-areas/";
export const metadata = pageMetadata("Bay Area HVAC Service Areas", "Find Cozy House residential heating, cooling and electrical services in Santa Clara County, San Mateo County and San Francisco.", path);

export default function ServiceAreas() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Service Areas", path }])} />
    <JsonLd data={graph(webPage("CollectionPage", path, "Bay Area HVAC Service Areas | Cozy House", "Find Cozy House residential heating, cooling and electrical services in Santa Clara County, San Mateo County and San Francisco.", { mainEntity: { "@type": "ItemList", itemListElement: cities.map((city, index) => ({ "@type": "ListItem", position: index + 1, url: cityUrl(city), name: city.name })) } }))} />
    <PageHero
      className="area-band"
      label="LOCAL HVAC & ELECTRICAL SERVICES"
      title="Serving Santa Clara & San Mateo Counties"
      description="Based in San Jose, Cozy House serves homeowners across the South Bay and Peninsula. Find your community below for local service information."
      items={[{ title: "Service Areas" }]}
    >
      <a className="selected-area" href="#city-directory"><MapPin size={17} aria-hidden="true" />Find your city</a>
    </PageHero>
    <section className="section" id="city-directory"><div className={`container-page split ${styles.directory}`}>
      <SectionHeading title="Find your city">Choose your community for local services and planning information. Call us to confirm availability at your address.</SectionHeading>
      <AreaLinks />
    </div></section>
    <ContactBand title="Have a question about your address?" />
  </>;
}
