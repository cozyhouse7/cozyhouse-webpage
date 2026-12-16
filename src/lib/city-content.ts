import { cities, type City } from "@/content/cities";
import { cityLocal, climateNotes, type ClimateKey } from "@/content/city-local";
import { cityRebateNotes, featuredCityRebateGuides } from "@/content/city-guidance";
import { allProjects, type GalleryProject } from "@/content/projects";
import { regionalPrograms } from "@/content/rebates";
import { services } from "@/content/services";
import { business, hours } from "@/content/site";
import type { Detail, FAQ, ServiceIcon } from "@/content/types";

/**
 * Text for the service area pages, built from each city's own records: its related services, local facts
 * (content/city-local.ts), utility provider and completed projects. Every statement is either a verified company
 * fact or a fact about that place, so each page differs in substance, not just in the city name.
 */
const phrases: Record<ServiceIcon, string> = {
  "heat-pump": "heat pump installation",
  "mini-split": "ductless mini split installation",
  furnace: "furnace replacement",
  "furnace-repair": "furnace repair",
  ac: "air conditioner installation",
  "ac-repair": "AC repair",
  ductwork: "ductwork repair and replacement",
  "water-heater": "heat pump water heater installation",
  panel: "electrical panel upgrades",
  "indoor-air-quality": "ventilation and air filtration",
};
const short: Record<ServiceIcon, string> = {
  "heat-pump": "heat pump", "mini-split": "mini split", furnace: "furnace", "furnace-repair": "furnace repair", ac: "AC", "ac-repair": "AC repair",
  ductwork: "ductwork", "water-heater": "heat pump water heater", panel: "electrical panel", "indoor-air-quality": "ventilation",
};
const titles: Record<ServiceIcon, string> = {
  "heat-pump": "Heat Pump Installation", "mini-split": "Mini Split Installation", furnace: "Furnace Replacement", "furnace-repair": "Furnace Repair",
  ac: "AC Installation", "ac-repair": "AC Repair", ductwork: "Ductwork", "water-heater": "Heat Pump Water Heaters", panel: "Panel Upgrades", "indoor-air-quality": "Air Quality",
};
const list = (items: string[]) => items.length < 3 ? items.join(" and ") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const plural = (count: number, word: string) => `${count} ${word}${count === 1 ? "" : "s"}`;

/** Services in the order that matters most for this city (its related services first). */
const orderedServices = (city: City) => [...city.related, ...services.map(service => service.id).filter(id => !city.related.includes(id))];

export const ownProjects = (city: City) => allProjects.filter(item => item.city === city.slug);

/** The nearest other cities' lead projects, so every page has at least three examples, each labeled with its own city. */
export function nearbyProjects(city: City, count: number) {
  if (count <= 0) return [];
  const distance = (slug?: string) => {
    const other = cities.find(item => item.slug === slug);
    return other ? Math.hypot(other.latitude - city.latitude, (other.longitude - city.longitude) * .8) : Infinity;
  };
  return allProjects
    .filter((item, index) => item.city && item.city !== city.slug && allProjects.findIndex(other => other.city === item.city) === index)
    .sort((a, b) => distance(a.city) - distance(b.city))
    .slice(0, count);
}

const cityName = (slug?: string) => cities.find(item => item.slug === slug)?.name ?? "";
const models = (items: GalleryProject[]) => [...new Set(items.filter(item => item.brand === "mitsubishi")
  .map(item => item.scope.match(/Mitsubishi (?:M-Series )?([A-Z]{3}-[A-Z0-9]+)/)?.[1]).filter((model): model is string => Boolean(model)))];

/** How a heat pump fits each climate pattern, named for the city. */
const heatPumpFit: Record<ClimateKey, (name: string) => string> = {
  coast: name => `In ${name}'s cool, foggy climate a heat pump works mostly as a heater, so it is sized for the heating load and also cools on the occasional warm day.`,
  bayside: name => `${name}'s mild weather suits heat pumps well: winters are cool rather than cold, and the same system handles warm afternoons.`,
  midpeninsula: name => `${name} summers are warmer than the bayside cities, so a heat pump adds cooling that many older homes never had while replacing the furnace.`,
  valley: name => `In ${name}, a heat pump handles both the warm, dry summers and the cool winter nights with one electric system.`,
  foothills: name => `In ${name}, a heat pump sized room by room helps with the cool nights and warm afternoons of the foothills.`,
  mountain: name => `At ${name}'s elevation, winters are colder than in the valley, so the heat pump is selected for its cold-weather heating capacity.`,
  south: name => `In ${name}, the heat pump is sized for the hot South County summers, and it also heats on cold winter mornings.`,
};

