import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AreaLinks, ServiceAreaSection } from "@/components/area-links";
import { CityProjects } from "@/components/projects";
import { ServiceCards } from "@/components/service-cards";
import { ContactBand, EstimateLink, JsonLd, PageHero, PhoneLink, SectionHeading } from "@/components/ui";
import { cities, cityPath } from "@/content/cities";
import { cityRebateNotes, featuredCityRebateGuides } from "@/content/city-guidance";
import { regionalPrograms } from "@/content/rebates";
import { getService } from "@/content/services";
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
  return pageMetadata(`Heating & Cooling in ${city.name}, CA`, `Residential HVAC and electrification in ${city.name}. Get help with ${city.related.map(id => getService(id).name.toLowerCase()).join(", ")} and more.`, cityPath(city));
}

export default async function CityPage({ params }: Props) {
  const city = await resolve(params);
  const program = city.provider ? regionalPrograms[city.provider] : null;
  const rebateGuide = city.major && city.provider ? featuredCityRebateGuides[city.provider] : undefined;
  const rebateNote = cityRebateNotes[city.slug];
  const incentiveActions = <>
    {program && <SiteLink className={city.major ? "text-link" : "text-link mt-3"} href={rebateGuide?.href ?? program.href}>{rebateGuide?.label ?? `${program.name} programs`}</SiteLink>}
    <Link className={city.major ? "button button-outline" : "button button-outline mt-4 block w-fit"} href="/financing-rebates/#zip-lookup">Look up your ZIP code</Link>
  </>;
  const otherCities = cities.filter(item => item.county === city.county && item.slug !== city.slug).sort((a, b) => {
    const distance = (item: typeof city) => Math.hypot(item.latitude - city.latitude, (item.longitude - city.longitude) * .8);
    return distance(a) - distance(b);
  }).slice(0, 5);

  return <>
    <JsonLd data={breadcrumbs([{ name: "Service Areas", path: "/service-areas/" }, { name: city.name, path: cityPath(city) }])} />
    <PageHero reviews className="city-hero" label={city.county} title={`Heating & cooling in ${city.name}, CA`} description={city.introduction} items={[{ title: "Service Areas", href: "/service-areas/" }, { title: city.name }]}>
      <EstimateLink /><PhoneLink />
    </PageHero>
    <section className="section"><div className="container-page"><SectionHeading title={`Plan your ${city.name} project`}>{city.planning}</SectionHeading>
      <ServiceCards items={city.related.map(getService)} />
      {city.major && !city.related.includes("heat-pump") && <p className="section-intro">
        Comparing AC repair with replacing both heating and cooling? See our <Link className="text-link" href={getService("heat-pump").path}>Heat Pump Installation</Link> service.
      </p>}
      {city.major && <p className="section-intro">
        Cozy House handles the permitting process and coordinates required inspections for qualifying HVAC and electrical installations.
      </p>}
      {city.slug === "san-jose" && <p className="section-intro">
        Planning an outdoor heat pump? Check the <SiteLink className="text-link" href="https://www.sanjoseca.gov/businesses/development-services-permit-center/start-your-project/single-family-duplex-properties/air-conditioning-heating-fireplaces">City of San José’s permit and placement guidance</SiteLink> before choosing a location.
      </p>}
      <Link className="text-link mt-5" href="/services/">See all services</Link>
    </div></section>
    <CityProjects city={city} />
    <ServiceAreaSection><div className="container-page split">
      <div>
        <SectionHeading title="Check local incentives">{program ? `If your electricity bill lists ${program.name}, ${rebateGuide?.nextStep ?? "check its current programs before choosing equipment."}` : "Check your electricity bill for the provider at your service address before researching upgrade incentives."}</SectionHeading>
        {rebateNote && <p className="section-intro">{rebateNote}</p>}
        {city.major ? <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">{incentiveActions}</div> : incentiveActions}
      </div>
      {otherCities.length > 0 && <div><h2 className="mb-4">Nearby communities</h2><AreaLinks items={otherCities} /></div>}
    </div></ServiceAreaSection>
    <ContactBand title={`Start your project in ${city.name}.`} />
  </>;
}
