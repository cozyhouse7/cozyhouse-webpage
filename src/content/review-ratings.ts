import { business } from "./site";

/* Public review ratings shown by ReviewRatings (counts are kept for reference, not displayed). Only enter numbers read from the live profile page,
   and update `checked` whenever they change. A null rating hides the number and stars for that platform. */
export type ReviewPlatform = {
  name: "Google" | "Yelp";
  href: string;
  rating: number | null;
  count: number | null;
  checked: string | null;
};

const yelpProfile = business.socials.find(profile => profile.label === "Yelp")?.href ?? business.review;

export const reviewPlatforms: ReviewPlatform[] = [
  // Read from the Google Business Profile (Maps) on 2026-11-29: 5.0, 66 reviews.
  { name: "Google", href: business.review, rating: 5.0, count: 66, checked: "2026-11-29" },
  // Yelp: 5.0 confirmed by the owner on 2026-11-29 (Yelp blocks automated checks). Static value; update it here if it changes.
  { name: "Yelp", href: yelpProfile, rating: 5.0, count: null, checked: "2026-11-29" },
];
