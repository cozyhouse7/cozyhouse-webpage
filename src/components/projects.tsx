import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import { MessageSquareText, Star } from "lucide-react";
import Link from "next/link";
import { projectGallery, reviews } from "@/content/projects";
import { getService } from "@/content/services";
import { business } from "@/content/site";
import { PhotoFrame, SectionHeading } from "./ui";
import { ReviewRatings } from "./review-ratings";
import { ProjectLightboxGrid } from "./project-lightbox";
import type { Photo, ServiceIcon } from "@/content/types";

const reviewDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

// Completed Projects: the standard project card with the installation photo as its background and white text over a dark gradient.
// `limit` shows only the newest projects (the homepage uses 3); the Our Work page shows them all.
// Largest prepared version of a project photo for the lightbox (the 1280px WebP when one exists).
const largePhoto = (photo: Photo) => photo.sizes?.includes(1280) ? photo.src.replace(/-\d+\.webp$/, "-1280.webp") : photo.src;

/** Completed projects for one service, from the same shared gallery data. */
export const projectsFor = (service: ServiceIcon) => projectGallery.filter(item => item.serviceId === service);

export function ProjectGallery({ limit, service }: { limit?: number; service?: ServiceIcon }) {
  const items = (service ? projectsFor(service) : projectGallery).slice(0, limit);
  return <ProjectLightboxGrid photos={items.map(item => ({ src: largePhoto(item.photo), alt: item.photo.alt, title: item.title }))}>{items.map((item, index) => <article key={item.title} className="project-card project-card--photo">
    <PhotoFrame photo={item.photo} className="project-card-bg" layoutSizes="(min-width: 850px) 400px, (min-width: 651px) 50vw, 100vw" />
    {/* The photo is the button: it covers the card under the text; the service link stays clickable above it. */}
    <button type="button" className="project-card-open" data-lightbox-index={index} aria-haspopup="dialog" aria-label={`View larger photo: ${item.title}`} />
    <div className="project-copy">
      <p className="eyebrow"><Link className="project-service-link" href={getService(item.serviceId).path}>{item.service}</Link></p>
      <h3>{item.title}</h3>
      <p>{item.scope}</p>
    </div>
  </article>)}</ProjectLightboxGrid>;
}

type GalleryItem = (typeof projectGallery)[number];
const lightboxPhotos = (items: GalleryItem[]) => items.map(item => ({ src: largePhoto(item.photo), alt: item.photo.alt, title: item.title }));

/**
 * Service pages: this service's completed project as a large feature (photo beside its details), then the other
 * recent projects as smaller cards so there are always several real examples. One viewer steps through all of them.
 */
export function ServiceProjects({ service, heading }: { service: ServiceIcon; heading: string }) {
  const own = projectsFor(service);
  const others = projectGallery.filter(item => item.serviceId !== service).slice(0, 4);
  const opener = (item: GalleryItem, index: number) => <button type="button" className="project-card-open" data-lightbox-index={index} aria-haspopup="dialog" aria-label={`View larger photo: ${item.title}`} />;
  const serviceLink = (item: GalleryItem) => <p className="eyebrow"><Link className="project-service-link" href={getService(item.serviceId).path}>{item.service}</Link></p>;
  return <section className="section section-tint service-projects" aria-labelledby="service-projects-heading"><div className="container-page">
    <div className="heading-row">
      <SectionHeading id="service-projects-heading" title={heading}>Completed Cozy House projects. Select a photo to view it full size.</SectionHeading>
      <Link className="text-link" href="/projects/">View all projects</Link>
    </div>
    <ProjectLightboxGrid photos={lightboxPhotos([...own, ...others])}>
      {own.map((item, index) => <article key={item.title} className="project-card project-feature">
        <div className="project-feature-media">
          <PhotoFrame photo={item.photo} className="project-feature-photo" layoutSizes="(min-width: 1024px) 780px, 100vw" />
          {opener(item, index)}
        </div>
        <div className="project-copy">
          {serviceLink(item)}
          <h3>{item.title}</h3>
          <p>{item.scope}</p>
        </div>
      </article>)}
      {others.length > 0 && <div className="more-projects">
        <h3>Recent Projects</h3>
        <div className="more-projects-grid">{others.map((item, index) => <article key={item.title} className="project-tile">
          <div className="project-tile-media">
            <PhotoFrame photo={item.photo} className="project-tile-photo" layoutSizes="(min-width: 1024px) 300px, 50vw" />
            {opener(item, own.length + index)}
          </div>
          {serviceLink(item)}
          <h4>{item.title}</h4>
        </article>)}</div>
      </div>}
    </ProjectLightboxGrid>
  </div></section>;
}

/**
 * Customer Reviews: one section, one review list (`reviews` in content/projects.ts), used on every page that shows
 * reviews (homepage, Our Work, All Services). Light-blue band, Google logo, date, excerpt, name and stars per card.
 */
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
