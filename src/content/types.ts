export type Detail = { title: string; description: string };
export type FAQ = { question: string; answer: string };
export type Photo = { src: string; alt: string; position?: string; sizes?: readonly number[] };
export type ServicePromotion = Detail & { href: string; label: string };
export type ServiceIcon = "heat-pump" | "mini-split" | "furnace" | "furnace-repair" | "ac" | "ac-repair" | "ductwork" | "water-heater" | "panel" | "indoor-air-quality";

export type ServiceOffering = Detail & {
  id: "whole-house-fan" | "bathroom-exhaust-fan" | "erv" | "hvac-filtration";
  subtitle?: string;
  details: string[];
  photo?: Photo;
};

/** A titled group of short cards or list items on a service page. */
export type ServiceSection = { heading: string; intro?: string; items: Detail[] };

export type Service = {
  id: ServiceIcon;
  name: string;
  path: string;
  title: string;
  heading?: string;
  summary: string;
  seoTitle: string;
  seoDescription?: string;
  /** Hero description: what the service is, the problem it solves and why a homeowner might need it. */
  introduction: string;
  photo?: Photo;
  related: ServiceIcon[];
  /** "Why choose …?" explanation with an optional related internal link. */
  overview: { heading: string; paragraphs: string[]; link?: { label: string; href: string } };
  benefits: ServiceSection;
  /** "Is this right for your home?" signs; the intro says a professional evaluation decides. */
  fit: ServiceSection & { intro: string };
  /** Equipment, configurations or common problems. Uses `offerings` cards instead of items when present. */
  options: { heading: string; intro?: string; items?: Detail[] };
  offerings?: ServiceOffering[];
  process: Detail[];
  /** Heading for the filtered project gallery; the gallery only renders when matching projects exist. */
  projectsHeading?: string;
  rebates?: ServicePromotion;
  cta: { title: string; description: string };
  faqs: FAQ[];
};
