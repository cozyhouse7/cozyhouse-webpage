import { SiteLink } from "@/components/site-link";
import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Phone, type LucideIcon } from "lucide-react";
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

/** Every WebP photo in public/images has an AVIF copy (scripts/make-avif.mjs): browsers that support AVIF get it, the rest the WebP. */
const variants = (photo: Photo, format: "avif" | "webp") => photo.sizes
  ? photo.sizes.map(size => `${photo.src.replace(/-\d+\.webp$/, `-${size}.${format}`)} ${size}w`).join(", ")
  : photo.src.replace(/\.webp$/, `.${format}`);

export function PhotoFrame({ photo, className = "", priority = false, layoutSizes = "(min-width: 1024px) 50vw, 100vw" }: { photo: Photo; className?: string; priority?: boolean; layoutSizes?: string }) {
  const webp = photo.src.endsWith(".webp");
  const image = <Image src={photo.src} alt={photo.alt} fill unoptimized loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} sizes={layoutSizes} style={{ objectPosition: photo.position }} />;
  return <div className={`photo-frame ${className}`}>
    {webp ? <picture>
      <source srcSet={variants(photo, "avif")} sizes={photo.sizes ? layoutSizes : undefined} type="image/avif" />
      <source srcSet={variants(photo, "webp")} sizes={photo.sizes ? layoutSizes : undefined} type="image/webp" />
      {image}
    </picture> : image}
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

/** `icon` picks an optional decorative icon for each card (service pages use it for benefits and options). */
export function DetailsGrid({ items, className, icon }: { items: Detail[]; className?: string; icon?: (item: Detail) => LucideIcon }) {
  return <div className={className ? `details-grid ${className}` : "details-grid"}>{items.map(item => {
    const Icon = icon?.(item);
    return <article className="detail-card" key={item.title}>{Icon && <span className="detail-icon"><Icon size={22} aria-hidden="true" /></span>}<h3>{item.title}</h3><p>{item.description}</p></article>;
  })}</div>;
}

export function Process({ items, className, style }: { items: Detail[]; className?: string; style?: CSSProperties }) {
  return <ol className={className ? `process-list ${className}` : "process-list"} style={style}>{items.map((item, index) => <li key={item.title}><span className="process-step" aria-hidden="true">Step {index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></li>)}</ol>;
}

/** Anchor id for one FAQ question, so a link can open its answer directly. */
export const faqId = (question: string) => `faq-${question.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;

/** `anchored` gives each question an id and a copy-link button; the buttons stay hidden until FaqTools (client) runs. */
export function Questions({ items, anchored = false, id }: { items: FAQ[]; anchored?: boolean; id?: string }) {
  return <div className="faq-list" id={id}>{items.map(item => {
    const anchor = anchored ? faqId(item.question) : undefined;
    return <details key={item.question} id={anchor}><summary>{item.question}</summary><p>{item.answer}</p>
      {anchor && <div className="faq-tools" hidden><button type="button" className="faq-copy" data-faq-copy={anchor}>Copy link to this question</button></div>}
    </details>;
  })}</div>;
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
