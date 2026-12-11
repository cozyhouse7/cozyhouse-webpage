import type { ComponentProps } from "react";
import Link from "next/link";
import { ChevronRight, MapPin } from "lucide-react";
import { cities, cityPath, counties, type City } from "@/content/cities";
import { routes } from "@/content/site";

export function BayAreaLink() {
  return <Link className="selected-area" href={routes.serviceAreas}><MapPin size={17} aria-hidden="true" />Explore Bay Area services</Link>;
}

// Every Service Areas section uses this wrapper: the golden-hour San Jose skyline under a white layer (.area-band).
export function ServiceAreaSection({ className, ...props }: ComponentProps<"section">) {
  return <section {...props} className={className ? `section area-band ${className}` : "section area-band"} />;
}

export function AreaLinks({ items = cities }: { items?: City[] }) {
  return <div className="area-groups">{counties.map(county => {
    const group = items.filter(city => city.county === county).sort((a, b) => a.name.localeCompare(b.name));
    if (!group.length) return null;
    return <div key={county}><h3>{county}</h3><ul className="area-links">{group.map(city => <li key={city.slug}><Link href={cityPath(city)} prefetch={false}>{city.name}<ChevronRight size={15} aria-hidden="true" /></Link></li>)}</ul></div>;
  })}</div>;
}
