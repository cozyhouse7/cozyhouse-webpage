import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { AirVent, ArrowLeftRight, Cable, ChevronRight, Fan, Flame, Gauge, Heater, ListFilter, Snowflake, ThermometerSnowflake, Wind, Wrench } from "lucide-react";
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

const offeringIcons = {
  "whole-house-fan": Fan,
  "bathroom-exhaust-fan": AirVent,
  erv: ArrowLeftRight,
  "hvac-filtration": ListFilter,
};

export function ServiceSymbol({ id, size = 23 }: { id: ServiceIcon; size?: number }) {
  const Icon = icons[id];
  return <Icon size={size} strokeWidth={1.75} aria-hidden="true" />;
}

export function ServiceCards({ items = services }: { items?: Service[] }) {
  return <ul className="services-grid">{items.map(service => <li key={service.id}>
    <Link href={service.path} className="service-card">
      <span className="service-icon"><ServiceSymbol id={service.id} /></span>
      <div><h3>{service.name}</h3><p>{service.summary}</p></div>
      <ChevronRight className="service-chevron" size={19} aria-hidden="true" />
    </Link>
  </li>)}</ul>;
}

export function ServiceOfferingCards({ items, href, label }: { items: ServiceOffering[]; href: string; label: string }) {
  return <div className="grid gap-4 min-[651px]:grid-cols-2">{items.map(item => {
    const Icon = offeringIcons[item.id];
    return <article key={item.id} id={item.id} tabIndex={-1} className="detail-card relative flex flex-col items-start hover:border-[var(--accent)] focus-within:border-[var(--accent)]">
      {item.photo && <PhotoFrame photo={item.photo} className="mb-4 aspect-video w-full" layoutSizes="(max-width: 650px) 94vw, 46vw" />}
      <Icon size={25} strokeWidth={1.75} aria-hidden="true" />
      <h3>{item.title}</h3>
      {item.subtitle && <p className="mt-1 font-semibold">{item.subtitle}</p>}
      <p className="mt-2 text-[var(--muted)]">{item.description}</p>
      <ul className="mb-4 mt-3 list-disc space-y-1 pl-5">{item.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      <SiteLink href={href} className="text-link mt-auto after:absolute after:inset-0 after:content-['']">{label}<span className="sr-only"> for {item.title}</span></SiteLink>
    </article>;
  })}</div>;
}
