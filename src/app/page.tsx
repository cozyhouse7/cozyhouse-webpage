import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { brandLogo, business, routes, coverageAreaServed, hours } from "@/content/site";
import { cities } from "@/content/cities";
import { inquiryServices } from "@/content/services";
import { approachPhoto, companyReasons, crewPhoto, installationProcess, technicianPhoto } from "@/content/home";
import { metadata as pageMetadata } from "@/lib/seo";
import { DetailsGrid, EstimateLink, JsonLd, PhoneLink, PhotoFrame, Process, SectionHeading } from "@/components/ui";
import { ServiceCards } from "@/components/service-cards";
import { CustomerReviews, ProjectGallery } from "@/components/projects";
import { ReviewRatings } from "@/components/review-ratings";
import { ContactForm } from "@/components/contact-form";
import { ContactSection } from "@/components/contact-section";
import { AreaLinks, BayAreaLink, ServiceAreaSection } from "@/components/area-links";
import { MitsubishiLogos } from "@/components/mitsubishi-logos";

const homeTitle = "HVAC & Electrical Contractor in San Jose, CA";
// The layout's "%s | Cozy House" template doesn't apply to the root page, so the brand is added here.
export const metadata = {
  ...pageMetadata(homeTitle, "Based in San Jose, serving the Bay Area. Cozy House installs and repairs heat pumps, mini splits, furnaces and AC, and upgrades electrical panels in Santa Clara and San Mateo counties.", "/"),
  title: { absolute: `${homeTitle} | Cozy House` },
};

const reasons = [companyReasons.clear, companyReasons.equipment, companyReasons.licensed, companyReasons.permits, companyReasons.warranty];

export default function Home() {
  return <div className="home-page">
    <JsonLd data={{
      "@context": "https://schema.org", "@type": "HVACBusiness", "@id": `${business.origin}/#business`,
      name: business.name, legalName: business.legalName, url: business.origin, telephone: business.telephone,
      email: business.email, image: `${business.origin}${crewPhoto.src}`, logo: `${business.origin}${brandLogo.src}`,
      address: { "@type": "PostalAddress", streetAddress: business.address, addressLocality: business.locality, addressRegion: business.region, postalCode: business.postalCode, addressCountry: "US" },
      areaServed: coverageAreaServed,
      openingHoursSpecification: [hours.schema],
      sameAs: [business.map, ...business.socials.map(item => item.href)],
      hasMap: business.map,
    }} />
    {/* 1. What we do + the primary action (first mobile screen). */}
    {/* One full-screen photo with the heading and actions over a dark shade, so the text keeps its contrast. */}
    <section className="home-hero" aria-labelledby="home-hero-title">
      <PhotoFrame photo={technicianPhoto} className="hero-photo" priority layoutSizes="100vw" />
      <div className="container-page hero-inner"><div className="hero-copy">
        <h1 id="home-hero-title">Heating, Cooling &amp; Electrical Services in San Jose, CA</h1>
        <p className="hero-description">Based in San Jose, serving the Bay Area. Cozy House provides heating, cooling, heat pump, mini split and electrical services throughout Santa Clara and San Mateo counties and in San Francisco.</p>
        <div className="action-row">
          <EstimateLink href={business.booking}>Book Online</EstimateLink>
          <PhoneLink label={`Call ${business.phone}`} />
        </div>
        <ReviewRatings />
      </div></div>
    </section>
    <div className="container-page">
      <ul className="hero-facts" aria-label="About Cozy House">
        <li><SiteLink href={business.licenseUrl}><strong>Licensed & insured</strong><span>CSLB #{business.license}</span></SiteLink></li>
        <li><span><strong>Residential HVAC specialists</strong>Based in San Jose, CA</span></li>
        <li><Link href="/financing-rebates/"><strong>Rebate & financing guidance</strong><span>Check programs by ZIP</span></Link></li>
      </ul>
    </div>
    {/* 2. Find a service. */}
    <section className="section section-feature home-services" id="services"><div className="container-page">
      <div className="heading-row"><SectionHeading title="Our Services">Find the right repair, replacement, or upgrade for your home.</SectionHeading><Link className="button button-outline" href="/services/">All services</Link></div>
      <ServiceCards />
    </div></section>
    {/* 3. Do you serve my city? Answered right after the service list. */}
    <ServiceAreaSection className="service-area-home"><div className="container-page split">
      <div><SectionHeading title="Local to the South Bay and Peninsula.">Based in San Jose and serving communities across Santa Clara and San Mateo counties, plus San Francisco.</SectionHeading><BayAreaLink /><Link className="button button-outline area-all" href="/service-areas/">See all service areas</Link></div>
      <AreaLinks items={cities.filter(city => city.major)} />
    </div></ServiceAreaSection>
    {/* 4. Proof for visitors comparing providers: reviews, then company reasons and the partner credential. */}
    <CustomerReviews />
    <section className="section section-feature about-section"><div className="container-page split">
      <PhotoFrame photo={crewPhoto} className="about-photo" layoutSizes="(min-width: 1024px) 46vw, 100vw" />
      <div className="about-copy">
        <SectionHeading title="Why Choose Cozy House?">Cozy House is a San Jose team that helps homeowners make practical decisions about heating, cooling and electrification. We start with the rooms you use and the equipment you already have.</SectionHeading>
        <DetailsGrid items={reasons} className="benefit-grid" />
        <Link className="text-link" href="/about-us/">About Cozy House</Link>
      </div>
    </div></section>
    <section className="home-partners compact-section" aria-labelledby="partner-heading"><div className="container-page partner-band">
      <h2 id="partner-heading"><Link href={routes.mitsubishiDiamondContractor}>Mitsubishi Electric Diamond Contractor</Link></h2>
      <MitsubishiLogos />
    </div></section>
    <section className="section section-feature home-projects"><div className="container-page">
      <div className="heading-row"><SectionHeading title="Recent Projects" /><Link className="button button-outline" href="/projects/">View projects</Link></div>
      <ProjectGallery limit={3} />
    </div></section>
    {/* 5. What working with us looks like, beside the consultation photo it describes. */}
    <section className="section section-tint home-process"><div className="container-page split process-split">
      <PhotoFrame photo={approachPhoto} className="process-photo" layoutSizes="(min-width: 1024px) 46vw, 100vw" />
      <div><SectionHeading title="From first visit to final walkthrough" /><Process items={installationProcess} className="process-list--stacked" /></div>
    </div></section>
    <section className="section rebate-home"><div className="container-page rebate-panel">
      <div><h2>See what may help pay for your upgrade.</h2><p>Look up regional programs for heat pumps, water heaters and qualifying electrical work before you buy.</p></div>
      <Link href="/financing-rebates/#zip-lookup" className="button button-outline">Check your ZIP code</Link>
    </div></section>
    {/* 6. Get in touch. */}
    <ContactSection><ContactForm source="home" services={inquiryServices} /></ContactSection>
  </div>;
}
