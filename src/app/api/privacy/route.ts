import type { NextRequest } from "next/server";
import type { PrivacyConfig } from "@/lib/privacy";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const { COZY_GA_ID, COZY_ADS_CONVERSION, COZY_META_PIXEL } = process.env;
  const config: PrivacyConfig = {
    analyticsId: /^G-[A-Z0-9]{5,16}$/.test(COZY_GA_ID ?? "") ? COZY_GA_ID! : "",
    adsConversion: /^AW-\d{5,20}\/[A-Za-z0-9_-]{5,80}$/.test(COZY_ADS_CONVERSION ?? "") ? COZY_ADS_CONVERSION! : "",
    metaPixel: /^\d{5,24}$/.test(COZY_META_PIXEL ?? "") ? COZY_META_PIXEL! : "",
    globalPrivacyControl: request.headers.get("sec-gpc") === "1",
  };
  return Response.json(config, { headers: { "Cache-Control": "private, no-store" } });
}
