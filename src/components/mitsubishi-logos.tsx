import Image from "next/image";

const logos = [
  { src: "/images/partners/mitsubishi-electric-cooling-heating.png", width: 877, height: 372, alt: "Mitsubishi Electric Cooling & Heating" },
  { src: "/images/partners/mitsubishi-electric-diamond-contractor.png", width: 401, height: 146, alt: "Mitsubishi Electric Diamond Contractor" },
] as const;

export function MitsubishiLogos({ className = "" }: { className?: string }) {
  // Logo trust tiles (DESIGN.md): linen tiles, 4px corners. Logos keep their brand colors.
  return <ul className={`logo-tiles ${className}`}>
    {logos.map(logo => <li key={logo.src} className="logo-tile">
      <Image {...logo} className="h-auto max-h-full w-auto max-w-full object-contain" />
    </li>)}
  </ul>;
}
