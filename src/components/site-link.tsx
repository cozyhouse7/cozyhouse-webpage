import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { business } from "@/content/site";

type SiteLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "target" | "rel"> & { href: string };

export function SiteLink({ href, ...props }: SiteLinkProps) {
  const destination = new URL(href, business.origin);
  if (["http:", "https:"].includes(destination.protocol) && destination.origin !== business.origin) {
    return <a {...props} href={href} target="_blank" rel="noopener noreferrer" aria-description="Opens in a new tab" />;
  }
  return <Link {...props} href={href} />;
}
