import { notFound } from "next/navigation";
import { ServicePage, serviceMetadata } from "@/components/service-page";
import { services } from "@/content/services";

const entries = services.filter(service => service.path.startsWith("/services/"));
const slugOf = (path: string) => path.split("/")[2];
export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map(service => ({ slug: slugOf(service.path) }));
}

async function resolve(params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const service = entries.find(item => slugOf(item.path) === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return serviceMetadata(await resolve(params));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ServicePage service={await resolve(params)} />;
}
