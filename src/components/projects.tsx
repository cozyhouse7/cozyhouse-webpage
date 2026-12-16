import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import { MapPin, MessageSquareText, Star } from "lucide-react";
import Link from "next/link";
import { cities, type City } from "@/content/cities";
import { allProjects, projects, reviews, type GalleryProject } from "@/content/projects";
import { getService } from "@/content/services";
import { business } from "@/content/site";
import { PhotoFrame, SectionHeading } from "./ui";
import { ReviewRatings } from "./review-ratings";
import { ServiceCard } from "./service-cards";
import { ProjectLightboxGrid } from "./project-lightbox";
import type { Photo, ServiceIcon } from "@/content/types";

const reviewDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

// Completed Projects: the standard project card with the installation photo as its background and white text over a dark gradient.
// `limit` shows only the newest projects (the homepage uses 3); the Our Work page shows them all.
// Largest prepared version of a project photo for the lightbox (the 1280px WebP when one exists).
const largePhoto = (photo: Photo) => photo.sizes?.includes(1280) ? photo.src.replace(/-\d+\.webp$/, "-1280.webp") : photo.src;

/** Completed projects for one service: the shared gallery first, then the projects by city. */
export const projectsFor = (service: ServiceIcon) => allProjects.filter(item => item.serviceId === service);

/** One project per city first, then the rest, so a short selection shows work from different cities. */
const spreadByCity = (items: GalleryProject[]) => {
  const first = items.filter((item, index) => !item.city || items.findIndex(other => other.city === item.city) === index);
  return [...first, ...items.filter(item => !first.includes(item))];
};

/**
 * Every photo of the given projects in order, for one viewer, plus the index of each project's first photo.
 * A project with several photos (`more`) opens on its card photo and the arrows continue through the rest.
 */
/** A project photo whose alt text names the city where the work was done. */
const located = (item: GalleryProject, photo: Photo): Photo => item.city ? { ...photo, alt: `${photo.alt} in ${cities.find(city => city.slug === item.city)?.name}, CA` } : photo;

function lightboxSet(items: GalleryProject[]) {
  const photos: { src: string; alt: string; title: string }[] = [];
  const first = items.map(item => {
    const start = photos.length;
    for (const photo of [item.photo, ...(item.more ?? [])]) photos.push({ src: largePhoto(photo), alt: located(item, photo).alt, title: item.title });
    return start;
  });
  return { photos, first };
}
const openLabel = (item: GalleryProject) => `View larger photo: ${located(item, item.photo).alt}${item.more?.length ? ` (${item.more.length + 1} photos)` : ""}`;

const cityName = (slug: string) => cities.find(city => city.slug === slug)?.name;

/** Photo cards for the given projects (`items`), or the shared gallery filtered by service, brand and `limit`. */
export function ProjectGallery({ limit, service, brand, items: given }: { limit?: number; service?: ServiceIcon; brand?: GalleryProject["brand"]; items?: GalleryProject[] }) {
  const items = given ?? (service ? projectsFor(service) : allProjects).filter(item => !brand || item.brand === brand).slice(0, limit);
  const { photos, first } = lightboxSet(items);
  return <ProjectLightboxGrid photos={photos}>{items.map((item, index) => <article key={item.photo.src} className="project-card project-card--photo">
    <PhotoFrame photo={located(item, item.photo)} className="project-card-bg" layoutSizes="(min-width: 850px) 400px, (min-width: 651px) 50vw, 80vw" />
    {/* The photo is the button: it covers the card under the text; the service link stays clickable above it. */}
    <button type="button" className="project-card-open" data-lightbox-index={first[index]} aria-haspopup="dialog" aria-label={openLabel(item)} />
    <div className="project-copy">
      <p className="eyebrow"><Link className="project-service-link" href={getService(item.serviceId).path}>{item.service}</Link></p>
      <h3>{item.title}</h3>
      {item.city && <p className="project-location"><MapPin size={15} aria-hidden="true" />{cityName(item.city)}, CA</p>}
      <p>{item.scope}</p>
    </div>
  </article>)}</ProjectLightboxGrid>;
}

/**
 * Service area pages: every completed project in the city ("Our Work in …"). A city with fewer than three adds the
 * nearest cities' lead projects under "Projects Near …", each card naming the city where the work was done, so work
 * from another city is never presented as local. New photos appear here once their project has the city's slug.
 */
