import { ServicePage, serviceMetadata } from "@/components/service-page";
import { getService } from "@/content/services";

const service = getService("ductwork");
export const metadata = serviceMetadata(service);

export default function Page() {
  return <ServicePage service={service} />;
}
