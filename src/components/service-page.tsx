import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { ShieldCheck, Zap, type LucideIcon } from "lucide-react";
import { cities } from "@/content/cities";
import { estimatePath, getService } from "@/content/services";
import { business, routes, serviceRegion } from "@/content/site";
import type { Service, ServicePromotion } from "@/content/types";
import { breadcrumbs, metadata } from "@/lib/seo";
import { AreaLinks, ServiceAreaSection } from "./area-links";
import { ServiceCards, ServiceOfferingCards } from "./service-cards";
import { ContactBand, DetailsGrid, EstimateLink, JsonLd, PageHero, PhoneLink, Process, Questions, SectionHeading } from "./ui";

const onlineEstimateServices = new Set<Service["id"]>([
  "heat-pump", "mini-split", "furnace", "ac", "water-heater", "panel", "ductwork", "indoor-air-quality",
]);
const laborWarrantyServices = new Set<Service["id"]>(["heat-pump", "mini-split", "furnace", "ac"]);
const bookingLabel = "Book for a Free Estimate";
const laborWarranty: ServicePromotion = {
  title: "Extended Labor Warranty Options Available",
  description: "Cozy House offers extended labor warranty options for qualifying HVAC installations. Coverage depends on the equipment, selected warranty program, maintenance requirements, and applicable terms.",
  href: routes.contact,
  label: "Ask About Warranty Options",
};

function ServiceCallout({ content, icon: Icon, id }: { content: ServicePromotion; icon: LucideIcon; id: string }) {
  return <section className="service-callout" aria-labelledby={id}>
    <Icon size={22} aria-hidden="true" />
    <div>
      <h2 id={id}>{content.title}</h2>
      <p>{content.description}</p>
    </div>
    <SiteLink href={content.href} className="button button-outline">{content.label}</SiteLink>
  </section>;
}

function serviceAction(service: Service) {
  if (service.id === "furnace-repair" || service.id === "ac-repair") {
    // Keep the original estimate button width with the shorter label.
    return { href: routes.contact, label: "Contact Us", className: "min-w-[13.125rem]" };
  }
  if (onlineEstimateServices.has(service.id)) {
    return { href: business.booking, label: bookingLabel };
  }
  return { href: estimatePath(service) };
}

export function serviceMetadata(service: Service) {
  return metadata(service.seoTitle, service.seoDescription ?? service.introduction, service.path, service.photo);
}

export function ServicePage({ service }: { service: Service }) {
  const { href, label, className } = serviceAction(service);
  const title = `${service.heading ?? service.title} in ${serviceRegion}`;
  return <>
    <JsonLd data={breadcrumbs([{ name: "Services", path: "/services/" }, { name: service.name, path: service.path }])} />
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "Service", name: service.title, serviceType: service.title,
      url: `${business.origin}${service.path}`, description: service.summary,
      provider: { "@id": `${business.origin}/#business` },
      areaServed: ["Santa Clara County", "San Mateo County"].map(name => ({ "@type": "AdministrativeArea", name })),
    }} />
    <PageHero reviews label="RESIDENTIAL SERVICES" title={title} description={service.introduction} photo={service.photo} items={[{ title: "Services", href: "/services/" }, { title: service.name }]}>
      <EstimateLink href={href} className={className}>{label}</EstimateLink><PhoneLink />
    </PageHero>
    {service.offerings ? <section className="section section-tint" aria-labelledby="indoor-air-quality-services"><div className="container-page">
      <h2 className="sr-only" id="indoor-air-quality-services">Indoor air quality services</h2>
      <ServiceOfferingCards items={service.offerings} href={business.booking} label={bookingLabel} />
    </div></section> : <>
      <section className="section"><div className="container-page"><SectionHeading title="What we look at" /><DetailsGrid items={service.benefits} /></div></section>
      <section className="section section-tint"><div className="container-page">
        <SectionHeading title="How the service works" />
        <Process items={service.process} />
        {laborWarrantyServices.has(service.id) && <ServiceCallout content={laborWarranty} icon={ShieldCheck} id="labor-warranty-heading" />}
        {service.promotion && <ServiceCallout content={service.promotion} icon={Zap} id="service-promotion-heading" />}
      </div></section>
    </>}
    <section className="section"><div className="container-page"><SectionHeading title="Common questions" /><Questions items={service.faqs} /></div></section>
    <ServiceAreaSection><div className="container-page split">
      <div>
        <SectionHeading title="Service near you">Cozy House serves homeowners in San Jose, across Santa Clara County and on the Peninsula.</SectionHeading>
        <Link className="text-link mt-4" href={routes.serviceAreas}>View All Service Areas</Link>
      </div>
      <AreaLinks items={cities.filter(city => city.major && ["san-jose", "santa-clara", "sunnyvale", "palo-alto", "redwood-city", "san-mateo"].includes(city.slug))} />
    </div></ServiceAreaSection>
    <section className="section"><div className="container-page"><SectionHeading title="Related services" /><ServiceCards items={service.related.map(getService)} /></div></section>
    <ContactBand title={`Ask us about ${service.name.toLowerCase()}.`} href={href} estimateLabel={label} estimateClassName={className} />
  </>;
}
