import { cities, cityPath } from "@/content/cities";
import { services } from "@/content/services";
import { business, coverage, hours, routes } from "@/content/site";

export const dynamic = "force-static";

/** /llms.txt (llmstxt.org): a short plain-text guide for AI tools, built from the same records as the pages. */
export function GET() {
  const link = (name: string, path: string, note?: string) => `- [${name}](${new URL(path, business.origin).href})${note ? `: ${note}` : ""}`;
  const text = [
    `# ${business.name}`,
    "",
    `> ${business.name} (${business.legalName}) is a licensed residential heating, cooling and electrical contractor based in San Jose, California. It serves ${coverage.summary}.`,
    "",
    `- Phone: ${business.phone}`,
    `- Email: ${business.email}`,
    `- Office: ${business.address}, ${business.locality}, ${business.region} ${business.postalCode}`,
    `- Hours: ${hours.label}`,
    `- California contractor license (CSLB): #${business.license}`,
    "- Installation estimates are free. Repairs start with a diagnostic visit.",
    "",
    "## Services",
    "",
    ...services.map(service => link(service.name, service.path, service.summary)),
    "",
    "## Company",
    "",
    link("About Cozy House", "/about-us/"),
    link("Completed projects", "/projects/", "Photos of completed work, grouped by service and labeled by city where known."),
    link("Rebates and financing", "/financing-rebates/", "Incentive programs by electricity provider, with a ZIP code lookup."),
    link("License and insurance", routes.license),
    link("Mitsubishi Electric Diamond Contractor", routes.mitsubishiDiamondContractor),
    link("Contact", routes.contact),
    "",
    "## Service areas",
    "",
    link("All service areas", routes.serviceAreas),
    ...cities.map(city => link(city.name, cityPath(city))),
    "",
  ].join("\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
