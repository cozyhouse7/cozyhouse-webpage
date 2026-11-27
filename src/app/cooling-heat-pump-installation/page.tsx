import { permanentRedirect } from "next/navigation";
import { getService } from "@/content/services";

export default function Page() {
  permanentRedirect(getService("heat-pump").path);
}
