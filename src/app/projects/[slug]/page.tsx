import { SiteLink } from "@/components/site-link";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBand, JsonLd, PageHero, PhotoFrame, SectionHeading } from "@/components/ui";
import { projects } from "@/content/projects";
import { estimatePath, getService } from "@/content/services";
import { breadcrumbs, metadata as pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

async function resolve(params: Props["params"]) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await resolve(params);
  return pageMetadata(project.title, project.description, `/projects/${project.slug}/`, project.photos[0]);
}

export default async function ProjectPage({ params }: Props) {
  const project = await resolve(params);
  const service = getService(project.category);
  const related = project.services.map(getService);
  const path = `/projects/${project.slug}/`;

  return <>
    <JsonLd data={breadcrumbs([{ name: "Our Work", path: "/projects/" }, { name: project.title, path }])} />
    <PageHero label={`COMPLETED PROJECT · ${service.name}`} title={project.title} description={project.description} items={[{ title: "Our Work", href: "/projects/" }, { title: project.title }]} />
    <section className="section"><div className="container-page">
      <SectionHeading title="Project details" />
      <dl className="project-facts">
        <div><dt>{related.length > 1 ? "Services" : "Service"}</dt><dd className="project-fact-links">{related.map(item => <Link key={item.id} className="text-link" href={item.path}>{item.name}</Link>)}</dd></div>
        <div><dt>Equipment</dt><dd>{project.equipment}</dd></div>
        <div><dt>Location</dt><dd>{project.location ?? "City undisclosed in the published review"}</dd></div>
      </dl>
      {project.photos.length > 0 && <div className="project-gallery">{project.photos.map(photo => <PhotoFrame key={photo.src} photo={photo} />)}</div>}
      <SiteLink className="source-link" href={project.source}>{project.sourceLabel}</SiteLink>
    </div></section>
    <ContactBand title="Planning a similar project?" href={estimatePath(service)} />
  </>;
}
