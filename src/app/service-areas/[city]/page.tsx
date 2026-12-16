import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import { AreaLinks, ServiceAreaSection } from "@/components/area-links";
import { CityProjects } from "@/components/projects";
import { FaqTools } from "@/components/service-interactions";
import { ServiceCards } from "@/components/service-cards";
import { ContactBand, DetailsGrid, EstimateLink, JsonLd, PageHero, PhoneLink, Questions, SectionHeading } from "@/components/ui";
import { cities, cityPath } from "@/content/cities";
import { cityRebateNotes, featuredCityRebateGuides } from "@/content/city-guidance";
import { regionalPrograms } from "@/content/rebates";
import { getService, services } from "@/content/services";
import { cityContent } from "@/lib/city-content";
import { businessId, cityUrl, faqPage, graph, imageObject, placeOf, webPage } from "@/lib/schema";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return cities.map(city => ({ city: city.slug }));
}

async function resolve(params: Props["params"]) {
  const { city: slug } = await params;
  const city = cities.find(item => item.slug === slug);
  if (!city) notFound();
  return city;
}

export async function generateMetadata({ params }: Props) {
  const city = await resolve(params);
  const { seoTitle, description, own } = cityContent(city);
  const photo = own[0]?.photo;
  return pageMetadata(seoTitle, description, cityPath(city), photo ? { src: photo.src.replace(/-\d+\.webp$/, "-1280.webp"), alt: photo.alt } : undefined);
}

