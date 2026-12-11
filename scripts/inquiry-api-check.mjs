import assert from "node:assert/strict";
import { createServer } from "node:http";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";

// Isolated checks for the inquiry API: a loopback webhook receiver, a temporary SQLite file and synthetic contact data.
// Nothing leaves this machine. Run with: npm run test:inquiry

const events = [];
let mode = "accept";
const receiver = createServer(async (req, res) => {
  let raw = ""; for await (const c of req) raw += c;
  events.push({ auth: req.headers.authorization, key: req.headers["idempotency-key"], body: JSON.parse(raw) });
  if (mode === "hang") return; // never answers
  if (mode === "redirect") return res.writeHead(302, { Location: "http://127.0.0.1:1/" }).end();
  res.writeHead(mode === "fail" ? 503 : 202).end();
});
receiver.listen(0, "127.0.0.1"); await once(receiver, "listening");
const dir = mkdtempSync(join(tmpdir(), "cozy-inquiry-"));
const db = join(dir, "inquiries.sqlite");
const origin = "http://127.0.0.1:3199";
Object.assign(process.env, {
  COZY_SITE_ORIGIN: origin, COZY_INQUIRY_DB: db, COZY_INQUIRY_HMAC_KEY: "ab".repeat(32), COZY_INQUIRY_RETENTION_DAYS: "90",
  COZY_RESEND_API_KEY: "", COZY_RESEND_FROM: "",
  COZY_INQUIRY_WEBHOOK_URL: `http://127.0.0.1:${receiver.address().port}/hook`, COZY_INQUIRY_WEBHOOK_TOKEN: "synthetic-token-for-local-test-only",
  COZY_CLIENT_IP_HEADER: "x-test-ip",
});
const { POST } = await import(new URL("../src/app/api/inquiries/route.ts", import.meta.url).href);
const { closeInquiryStore } = await import(new URL("../src/lib/server/inquiry-store.ts", import.meta.url).href);
const payload = (o = {}) => ({ name: "Sample Homeowner", phone: "(408) 555-0140", email: "sample@example.test", zip: "95136", service: "heat-pump", message: "Synthetic test.", source: "contact", requestKey: randomUUID(), website: "", sms: true, ...o });
function req(body, { headers = {}, raw } = {}) {
  const r = new Request(origin + "/api/inquiries/", { method: "POST", headers: { "content-type": "application/json", origin, ...headers }, body: raw ?? JSON.stringify(body) });
  r.nextUrl = new URL(origin + "/api/inquiries/");
  return r;
}
const call = async (...a) => { const r = await POST(req(...a)); return { status: r.status, body: await r.json(), headers: r.headers }; };
const results = [];
const check = async (name, fn) => { try { await fn(); results.push(["PASS", name]); } catch (e) { results.push(["FAIL", name, e.message.split("\n")[0]]); } };

