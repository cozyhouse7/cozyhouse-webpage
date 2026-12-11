import { SiteLink } from "@/components/site-link";
import { ServiceCards } from "./service-cards";
import { PageHero, PhoneLink, SectionHeading } from "./ui";
import { getService } from "@/content/services";
import type { ServiceIcon } from "@/content/types";

export function LegacyPage({ title, description, items, href, linkTitle }: { title: string; description: string; items: ServiceIcon[]; href: string; linkTitle: string }) {
  return <>
    <PageHero reviews label="COZY HOUSE SERVICES" title={title} description={description} items={[{ title }]}>
      <SiteLink href={href} className="button button-primary">{linkTitle}</SiteLink><PhoneLink />
    </PageHero>
    <section className="section"><div className="container-page"><SectionHeading title="Explore these services" /><ServiceCards items={items.map(getService)} /></div></section>
  </>;
}
