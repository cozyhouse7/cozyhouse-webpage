import { cities, cityPath, type City } from "@/content/cities";
import { services } from "@/content/services";
import { brandLogo, business, hours } from "@/content/site";
import type { FAQ, Photo } from "@/content/types";

/**
 * Schema.org JSON-LD for the whole site. One business entity (`businessId`) and one website entity, printed on
 * every page by the root layout; pages, services and city pages refer to them by @id instead of repeating them.
 * No prices, ratings or reviews are marked up.
 */
export const businessId = `${business.origin}/#business`;
export const websiteId = `${business.origin}/#website`;
export const absolute = (path: string) => new URL(path, business.origin).href;

/** Incorporated cities and towns are Cities; neighborhoods and unincorporated communities are Places in their county. */
const unincorporated = new Set(["alviso", "monte-vista", "mount-hamilton", "new-almaden", "san-martin", "stanford"]);
export function placeOf(city: City) {
  const name = city.slug === "heating-cooling-services-in-san-francisco" ? "San Francisco, CA" : `${city.name}, CA`;
  return unincorporated.has(city.slug)
    ? { "@type": "Place", name, containedInPlace: city.slug === "alviso" ? { "@type": "City", name: "San Jose, CA" } : { "@type": "AdministrativeArea", name: city.county } }
    : { "@type": "City", name, containedInPlace: { "@type": "AdministrativeArea", name: city.county } };
}

/** All 40 service areas, San Jose first. */
export const servedPlaces = cities.map(placeOf);

const offerCatalog = {
  "@type": "OfferCatalog",
  name: "Residential heating, cooling and electrical services",
  itemListElement: services.map(service => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.name, url: absolute(service.path) } })),
};

export const businessNode = {
  "@type": "HVACBusiness",
  "@id": businessId,
  name: business.name,
  legalName: business.legalName,
  url: `${business.origin}/`,
  logo: { "@type": "ImageObject", url: absolute(brandLogo.src), width: brandLogo.width, height: brandLogo.height },
  image: absolute("/images/crew-1280.webp"),
  description: "Cozy House is a licensed residential HVAC and electrical contractor based in San Jose, California. It installs and replaces heat pumps, ductless mini splits, furnaces, central air conditioners and heat pump water heaters, repairs furnaces and air conditioners, and upgrades electrical panels in Santa Clara and San Mateo counties and San Francisco.",
  telephone: business.telephone,
  email: business.email,
  address: { "@type": "PostalAddress", streetAddress: business.address, addressLocality: business.locality, addressRegion: business.region, postalCode: business.postalCode, addressCountry: "US" },
  areaServed: servedPlaces,
  openingHoursSpecification: [hours.schema],
  hasMap: business.map,
  sameAs: [business.map, ...business.socials.map(item => item.href)],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: `California contractor license #${business.license}`,
    recognizedBy: { "@type": "GovernmentOrganization", name: "Contractors State License Board", url: "https://www.cslb.ca.gov/" },
    url: business.licenseUrl,
  },
  knowsAbout: ["Heat pump installation", "Ductless mini split installation", "Furnace replacement", "Air conditioner installation", "Heat pump water heaters", "Ductwork", "Electrical panel upgrades", "Home electrification"],
  hasOfferCatalog: offerCatalog,
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": websiteId,
  url: `${business.origin}/`,
  name: business.name,
  inLanguage: "en-US",
  publisher: { "@id": businessId },
};

/** A page entity of the given type (WebPage, ContactPage, AboutPage, CollectionPage), part of the website. */
export function webPage(type: string, path: string, name: string, description: string, extra: object = {}) {
  return { "@type": type, "@id": `${absolute(path)}#webpage`, url: absolute(path), name, description, inLanguage: "en-US", isPartOf: { "@id": websiteId }, about: { "@id": businessId }, ...extra };
}

/** FAQPage for questions shown on the page, with the same wording as the visible text. */
export function faqPage(path: string, items: FAQ[]) {
  return {
    "@type": "FAQPage", "@id": `${absolute(path)}#faq`, isPartOf: { "@id": `${absolute(path)}#webpage` },
    mainEntity: items.map(item => ({ "@type": "Question", name: item.question, acceptedAnswer: { "@type": "Answer", text: item.answer } })),
  };
}

/** A project photo as an ImageObject; `place` only for photos taken in that place. */
export function imageObject(photo: Photo, caption: string, place?: object) {
  const large = photo.sizes?.includes(1280) ? photo.src.replace(/-\d+\.webp$/, "-1280.webp") : photo.src;
  return { "@type": "ImageObject", contentUrl: absolute(large), url: absolute(large), caption, description: photo.alt, ...(place ? { contentLocation: place } : {}), creator: { "@id": businessId }, copyrightHolder: { "@id": businessId } };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
export const cityUrl = (city: City) => absolute(cityPath(city));
