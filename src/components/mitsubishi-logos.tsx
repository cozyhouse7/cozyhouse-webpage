import Image from "next/image";

const logos = [
  { src: "/images/partners/mitsubishi-electric-cooling-heating.png", width: 877, height: 372, alt: "Mitsubishi Electric Cooling & Heating" },
  { src: "/images/partners/mitsubishi-electric-diamond-contractor.png", width: 401, height: 146, alt: "Mitsubishi Electric Diamond Contractor" },
] as const;

export function MitsubishiLogos() {
  return <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
    {logos.map(logo => <li key={logo.src} className="flex h-24 w-full max-w-[17rem] items-center justify-center sm:h-28">
      <Image {...logo} className="h-auto max-h-full w-auto max-w-full object-contain" />
    </li>)}
  </ul>;
}
