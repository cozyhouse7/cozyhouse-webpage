import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import { MitsubishiLogos } from "@/components/mitsubishi-logos";
import { ProjectGallery } from "@/components/projects";
import { ServiceCard } from "@/components/service-cards";
import { ContactBand, DetailsGrid, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { getService } from "@/content/services";
import { business, routes } from "@/content/site";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

const path = routes.mitsubishiDiamondContractor;
const title = "Mitsubishi Electric Diamond Contractor";
const trail = [{ title: "About Us", href: "/about-us/" }, { title: "Mitsubishi Diamond Contractor" }];

export const metadata = pageMetadata(
  "Mitsubishi Diamond Contractor in San Jose",
  "Cozy House is a Mitsubishi Electric Diamond Contractor serving San Jose, Santa Clara County, and San Mateo County. Explore Mitsubishi heat pump installation options.",
  path,
);

const benefits = [
  { title: "Specialized Training", description: "Access to Mitsubishi Electric product training and installation resources." },
  { title: "Equipment Selection", description: "Guidance in selecting Mitsubishi Electric heating and cooling equipment for your home's needs." },
  { title: "Professional Installation", description: "Installation performed with attention to manufacturer requirements and applicable building codes." },
  { title: "Manufacturer Warranty Options", description: "Qualifying Mitsubishi Electric systems may be eligible for extended manufacturer warranty coverage when applicable program requirements are met." },
];

const systems = [
  {
    id: "msz-fx",
    title: "Ductless Mini Split Heat Pumps",
    service: getService("mini-split"),
    image: "/images/mitsubishi/mitsubishi-electric-msz-fx-wall-mounted-mini-split.webp",
    alt: "Mitsubishi Electric MSZ-FX wall-mounted indoor mini-split unit",
  },
  {
    id: "svz",
    title: "Ducted Heat Pump Systems",
    service: getService("heat-pump"),
    image: "/images/mitsubishi/mitsubishi-electric-svz-ducted-air-handler.webp",
    alt: "Mitsubishi Electric SVZ ducted indoor air handler",
  },
  {
    id: "mxz",
    title: "Multi-Zone Heating and Cooling Systems",
    service: getService("mini-split"),
    image: "/images/mitsubishi/mitsubishi-electric-mxz-multi-zone-outdoor-heat-pump.webp",
    alt: "Mitsubishi Electric MXZ multi-zone outdoor heat pump unit",
  },
];

export default function MitsubishiDiamondContractorPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "About Us", path: "/about-us/" }, { name: title, path }])} />
    <PageHero label="COZY HOUSE" title={title}
      description="Cozy House is a Mitsubishi Electric Diamond Contractor serving homeowners throughout Santa Clara and San Mateo counties."
      items={trail} />

    <section className="section"><div className="container-page">
      <SectionHeading title="What Is a Mitsubishi Diamond Contractor?">
        Mitsubishi Electric Diamond Contractors are HVAC professionals who participate in Mitsubishi Electric&apos;s contractor program and receive specialized product training.
      </SectionHeading>
      <p className="section-intro">As a Diamond Contractor, Cozy House helps homeowners select and install Mitsubishi Electric heating and cooling systems suited to their homes.</p>
      <MitsubishiLogos className="mt-8" />
    </div></section>

    <section className="section section-tint service-advantages"><div className="container-page">
      <SectionHeading title="Why Choose a Mitsubishi Diamond Contractor?" />
      <DetailsGrid items={benefits} />
    </div></section>

    <section className="section"><div className="container-page">
      <SectionHeading title="Mitsubishi Electric Systems We Install" />
      <ul className="product-grid">
        {systems.map(({ id, title, service, image, alt }) => <li key={id}>
          <ServiceCard href={service.path} title={title} titleId={`system-${id}`} media={<div className="product-photo">
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(max-width: 650px) 100vw, (max-width: 849px) 50vw, (max-width: 1240px) 33vw, 400px"
              className="object-contain p-2"
            />
          </div>} />
        </li>)}
      </ul>
    </div></section>

    <section className="section section-tint"><div className="container-page">
      <SectionHeading title="Warranty Coverage – Up to 12 Years">
        Eligible Mitsubishi Electric systems may qualify for up to 12 years of manufacturer parts warranty coverage, subject to equipment eligibility, registration, and current manufacturer requirements.
      </SectionHeading>
      <p className="section-intro">Cozy House also offers extended labor warranty options on qualifying installations. Manufacturer parts warranties and labor warranties are separate, and coverage terms may vary.</p>
      <SiteLink className="text-link mt-4" href="https://www.mitsubishicomfort.com/register-your-product">Mitsubishi Electric warranty and registration information</SiteLink>
    </div></section>

    <section className="section" aria-labelledby="mitsubishi-installations-heading"><div className="container-page">
      <div className="heading-row">
        <SectionHeading id="mitsubishi-installations-heading" title="Our Mitsubishi Electric Installations">
          Explore real Mitsubishi Electric heating and cooling systems professionally installed by Cozy House throughout the Bay Area.
        </SectionHeading>
      </div>
      <ProjectGallery brand="mitsubishi" limit={6} />
    </div></section>

    <ContactBand
      title="Considering a Mitsubishi Electric Heat Pump?"
      description="Contact Cozy House to discuss Mitsubishi Electric heating and cooling options for your home."
      href={business.booking}
      estimateLabel="Book for a Free Estimate"
    />
  </>;
}
