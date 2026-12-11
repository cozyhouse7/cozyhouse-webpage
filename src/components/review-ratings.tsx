import Image from "next/image";
import { Star, StarHalf } from "lucide-react";
import { SiteLink } from "@/components/site-link";
import { reviewPlatforms, type ReviewPlatform } from "@/content/review-ratings";

// Gold stars drawn from the stored, verified rating only: whole stars, plus a half star for .5 and above.
function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= .5;
  return <span className="rating-stars" aria-hidden="true">
    {Array.from({ length: full }, (_, index) => <Star key={index} size={17} fill="currentColor" strokeWidth={0} />)}
    {half && <StarHalf size={17} fill="currentColor" strokeWidth={0} />}
  </span>;
}

function RatingGroup({ platform }: { platform: ReviewPlatform }) {
  const { name, href, rating } = platform;
  // The link's name comes from its visible text plus a screen-reader note, so it always includes what sighted users see.
  return <SiteLink className={`rating-group rating-group--${name.toLowerCase()}`} href={href}>
    {name === "Google"
      ? <Image className="rating-logo" src="/images/google.svg" width={22} height={22} alt="" />
      : <span className="rating-logo rating-wordmark" aria-hidden="true">{name}</span>}
    <span className="rating-body">
      {rating !== null && <span className="rating-score"><strong>{rating.toFixed(1)}</strong><Stars rating={rating} /><span className="sr-only"> out of 5 on {name}.</span></span>}
      <span className="rating-link">Read {name} Reviews</span>
    </span>
  </SiteLink>;
}

// Google and Yelp ratings shown straight on the page background (no card), under hero buttons and near contact points.
export function ReviewRatings({ className }: { className?: string }) {
  return <ul className={className ? `review-ratings ${className}` : "review-ratings"} aria-label="Cozy House customer reviews">
    {reviewPlatforms.map(platform => <li key={platform.name}><RatingGroup platform={platform} /></li>)}
  </ul>;
}
