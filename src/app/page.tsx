import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { BadgeCheck, ClipboardCheck, House, Leaf, MapPin, MessageSquareText, ShieldCheck, Zap } from "lucide-react";
import { brandLogo, business } from "@/content/site";
import { cities } from "@/content/cities";
import { inquiryServices } from "@/content/services";
import { approachPhoto, crewPhoto, installationProcess } from "@/content/home";
import { metadata as pageMetadata } from "@/lib/seo";
import { EstimateLink, JsonLd, PhoneLink, PhotoFrame, Process, SectionHeading } from "@/components/ui";
import { ServiceCards } from "@/components/service-cards";
import { ProjectCards, Reviews } from "@/components/projects";
import { ContactForm } from "@/components/contact-form";
import { ContactSection } from "@/components/contact-section";
import { AreaLinks, BayAreaLink } from "@/components/area-links";
import { MitsubishiLogos } from "@/components/mitsubishi-logos";

export const metadata = pageMetadata("HVAC & Heat Pump Installation in San Jose, CA", "Cozy House provides HVAC installation, heat pumps, mini splits and electrical panel upgrades in Santa Clara and San Mateo counties.", "/");

const reasons = [
  { icon: MessageSquareText, title: "Clear Communication", description: "Transparent estimates and updates throughout your project." },
  { icon: House, title: "Equipment That Fits Your Home", description: "We evaluate your home's heating, cooling, and electrical needs before recommending equipment." },
  { icon: ShieldCheck, title: "Licensed & Insured", description: `California CSLB #${business.license}` },
  { icon: ClipboardCheck, title: "Permits & Inspections", description: "We coordinate permits and inspections for applicable installation projects." },
  { icon: BadgeCheck, title: "Extended Labor Warranty", description: "Extended labor warranty options available on qualifying HVAC installations. Terms and conditions apply." },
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
    <section className="home-hero"><div className="container-page hero-grid">
      <div className="home-hero-copy">
        <p className="eyebrow hero-kicker"><span /> BAY AREA HEATING & COOLING</p>
        <h1>Heating, Cooling &amp; Electrical Services in San Jose</h1>
        <p className="hero-description">Cozy House provides professional heating, cooling, heat pump, mini split, and electrical services throughout Santa Clara County and San Mateo County.</p>
        <div className="action-row"><EstimateLink /><PhoneLink /></div>
      </div>
      <div className="hero-media">
        <PhotoFrame photo={crewPhoto} className="hero-photo" priority layoutSizes="(min-width: 1350px) 660px, (min-width: 850px) 53vw, 94vw" />
        <div className="photo-caption"><MapPin size={15} aria-hidden="true" /> Based in San Jose, CA</div>
      </div>
    </div></section>
    <div className="trust-strip"><ul className="container-page">
      <li><ShieldCheck size={21} aria-hidden="true" /><SiteLink href={business.licenseUrl}>Licensed & insured <span>CSLB #{business.license}</span></SiteLink></li>
      <li><House size={20} aria-hidden="true" /><span>Residential HVAC specialists</span></li>
      <li><Leaf size={20} aria-hidden="true" /><Link href="/financing-rebates/">Rebate & financing guidance</Link></li>
    </ul></div>
    <section className="section" id="services"><div className="container-page">
      <div className="heading-row"><SectionHeading title="Our Services">Find the right repair, replacement, or upgrade for your home.</SectionHeading></div>
      <ServiceCards />
    </div></section>
    <section className="section about-section"><div className="container-page split">
      <PhotoFrame photo={approachPhoto} className="about-photo" />
      <div className="about-copy"><h2>Why Choose Cozy House?</h2><p>Cozy House is a San Jose team that helps homeowners make practical decisions about heating, cooling and electrification. We start with the rooms you use and the equipment you already have.</p>
        <ul className="reasons-list">
          {reasons.map(({ icon: Icon, title, description }) => <li key={title}>
            <Icon size={23} aria-hidden="true" />
            <div><strong>{title}</strong><p>{description}</p></div>
          </li>)}
        </ul><Link className="text-link" href="/about-us/">About Cozy House</Link>
      </div>
    </div></section>
    <section className="home-partners compact-section bg-white text-center" aria-label="We work with"><div className="container-page">
      <div className="flex justify-center"><SectionHeading label="WE WORK WITH" title="Mitsubishi Electric Diamond Contractor" /></div>
      <MitsubishiLogos />
    </div></section>
    <section className="section"><div className="container-page"><SectionHeading label="HOW IT WORKS" title="From first visit to final walkthrough" /><Process items={installationProcess} /></div></section>
    <section className="compact-section rebate-home"><div className="container-page"><div className="rebate-panel">
      <div className="rebate-icon"><Zap size={35} strokeWidth={1.5} aria-hidden="true" /></div>
      <div><p className="eyebrow">REBATES & INCENTIVES</p><h2>See what may help pay for your upgrade.</h2><p>Look up regional programs for heat pumps, water heaters and qualifying electrical work before you buy.</p></div>
      <Link href="/financing-rebates/#zip-lookup" className="button button-primary">Check your ZIP code</Link>
    </div></div></section>
    <section className="section"><div className="container-page">
      <div className="heading-row"><SectionHeading title="Recent Projects" /><Link className="button button-outline" href="/projects/">View projects</Link></div>
      <ProjectCards fullCardLink />
    </div></section>
    <Reviews detailed />
    <section className="section service-area-home"><div className="container-page split">
      <div><SectionHeading label="SERVICE AREAS" title="Local to the South Bay and Peninsula.">Based in San Jose and serving communities across Santa Clara and San Mateo counties.</SectionHeading><BayAreaLink /><Link className="button button-outline area-all" href="/service-areas/">See all service areas</Link></div>
      <AreaLinks items={cities.filter(city => city.major)} />
    </div></section>
    <ContactSection><ContactForm source="home" services={inquiryServices} /></ContactSection>
  </div>;
}
