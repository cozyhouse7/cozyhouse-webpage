import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, ShieldCheck } from "lucide-react";
import { cityPath, serviceCities } from "@/content/cities";
import { inquiryServices, services } from "@/content/services";
import { brandLogo, business, navigation, rebatesNavigation, routes, serviceRegion } from "@/content/site";
import type { ServiceIcon } from "@/content/types";
import { ServiceAreaSelector } from "./service-area-selector";
import { MobileMenu } from "./mobile-menu";
import { NavigationLinks, type HeaderNavigationItem } from "./navigation-dropdown";
import { PhoneLink } from "./ui";
import { HeaderContactModal } from "./header-contact-modal";
import { StickyHeader } from "./sticky-header";

const heatingAndCooling = new Set<ServiceIcon>(["heat-pump", "mini-split", "furnace", "furnace-repair", "ac", "ac-repair"]);
const cityOptions = serviceCities.map(city => ({ name: city.name, slug: city.slug, href: cityPath(city) }));
const navigationLabels: Partial<Record<ServiceIcon, string>> = {
  "furnace-repair": "Furnace Repair & Diagnostics",
  ac: "Air Conditioning Installation & Replacement",
  "ac-repair": "Air Conditioning Repair & Diagnostics",
  ductwork: "Ductwork Repair & Replacement",
};
const serviceGroups = [
  services.filter(service => heatingAndCooling.has(service.id)),
  services.filter(service => !heatingAndCooling.has(service.id)),
].map(group => group.map(service => ({
  href: service.path,
  label: navigationLabels[service.id] ?? service.name,
  children: service.offerings?.map(offering => ({ label: offering.title, href: `${service.path}#${offering.id}` })),
})));
const headerNavigation = [
  { label: "Services", overview: { label: "All Services", href: "/services/" }, groups: serviceGroups },
  rebatesNavigation,
  { label: "Service Areas", href: routes.serviceAreas },
  { label: "About Us", groups: [[
    { label: "About Cozy House", href: "/about-us/" },
    { label: "Mitsubishi Diamond Contractor", href: routes.mitsubishiDiamondContractor },
    { label: "Our Work", href: "/projects/" },
    { label: "Contact Us", href: routes.contact },
  ]] },
] satisfies HeaderNavigationItem[];

export function Header() {
  return <StickyHeader>
    <div className="utility-bar"><div className="container-page utility-inner">
      <div className="utility-left"><MapPin size={15} aria-hidden="true" /><span>Serving {serviceRegion}</span></div>
      <div className="utility-actions"><ServiceAreaSelector cities={cityOptions} /></div>
    </div></div>
    <header className="site-header"><div className="container-page nav-inner">
      <Link href="/" className="brand"><Image src="/images/cozy-house-header.webp" width={832} height={468} alt={brandLogo.alt} loading="eager" /></Link>
      <nav className="desktop-nav" aria-label="Main navigation"><NavigationLinks items={headerNavigation} /></nav>
      <div className="header-actions">
        <PhoneLink className="header-phone" ariaLabel={`Call ${business.name} at ${business.phone}`} />
        <HeaderContactModal services={inquiryServices} />
        <MobileMenu items={headerNavigation} />
      </div>
    </div></header>
  </StickyHeader>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container-page">
    <div className="footer-grid">
      <div>
        <Link href="/" className="footer-brand"><Image src="/images/logo-light.svg" width={258} height={32} alt={brandLogo.alt} /></Link>
        <p>Your local experts in heating, cooling, and electrical installations. Proudly serving Santa Clara and San Mateo counties, plus San Francisco.</p>
        <SiteLink className="footer-license" href={business.licenseUrl}><ShieldCheck size={17} aria-hidden="true" /> CSLB #{business.license}</SiteLink>
      </div>
      <nav aria-label="Footer services"><h2>Explore</h2><ul>{navigation.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></nav>
      <nav aria-label="Footer company"><h2>Company</h2><ul><li><Link href={routes.contact}>Contact</Link></li><li><Link href={routes.privacy}>Privacy Policy</Link></li><li><Link href={`${routes.privacy}#privacy-choices`}>Your Privacy Choices</Link></li><li><Link href={routes.terms}>Terms & Conditions</Link></li><li><Link href={routes.license}>License & Insurance</Link></li></ul></nav>
      <div className="footer-contact"><h2>Get in touch</h2><PhoneLink className="footer-item" /><a className="footer-item" href={`mailto:${business.email}`}><Mail size={17} aria-hidden="true" />{business.email}</a><SiteLink className="footer-item" href={business.map}><MapPin size={17} aria-hidden="true" /><span>{business.address}<br />{business.locality}, {business.region} {business.postalCode}<br /><small>Office only, no walk-ins. We come to you.</small></span></SiteLink></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getUTCFullYear()} {business.legalName}</p><ul>{business.socials.map(item => <li key={item.label}><SiteLink href={item.href}>{item.label}</SiteLink></li>)}</ul></div>
  </div></footer>;
}
