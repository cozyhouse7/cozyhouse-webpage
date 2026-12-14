import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import Link from "next/link";
import { ContactBand, DetailsGrid, JsonLd, PageHero, Process, Questions, SectionHeading } from "@/components/ui";
import { ZipLookup } from "@/components/zip-lookup";
import { applicationSteps, broaderPrograms, financingPrograms, rebateCategories, rebateFAQs, regionalPrograms } from "@/content/rebates";
import { ecoHomeDirectory } from "@/content/site";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

const path = "/financing-rebates/";
export const metadata = pageMetadata("Rebates, Incentives & Financing", "Find Bay Area utility programs for heat pumps, heat pump water heaters and electrical panels. Search by ZIP and confirm details before installation.", path);

export default function RebatesPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Rebates & Incentives", path }])} />
    <PageHero label="PLAN YOUR UPGRADE" title="Rebates & incentives" description="Check programs for electric home upgrades before choosing equipment. Your utility, project scope and timing all matter." items={[{ title: "Rebates & Incentives" }]}>
      <Link className="button button-primary" href="#zip-lookup">Check your ZIP code</Link>
    </PageHero>
    <section id="zip-lookup" className="section" aria-labelledby="finder-title"><div className="container-page"><ZipLookup /></div></section>
    <section className="section section-tint"><div className="container-page"><SectionHeading title="Upgrades to ask about" /><DetailsGrid items={rebateCategories} /></div></section>
    <section id="rebates" className="section"><div className="container-page"><SectionHeading title="Utility and regional programs">Use the administrator’s site to verify current requirements, availability and what steps come before installation.</SectionHeading><div className="program-grid">
      {[...Object.values(regionalPrograms), ...broaderPrograms].map(program => <article key={program.name} className="program-card">
        <div className={`program-card-logo${program.logo?.darkBackground ? " program-card-logo-dark" : ""}`}>
          {program.logo && <Image src={`/images/rebates/${program.logo.file}`} alt={program.logo.alt} fill sizes="208px" />}
        </div>
        <h3>{program.name}</h3>
        <p>{program.description}</p>
        <SiteLink href={program.href} aria-label={`Visit official program: ${program.name}`}>Visit official program</SiteLink>
      </article>)}
    </div></div></section>
    <section id="financing" className="section" aria-label="Financing & Financial Assistance"><div className="container-page">
      <SectionHeading title="Financing & Financial Assistance">Explore available rebates and financing options that can help make your home energy upgrades more affordable.</SectionHeading>
      <p className="mt-2 max-w-3xl text-sm text-[var(--muted)]">For HVAC financing and heat pump rebates, check which home electrification incentives apply at your address in San José or elsewhere in Santa Clara and San Mateo counties.</p>
      <p className="mt-3 max-w-3xl text-sm text-[var(--muted)]">Cozy House is listed in San José Clean Energy’s <SiteLink className="text-link" href={ecoHomeDirectory}>EcoHome Network directory</SiteLink> for heat pump HVAC and heat pump water heaters, and is eligible for the EcoHome Payment Plan.</p>
      <div className="program-grid financing-program-grid auto-rows-fr">
        {financingPrograms.map(program => <article key={program.name} className="program-card flex flex-col items-start">
          <div className="program-card-logo">
            {program.logo && <Image src={`/images/financing/${program.logo.file}`} alt={program.logo.alt} fill sizes="208px" />}
          </div>
          <h3>{program.name}</h3>
          <span className="eyebrow mt-2">{program.category}</span>
          <p>{program.description}</p>
          {program.note && <p className="text-sm">{program.note}</p>}
          <div className="mt-auto pt-4"><SiteLink className="button button-outline" href={program.href}>{program.action}</SiteLink></div>
        </article>)}
      </div>
      <p className="mt-5 max-w-3xl text-sm text-[var(--muted)]">Rebate and financing programs are administered by third parties. Availability, eligibility, funding, and financing terms are subject to change. Financing is subject to lender approval. Please review each program&apos;s official requirements before applying.</p>
    </div></section>
    <section className="section section-tint"><div className="container-page"><SectionHeading title="Before you apply" /><Process items={applicationSteps} /></div></section>
    <section className="section"><div className="container-page"><SectionHeading title="Rebate and financing questions" /><Questions items={rebateFAQs} /></div></section>
    <ContactBand title="Planning an electrification project?" />
  </>;
}
