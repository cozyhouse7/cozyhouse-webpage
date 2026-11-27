import { ProjectCards, Reviews } from "@/components/projects";
import { ContactBand, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

const path = "/projects/";
export const metadata = pageMetadata("Completed HVAC Projects", "Explore completed Cozy House heat pump and mini split projects documented in homeowner reviews from the Bay Area.", path);

export default function ProjectsPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Our Work", path }])} />
    <PageHero label="COZY HOUSE PROJECTS" title="Our work, in homeowners’ words" description="See what local homeowners have shared about their heat pump upgrades, mini split installations and related electrical work." items={[{ title: "Our Work" }]} />
    <section className="section"><div className="container-page"><div className="heading-row"><SectionHeading title="Completed projects">These summaries are based on published customer reviews.</SectionHeading></div><ProjectCards /></div></section>
    <Reviews />
    <ContactBand />
  </>;
}
