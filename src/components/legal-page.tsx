import type { ReactNode } from "react";
import { breadcrumbs } from "@/lib/seo";
import { JsonLd, PageHero } from "./ui";

export function LegalPage({ title, path, description, children }: { title: string; path: string; description: string; children: ReactNode }) {
  return <>
    <JsonLd data={breadcrumbs([{ name: title, path }])} />
    <PageHero label="COZY HOUSE FOREVER CORPORATION" title={title} description={description} items={[{ title }]} />
    <section className="section"><div className="container-page content-copy">{children}</div></section>
  </>;
}
