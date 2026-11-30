import Image from "next/image";
import { Star, StarHalf } from "lucide-react";
import { SiteLink } from "@/components/site-link";
import { reviewPlatforms, type ReviewPlatform } from "@/content/review-ratings";

// Stars drawn from the stored rating only: whole stars, plus a half star for .5 and above.
function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const half = rating - full >= .5;
  return <span className="trust-stars" aria-hidden="true">
    {Array.from({ length: full }, (_, index) => <Star key={index} size={16} fill="currentColor" strokeWidth={0} />)}
    {half && <StarHalf size={16} fill="currentColor" strokeWidth={0} />}
  </span>;
}

function TrustBadge({ platform }: { platform: ReviewPlatform }) {
  const { name, href, rating, count } = platform;
  const label = rating === null
    ? `Read ${name} reviews of Cozy House`
    : `Rated ${rating.toFixed(1)} out of 5 on ${name}${count ? ` from ${count} reviews` : ""}. Read ${name} reviews`;
  return <SiteLink className={`trust-badge trust-badge--${name.toLowerCase()}`} href={href} aria-label={label}>
    {name === "Google"
      ? <Image className="trust-logo" src="/images/google.svg" width={22} height={22} alt="" />
      : <span className="trust-logo trust-wordmark" aria-hidden="true">{name}</span>}
    <span className="trust-badge-body">
      {rating !== null
        ? <span className="trust-rating"><strong>{rating.toFixed(1)}</strong><Stars rating={rating} />{count !== null && <span className="trust-count">({count})</span>}</span>
        : <span className="trust-rating"><strong>{name}</strong></span>}
      <span className="trust-link">Read {name} Reviews</span>
    </span>
  </SiteLink>;
}

// Google and Yelp review badges, side by side; used under hero buttons and near the main contact points.
export function ReviewsTrustBar({ className }: { className?: string }) {
  return <ul className={className ? `trust-bar ${className}` : "trust-bar"} aria-label="Cozy House customer reviews">
    {reviewPlatforms.map(platform => <li key={platform.name}><TrustBadge platform={platform} /></li>)}
  </ul>;
}
