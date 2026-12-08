import { createHmac, randomUUID } from "node:crypto";
import { mkdirSync, openSync, closeSync } from "node:fs";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { SMS_VERSION, SMS_WORDING, inquirySources, type Inquiry, type InquirySource } from "@/lib/inquiry";
import type { InquiryConfig } from "./inquiry-config";

type Submission = { id: string; digest: string; state: "pending" | "accepted" | "failed"; updated_at: number };
const recentWindow = 10 * 60_000;
const rateWindow = 15 * 60_000;
const lease = 45_000;
const stores = new Map<string, DatabaseSync>();

function store(file: string) {
  const cached = stores.get(file);
  if (cached) return cached;
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  closeSync(openSync(file, "a", 0o600));
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA busy_timeout=3000;
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS inquiries (
      id TEXT PRIMARY KEY,
      request_key TEXT NOT NULL UNIQUE,
      digest TEXT NOT NULL,
      phone_digest TEXT NOT NULL,
      source TEXT NOT NULL,
      sms_consent INTEGER NOT NULL CHECK(sms_consent IN (0,1)),
      sms_version TEXT NOT NULL,
      sms_wording TEXT NOT NULL,
      received_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      accepted_at INTEGER,
      state TEXT NOT NULL CHECK(state IN ('pending','accepted','failed'))
    );
    CREATE INDEX IF NOT EXISTS inquiry_payloads ON inquiries(digest, updated_at);
    CREATE INDEX IF NOT EXISTS inquiry_expiry ON inquiries(updated_at);
    CREATE TABLE IF NOT EXISTS inquiry_rate_limits (bucket TEXT NOT NULL, attempted_at INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS inquiry_rate_bucket ON inquiry_rate_limits(bucket, attempted_at);
    CREATE INDEX IF NOT EXISTS inquiry_rate_expiry ON inquiry_rate_limits(attempted_at);
  `);
  stores.set(file, db);
  return db;
}

export function closeInquiryStore(file: string) {
  stores.get(file)?.close();
  stores.delete(file);
}

export function reserveInquiry(config: InquiryConfig, inquiry: Inquiry, source: InquirySource, requestKey: string, clientIp: string | null) {
  const db = store(config.database);
  const digestOf = (scope: string, value: string) => createHmac("sha256", config.key).update(scope + "\0" + value).digest("hex");
  const digest = digestOf("payload", JSON.stringify([inquiry, source]));
  const phone = digestOf("phone", inquiry.phone);
  const now = Date.now();
  const rateBuckets: [string, number][] = [
    [phone, 4], [digestOf("email", inquiry.email.toLowerCase()), 4], ["global", 60],
  ];
  if (clientIp) rateBuckets.push([digestOf("ip", clientIp), 8]);

  db.exec("BEGIN IMMEDIATE");
  try {
    const result = reserve();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }

  function reserve() {
    db.prepare("DELETE FROM inquiries WHERE updated_at < ?").run(now - config.retentionDays * 86_400_000);
    db.prepare("DELETE FROM inquiry_rate_limits WHERE attempted_at < ?").run(now - rateWindow);
    const sameKey = db.prepare("SELECT id, digest, state, updated_at FROM inquiries WHERE request_key = ?").get(requestKey) as Submission | undefined;
    if (sameKey && sameKey.digest !== digest) return { status: "conflict" } as const;
    const previous = sameKey ?? db.prepare(
      "SELECT id, digest, state, updated_at FROM inquiries WHERE digest = ? AND updated_at >= ? ORDER BY updated_at DESC LIMIT 1",
    ).get(digest, now - recentWindow) as Submission | undefined;
    if (previous?.state === "accepted") return { status: "accepted", id: previous.id } as const;
    if (previous?.state === "pending" && previous.updated_at + lease > now) return { status: "pending" } as const;

    const seen = db.prepare("SELECT count(*) AS count FROM inquiry_rate_limits WHERE bucket = ?");
    if (rateBuckets.some(([bucket, limit]) => Number(seen.get(bucket)?.count ?? 0) >= limit)) return { status: "limited" } as const;
    const addAttempt = db.prepare("INSERT INTO inquiry_rate_limits (bucket, attempted_at) VALUES (?, ?)");
    for (const [bucket] of rateBuckets) addAttempt.run(bucket, now);

    if (previous) {
      db.prepare("UPDATE inquiries SET state = 'pending', updated_at = ? WHERE id = ?").run(now, previous.id);
      return { status: "reserved", id: previous.id } as const;
    }
    const id = randomUUID();
    db.prepare(`
      INSERT INTO inquiries (id, request_key, digest, phone_digest, source, sms_consent, sms_version, sms_wording, received_at, updated_at, state)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    `).run(id, requestKey, digest, phone, inquirySources[source], Number(inquiry.sms), SMS_VERSION, SMS_WORDING, now, now);
    return { status: "reserved", id } as const;
  }
}

export function finishInquiry(config: InquiryConfig, id: string, delivered: boolean) {
  const now = Date.now();
  const db = store(config.database);
  const result = db.prepare("UPDATE inquiries SET state = ?, accepted_at = ?, updated_at = ? WHERE id = ? AND state = 'pending'")
    .run(delivered ? "accepted" : "failed", delivered ? now : null, now, id);
  if (result.changes !== 1) throw new Error("Inquiry was not pending");
}
