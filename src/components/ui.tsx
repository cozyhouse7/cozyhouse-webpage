import { SiteLink } from "@/components/site-link";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Phone } from "lucide-react";
import { business, routes } from "@/content/site";
import { ReviewRatings } from "./review-ratings";
import type { Detail, FAQ, Photo } from "@/content/types";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function EstimateLink({ href = routes.contact, children = "Get a Free Estimate", className = "" }: { href?: string; children?: ReactNode; className?: string }) {
  return <SiteLink className={`button button-primary ${className}`} href={href}>{children}</SiteLink>;
}

export function PhoneLink({ className = "button button-outline", ariaLabel, label = business.phone }: { className?: string; ariaLabel?: string; label?: ReactNode }) {
  return <a className={className} href={`tel:${business.telephone}`} aria-label={ariaLabel}><Phone size={17} aria-hidden="true" /><span>{label}</span></a>;
}

export function PhotoFrame({ photo, className = "", priority = false, layoutSizes = "(min-width: 1024px) 50vw, 100vw" }: { photo: Photo; className?: string; priority?: boolean; layoutSizes?: string }) {
  return <div className={`photo-frame ${className}`}>
    {photo.sizes ? <picture>
      <source srcSet={photo.sizes.map(size => `${photo.src.replace(/-\d+\.webp$/, `-${size}.webp`)} ${size}w`).join(", ")} sizes={layoutSizes} type="image/webp" />
      <Image src={photo.src} alt={photo.alt} fill unoptimized loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} style={{ objectPosition: photo.position }} />
    </picture> : <Image src={photo.src} alt={photo.alt} fill sizes={layoutSizes} priority={priority} style={{ objectPosition: photo.position }} />}
  </div>;
}

// `label` is kept for existing callers but no longer rendered: the heading carries the section on its own.
export function SectionHeading({ title, children, id }: { label?: string; title: string; children?: ReactNode; id?: string }) {
  return <div className="section-heading"><h2 id={id}>{title}</h2>{children && <p className="section-intro">{children}</p>}</div>;
}

export function Trail({ items }: { items: { title: string; href?: string }[] }) {
  return <nav className="trail" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li>{items.map(item => <li key={item.title}><ChevronRight aria-hidden="true" size={14} />{item.href ? <Link href={item.href}>{item.title}</Link> : <span aria-current="page">{item.title}</span>}</li>)}</ol></nav>;
}

// The breadcrumb already places the page, so `label` is accepted but not rendered.
export function PageHero({ title, description, items, children, photo, photoLayoutSizes, className, reviews = false }: {
  label?: string;
  title: string;
  description: string;
  items: { title: string; href?: string }[];
  children?: ReactNode;
  photo?: Photo;
  photoLayoutSizes?: string;
  className?: string;
  /** Show the Google and Yelp review badges under the buttons. */
  reviews?: boolean;
}) {
  return <section className={className ? `page-hero ${className}` : "page-hero"}><div className="container-page">
    <Trail items={items} />
    <div className={photo ? "page-hero-grid" : "page-hero-copy"}>
      <div><h1>{title}</h1><p className="hero-description">{description}</p>{children && <div className="action-row">{children}</div>}{reviews && <ReviewRatings />}</div>
      {photo && <PhotoFrame photo={photo} className="inner-photo" priority layoutSizes={photoLayoutSizes} />}
    </div>
  </div></section>;
}

export function DetailsGrid({ items, className }: { items: Detail[]; className?: string }) {
  return <div className={className ? `details-grid ${className}` : "details-grid"}>{items.map(item => <article className="detail-card" key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>;
}

export function Process({ items, className }: { items: Detail[]; className?: string }) {
  return <ol className={className ? `process-list ${className}` : "process-list"}>{items.map((item, index) => <li key={item.title}><span className="process-step" aria-hidden="true">Step {index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol>;
}

export function Questions({ items }: { items: FAQ[] }) {
  return <div className="faq-list">{items.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>;
}

export function ContactBand({ title = "Let’s talk about your home.", description, href, estimateLabel, estimateClassName }: {
  title?: string;
  description?: string;
  href?: string;
  estimateLabel?: string;
  estimateClassName?: string;
}) {
  return <section className="compact-section"><div className="container-page"><div className="contact-band"><h2>{title}</h2>{description && <p className="contact-band-copy">{description}</p>}<div className="action-row"><EstimateLink href={href} className={estimateClassName}>{estimateLabel}</EstimateLink><PhoneLink className="button button-light-outline" /></div></div></div></section>;
}
