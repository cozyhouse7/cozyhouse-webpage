import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { ArrowLeftRight, Droplets, Filter, Flame, House, LayoutGrid, Leaf, PiggyBank, RefreshCw, Ruler, Search, ShieldCheck, SlidersHorizontal, Snowflake, Thermometer, VolumeX, Wind, Wrench, Zap, type LucideIcon } from "lucide-react";
import { assessments } from "@/content/assessments";
import { cities, cityPath } from "@/content/cities";
import { companyReasons } from "@/content/home";
import { estimatePath, getService, repairServices } from "@/content/services";
import { business, routes, serviceRegion } from "@/content/site";
import type { Detail, Service, ServicePromotion } from "@/content/types";
import { breadcrumbs, metadata } from "@/lib/seo";
import { AreaLinks, ServiceAreaSection } from "./area-links";
import { ServiceProjects, projectsFor } from "./projects";
import { ServiceCards, ServiceOfferingCards } from "./service-cards";
import { ContactBand, DetailsGrid, EstimateLink, JsonLd, PageHero, PhoneLink, PhotoFrame, Process, Questions, SectionHeading } from "./ui";
import { ActionBar, CitySearch, FaqTools, FitChecklist, RebateZipCheck, SectionNav } from "./service-interactions";
import type { ReactNode } from "react";

/** Decorative icon for a benefit or option card, chosen from words in its title (first match wins). */
const cardIcons: [RegExp, LucideIcon][] = [
  [/quiet/i, VolumeX],
  [/heating and cooling|one system|alternative/i, ArrowLeftRight],
  [/filtration|particle|odor/i, Filter],
  [/financ|rebate|incentive|cost|sav/i, PiggyBank],
  [/conversion|replace/i, RefreshCw],
  [/control|zone|individual|preference/i, SlidersHorizontal],
  [/flexible|option|unit|configuration|cassette|floor|mixed/i, LayoutGrid],
  [/water|moisture|condensate|humid|drain/i, Droplets],
  [/electric|panel|circuit|load/i, Zap],
  [/sizing|capacity|correct|matched/i, Ruler],
  [/diagnos|inspect|cause|testing|find/i, Search],
  [/repair|breakdown/i, Wrench],
  [/efficien|energy|gas|wasted/i, Leaf],
  [/air|duct|ventilat|exhaust|dust/i, Wind],
  [/temperature|even|comfort/i, Thermometer],
  [/cool|refrigerant|\bac\b/i, Snowflake],
  [/heat|furnace|hybrid|flame|ignition/i, Flame],
  [/safety|dependable|reliab|warranty|standard|performance/i, ShieldCheck],
];
const cardIcon = (item: Detail): LucideIcon => cardIcons.find(([pattern]) => pattern.test(item.title))?.[1] ?? House;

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

