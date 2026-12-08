import { isIP } from "node:net";
import type { NextRequest } from "next/server";
import { business } from "@/content/site";
import { inquiryServices } from "@/content/services";
import { inquirySources, normalizePhone, validateInquiry, type InquirySource } from "@/lib/inquiry";
import { configuredSiteOrigin, inquiryConfig, singleEmailAddress, type InquiryConfig } from "@/lib/server/inquiry-config";
import { finishInquiry, reserveInquiry } from "@/lib/server/inquiry-store";

export const runtime = "nodejs";

const responseHeaders = { "Cache-Control": "no-store" };
const maxBytes = 12_288;
const requestKeyPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const fields = ["name", "phone", "email", "zip", "service", "message"] as const;

function json(body: object, status = 200, retry?: number) {
  return Response.json(body, { status, headers: retry ? { ...responseHeaders, "Retry-After": String(retry) } : responseHeaders });
}

async function readBody(request: Request) {
  if (Number(request.headers.get("content-length")) > maxBytes) throw new RangeError("Request body too large");
  const reader = request.body?.getReader();
  if (!reader) throw new SyntaxError("Missing request body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let raw = "";
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) {
        await reader.cancel();
        throw new RangeError("Request body too large");
      }
      raw += decoder.decode(value, { stream: true });
    }
    return JSON.parse(raw + decoder.decode()) as unknown;
  } finally { reader.releaseLock(); }
}

async function notify(delivery: InquiryConfig["delivery"], id: string, inquiry: Omit<ReturnType<typeof parseInquiry>, "sms">, source: InquirySource) {
  const sourcePath = inquirySources[source];
  const endpoint = delivery.kind === "resend" ? "https://api.resend.com/emails" : delivery.endpoint;
  const body = delivery.kind === "resend" ? {
    from: `Cozy House Website <${delivery.from}>`,
    to: [business.email],
    subject: "New estimate request from the Cozy House website",
    reply_to: singleEmailAddress.test(inquiry.email) ? inquiry.email : undefined,
    text: [
      `Request ID: ${id}`,
      `Source page: ${sourcePath}`,
      `Name: ${inquiry.name}`,
      `Phone: ${inquiry.phone}`,
      `Email: ${inquiry.email}`,
      `ZIP code: ${inquiry.zip}`,
      `Service: ${inquiryServices.find(service => service.id === inquiry.service)?.name ?? "Other / I’m not sure"}`,
      "",
      "Project details",
      inquiry.message || "None provided.",
    ].join("\n"),
  } : { id, notificationTo: business.email, source: sourcePath, inquiry };
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${delivery.token}`, "Idempotency-Key": id },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8_000),
    redirect: "error",
    cache: "no-store",
  });
  await response.body?.cancel();
  // Operator diagnostics: the submission ID and HTTP status only, never contact details.
  if (!response.ok) console.error(`Cozy House inquiry ${id} was not accepted by ${delivery.kind}: HTTP ${response.status}.`);
  return response.ok;
}

function parseInquiry(input: Record<string, unknown>) {
  const field = (key: typeof fields[number]) => typeof input[key] === "string" ? input[key].trim() : "";
  return {
    name: field("name"), phone: field("phone"), email: field("email"), zip: field("zip"),
    service: field("service"), message: field("message"), sms: input.sms === true,
  };
}

function expectedOrigin(request: NextRequest) {
  const configured = process.env.COZY_SITE_ORIGIN;
  const host = request.headers.get("host");
  try {
    if (configured) return configuredSiteOrigin(configured);
    if (host && !/[\s/\\@?#]/.test(host)) return new URL(`${request.nextUrl.protocol}//${host}`).origin;
    return request.nextUrl.origin;
  } catch { return null; }
}

export async function POST(request: NextRequest) {
  const origin = expectedOrigin(request);
  if (!origin || request.headers.get("origin") !== origin || request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ error: "Request origin could not be verified." }, 403);
  }
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return json({ error: "Invalid request format." }, 415);
  }

  let body: unknown;
  try { body = await readBody(request); }
  catch (error) {
    return json({ error: "The request could not be read." }, error instanceof RangeError ? 413 : 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ error: "Invalid request." }, 400);
  const input = body as Record<string, unknown>;
  const { source, requestKey } = input;
  if ((source !== "home" && source !== "contact") || typeof requestKey !== "string" || !requestKeyPattern.test(requestKey)
      || fields.some(field => (field !== "message" || input.message !== undefined) && typeof input[field] !== "string")
      || (input.sms !== undefined && typeof input.sms !== "boolean") || input.website !== "") {
    return json({ error: "The request could not be accepted. Please check your details." }, 400);
  }
  const inquiry = parseInquiry(input);
  const errors = validateInquiry(inquiry, inquiryServices);
  if (Object.keys(errors).length) return json({ errors }, 422);
  const config = inquiryConfig();
  if (!config) return json({ error: "Online requests are currently unavailable. Please call or email Cozy House." }, 503);
  const headerIp = config.ipHeader ? request.headers.get(config.ipHeader)?.trim() : undefined;
  const clientIp = headerIp && isIP(headerIp) ? headerIp : null;

  try {
    inquiry.phone = normalizePhone(inquiry.phone);
    const reservation = reserveInquiry(config, inquiry, source, requestKey, clientIp);
    if (reservation.status === "accepted") return json({ id: reservation.id, fresh: false });
    if (reservation.status === "pending") return json({ error: "Your request is still being processed. Please wait before retrying." }, 409, 45);
    if (reservation.status === "conflict") return json({ error: "Your request changed. Please resubmit it." }, 409);
    if (reservation.status === "limited") return json({ error: "Too many requests. Please try again later or call us." }, 429, 900);

    const { id } = reservation;
    const details = { name: inquiry.name, phone: inquiry.phone, email: inquiry.email, zip: inquiry.zip, service: inquiry.service, message: inquiry.message };
    const delivered = await notify(config.delivery, id, details, source).catch((error: unknown) => {
      console.error(`Cozy House inquiry ${id} could not reach ${config.delivery.kind}: ${error instanceof Error ? error.name : "unknown error"}.`);
      return false;
    });
    finishInquiry(config, id, delivered);
    if (!delivered) return json({ error: "Your request could not be delivered. Please try again or call us." }, 502);
    return json({ id, fresh: true }, 201);
  } catch (error) {
    console.error(`Cozy House inquiry processing failed: ${error instanceof Error ? error.name + ": " + error.message : "unknown error"}.`);
    return json({ error: "Your request could not be completed. Please try again or call us." }, 503);
  }
}
