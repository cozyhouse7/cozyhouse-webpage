import { isAbsolute, relative, resolve } from "node:path";

export function inquiryConfig() {
  const { COZY_INQUIRY_DB: database, COZY_INQUIRY_HMAC_KEY: key, COZY_INQUIRY_WEBHOOK_URL: endpoint,
    COZY_INQUIRY_WEBHOOK_TOKEN: token, COZY_CLIENT_IP_HEADER: ipHeader,
    COZY_INQUIRY_RETENTION_DAYS: retention } = process.env;
  if (!database || !isAbsolute(database) || !key || !/^[a-f0-9]{64}$/i.test(key) || !endpoint || !token || token.length < 24) return null;
  const storagePath = resolve(database);
  if (["public", ".next", "out"].some(directory => {
    const path = relative(resolve(directory), storagePath);
    return !path || (!path.startsWith("..") && !isAbsolute(path));
  })) return null;

  const retentionDays = Number(retention);
  if (!Number.isSafeInteger(retentionDays) || retentionDays < 1 || retentionDays > 3650) return null;
  try {
    const url = new URL(endpoint);
    const local = url.protocol === "http:" && (url.hostname === "127.0.0.1" || url.hostname === "[::1]");
    if ((!local && url.protocol !== "https:") || url.username || url.password || url.hash) return null;
    return { database: storagePath, key: Buffer.from(key, "hex"), endpoint: url.href, token, ipHeader, retentionDays };
  } catch { return null; }
}

export type InquiryConfig = NonNullable<ReturnType<typeof inquiryConfig>>;