function ServiceCallout({ content, icon: Icon, id, children }: { content: ServicePromotion; icon?: LucideIcon; id: string; children?: ReactNode }) {
  return <section className={Icon ? "service-callout" : "service-callout service-callout--plain"} aria-labelledby={id}>
    {Icon && <Icon size={22} aria-hidden="true" />}
    <div>
      <h2 id={id}>{content.title}</h2>
      <p>{content.description}</p>
    </div>
    <SiteLink href={content.href} className="button button-outline">{content.label}</SiteLink>
    {children}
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
  // "On this page" links: short labels for the long section headings.
  const sections = [
    { id: "overview", label: "Overview" },
    ...(projects.length ? [{ id: "projects", label: "Projects" }] : []),
    { id: "benefits", label: "Benefits" },
    { id: "fit", label: "Right for you?" },
    { id: "options", label: "Options" },
    { id: "process", label: "Process" },
    { id: "why-cozy-house", label: "Why Cozy House" },
    { id: "faq", label: "FAQ" },
    { id: "service-areas", label: "Service areas" },
  ];
  const actions = <><EstimateLink href={href} className={className}>{label}</EstimateLink><PhoneLink /></>;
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
    <SectionNav items={sections} />
    <ActionBar><EstimateLink href={href}>{label}</EstimateLink><PhoneLink className="button button-outline action-bar-call" ariaLabel={`Call ${business.phone}`} label={<span className="sr-only">Call</span>} /></ActionBar>

    {/* With project photos, the intro sits on white and the cream projects band follows it, so bands still alternate. */}
    <section id="overview" className={projects.length ? "section" : "section section-tint service-tint"}><div className="container-page">
      {service.featurePhoto && <figure className="service-feature-photo">
        <PhotoFrame photo={service.featurePhoto.photo} layoutSizes="(min-width: 1240px) 1168px, 100vw" />
        <figcaption>{service.featurePhoto.caption}</figcaption>
      </figure>}
      <div className="service-overview">
        <div>
          <SectionHeading title={overview.heading} />
          {overview.link && <Link className="text-link mt-4" href={overview.link.href}>{overview.link.label}</Link>}
        </div>
        <div className="content-copy">{overview.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
      </div>
    </div></section>

    {projects.length > 0 && <div id="projects"><ServiceProjects service={service.id} heading={service.projectsHeading!} /></div>}

    <section id="benefits" className="section"><div className="container-page">
      <SectionHeading title={benefits.heading} />
      <DetailsGrid items={benefits.items} icon={cardIcon} className={benefits.items.length === 4 ? "details-grid--pairs reveal-cards" : "reveal-cards"} />
    </div></section>

    <section id="fit" className="section section-tint service-tint"><div className="container-page split service-fit service-fit--assessment">
      <SectionHeading title={fit.heading}>{fit.intro}</SectionHeading>
      <FitChecklist items={fit.items} config={assessments[service.id]}>{actions}</FitChecklist>
    </div></section>

    <section id="options" className="section" aria-labelledby="service-options-heading"><div className="container-page">
      <SectionHeading id="service-options-heading" title={options.heading}>{options.intro}</SectionHeading>
      {service.offerings
        ? <div className="mt-8"><ServiceOfferingCards items={service.offerings} href={business.booking} label={bookingLabel} /></div>
        : options.items && <DetailsGrid items={options.items} icon={cardIcon} className={options.items.length === 4 ? "details-grid--pairs reveal-cards" : "reveal-cards"} />}
    </div></section>

    <section id="process" className="section section-tint service-tint"><div className="container-page">
      <SectionHeading title="How the service works" />
      <Process items={service.process} className={service.process.length === 4 ? "process-list--four process-list--timeline" : "process-list--timeline"} />
    </div></section>

    {service.rebates && <section id="rebates" className="compact-section"><div className="container-page">
      <ServiceCallout content={service.rebates} id="service-rebates-heading"><RebateZipCheck /></ServiceCallout>
    </div></section>}

    <section id="why-cozy-house" className="section section-tint service-tint"><div className="container-page">
      <div className="split service-fit">
        <div>
          <SectionHeading title="Why Choose Cozy House?">A licensed San Jose contractor serving homeowners across Santa Clara County and San Mateo County.</SectionHeading>
          <Link className="text-link mt-4" href={routes.license}>License & insurance details</Link>
        </div>
        <DetailsGrid items={reasonsFor(service)} className="benefit-grid" />
      </div>
      {laborWarrantyServices.has(service.id) && <ServiceCallout content={laborWarranty} icon={ShieldCheck} id="labor-warranty-heading" />}
    </div></section>

    <section id="faq" className="section"><div className="container-page">
      <div className="faq-heading-row"><SectionHeading title={`Questions About ${service.name}`} /><FaqTools listId="service-faq-list" /></div>
      <Questions items={service.faqs} anchored id="service-faq-list" />
    </div></section>
    <ServiceAreaSection id="service-areas"><div className="container-page split">
      <div>
        <SectionHeading title="Service near you">Cozy House serves homeowners in San Jose, across Santa Clara County and on the Peninsula.</SectionHeading>
        <Link className="text-link mt-4" href={routes.serviceAreas}>View All Service Areas</Link>
        <CitySearch cities={cities.map(city => ({ name: city.name, href: cityPath(city), county: city.county, zipCodes: city.zipCodes }))} />
      </div>
      <AreaLinks items={cities.filter(city => city.major && ["san-jose", "santa-clara", "sunnyvale", "palo-alto", "redwood-city", "san-mateo"].includes(city.slug))} />
    </div></ServiceAreaSection>
    <section id="related" className="section"><div className="container-page"><SectionHeading title="Related services" /><ServiceCards items={service.related.map(getService)} /></div></section>
    <ContactBand title={service.cta.title} description={service.cta.description} href={finalAction.href} estimateLabel={finalAction.label} estimateClassName={finalAction.className} />
  </>;
}
