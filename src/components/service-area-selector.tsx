"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, MapPin, X } from "lucide-react";
import { routes } from "@/content/site";

type CityOption = { name: string; slug: string; href: string };

export function ServiceAreaSelector({ cities }: { cities: CityOption[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  const field = useId();
  const [draft, setDraft] = useState("");

  function open() {
    const currentPath = pathname.replace(/\/?$/, "/");
    setDraft(cities.find(city => city.href === currentPath)?.slug ?? "");
    dialog.current?.showModal();
  }

  function goToCity(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = cities.find(city => city.slug === draft);
    dialog.current?.close();
    router.push(selected?.href ?? routes.serviceAreas);
  }

  return <>
    <button className="location-trigger" type="button" onClick={open} aria-haspopup="dialog" aria-label="Choose a Bay Area service city">
      <MapPin aria-hidden="true" size={16} /><span>Bay Area</span><ChevronDown aria-hidden="true" size={13} />
    </button>
    <dialog ref={dialog} className="location-dialog" aria-labelledby={title}>
      <form onSubmit={goToCity}>
        <div className="dialog-heading"><h2 id={title}>Choose your service city</h2><button type="button" className="icon-button" aria-label="Close location selector" onClick={() => dialog.current?.close()}><X size={22} /></button></div>
        <p>Choose a city to see local services.</p>
        <label htmlFor={field}>Service city</label>
        <select autoFocus id={field} value={draft} onChange={event => setDraft(event.target.value)}>
          <option value="">All service areas</option>
          {cities.map(city => <option key={city.slug} value={city.slug}>{city.name}</option>)}
        </select>
        <button type="submit" className="button button-primary">View service area</button>
      </form>
    </dialog>
  </>;
}