export function CityProjects({ city, own, nearby, className = "section" }: { city: City; own: GalleryProject[]; nearby: GalleryProject[]; className?: string }) {
  const nearTitle = `Projects Near ${city.name}`;
  return <section className={`${className} city-projects`} aria-labelledby="city-projects-heading"><div className="container-page">
    <div className="heading-row">
      <SectionHeading id="city-projects-heading" title={own.length ? `Our Work in ${city.name}` : nearTitle}>
        {own.length ? `Completed Cozy House projects in ${city.name}.` : "Completed Cozy House projects in nearby cities, each labeled with its city."} Select a photo to view it full size.
      </SectionHeading>
      <Link className="text-link" href="/projects/">View all projects</Link>
    </div>
    {own.length > 0 && <ProjectGallery items={own} />}
    {own.length > 0 && nearby.length > 0 && <h3 className="city-projects-nearby">{nearTitle}</h3>}
    {nearby.length > 0 && <ProjectGallery items={nearby} />}
  </div></section>;
}

/** Cities with completed projects, for links from Our Work to each city page. */
export const projectCities = () => cities.filter(city => allProjects.some(item => item.city === city.slug));

/** Our Work groups, in this order, with the short names used for the jump links. */
const serviceGroups: [ServiceIcon, string][] = [["heat-pump", "Heat Pumps"], ["mini-split", "Mini Splits"], ["water-heater", "Water Heaters"], ["furnace", "Furnaces"], ["furnace-repair", "Furnace Repair"], ["ac", "Air Conditioners"], ["ac-repair", "AC Repair"], ["ductwork", "Ductwork"], ["panel", "Electrical Panels"], ["indoor-air-quality", "Air Quality"]];

/**
 * Our Work: every completed project, grouped by service, with links to jump to each group. Each group shows six
 * projects; the rest open under "Show all" (their photos load only when opened).
 */
export function ProjectsByService() {
  const groups = serviceGroups.map(([id, short]) => ({ service: getService(id), short, items: spreadByCity(projectsFor(id)) })).filter(group => group.items.length);
  return <>
    <nav className="project-filter" aria-label="Projects by service"><ul>{groups.map(({ service, short, items }) => <li key={service.id}>
      <a href={`#${service.id}`}>{short} <span>{items.length}</span></a>
    </li>)}</ul></nav>
    {groups.map(({ service, items }) => <section key={service.id} id={service.id} className="project-group" aria-labelledby={`${service.id}-projects-heading`}>
      <div className="heading-row">
        <h3 id={`${service.id}-projects-heading`}>{service.name} <span>{items.length} {items.length === 1 ? "project" : "projects"}</span></h3>
        <Link className="text-link" href={service.path}>About this service</Link>
      </div>
      <ProjectGallery items={items.slice(0, 6)} />
      {items.length > 6 && <details className="project-more">
        <summary className="button button-outline"><span className="when-closed">Show all {items.length} projects</span><span className="when-open">Show fewer</span></summary>
        <ProjectGallery items={items.slice(6)} />
      </details>}
    </section>)}
  </>;
}

/**
 * Service pages: this service's newest completed project as a large feature (photo beside its details), then its
 * other projects and the newest projects from other services as smaller cards, at least four, so there are always
 * several real examples. One viewer steps through all of their photos.
 */
