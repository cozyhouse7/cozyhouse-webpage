import { SiteLink } from "@/components/site-link";
import type { Metadata } from "next";
import Link from "next/link";
import { ClipboardCheck, MapPin, MessagesSquare, ShieldCheck, Zap } from "lucide-react";
import { BayAreaLink } from "@/components/area-links";
import { ContactBand, JsonLd, PageHero, PhotoFrame, Process, SectionHeading } from "@/components/ui";
import { approachPhoto, crewPhoto } from "@/content/home";
import { getService } from "@/content/services";
import { business, routes } from "@/content/site";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";
import styles from "./about.module.css";

const path = "/about-us/";
const seoTitle = "About Cozy House | HVAC & Electrical Contractor in San Jose, CA";
const seoDescription = "Meet Cozy House, a licensed HVAC and electrical contractor serving San Jose, Santa Clara County, and San Mateo County. Learn about our team and services.";
const aboutMetadata = pageMetadata(seoTitle, seoDescription, path, crewPhoto);

export const metadata: Metadata = {
  ...aboutMetadata,
  title: { absolute: seoTitle },
  openGraph: { ...aboutMetadata.openGraph, title: seoTitle },
};

const steps = [
  { title: "Tell Us What You Need", description: "Tell us about your project, existing equipment, and what you'd like to improve." },
  { title: "Get a Clear Estimate", description: "We'll evaluate your home, explain your options, and provide a detailed estimate before work begins." },
  { title: "Installation & Inspection", description: "Our team completes the installation and coordinates applicable permits and inspections." },
];

const benefits = [
  { title: "Licensed & Insured", description: `California CSLB #${business.license}`, icon: ShieldCheck },
  { title: "Permits & Inspections", description: "We coordinate permits and inspections for applicable installation projects.", icon: ClipboardCheck },
  { title: "Clear Communication", description: "Transparent estimates and updates throughout your project.", icon: MessagesSquare },
  { title: "Local Bay Area Service", description: "Serving Santa Clara County and San Mateo County.", icon: MapPin },
  { title: "Home Electrification", description: "Plan heat pump, electric water heating, and panel upgrades together.", icon: Zap },
];

const featuredServices = [getService("heat-pump"), getService("ac"), getService("panel")];
const yelpProfile = business.socials.find(profile => profile.label === "Yelp")?.href;
const reviews = [
  { name: "Kenny V.", date: "2025-08-24", dateLabel: "August 24, 2025", excerpt: "They helped me get the model that worked best for me" },
  { name: "Dilip R.", date: "2026-01-04", dateLabel: "January 4, 2026", excerpt: "Tim went through the details of the options" },
];

export default function AboutPage() {
  return <div className={styles.page}>
    <JsonLd data={breadcrumbs([{ name: "About Cozy House", path }])} />
    <PageHero
      label={business.name.toUpperCase()}
      title="Your Local Heating, Cooling & Electrical Experts"
      description="Cozy House is a licensed HVAC and electrical contractor based in San Jose, serving homeowners throughout Santa Clara and San Mateo counties. We specialize in installations, replacements, and home electrification projects."
      items={[{ title: "About Us" }]}
      photo={crewPhoto}
      photoLayoutSizes="(min-width: 1340px) 484px, (min-width: 651px) 37vw, calc(100vw - 2rem)"
    >
      <Link href={routes.license} className="button button-outline">Licensed & Insured</Link>
    </PageHero>

    <section className="section">
      <div className={`container-page split ${styles.approach}`}>
        <PhotoFrame photo={approachPhoto} className="about-photo" />
        <div className="about-copy">
          <p className="eyebrow">OUR APPROACH</p>
          <h2>Start with the house you have.</h2>
          <p>Every home is different. We take the time to understand your needs, evaluate your existing equipment, and recommend solutions that make sense for your home.</p>
          <p>From system selection and installation to permits and final inspections, we help manage the entire process.</p>
        </div>
      </div>
    </section>

    <section className={`section section-tint ${styles.process}`}>
      <div className="container-page">
        <SectionHeading title="What to expect" />
        <Process items={steps} />
      </div>
    </section>

    <section className="section">
      <div className="container-page">
        <SectionHeading title="Why Choose Cozy House?" />
        <div className={`details-grid ${styles.benefits}`}>
          {benefits.map(({ title, description, icon: Icon }) => <article className="detail-card" key={title}>
            <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section section-tint">
      <div className="container-page split">
        <div>
          <SectionHeading title="A Local Team You Can Count On">We&apos;re a San Jose-based team focused on quality installations, clear communication, and helping homeowners make confident decisions about their heating, cooling, and electrical systems.</SectionHeading>
          <BayAreaLink />
        </div>
        <div className={`detail-card ${styles.teamLinks}`}>
          <h3>Explore Our Services</h3>
          <ul>{featuredServices.map(service => <li key={service.id}><Link className="text-link" href={service.path}>{service.name}</Link></li>)}</ul>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container-page">
        <div className="heading-row">
          <SectionHeading title="What Our Customers Say" />
          <SiteLink href={yelpProfile ?? business.review} className="button button-outline">Read Our Reviews</SiteLink>
        </div>
        {yelpProfile && <div className={`projects-grid ${styles.reviewGrid}`}>
          {reviews.map(review => {
            const source = `${yelpProfile}#:~:text=${encodeURIComponent(review.excerpt)}`;
            return <figure className="review-card" key={review.name}>
              <div className="review-top"><span>Yelp</span><time dateTime={review.date}>{review.dateLabel}</time></div>
              <blockquote cite={source}><p>“{review.excerpt}…”</p></blockquote>
              <figcaption>{review.name} · <SiteLink className="text-link" href={source} aria-label={`Read original review by ${review.name} on Yelp`}>Read original review</SiteLink></figcaption>
            </figure>;
          })}
        </div>}
      </div>
    </section>

    <ContactBand href={`${routes.contact}#estimate-form`} />
  </div>;
}
