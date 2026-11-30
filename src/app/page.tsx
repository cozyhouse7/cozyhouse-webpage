import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { brandLogo, business, routes } from "@/content/site";
import { cities } from "@/content/cities";
import { inquiryServices } from "@/content/services";
import { approachPhoto, crewPhoto, installationProcess, technicianPhoto } from "@/content/home";
import { metadata as pageMetadata } from "@/lib/seo";
import { EstimateLink, JsonLd, PhoneLink, PhotoFrame, Process, SectionHeading } from "@/components/ui";
import { ServiceCards } from "@/components/service-cards";
import { ProjectCards, Reviews } from "@/components/projects";
import { ReviewsTrustBar } from "@/components/reviews-trust-bar";
import { ContactForm } from "@/components/contact-form";
import { ContactSection } from "@/components/contact-section";
import { AreaLinks, BayAreaLink, ServiceAreaSection } from "@/components/area-links";
import { MitsubishiLogos } from "@/components/mitsubishi-logos";

export const metadata = pageMetadata("HVAC & Heat Pump Installation in San Jose, CA", "Cozy House provides HVAC installation, heat pumps, mini splits and electrical panel upgrades in Santa Clara and San Mateo counties.", "/");

const reasons = [
  { title: "Clear Communication", description: "Transparent estimates and updates throughout your project." },
  { title: "Equipment That Fits Your Home", description: "We evaluate your home's heating, cooling, and electrical needs before recommending equipment." },
  { title: "Licensed & Insured", description: `California CSLB #${business.license}` },
  { title: "Permits & Inspections", description: "We coordinate permits and inspections for applicable installation projects." },
  { title: "Extended Labor Warranty", description: "Extended labor warranty options available on qualifying HVAC installations. Terms and conditions apply." },
];

export default function Home() {
  return <div className="home-page">
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "HVACBusiness", "@id": `${business.origin}/#business`,
      name: business.name, legalName: business.legalName, url: business.origin, telephone: business.telephone,
      email: business.email, image: `${business.origin}${crewPhoto.src}`, logo: `${business.origin}${brandLogo.src}`,
      address: { "@type": "PostalAddress", streetAddress: business.address, addressLocality: business.locality, addressRegion: business.region, postalCode: business.postalCode, addressCountry: "US" },
      areaServed: [...new Set(cities.map(city => city.county))].map(name => ({ "@type": "AdministrativeArea", name })),
      sameAs: [business.map, ...business.socials.map(item => item.href)],
      hasMap: business.map,
    }} />
    <section className="home-hero" aria-labelledby="home-hero-title">
      <PhotoFrame photo={technicianPhoto} className="hero-photo" priority layoutSizes="100vw" />
      <div className="hero-inner"><div className="hero-copy">
        <h1 id="home-hero-title">Heating, Cooling &amp; Electrical Services in San Jose</h1>
        <p className="hero-description">Cozy House provides professional heating, cooling, heat pump, mini split, and electrical services throughout Santa Clara County and San Mateo County.</p>
        <div className="action-row">
          <EstimateLink href={business.booking}>Book Online</EstimateLink>
          <PhoneLink label={`Call ${business.phone}`} />
        </div>
        <ReviewsTrustBar />
      </div></div>
    </section>
    <div className="container-page">
      <ul className="hero-facts" aria-label="About Cozy House">
        <li><SiteLink href={business.licenseUrl}><strong>Licensed & insured</strong><span>CSLB #{business.license}</span></SiteLink></li>
        <li><strong>Residential HVAC specialists</strong>Based in San Jose, CA</li>
        <li><Link href="/financing-rebates/"><strong>Rebate & financing guidance</strong><span>Check programs by ZIP</span></Link></li>
      </ul>
    </div>
    <section className="section section-feature section-band home-services" id="services"><div className="container-page">
      <div className="heading-row"><SectionHeading title="Our Services">Find the right repair, replacement, or upgrade for your home.</SectionHeading><Link className="button button-outline" href="/services/">All services</Link></div>
      <ServiceCards />
    </div></section>
    <section className="section about-section"><div className="container-page split">
      <PhotoFrame photo={approachPhoto} className="about-photo" />
      <div className="about-copy"><h2>Why Choose Cozy House?</h2><p>Cozy House is a San Jose team that helps homeowners make practical decisions about heating, cooling and electrification. We start with the rooms you use and the equipment you already have.</p>
        <ul className="reasons-list">
          {reasons.map(({ title, description }) => <li key={title}><strong>{title}</strong><p>{description}</p></li>)}
        </ul><Link className="text-link" href="/about-us/">About Cozy House</Link>
      </div>
    </div></section>
    <section className="home-partners compact-section" aria-labelledby="partner-heading"><div className="container-page partner-band">
      <h2 id="partner-heading"><Link href={routes.mitsubishiDiamondContractor}>Mitsubishi Electric Diamond Contractor</Link></h2>
      <MitsubishiLogos />
    </div></section>
    <section className="section"><div className="container-page"><SectionHeading title="From first visit to final walkthrough" /><Process items={installationProcess} /></div></section>
    <section className="rebate-home"><div className="container-page rebate-panel">
      <div><h2>See what may help pay for your upgrade.</h2><p>Look up regional programs for heat pumps, water heaters and qualifying electrical work before you buy.</p></div>
      <Link href="/financing-rebates/#zip-lookup" className="button button-primary">Check your ZIP code</Link>
    </div></section>
    <section className="section section-feature home-projects"><div className="container-page">
      <div className="heading-row"><SectionHeading title="Recent Projects" /><Link className="button button-outline" href="/projects/">View projects</Link></div>
      <ProjectCards fullCardLink />
    </div></section>
    <Reviews detailed className="section-feature section-band" />
    <ServiceAreaSection className="service-area-home"><div className="container-page split">
      <div><SectionHeading title="Local to the South Bay and Peninsula.">Based in San Jose and serving communities across Santa Clara and San Mateo counties.</SectionHeading><BayAreaLink /><Link className="button button-outline area-all" href="/service-areas/">See all service areas</Link></div>
      <AreaLinks items={cities.filter(city => city.major)} />
    </div></ServiceAreaSection>
    <ContactSection><ContactForm source="home" services={inquiryServices} /></ContactSection>
  </div>;
}
