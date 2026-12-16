import { AreaLinks } from "@/components/area-links";
import { CustomerReviews, ProjectGallery, ProjectStories, projectCities } from "@/components/projects";
import { ContactBand, JsonLd, PageHero, SectionHeading } from "@/components/ui";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

const path = "/projects/";
export const metadata = pageMetadata("Completed HVAC Projects", "Photos of completed Cozy House heat pump, mini split, furnace, air conditioning and heat pump water heater installations in the Bay Area.", path);

export default function ProjectsPage() {
  return <>
    <JsonLd data={breadcrumbs([{ name: "Our Work", path }])} />
    <PageHero label="COZY HOUSE PROJECTS" title="Our Work" description="Explore our completed heating, cooling, and electrical projects across the Bay Area. See the quality of our installations and the work behind every project." items={[{ title: "Our Work" }]} />
    <section className="section"><div className="container-page"><div className="heading-row"><SectionHeading title="Completed Projects" /></div><ProjectGallery /><ProjectStories className="mt-16" />
      <div className="mt-16"><SectionHeading id="project-cities-heading" title="Projects by City">See the installations we’ve completed in your city.</SectionHeading><AreaLinks items={projectCities()} /></div>
    </div></section>
    <CustomerReviews />
    <ContactBand />
  </>;
}
