import type { Metadata } from "next";
import { business } from "@/content/site";
import type { Photo } from "@/content/types";

const defaultPhoto = { src: "/images/crew-1280.webp", alt: "Cozy House technicians unloading HVAC equipment beside a company van" };

export function metadata(title: string, description: string, path: string, photo: Photo = defaultPhoto): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Cozy House`,
      description,
      url: path,
      siteName: business.name,
      type: "website",
      locale: "en_US",
      images: [{ url: photo.src, alt: photo.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [photo.src] },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{name: "Home", path: "/"}, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, business.origin).href,
    })),
  };
}
