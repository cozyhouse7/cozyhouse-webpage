import { cities, type ProviderId } from "./cities";
import type { Detail, FAQ } from "./types";

type Program = {
  name: string;
  description: string;
  href: string;
  logo?: { file: string; alt: string; darkBackground?: boolean };
};

type FinancingProgram = Program & {
  category: string;
  action: string;
  note?: string;
};

export const regionalPrograms: Record<ProviderId, Program> = {
  sjce: {
    name: "San José Clean Energy",
    logo: { file: "san-jose-clean-energy.png", alt: "San José Clean Energy logo" },
    description: "Check EcoHome for heat pump HVAC, heat pump water heater and possible electrical add-ons.",
    href: "https://sanjosecleanenergy.org/ecohome-rebate/",
  },
  svce: {
    name: "Silicon Valley Clean Energy",
    logo: { file: "silicon-valley-clean-energy.png", alt: "Silicon Valley Clean Energy logo" },
    description: "Review home electrification rebates, appliance specifications and the pre-installation reservation process.",
    href: "https://www.svcleanenergy.org/home-rebates/",
  },
  svp: {
    name: "Silicon Valley Power",
    logo: { file: "silicon-valley-power.png", alt: "Silicon Valley Power, City of Santa Clara logo" },
    description: "City of Santa Clara customers can check residential HVAC, water heating and smart panel programs.",
    href: "https://www.siliconvalleypower.com/residents/rebates",
  },
  westlight: {
    name: "WestLight Energy",
    logo: { file: "westlight-energy.png", alt: "WestLight Energy logo" },
    description: "Formerly Peninsula Clean Energy. Check appliance rebates, possible panel add-ons and regional financing options.",
    href: "https://www.westlightenergy.org/residential/rebates-offers/",
  },
  cpau: {
    name: "City of Palo Alto Utilities",
    logo: { file: "palo-alto-utilities.png", alt: "City of Palo Alto Utilities logo" },
    description: "The city’s electrification hub explains available program tracks and how to apply.",
    href: "https://www.paloalto.gov/Departments/Utilities/Electrification/Electrify-My-Home",
  },
  cleanpowersf: {
    name: "CleanPowerSF",
    logo: { file: "cleanpowersf.png", alt: "CleanPowerSF 10-year anniversary logo" },
    description: "Check San Francisco’s current offerings for electric home upgrades.",
    href: "https://www.cleanpowersf.org/",
  },
};

export const broaderPrograms: Program[] = [
  {
    name: "BayREN incentive directory",
    logo: { file: "bayren.svg", alt: "Bay Area Regional Energy Network (BayREN) logo" },
    description: "Compare official program links across Bay Area utilities and energy providers.",
    href: "https://www.bayren.org/find-incentives",
  },
  {
    name: "TECH Clean California",
    logo: { file: "tech-clean-california.svg", alt: "TECH Clean California logo", darkBackground: true },
    description: "Check the administrator’s current program notices, reservations and waitlists before relying on a statewide incentive.",
    href: "https://techcleancalifornia.net/incentives/single-family-incentives/",
  },
];

export const financingPrograms: FinancingProgram[] = [
  {
    name: "San José Clean Energy – EcoHome",
    category: "Rebate Program",
    description: "San José homeowners may qualify for incentives when upgrading to eligible electric heating, cooling, or water heating equipment. Check program requirements and application steps before starting your project.",
    action: "Explore EcoHome Rebates",
    href: regionalPrograms.sjce.href,
    logo: { file: "san-jose-clean-energy.png", alt: "San José Clean Energy logo" },
  },
  {
    name: "WestLight Energy",
    category: "Financing & Incentives",
    description: "Explore available home energy financing and incentive options for qualifying energy efficiency and electrification projects. Program availability and eligibility requirements may vary.",
    action: "Explore WestLight Programs",
    href: regionalPrograms.westlight.href,
    logo: { file: "westlight-energy.png", alt: "WestLight Energy logo" },
  },
  {
    name: "GoGreen Home Financing",
    category: "Financing Program",
    description: "Explore financing options for eligible home energy improvements, including qualifying heating, cooling, and electrification projects.",
    note: "Financing is subject to lender approval and program eligibility.",
    action: "Explore GoGreen Financing",
    href: "https://www.gogreenfinancing.com/energy-efficiency-home-loans-california/",
    logo: { file: "gogreen-home-financing.png", alt: "GoGreen Financing logo" },
  },
];

export const rebateCategories: Detail[] = [
  { title: "Heat pump HVAC", description: "Compare the eligible system configurations and document the equipment you plan to replace." },
  { title: "Heat pump water heaters", description: "Check model and tank requirements, replacement fuel type and whether a reservation is required." },
  { title: "Electrical panels", description: "Some electrical upgrades may only qualify when paired with a covered appliance. Confirm which panel, circuit or load-management work the program accepts." },
];

export const applicationSteps: Detail[] = [
  { title: "Start with your utility bill", description: "Find the electric provider and service address, then compare local and regional programs." },
  { title: "Confirm before ordering", description: "Ask the administrator about equipment, installer, permit, reservation and application requirements." },
  { title: "Keep project records", description: "Save the proposal, model numbers, invoices, permits and any approval or reservation notices." },
];

export const rebateFAQs: FAQ[] = [
  { question: "Does a ZIP match mean I qualify?", answer: "A ZIP code can point you toward likely providers. Your utility account, exact address, project scope and administrator’s current rules determine eligibility." },
  { question: "Can I combine rebates?", answer: "Some administrators allow layering. Confirm which programs can be combined and whether you need to apply in a specific order." },
  { question: "Should I apply before installation?", answer: "Check before you commit. Some programs require reservations or approvals before purchase or installation. Others accept applications after the work is complete." },
  { question: "How do I compare financing and rebates?", answer: "A rebate reduces eligible project cost, while financing changes how you pay. Ask about both, including when any rebate would be applied and the financing terms before signing." },
];

/** California ZIP codes start with 90 to 96; statewide programs only apply there. */
export const isCaliforniaZip = (zip: string) => /^9[0-6][0-9]{3}$/.test(zip) && Number(zip) <= 96199;

/**
 * Local utility programs for a ZIP code. `served` says whether the ZIP is on Cozy House's service area list;
 * that is separate from incentive eligibility, which depends on the provider on the customer's bill.
 */
export function lookupZip(zip: string) {
  const matches = cities.filter(city => city.zipCodes.includes(zip));
  const providerIds = [...new Set(matches.flatMap(city => city.provider ? [city.provider] : []))];
  return {
    cities: matches.map(city => city.name),
    programs: providerIds.map(id => regionalPrograms[id]),
    served: matches.length > 0,
    inCalifornia: isCaliforniaZip(zip),
  };
}
