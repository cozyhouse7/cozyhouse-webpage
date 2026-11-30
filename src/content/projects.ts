import type { Photo, ServiceIcon } from "./types";
import { business } from "./site";

type Project = {
  slug: string;
  title: string;
  location?: string;
  category: ServiceIcon;
  equipment: string;
  description: string;
  photos: Photo[];
  source: string;
  sourceLabel: string;
};

/* Completed-project gallery on /projects/: the owner's own installation photos only (no stock, product or
   in-progress shots). Titles describe the equipment visible in each photo. Add a project by adding a photo here. */
export const projectGallery: { title: string; photo: Photo }[] = [
  { title: "Mitsubishi Heat Pump Installation", photo: { src: "/images/heat-pump-installation-hero-960.webp", alt: "Completed Mitsubishi Electric outdoor heat pump installation on a concrete pad beside a home", position: "45% 52%", sizes: [640, 960, 1280] } },
  { title: "Ductless Mini Split Installation", photo: { src: "/images/mini-split-installation-960.webp", alt: "Completed ductless mini split indoor unit mounted high on a finished room wall", position: "50% 15%", sizes: [640, 960, 1280] } },
  { title: "Gas Furnace Installation", photo: { src: "/images/furnace-installation-hero-960.webp", alt: "Completed Bryant gas furnace installation in a hallway utility closet", position: "48% 55%", sizes: [640, 960, 1280] } },
];

export const projects: Project[] = [
  {
    slug: "gas-furnace-to-heat-pump",
    title: "From gas furnace to Mitsubishi heat pump",
    category: "heat-pump",
    equipment: "Mitsubishi heat pump system",
    description: "Wencheng Chai described replacing a gas furnace with a Mitsubishi heat pump. The project also involved removing the existing ductwork and designing a new duct system.",
    photos: [],
    source: business.map,
    sourceLabel: "Wencheng Chai · Google review",
  },
  {
    slug: "multi-room-ductless-retrofit",
    title: "Multi-room ductless retrofit",
    category: "mini-split",
    equipment: "Multi-room ductless mini split system",
    description: "Stephen Clark described a major HVAC retrofit that included removal of existing ducts and installation of a ductless mini split system serving multiple rooms.",
    photos: [],
    source: business.map,
    sourceLabel: "Stephen Clark · Google review",
  },
  {
    slug: "heat-pump-and-panel-work",
    title: "Heat pump and electrical panel work",
    category: "heat-pump",
    equipment: "Heat pump, new filters and panel expansion",
    description: "Li Qian reported replacing an old gas heater with a heat pump. The scope included new filtration and an electrical panel extension.",
    photos: [],
    source: business.map,
    sourceLabel: "Li Qian · Google review",
  },
];

export const reviews = [
  {
    name: "Stephen Clark",
    date: "2026-02-08",
    displayDate: "February 2026",
    rating: 5,
    text: "The Cozy House Forever team did a fantastic job",
    excerpt: "The Cozy House Forever team did a fantastic job with a major HVAC project for my home… installing a multi-room ductless mini split system…",
  },
  {
    name: "Li Qian",
    date: "2025-03-26",
    displayDate: "March 2025",
    rating: 5,
    text: "I'm very glad I did so",
    excerpt: "My old gas heater retired and I found Cozy House Forever to install a new heat pump… I'm very glad I did so.",
  },
  {
    name: "Shan Chiou",
    date: "2026-07-13",
    displayDate: "July 2026",
    rating: 5,
    text: "one of the biggest home improvement projects",
    excerpt: "After receiving estimates from several HVAC companies, I chose Cozy House Forever for one of the biggest home improvement projects…",
  },
];
