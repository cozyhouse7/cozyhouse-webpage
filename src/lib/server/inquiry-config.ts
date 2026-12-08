import { isAbsolute, relative, resolve } from "node:path";

const reported = new Set<string>();
export const singleEmailAddress = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;

type InquiryDelivery =
  | { kind: "webhook"; endpoint: string; token: string }
  | { kind: "resend"; from: string; token: string };

/** Logs a configuration problem once per process. Only setting names and rules are logged, never values. */
export function reportConfigProblem(problem: string) {
  if (reported.has(problem)) return;
  reported.add(problem);
  console.error(`Cozy House inquiry configuration: ${problem}`);
}

/** The browser origin the inquiry form posts from. Accepts the origin with or without a trailing slash. */
export function configuredSiteOrigin(value: string) {
  try {
    const url = new URL(value.trim());
    if (["http:", "https:"].includes(url.protocol) && url.pathname === "/" && !url.search && !url.hash && !url.username && !url.password) return url.origin;
  } catch { /* reported below */ }
  reportConfigProblem("COZY_SITE_ORIGIN must be a bare origin such as https://cozyhouseforever.com. Online requests are rejected until it is fixed.");
  return null;
}

function inquiryDelivery(problems: string[]): InquiryDelivery | null {
  const { COZY_INQUIRY_WEBHOOK_URL: endpoint, COZY_INQUIRY_WEBHOOK_TOKEN: token,
    COZY_RESEND_API_KEY: resendKey, COZY_RESEND_FROM: resendFrom } = process.env;
  if (resendKey || resendFrom) {
    const key = resendKey?.trim() ?? "";
    const from = resendFrom?.trim() ?? "";
    if (!/^re_[a-z0-9_-]+$/i.test(key)) problems.push("COZY_RESEND_API_KEY (Resend sending key)");
    if (from.length > 254 || !singleEmailAddress.test(from)) problems.push("COZY_RESEND_FROM (verified sender address)");
    return problems.length ? null : { kind: "resend", from, token: key };
  }

  if (!token || token.length < 24) problems.push("COZY_INQUIRY_WEBHOOK_TOKEN (24+ characters)");
  let url: URL | null = null;
  try { url = new URL(endpoint ?? ""); } catch { /* reported below */ }
  const local = url?.protocol === "http:" && (url.hostname === "127.0.0.1" || url.hostname === "[::1]");
  if (!url || (!local && url.protocol !== "https:") || url.username || url.password || url.hash) problems.push("COZY_INQUIRY_WEBHOOK_URL (https, or http on loopback)");
  return problems.length || !url ? null : { kind: "webhook", endpoint: url.href, token: token! };
}

export function inquiryConfig() {
  const { COZY_INQUIRY_DB: database, COZY_INQUIRY_HMAC_KEY: key, COZY_CLIENT_IP_HEADER: ipHeader,
    COZY_INQUIRY_RETENTION_DAYS: retention } = process.env;
  const problems: string[] = [];
  if (!database || !isAbsolute(database)) problems.push("COZY_INQUIRY_DB (absolute path)");
  if (!key || !/^[a-f0-9]{64}$/i.test(key)) problems.push("COZY_INQUIRY_HMAC_KEY (64 hex characters)");
  const storagePath = database ? resolve(database) : "";
  if (storagePath && ["public", ".next", "out"].some(directory => {
    const path = relative(resolve(directory), storagePath);
    return !path || (!path.startsWith("..") && !isAbsolute(path));
  })) problems.push("COZY_INQUIRY_DB (outside public, .next and out)");

  const retentionDays = Number(retention);
  if (!Number.isSafeInteger(retentionDays) || retentionDays < 1 || retentionDays > 3650) problems.push("COZY_INQUIRY_RETENTION_DAYS (1-3650)");
  const delivery = inquiryDelivery(problems);
  if (problems.length || !delivery) {
    reportConfigProblem(`online requests are disabled until these settings are valid: ${problems.join(", ")}.`);
    return null;
  }
  return { database: storagePath, key: Buffer.from(key!, "hex"), delivery, ipHeader, retentionDays };
}

export type InquiryConfig = NonNullable<ReturnType<typeof inquiryConfig>>;
