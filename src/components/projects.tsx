import { SiteLink } from "@/components/site-link";
import Image from "next/image";
import { MessageSquareText, Star } from "lucide-react";
import Link from "next/link";
import { projectGallery, reviews } from "@/content/projects";
import { getService } from "@/content/services";
import { business } from "@/content/site";
import { PhotoFrame, SectionHeading } from "./ui";
import { ReviewRatings } from "./review-ratings";

const reviewDateFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

// Completed Projects: the standard project card with the installation photo as its background and white text over a dark gradient.
// `limit` shows only the newest projects (the homepage uses 3); the Our Work page shows them all.
export function ProjectGallery({ limit }: { limit?: number }) {
  return <div className="projects-grid">{projectGallery.slice(0, limit).map(item => <article key={item.title} className="project-card project-card--photo">
    <PhotoFrame photo={item.photo} className="project-card-bg" layoutSizes="(min-width: 850px) 400px, (min-width: 651px) 50vw, 100vw" />
    <div className="project-copy">
      <p className="eyebrow"><Link className="project-service-link" href={getService(item.serviceId).path}>{item.service}</Link></p>
      <h3>{item.title}</h3>
      <p>{item.scope}</p>
    </div>
  </article>)}</div>;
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
