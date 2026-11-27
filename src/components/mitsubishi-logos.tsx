import Image from "next/image";

const logos = [
  { src: "/images/partners/mitsubishi-electric-cooling-heating.png", width: 877, height: 372, alt: "Mitsubishi Electric Cooling & Heating" },
  { src: "/images/partners/mitsubishi-electric-diamond-contractor.png", width: 401, height: 146, alt: "Mitsubishi Electric Diamond Contractor" },
] as const;

export function MitsubishiLogos({ className = "" }: { className?: string }) {
  return <ul className={`flex flex-wrap items-center gap-x-10 gap-y-4 ${className}`}>
    {logos.map(logo => <li key={logo.src} className="flex h-20 w-full max-w-[14rem] items-center sm:h-24">
      <Image {...logo} className="h-auto max-h-full w-auto max-w-full object-contain" />
    </li>)}
  </ul>;
}
