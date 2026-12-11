import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { ShieldCheck, type LucideIcon } from "lucide-react";
import { cities } from "@/content/cities";
import { companyReasons } from "@/content/home";
import { estimatePath, getService, repairServices } from "@/content/services";
import { business, routes, serviceRegion } from "@/content/site";
import type { Detail, Service, ServicePromotion } from "@/content/types";
import { breadcrumbs, metadata } from "@/lib/seo";
import { AreaLinks, ServiceAreaSection } from "./area-links";
import { ProjectGallery, projectsFor } from "./projects";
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

function ServiceCallout({ content, icon: Icon, id }: { content: ServicePromotion; icon?: LucideIcon; id: string }) {
  return <section className={Icon ? "service-callout" : "service-callout service-callout--plain"} aria-labelledby={id}>
    {Icon && <Icon size={22} aria-hidden="true" />}
    <div>
      <h2 id={id}>{content.title}</h2>
      <p>{content.description}</p>
    </div>
    <SiteLink href={content.href} className="button button-outline">{content.label}</SiteLink>
  </section>;
}

function serviceAction(service: Service) {
  if (repairServices.has(service.id)) {
    // Keep the original estimate button width with the shorter label.
    return { href: routes.contact, label: "Contact Us", className: "min-w-[13.125rem]" };
  }
  if (onlineEstimateServices.has(service.id)) {
    return { href: business.booking, label: bookingLabel };
  }
  return { href: estimatePath(service) };
}

/** Company advantages that apply to this kind of work: no installation warranty or permit points on repair pages. */
function reasonsFor(service: Service): Detail[] {
  const { clear, equipment, licensed, permits, warranty } = companyReasons;
  if (repairServices.has(service.id)) return [
    licensed,
    clear,
    { title: "Diagnosis Before Repairs", description: "We identify the cause and explain the findings before you approve any work." },
    { title: "Repair and Replacement Experience", description: "We also install heating and cooling systems, so we can price a replacement when a repair isn’t the practical choice." },
  ];
  if (laborWarrantyServices.has(service.id)) return [licensed, clear, equipment, permits, warranty];
  return [licensed, clear, { title: "Equipment Selected for Your Home", description: "Options chosen for your home’s layout, existing systems, and future plans." }, permits];
}

export function serviceMetadata(service: Service) {
  return metadata(service.seoTitle, service.seoDescription ?? service.introduction, service.path, service.photo);
}

export function ServicePage({ service }: { service: Service }) {
  const { href, label, className } = serviceAction(service);
  const repair = repairServices.has(service.id);
  const finalAction = repair ? { href, label, className } : { href: business.booking, label: "Book Online", className: undefined };
  const title = `${service.heading ?? service.title} in ${serviceRegion}`;
  const projects = service.projectsHeading ? projectsFor(service.id) : [];
  const { overview, benefits, fit, options } = service;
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

    <section className="section section-tint service-tint"><div className="container-page service-overview">
      <div>
        <SectionHeading title={overview.heading} />
        {overview.link && <Link className="text-link mt-4" href={overview.link.href}>{overview.link.label}</Link>}
      </div>
      <div className="content-copy">{overview.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
    </div></section>

    <section className="section"><div className="container-page">
      <SectionHeading title={benefits.heading} />
      <DetailsGrid items={benefits.items} className={benefits.items.length === 4 ? "details-grid--pairs" : undefined} />
    </div></section>

    <section className="section section-tint service-tint"><div className="container-page split service-fit">
      <SectionHeading title={fit.heading}>{fit.intro}</SectionHeading>
      <ul className="fit-list">{fit.items.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.description}</p></li>)}</ul>
    </div></section>

    <section className="section" aria-labelledby="service-options-heading"><div className="container-page">
      <SectionHeading id="service-options-heading" title={options.heading}>{options.intro}</SectionHeading>
      {service.offerings
        ? <div className="mt-8"><ServiceOfferingCards items={service.offerings} href={business.booking} label={bookingLabel} /></div>
        : options.items && <DetailsGrid items={options.items} className={options.items.length === 4 ? "details-grid--pairs" : undefined} />}
    </div></section>

    <section className="section section-tint service-tint"><div className="container-page">
      <SectionHeading title="How the service works" />
      <Process items={service.process} className={service.process.length === 4 ? "process-list--four" : undefined} />
    </div></section>

    {projects.length > 0 && <section className="section"><div className="container-page">
      <div className="heading-row">
        <SectionHeading title={service.projectsHeading!}>Completed Cozy House projects. Select a photo to view it full size.</SectionHeading>
        <Link className="text-link" href="/projects/">View all projects</Link>
      </div>
      <ProjectGallery service={service.id} />
      {service.rebates && <ServiceCallout content={service.rebates} id="service-rebates-heading" />}
    </div></section>}

    {service.rebates && projects.length === 0 && <section className="compact-section"><div className="container-page">
      <ServiceCallout content={service.rebates} id="service-rebates-heading" />
    </div></section>}

    <section className="section section-tint service-tint"><div className="container-page">
      <div className="split service-fit">
        <div>
          <SectionHeading title="Why Choose Cozy House?">A licensed San Jose contractor serving homeowners across Santa Clara County and San Mateo County.</SectionHeading>
          <Link className="text-link mt-4" href={routes.license}>License & insurance details</Link>
        </div>
        <DetailsGrid items={reasonsFor(service)} className="benefit-grid" />
      </div>
      {laborWarrantyServices.has(service.id) && <ServiceCallout content={laborWarranty} icon={ShieldCheck} id="labor-warranty-heading" />}
    </div></section>

    <section className="section"><div className="container-page"><SectionHeading title={`Questions About ${service.name}`} /><Questions items={service.faqs} /></div></section>
    <ServiceAreaSection><div className="container-page split">
      <div>
        <SectionHeading title="Service near you">Cozy House serves homeowners in San Jose, across Santa Clara County and on the Peninsula.</SectionHeading>
        <Link className="text-link mt-4" href={routes.serviceAreas}>View All Service Areas</Link>
      </div>
      <AreaLinks items={cities.filter(city => city.major && ["san-jose", "santa-clara", "sunnyvale", "palo-alto", "redwood-city", "san-mateo"].includes(city.slug))} />
    </div></ServiceAreaSection>
    <section className="section"><div className="container-page"><SectionHeading title="Related services" /><ServiceCards items={service.related.map(getService)} /></div></section>
    <ContactBand title={service.cta.title} description={service.cta.description} href={finalAction.href} estimateLabel={finalAction.label} estimateClassName={finalAction.className} />
  </>;
}
