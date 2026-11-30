import type { Detail, Photo } from "./types";

export const crewPhoto: Photo = {
  src: "/images/crew-1280.webp",
  alt: "Cozy House technicians unloading HVAC equipment beside a branded service van",
  position: "57% 49%",
  sizes: [640, 768, 960, 1280, 1600],
};

// Home hero: the owner's cropped photo DSC098794.JPG (16:9), resized to WebP only (not mirrored or retouched).
export const technicianPhoto: Photo = {
  src: "/images/hero-technician-1600.webp",
  alt: "Cozy House technician connecting refrigerant gauges to a Mitsubishi Electric outdoor heat pump",
  sizes: [640, 960, 1280, 1600, 1920, 2560],
};

export const approachPhoto: Photo = {
  src: "/images/consultation.webp",
  alt: "HVAC technician discussing an outdoor heat pump with homeowners",
  position: "60% 50%",
};

export const installationProcess: Detail[] = [
  { title: "Tell us what you need", description: "Share what’s working, what isn’t and what you’d like to change. We’ll help you plan the right visit." },
  { title: "Get a clear plan", description: "We review your home and equipment, explain the options and discuss costs and any incentives worth checking." },
  { title: "Install, test and walk through", description: "After installation, we check system operation and show you how to use and maintain your equipment." },
];
