import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { AirVent, ArrowRight, Cable, Fan, Flame, Gauge, Heater, Snowflake, ThermometerSnowflake, Wind, Wrench } from "lucide-react";
import { services } from "@/content/services";
import type { Service, ServiceIcon, ServiceOffering } from "@/content/types";
import { PhotoFrame } from "./ui";

const icons = {
  "heat-pump": Fan,
  "mini-split": AirVent,
  furnace: Flame,
  "furnace-repair": Wrench,
  ac: Snowflake,
  "ac-repair": ThermometerSnowflake,
  ductwork: Cable,
  "water-heater": Heater,
  panel: Gauge,
  "indoor-air-quality": Wind,
};

export function ServiceSymbol({ id, size = 23 }: { id: ServiceIcon; size?: number }) {
  const Icon = icons[id];
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}

/** Equipment image for each service card (WebP, 355 × 444, white background blended into the card). */
const serviceImages: Record<ServiceIcon, { file: string; alt: string }> = {
  "heat-pump": { file: "heat-pump-installation.webp", alt: "Outdoor heat pump unit" },
  "mini-split": { file: "ductless-mini-split-installation.webp", alt: "Wall-mounted ductless mini split indoor unit" },
  furnace: { file: "furnace-installation.webp", alt: "Residential furnace" },
  "furnace-repair": { file: "furnace-repair.webp", alt: "Furnace with a multimeter and repair tools" },
  ac: { file: "ac-installation.webp", alt: "Central air conditioner condenser" },
  "ac-repair": { file: "ac-repair.webp", alt: "Air conditioner condenser with refrigerant gauges" },
  ductwork: { file: "ductwork.webp", alt: "Supply register connected to flexible ductwork" },
  "water-heater": { file: "heat-pump-water-heater.webp", alt: "Heat pump water heater" },
  panel: { file: "electrical-panel-upgrade.webp", alt: "Residential electrical panel with breakers" },
  "indoor-air-quality": { file: "indoor-air-quality.webp", alt: "Whole-home air filter cabinet" },
};

/** Arrow shown on the right of every service card. */
export function ServiceCardArrow() {
  return <ArrowRight className="service-card-arrow" size={18} strokeWidth={2} aria-hidden="true" />;
}

/**
 * One card for every service link on the site. The whole card is the link; hover, focus and motion
 * live in the shared `.service-card` styles in globals.css, so any new service card gets them automatically.
 * Pass `media` for cards that lead with a photo (the arrow then sits on a small white chip).
 */
export function ServiceCard({ href, title, description, media, thumb, titleId }: { href: string; title: string; description?: ReactNode; media?: ReactNode; thumb?: { src: string }; titleId?: string }) {
  const descriptionId = titleId && description ? `${titleId}-description` : undefined;
  const className = media ? "service-card service-card--media" : thumb ? "service-card service-card--thumb" : "service-card";
  // Named by the visible title and description together, so the accessible name matches what's on the card.
  return <Link href={href} className={className} aria-labelledby={titleId && (descriptionId ? `${titleId} ${descriptionId}` : titleId)}>
    {media && <div className="service-card-media">{media}</div>}
    {/* Decorative: the card title already names the service, and the link's name must match its visible text. */}
    {thumb && <div className="service-card-thumb"><Image src={thumb.src} alt="" width={355} height={444} sizes="88px" loading="lazy" /></div>}
    <div className="service-card-body"><h3 id={titleId}>{title}</h3>{description && <p id={descriptionId}>{description}</p>}</div>
    <ServiceCardArrow />
  </Link>;
}

// Service links with their equipment image. `idPrefix` keeps ids unique if a page ever shows two lists.
export function ServiceCards({ items = services, idPrefix = "service" }: { items?: Service[]; idPrefix?: string }) {
  return <ul className="services-grid">{items.map(service => <li key={service.id}>
    <ServiceCard href={service.path} title={service.name} description={service.summary} titleId={`${idPrefix}-${service.id}`}
      thumb={{ src: `/images/services/${serviceImages[service.id].file}` }} />
  </li>)}</ul>;
}

export function ServiceOfferingCards({ items, href, label }: { items: ServiceOffering[]; href: string; label: string }) {
  return <div className="grid gap-3 min-[768px]:grid-cols-2 min-[768px]:gap-4">{items.map(item => <article key={item.id} id={item.id} tabIndex={-1} className={item.photo ? "service-card service-card--media service-card--rich" : "service-card service-card--rich"}>
    {item.photo && <PhotoFrame photo={item.photo} className="service-card-media aspect-video w-full" layoutSizes="(max-width: 767px) 94vw, 46vw" />}
    <h3>{item.title}</h3>
    {item.subtitle && <p className="mt-1 font-medium">{item.subtitle}</p>}
    <p className="mt-2 text-[var(--muted)]">{item.description}</p>
    <ul className="mb-4 mt-3 list-disc space-y-1 pl-5">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
    <SiteLink href={href} className="text-link mt-auto after:absolute after:inset-0 after:content-['']">{label}<span className="sr-only"> for {item.title}</span></SiteLink>
    <ServiceCardArrow />
  </article>)}</div>;
}