export function cityContent(city: City) {
  const local = cityLocal[city.slug];
  const own = ownProjects(city);
  const nearby = nearbyProjects(city, 3 - own.length);
  const ordered = orderedServices(city);
  const program = city.provider ? regionalPrograms[city.provider] : null;
  const guide = city.provider ? featuredCityRebateGuides[city.provider] : undefined;
  const place = `${city.name}, California`;
  const area = city.county === "San Francisco County" ? "San Francisco" : city.county;

  const seoTitle = `HVAC & ${titles[city.related[0]]} in ${city.name}, CA`;
  const description = `${capitalize(list(city.related.slice(0, 2).map(id => short[id])))} services in ${city.name}, CA from Cozy House, a licensed HVAC contractor based in San Jose.${own.length ? ` See ${plural(own.length, "local project")}.` : ""} Free estimates.`;
  const summary = `Cozy House provides ${list(ordered.slice(0, 5).map(id => phrases[id]))} in ${place}, and also offers ${list(ordered.slice(5).map(id => phrases[id]))}. The company is based in San Jose and serves homes across ${area}.`;
  const provider = program ? `${city.name} homes are typically served by ${program.name}${city.provider === "cpau" ? "" : " for electricity"}.` : "Check the electricity provider named on your bill: programs depend on it.";

  const facts: Detail[] = [
    { title: "Homes", description: local.homes },
    { title: "Climate", description: climateNotes[local.climate] },
    { title: "Permits", description: `HVAC replacements need a building permit from ${local.permits}.` },
    { title: "Electricity & incentives", description: provider },
  ];

  const mitsubishi = models(own);
  const ownServices = [...new Set(own.map(item => phrases[item.serviceId]))];
  const nearbyCities = [...new Set(nearby.map(item => cityName(item.city)))];
  const why: Detail[] = [
    { title: "Licensed California Contractor", description: `CSLB license #${business.license}. Based in San Jose, working in ${city.name} and across ${area}.` },
    own.length
      ? { title: `Work Completed in ${city.name}`, description: `${capitalize(plural(own.length, "completed project"))} in ${city.name} ${own.length === 1 ? "is" : "are"} shown on this page: ${list(ownServices)}.` }
      : { title: `Projects Near ${city.name}`, description: `Photos of completed work in nearby ${list(nearbyCities)} are on this page, each labeled with the city where the work was done.` },
    { title: "Permits & Inspections", description: `We apply for the permit with ${local.permits} and coordinate the required inspections for qualifying installations.` },
    city.provider === "sjce"
      ? { title: "EcoHome Network Contractor", description: "Listed in San José Clean Energy’s EcoHome Network directory for heat pump HVAC and heat pump water heaters." }
      : { title: "Local Incentives", description: program ? `Ask about current ${program.name} programs when you request your estimate.` : "Look up your ZIP code on our Rebates & Incentives page to see programs for your address." },
    mitsubishi.length
      ? { title: "Mitsubishi Electric Diamond Contractor", description: `Our ${city.name} installations include Mitsubishi ${list(mitsubishi)} equipment.` }
      : { title: "Mitsubishi Electric Diamond Contractor", description: "We install Mitsubishi Electric heat pumps and mini splits, along with Gree, Bryant and Rheem equipment." },
    { title: "Free Installation Estimates", description: `Book online or call ${business.phone}. Hours: ${hours.label}.` },
  ];

  const incentives = program
    ? `${provider}${cityRebateNotes[city.slug] ? ` ${cityRebateNotes[city.slug]}` : ""} Programs change, so ${guide?.nextStep ?? "check its current programs before choosing equipment."} You can also enter your ZIP code on our Rebates & Incentives page.`
    : `Check the electricity provider named on the bill for your ${city.name} address, then enter your ZIP code on our Rebates & Incentives page to see current programs.`;
  const faqs: FAQ[] = [
    { question: `Does Cozy House provide HVAC installation in ${city.name}?`, answer: `Yes. ${summary}${own.length ? ` This page shows ${plural(own.length, "completed project")} in ${city.name}.` : ""}` },
    { question: `Do I need a permit to replace a furnace, AC or heat pump in ${city.name}?`, answer: `Yes. California’s energy code treats replacing heating and cooling equipment as an alteration that needs a building permit, issued for ${city.name} addresses by ${local.permits}. Many ducted systems also need duct leakage testing verified by a HERS rater. Cozy House applies for the permit and coordinates the required inspections for qualifying installations.` },
    { question: `Are heat pump rebates available in ${city.name}?`, answer: `They may be. ${incentives}` },
    { question: `Can I replace my gas furnace with a heat pump in ${city.name}?`, answer: `Yes. ${heatPumpFit[local.climate](city.name)} A ducted heat pump replaces both the furnace and the central air conditioner, and ductless heat pumps suit homes or rooms without ducts.` },
    local.question,
    mitsubishi.length
      ? { question: `Does Cozy House install Mitsubishi heat pumps in ${city.name}?`, answer: `Yes. Cozy House is a Mitsubishi Electric Diamond Contractor, and this page shows Mitsubishi equipment we installed in ${city.name}, including the ${list(mitsubishi)}.` }
      : own.length
        ? { question: `What HVAC work has Cozy House completed in ${city.name}?`, answer: `This page shows ${plural(own.length, "completed project")} in ${city.name}: ${list(own.map(item => item.title))}. Each photo opens full size.` }
        : { question: `Has Cozy House worked near ${city.name}?`, answer: `Yes. The ${city.name} page shows Cozy House projects completed in nearby ${list(nearbyCities)}, each labeled with the city where the work was done.` },
    { question: `How do I get a free HVAC estimate in ${city.name}?`, answer: `Book a free installation estimate online or call ${business.phone} (${hours.label}). At your ${city.name} home we look at the existing equipment, ducts and electrical panel, then explain the options in writing. For a repair, call or use the contact form to schedule a diagnostic visit.` },
  ];

  return { seoTitle, description, summary, facts, why, faqs, own, nearby, nearbyCities };
}
