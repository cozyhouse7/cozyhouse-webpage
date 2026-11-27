import type { MetadataRoute } from "next";
import { cities, cityPath } from "@/content/cities";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { business, navigation, routes } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", ...navigation.map(item => item.href), ...Object.values(routes),
    ...services.map(service => service.path), ...cities.map(cityPath),
    ...projects.map(project => `/projects/${project.slug}/`),
  ];
  return [...new Set(paths)].map(path => ({ url: new URL(path, business.origin).href }));
}
