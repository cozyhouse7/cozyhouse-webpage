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

export type Service = {
  id: ServiceIcon;
  name: string;
  path: string;
  title: string;
  heading?: string;
  summary: string;
  seoTitle: string;
  seoDescription?: string;
  introduction: string;
  photo?: Photo;
  related: ServiceIcon[];
  faqs: FAQ[];
} & ({
  offerings?: never;
  benefits: Detail[];
  process: Detail[];
  promotion?: ServicePromotion;
} | {
  offerings: ServiceOffering[];
  benefits?: never;
  process?: never;
  promotion?: never;
});
