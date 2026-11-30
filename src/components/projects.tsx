import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import Link from "next/link";
import { MessageSquareText, Star } from "lucide-react";
import { projectGallery, projects, reviews } from "@/content/projects";
import { getService } from "@/content/services";
import { business } from "@/content/site";
import { PhotoFrame, SectionHeading } from "./ui";
import { ServiceSymbol } from "./service-cards";
import { ReviewRatings } from "./review-ratings";

const reviewDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

// Completed Projects: the standard project card with the installation photo as its background and white text over a dark gradient.
export function ProjectGallery() {
  return <div className="projects-grid">{projectGallery.map(item => <article key={item.title} className="project-card project-card--photo">
    <PhotoFrame photo={item.photo} className="project-card-bg" layoutSizes="(min-width: 850px) 400px, (min-width: 651px) 50vw, 100vw" />
    <div className="project-copy">
      <p className="eyebrow">{item.service}</p>
      <h3>{item.title}</h3>
      <p>{item.scope}</p>
    </div>
  </article>)}</div>;
}

export function ProjectCards({ fullCardLink = false }: { fullCardLink?: boolean }) {
  return <div className="projects-grid">{projects.map(project => {
    const service = getService(project.category);
    return <article className={fullCardLink ? "project-card project-card-linked" : "project-card"} key={project.slug}>
      {project.photos[0] ? <PhotoFrame className="project-photo" photo={project.photos[0]} layoutSizes="(min-width: 1024px) 32vw, 100vw" /> : <div className="project-icon"><ServiceSymbol id={project.category} size={26} /></div>}
      <div className="project-copy">
        <p className="eyebrow">{project.location ? `${service.name}, ${project.location}` : service.name}</p>
        <h3><Link href={`/projects/${project.slug}/`}>{project.title}</Link></h3>
        <p>{project.description}</p>
        <SiteLink href={project.source} className="source-link">{project.sourceLabel}</SiteLink>
      </div>
    </article>;
  })}</div>;
}

export function Reviews({ detailed = false, className }: { detailed?: boolean; className?: string }) {
  const reviewUrl = directReviewUrl();
  return <section className={className ? `section reviews-section ${className}` : "section reviews-section"} id="reviews"><div className="container-page">
    <div className="heading-row reviews-heading-row"><div><SectionHeading title="Customer Reviews" /><ReviewRatings /></div><SiteLink className="button button-outline" href={reviewUrl}><MessageSquareText size={18} aria-hidden="true" /> Leave a Google Review</SiteLink></div>
    <div className="projects-grid">{reviews.map(review => <figure className="review-card" key={review.name}>
      <div className="review-top">
        <Image src="/images/google.svg" width={22} height={22} alt="Google" />
        <time dateTime={review.date}>{detailed ? reviewDateFormatter.format(new Date(review.date)) : review.displayDate}</time>
      </div>
      <blockquote><p>“{detailed ? review.excerpt : review.text}”</p></blockquote>
      <figcaption className={detailed ? "review-author" : undefined}>
        {review.name}
        {detailed && <span className="review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }, (_, index) => <Star key={index} size={14} fill="currentColor" aria-hidden="true" />)}
        </span>}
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
