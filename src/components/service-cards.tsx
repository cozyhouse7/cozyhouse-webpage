import { SiteLink } from "@/components/site-link";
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

/** Arrow shown in the top-right corner of every service card. */
export function ServiceCardArrow() {
  return <ArrowRight className="service-card-arrow" size={18} strokeWidth={2} aria-hidden="true" />;
}

/**
 * One card for every service link on the site. The whole card is the link; hover, focus and motion
 * live in the shared `.service-card` styles in globals.css, so any new service card gets them automatically.
 * Pass `media` for cards that lead with a photo (the arrow then sits on a small white chip).
 */
export function ServiceCard({ href, title, description, media, titleId }: { href: string; title: string; description?: ReactNode; media?: ReactNode; titleId?: string }) {
  return <Link href={href} className={media ? "service-card service-card--media" : "service-card"} aria-labelledby={titleId}>
    {media && <div className="service-card-media">{media}</div>}
    <div className="service-card-body"><h3 id={titleId}>{title}</h3>{description && <p>{description}</p>}</div>
    <ServiceCardArrow />
  </Link>;
}

export function ServiceCards({ items = services }: { items?: Service[] }) {
  return <ul className="services-grid">{items.map(service => <li key={service.id}>
    <ServiceCard href={service.path} title={service.name} description={service.summary} />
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
