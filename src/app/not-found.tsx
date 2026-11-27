import Link from "next/link";
import { PageHero, PhoneLink } from "@/components/ui";

export default function NotFound() {
  return <PageHero label="PAGE NOT FOUND" title="We couldn’t find that page." description="Start from the homepage or browse Cozy House’s residential services." items={[{ title: "Page not found" }]}>
    <Link className="button button-primary" href="/">Go to the homepage</Link>
    <Link className="button button-outline" href="/services/">Browse services</Link>
    <PhoneLink />
  </PageHero>;
}
