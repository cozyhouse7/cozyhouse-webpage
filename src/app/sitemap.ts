import type { MetadataRoute } from "next";
import { cities, cityPath } from "@/content/cities";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { business, navigation, routes } from "@/content/site";

export const dynamic = "force-static";

/**
 * When each kind of page last had a real content change. Update the date by hand when the visible content changes,
 * never on every deployment: search engines ignore dates that don't match the page.
 */
const updated = { main: "2026-12-15", services: "2026-12-15", cities: "2026-12-15", stories: "2026-12-13" };
const updatedPages: Record<string, string> = {
  "/financing-rebates/": "2026-12-13",
  [routes.repairGuide]: "2026-12-13",
  [routes.privacy]: "2026-12-06",
  [routes.terms]: "2026-11-30",
  [routes.license]: "2026-11-27",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = new Map<string, string>();
  const add = (paths: string[], date: string) => paths.forEach(path => { if (!pages.has(path)) pages.set(path, updatedPages[path] ?? date); });
  add(["/", ...navigation.map(item => item.href), ...Object.values(routes)], updated.main);
  add(services.map(service => service.path), updated.services);
  add(cities.map(cityPath), updated.cities);
  add(projects.map(project => `/projects/${project.slug}/`), updated.stories);
  return [...pages].map(([path, lastModified]) => ({ url: new URL(path, business.origin).href, lastModified }));
}