const first = payload();
await check("valid inquiry -> 201 and one authenticated delivery", async () => {
  const r = await call(first); assert.equal(r.status, 201); assert.equal(r.body.fresh, true);
  assert.equal(r.headers.get("cache-control"), "no-store");
  assert.equal(events.length, 1); const e = events[0];
  assert.equal(e.auth, "Bearer synthetic-token-for-local-test-only"); assert.equal(e.key, r.body.id); assert.equal(e.body.id, r.body.id);
  assert.equal(e.body.inquiry.phone, "+14085550140"); assert(!("sms" in e.body.inquiry)); assert.equal(e.body.source, "/contact/");
});
await check("repeat with same key -> 200 not fresh, no second delivery", async () => {
  const r = await call(first); assert.equal(r.status, 200); assert.equal(r.body.fresh, false); assert.equal(events.length, 1);
});
await check("same payload new key within 10 min -> treated as duplicate", async () => {
  const r = await call({ ...first, requestKey: randomUUID() }); assert.equal(r.status, 200); assert.equal(events.length, 1);
});
await check("same key changed payload -> 409", async () => { assert.equal((await call({ ...first, zip: "94022" })).status, 409); });
await check("concurrent identical submissions -> one delivery", async () => {
  const p = payload({ email: "concurrent@example.test", phone: "4085550150" });
  const rs = await Promise.all([call(p), call(p), call(p)]);
  assert.equal(rs.filter(r => r.status === 201).length, 1, JSON.stringify(rs.map(r => r.status)));
  assert(rs.every(r => [200, 201, 409].includes(r.status)));
  assert.equal(events.filter(e => e.body.inquiry.email === "concurrent@example.test").length, 1);
});
const failing = payload({ email: "fail@example.test", phone: "4085550160" });
await check("upstream failure -> 502, recorded failed, retry with same key re-delivers with same id", async () => {
  mode = "fail"; const r = await call(failing); assert.equal(r.status, 502);
  mode = "accept"; const r2 = await call(failing); assert.equal(r2.status, 201);
  const deliveries = events.filter(e => e.body.inquiry.email === "fail@example.test");
  assert.equal(deliveries.length, 2); assert.equal(deliveries[0].key, deliveries[1].key);
});
await check("receiver redirect counts as failure", async () => {
  mode = "redirect"; const r = await call(payload({ email: "redir@example.test", phone: "4085550170" })); mode = "accept";
  assert.equal(r.status, 502);
});
await check("origin checks", async () => {
  assert.equal((await call(payload(), { headers: { origin: "https://evil.example" } })).status, 403);
  const noOrigin = new Request(origin + "/api/inquiries/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload()) }); noOrigin.nextUrl = new URL(origin);
  assert.equal((await POST(noOrigin)).status, 403);
  assert.equal((await call(payload(), { headers: { "sec-fetch-site": "cross-site" } })).status, 403);
});
await check("malformed requests", async () => {
  assert.equal((await call(null, { raw: "a=b", headers: { "content-type": "text/plain" } })).status, 415);
  assert.equal((await call(null, { raw: "{bad" })).status, 400);
  assert.equal((await call(payload({ message: "x".repeat(13_000) }))).status, 413);
  assert.equal((await call(payload({ website: "spam" }))).status, 400);
  assert.equal((await call(payload({ sms: "yes" }))).status, 400);
  assert.equal((await call(payload({ source: "elsewhere" }))).status, 400);
  assert.equal((await call(payload({ requestKey: "123" }))).status, 400);
  assert.equal((await call(null, { raw: "[1]" })).status, 400);
  const bad = await call(payload({ zip: "1", email: "nope", service: "x" })); assert.equal(bad.status, 422); assert.deepEqual(Object.keys(bad.body.errors).sort(), ["email", "service", "zip"]);
});
await check("rate limit by phone after 4 attempts", async () => {
  const statuses = []; for (let i = 0; i < 5; i++) statuses.push((await call(payload({ phone: "4085550199", email: `rate${i}@example.test` }))).status);
  assert.deepEqual(statuses, [201, 201, 201, 201, 429]);
});
await check("stored record holds no raw contact data", async () => {
  const reader = new DatabaseSync(db, { readOnly: true });
  try {
    const rows = reader.prepare("SELECT * FROM inquiries").all();
    const dump = JSON.stringify(rows);
    assert(!dump.includes("example.test") && !dump.includes("555-0140") && !dump.includes("Synthetic test"));
    assert(rows.some(r => r.sms_consent === 1 && r.state === "accepted"));
  } finally { reader.close(); }
});
await check("webhook timeout -> 502 within ~8s", async () => {
  mode = "hang"; const t = Date.now(); const r = await call(payload({ email: "slow@example.test", phone: "4085550180" })); mode = "accept";
  assert.equal(r.status, 502); assert(Date.now() - t < 10_000);
});
await check("unconfigured -> 503 with call/email guidance", async () => {
  const saved = process.env.COZY_INQUIRY_WEBHOOK_TOKEN; delete process.env.COZY_INQUIRY_WEBHOOK_TOKEN;
  const r = await call(payload({ email: "unconf@example.test", phone: "4085550181" })); process.env.COZY_INQUIRY_WEBHOOK_TOKEN = saved;
  assert.equal(r.status, 503); assert.match(r.body.error, /call or email/);
});
await check("COZY_SITE_ORIGIN with trailing slash still accepts same-origin posts", async () => {
  process.env.COZY_SITE_ORIGIN = origin + "/"; const r = await call(payload({ email: "slash@example.test", phone: "4085550182" })); process.env.COZY_SITE_ORIGIN = origin;
  assert.equal(r.status, 201, `got ${r.status}`);
});

await check("incomplete Resend settings keep email delivery unavailable", async () => {
  process.env.COZY_RESEND_API_KEY = "re_synthetic_only";
  try {
    const r = await call(payload({ email: "missing-sender@example.test", phone: "4085550183" }));
    assert.equal(r.status, 503);
  } finally { delete process.env.COZY_RESEND_API_KEY; }
});

await check("Resend sends to the operator and retries with the same request ID", async () => {
  process.env.COZY_RESEND_API_KEY = "re_synthetic_only";
  process.env.COZY_RESEND_FROM = "website@notifications.example.test";
  const deliveries = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, options) => {
    deliveries.push({ url, options, body: JSON.parse(options.body) });
    return new Response(null, { status: deliveries.length === 1 ? 503 : 200 });
  };
  try {
    const inquiry = payload({ email: "resend@example.test", phone: "4085550184" });
    assert.equal((await call(inquiry)).status, 502);
    const accepted = await call(inquiry);
    assert.equal(accepted.status, 201);
    assert.equal((await call(inquiry)).status, 200);
    assert.equal(deliveries.length, 2);
    const [firstDelivery, retry] = deliveries;
    assert.deepEqual(firstDelivery.body, retry.body);
    assert.equal(firstDelivery.options.headers["Idempotency-Key"], accepted.body.id);
    assert.equal(retry.options.headers["Idempotency-Key"], accepted.body.id);
    assert.equal(retry.url, "https://api.resend.com/emails");
    assert.equal(retry.options.headers.Authorization, "Bearer re_synthetic_only");
    assert.deepEqual(retry.body.to, ["operator@cozyhouseforever.com"]);
    assert.equal(retry.body.from, "Cozy House Website <website@notifications.example.test>");
    assert.equal(retry.body.reply_to, inquiry.email);
    assert.match(retry.body.text, /Source page: \/contact\/.*Sample Homeowner.*\+14085550184.*95136.*Heat Pump Installation.*Synthetic test\./s);
    assert(!JSON.stringify(retry.body).includes("sms"));
  } finally {
    globalThis.fetch = realFetch;
    delete process.env.COZY_RESEND_API_KEY;
    delete process.env.COZY_RESEND_FROM;
  }
});
for (const r of results) console.log(r.join(" | "));
console.log(`${results.filter(r => r[0] === "PASS").length}/${results.length} inquiry API checks passed.`);
receiver.closeAllConnections?.(); receiver.close(); closeInquiryStore(db); rmSync(dir, { recursive: true, force: true });
process.exit(results.some(r => r[0] === "FAIL") ? 1 : 0);