export default async function CityPage({ params }: Props) {
  const city = await resolve(params);
  // The hero photo is a CSS background (the largest paint on phones); start it with the HTML. Sizes match the CSS:
  // the 1024 file on phones and tablets, the 1600 file on desktops. Browsers without AVIF skip this and use the WebP.
  preload("/images/city-hero-heat-pump-1600.avif", { as: "image", type: "image/avif", fetchPriority: "high", imageSrcSet: "/images/city-hero-heat-pump-1024.avif 1024w, /images/city-hero-heat-pump-1600.avif 1600w", imageSizes: "(max-width: 1023px) 340px, 1040px" });
  const content = cityContent(city);
  const { own, nearby } = content;
  const program = city.provider ? regionalPrograms[city.provider] : null;
  const rebateGuide = city.major && city.provider ? featuredCityRebateGuides[city.provider] : undefined;
  const rebateNote = cityRebateNotes[city.slug];
  const incentiveActions = <>
    {program && <SiteLink className={city.major ? "text-link" : "text-link mt-3"} href={rebateGuide?.href ?? program.href}>{rebateGuide?.label ?? `${program.name} programs`}</SiteLink>}
    <Link className={city.major ? "button button-outline" : "button button-outline mt-4 block w-fit"} href="/financing-rebates/#zip-lookup">Look up your ZIP code</Link>
  </>;
  // The six nearest service areas in any county, so every page (San Francisco included) links to its neighbors.
  const otherCities = cities.filter(item => item.slug !== city.slug).sort((a, b) => {
    const distance = (item: typeof city) => Math.hypot(item.latitude - city.latitude, (item.longitude - city.longitude) * .8);
    return distance(a) - distance(b);
  }).slice(0, 6);
  const path = cityPath(city);
  const place = placeOf(city);
  const images = [...own.flatMap(item => [item.photo, ...(item.more ?? [])].map(photo => imageObject(photo, `${item.title}: ${item.scope}`, place))),
    ...nearby.map(item => imageObject(item.photo, `${item.title}: ${item.scope}`, placeOf(cities.find(other => other.slug === item.city)!)))];

  return <>
    <JsonLd data={breadcrumbs([{ name: "Service Areas", path: "/service-areas/" }, { name: city.name, path }])} />
    <JsonLd data={graph(
      webPage("WebPage", path, `${content.seoTitle} | Cozy House`, content.description, {
        mainEntity: { "@id": `${cityUrl(city)}#service` },
        ...(images[0] && own.length ? { primaryImageOfPage: images[0] } : {}),
      }),
      {
        "@type": "Service", "@id": `${cityUrl(city)}#service`, name: `Heating and cooling services in ${city.name}, CA`,
        serviceType: "Residential HVAC installation and repair", description: content.summary, url: cityUrl(city),
        provider: { "@id": businessId }, areaServed: place,
        hasOfferCatalog: { "@type": "OfferCatalog", name: `HVAC services in ${city.name}, CA`, itemListElement: services.map(service => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.name, url: new URL(service.path, cityUrl(city)).href } })) },
        ...(images.length ? { image: images } : {}),
      },
      faqPage(path, content.faqs),
    )} />
    <PageHero reviews className="city-hero" label={city.county} title={`Heating & Cooling Services in ${city.name}, CA`} description={city.introduction} items={[{ title: "Service Areas", href: "/service-areas/" }, { title: city.name }]}>
      <EstimateLink /><PhoneLink />
    </PageHero>
    <section className="section"><div className="container-page"><SectionHeading title={`Plan your ${city.name} project`}>{city.planning}</SectionHeading>
      <ServiceCards items={city.related.map(getService)} />
      {city.major && !city.related.includes("heat-pump") && <p className="section-intro">
        Comparing AC repair with replacing both heating and cooling? See our <Link className="text-link" href={getService("heat-pump").path}>Heat Pump Installation</Link> service.
      </p>}
      {city.slug === "san-jose" && <p className="section-intro">
        Planning an outdoor heat pump? Check the <SiteLink className="text-link" href="https://www.sanjoseca.gov/businesses/development-services-permit-center/start-your-project/single-family-duplex-properties/air-conditioning-heating-fireplaces">City of San José’s permit and placement guidance</SiteLink> before choosing a location.
      </p>}
      <Link className="text-link mt-5" href="/services/">See all services</Link>
    </div></section>
    <section className="section section-tint city-local" aria-labelledby="city-local-heading"><div className="container-page">
      <SectionHeading id="city-local-heading" title={`HVAC in ${city.name}: What to Know`}>{content.summary}</SectionHeading>
      <DetailsGrid items={content.facts} className="local-facts" />
    </div></section>
    <CityProjects city={city} own={own} nearby={nearby} />
    <section className="section section-tint city-why" aria-labelledby="city-why-heading"><div className="container-page">
      <SectionHeading id="city-why-heading" title={`Why Homeowners in ${city.name} Choose Cozy House`} />
      <DetailsGrid items={content.why} />
      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
        <Link className="text-link" href="/fully-insured-and-licensed/">License & insurance</Link>
        <Link className="text-link" href="/about/mitsubishi-diamond-contractor/">Mitsubishi Diamond Contractor</Link>
        <Link className="text-link" href="/contact/">Contact Cozy House</Link>
      </p>
    </div></section>
    <ServiceAreaSection><div className="container-page split">
      <div>
        <SectionHeading title="Check local incentives">{program ? `If your electricity bill lists ${program.name}, ${rebateGuide?.nextStep ?? "check its current programs before choosing equipment."}` : "Check your electricity bill for the provider at your service address before researching upgrade incentives."}</SectionHeading>
        {rebateNote && <p className="section-intro">{rebateNote}</p>}
        {city.major ? <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">{incentiveActions}</div> : incentiveActions}
      </div>
      <div><h2 className="mb-4">Nearby communities</h2><AreaLinks items={otherCities} /><Link className="text-link mt-4" href="/service-areas/">All service areas</Link></div>
    </div></ServiceAreaSection>
    <section id="faq" className="section" aria-labelledby="city-faq-heading"><div className="container-page">
      <div className="faq-heading-row"><SectionHeading id="city-faq-heading" title={`HVAC Questions in ${city.name}`} /><FaqTools listId="city-faq-list" /></div>
      <Questions items={content.faqs} anchored id="city-faq-list" />
    </div></section>
    <ContactBand title={`Start your project in ${city.name}.`} />
  </>;
}
