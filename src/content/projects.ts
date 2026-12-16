import type { Photo, ServiceIcon } from "./types";
import { business } from "./site";
import { cityProjects } from "./city-projects";

type Project = {
  slug: string;
  title: string;
  location?: string;
  category: ServiceIcon;
  /** Every service page the story is relevant to. Each lists the story, and the story links back to each. */
  services: ServiceIcon[];
  equipment: string;
  description: string;
  photos: Photo[];
  source: string;
  sourceLabel: string;
};

/* Completed Projects on /projects/: the owner's own installation photos as card backgrounds, with the
   owner-supplied service, title and scope of work. Newest first: the homepage shows the first three.
   Add a project by adding an entry at the top. `allProjects` adds the projects by city (content/city-projects.ts). `more` holds further photos of the same installation for the viewer.
   `brand` marks installations whose photos show the manufacturer's equipment (the Mitsubishi Diamond Contractor page lists them). */
export type GalleryProject = { service: string; serviceId: ServiceIcon; title: string; scope: string; photo: Photo; more?: Photo[]; brand?: "mitsubishi";
  /** Shown as the large photo in its service page's projects section, ahead of newer projects. */
  featured?: true;
  /** Slug of the city where the work was done (content/cities.ts); the card shows the city name. */
  city?: string };
export const projectGallery: GalleryProject[] = [
  {
    service: "Heat Pump Water Heater Installation",
    serviceId: "water-heater",
    title: "Heat Pump Water Heater Installation",
    scope: "Professional installation of an energy-efficient electric heat pump water heater.",
    photo: { src: "/images/project-hpwh-utility-room-960.webp", alt: "Completed heat pump water heater installation in a utility room, with an expansion tank and copper water lines above the tank", position: "55% 40%", sizes: [640, 960, 1280] },
  },
  {
    service: "Heat Pump Installation",
    serviceId: "heat-pump",
    title: "Heat Pump Installation",
    scope: "Professional installation of a residential electric heat pump heating and cooling system.",
    photo: { src: "/images/project-heat-pump-garden-side-960.webp", alt: "Completed heat pump outdoor unit on a concrete pad beside a stucco wall", position: "50% 55%", sizes: [640, 960, 1280] },
    more: [{ src: "/images/project-heat-pump-garden-side-wide-960.webp", alt: "The same heat pump outdoor unit along the side of the house, with its electrical disconnect and line set on the wall", position: "50% 60%", sizes: [640, 960, 1280] }],
  },
  {
    service: "Heat Pump Installation",
    serviceId: "heat-pump",
    title: "Mitsubishi Heat Pump Installation",
    scope: "Mitsubishi SUZ-AA36NL heat pump, 36,000 BTU, 15.8 SEER2, R-454B refrigerant.",
    city: "morgan-hill",
    photo: { src: "/images/project-heat-pump-sided-wall-960.webp", alt: "Completed heat pump outdoor unit on a stone pad beside a sided wall, with the electrical disconnect and covered line set", position: "30% 100%", sizes: [640, 960, 1280] },
    brand: "mitsubishi",
  },
  {
    service: "Heat Pump Installation",
    serviceId: "heat-pump",
    title: "Mitsubishi Heat Pump Installation",
    scope: "Mitsubishi SUZ-AA36NL heat pump, 36,000 BTU, 15.8 SEER2, R-454B refrigerant.",
    city: "los-gatos",
    photo: { src: "/images/project-heat-pump-patio-960.webp", alt: "Completed heat pump outdoor unit on a concrete pad on a tiled side patio", position: "45% 100%", sizes: [640, 960, 1280] },
    more: [{ src: "/images/projects/los-gatos-mitsubishi-heat-pump-installation-960.webp", alt: "The same heat pump on the patio, with a pool in the background", position: "50% 60%", sizes: [640, 960, 1280] }],
    brand: "mitsubishi",
  },
  {
    service: "Heat Pump Installation",
    serviceId: "heat-pump",
    title: "Heat Pump Installation",
    scope: "Professional installation of a residential electric heat pump heating and cooling system.",
    photo: { src: "/images/project-heat-pump-air-handler-960.webp", alt: "New heat pump air handler in an attic, set on a drain pan and connected to insulated ductwork and refrigerant lines", position: "50% 50%", sizes: [640, 960, 1280] },
    brand: "mitsubishi",
  },
  {
    service: "Heat Pump Water Heater Installation",
    serviceId: "water-heater",
    title: "Gas to Heat Pump Water Heater Conversion",
    scope: "Replaced an existing gas water heater with a Rheem Performance Platinum 65-gallon smart hybrid heat pump water heater.",
    city: "san-jose",
    photo: { src: "/images/heat-pump-water-heater-project-960.webp", alt: "Completed Rheem heat pump water heater installation in a utility room", position: "30% 30%", sizes: [640, 960, 1280] },
  },
  {
    service: "AC Installation & Replacement",
    serviceId: "ac",
    title: "Central AC Installation",
    scope: "Installed a new Bryant GA5SAN53600W central air conditioner, 3-ton, 14.3 SEER2, R-454B refrigerant.",
    city: "san-jose",
    photo: { src: "/images/ac-installation-project-960.webp", alt: "Completed Bryant central air conditioner condenser installed on a pad beside a home", position: "45% 100%", sizes: [640, 960, 1280] },
  },
  {
    service: "Heat Pump Installation",
    serviceId: "heat-pump",
    title: "Mitsubishi Heat Pump Installation",
    featured: true,
    scope: "Replaced an existing gas furnace with a Mitsubishi heat pump system. Mitsubishi SUZ-AK48NL heat pump, 48,000 BTU, 17.1 SEER2, R-454B refrigerant.",
    city: "menlo-park",
    photo: { src: "/images/heat-pump-installation-hero-960.webp", alt: "Completed Mitsubishi Electric outdoor heat pump installation beside a home", position: "45% 40%", sizes: [640, 960, 1280] },
    brand: "mitsubishi",
  },
  {
    service: "Ductless Mini Split Installation",
    serviceId: "mini-split",
    title: "Multi-Room Mini Split Installation",
    scope: "Installed a Mitsubishi ductless mini split system for efficient heating and cooling.",
    photo: { src: "/images/mini-split-installation-960.webp", alt: "Completed ductless mini split indoor unit mounted high on a finished room wall", position: "50% 12%", sizes: [640, 960, 1280] },
    brand: "mitsubishi",
  },
  {
    service: "Furnace Installation & Replacement",
    serviceId: "furnace",
    title: "Bryant Gas Furnace Installation",
    scope: "Installed a new Bryant gas furnace with connections to the existing ductwork.",
    photo: { src: "/images/furnace-installation-hero-960.webp", alt: "Completed Bryant gas furnace installation in a hallway utility closet", position: "48% 40%", sizes: [640, 960, 1280] },
  },
];

/** Every completed project with photos: this gallery first, then the projects by city. */
export const allProjects: GalleryProject[] = [...projectGallery, ...cityProjects];

export const projects: Project[] = [
  {
    slug: "gas-furnace-to-heat-pump",
    title: "From gas furnace to Mitsubishi heat pump",
    category: "heat-pump",
    services: ["heat-pump", "furnace", "ductwork"],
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
    services: ["mini-split", "ductwork"],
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
    services: ["heat-pump", "panel"],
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