export function ServiceProjects({ service, heading }: { service: ServiceIcon; heading: string }) {
  const own = projectsFor(service);
  const featured = own.find(item => item.featured) ?? own[0];
  const moreOwn = spreadByCity(own.filter(item => item !== featured));
  // The newest project from each other service, so the tiles show a range of work.
  const otherServices = allProjects.filter((item, index) => item.serviceId !== service && allProjects.findIndex(other => other.serviceId === item.serviceId) === index);
  // Full rows of four: eight of this service's projects when there are that many, otherwise four (filled from other services).
  const tiles = moreOwn.length >= 8 ? moreOwn.slice(0, 8) : moreOwn.length >= 4 ? moreOwn.slice(0, 4) : [...moreOwn, ...otherServices].slice(0, 4);
  const shown = 1 + tiles.filter(item => item.serviceId === service).length;
  const { photos, first } = lightboxSet([featured, ...tiles]);
  const opener = (item: GalleryProject, index: number) => <button type="button" className="project-card-open" data-lightbox-index={first[index]} aria-haspopup="dialog" aria-label={openLabel(item)} />;
  const serviceLink = (item: GalleryProject) => <p className="eyebrow"><Link className="project-service-link" href={getService(item.serviceId).path}>{item.service}</Link></p>;
  return <section className="section section-tint service-projects" aria-labelledby="service-projects-heading"><div className="container-page">
    <div className="heading-row">
      <SectionHeading id="service-projects-heading" title={heading}>Completed Cozy House projects. Select a photo to view it full size.</SectionHeading>
      <Link className="text-link" href={`/projects/#${service}`}>{own.length > shown ? `View all ${own.length} projects` : "View all projects"}</Link>
    </div>
    <ProjectLightboxGrid photos={photos}>
      <article className="project-card project-feature">
        <div className="project-feature-media">
          <PhotoFrame photo={located(featured, featured.photo)} className="project-feature-photo" layoutSizes="(min-width: 1024px) 780px, 100vw" />
          {opener(featured, 0)}
        </div>
        <div className="project-copy">
          {serviceLink(featured)}
          <h3>{featured.title}</h3>
          <p>{featured.scope}</p>
        </div>
      </article>
      {tiles.length > 0 && <div className="more-projects">
        <h3>Recent Projects</h3>
        <div className="more-projects-grid">{tiles.map((item, index) => <article key={item.photo.src} className="project-tile">
          <div className="project-tile-media">
            <PhotoFrame photo={located(item, item.photo)} className="project-tile-photo" layoutSizes="(min-width: 1024px) 300px, 50vw" />
            {opener(item, index + 1)}
          </div>
          {serviceLink(item)}
          <h4>{item.title}</h4>
          {item.city && <p className="project-tile-city"><MapPin size={13} aria-hidden="true" />{cityName(item.city)}, CA</p>}
        </article>)}</div>
      </div>}
    </ProjectLightboxGrid>
  </div></section>;
}

/**
 * Customer Reviews: one section, one review list (`reviews` in content/projects.ts), used on every page that shows
 * reviews (homepage, Our Work, All Services). Light-blue band, Google logo, date, excerpt, name and stars per card.
 */
/** Links to the customer project stories (all of them, or those relevant to one service), as plain service-style cards. */
export function ProjectStories({ service, className }: { service?: ServiceIcon; className?: string }) {
  const items = service ? projects.filter(project => project.services.includes(service)) : projects;
  if (!items.length) return null;
  const headingId = service ? "project-stories-heading" : "all-project-stories-heading";
  return <div className={className}>
    <SectionHeading id={headingId} title="Customer Project Stories">Projects customers described in their Google reviews.</SectionHeading>
    <ul className="services-grid">{items.map(project => <li key={project.slug}>
      <ServiceCard href={`/projects/${project.slug}/`} title={project.title} description={project.equipment} />
    </li>)}</ul>
  </div>;
}

export function CustomerReviews() {
  const reviewUrl = directReviewUrl();
  return <section className="section reviews-section section-feature section-band" id="reviews"><div className="container-page">
    <div className="heading-row reviews-heading-row"><div><SectionHeading title="Customer Reviews" /><ReviewRatings /></div><SiteLink className="button button-outline" href={reviewUrl}><MessageSquareText size={18} aria-hidden="true" /> Leave a Google Review</SiteLink></div>
    <div className="projects-grid">{reviews.map(review => <figure className="review-card" key={review.name}>
      <div className="review-top">
        <Image src="/images/google.svg" width={22} height={22} alt="Google" />
        <time dateTime={review.date}>{reviewDateFormatter.format(new Date(review.date))}</time>
      </div>
      <blockquote><p>“{review.excerpt}”</p></blockquote>
      <figcaption className="review-author">
        {review.name}
        <span className="review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={14} fill="currentColor" aria-hidden="true" />)}
        </span>
      </figcaption>
    </figure>)}</div>
    <SiteLink href={business.review} className="text-link review-all">Read More Google Reviews</SiteLink>
  </div></section>;
}

function directReviewUrl() {
  try {
    const url = new URL(process.env.COZY_GOOGLE_REVIEW_URL ?? "");
    if (url.protocol === "https:" && !url.username && !url.password && !url.port
      && ((url.hostname === "g.page" && /^\/r\/[\w-]+\/review\/?$/.test(url.pathname))
        || (url.hostname === "search.google.com" && url.pathname === "/local/writereview" && url.searchParams.has("placeid")))) return url.href;
  } catch { /* Use the verified Business Profile until its owner supplies the direct review link. */ }
  return business.review;
}
