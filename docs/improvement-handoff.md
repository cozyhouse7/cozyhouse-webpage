# Cozy House improvement handoff

## Changes in this project

- Preserved the logo, colors, typography, shared navigation, card layouts, and existing service and city routes. Updated the homepage, Services page, all nine service heroes, and the two-column Contact page.
- Added distinct landing pages for Pacifica, Atherton, and Portola Valley. The existing San Francisco page remains available and indexed.
- Kept page titles, canonicals, descriptions, Open Graph tags, and schema stable regardless of visitor location. The sitemap includes 62 canonical pages. The legacy URL mapping remains in [SEO migration notes](seo-migration.md).
- Replaced the contact demo with a server endpoint, validation, an authenticated delivery adapter, spam protections, receipt handling, and an internal consent log. Kept phone, email, and Housecall Pro booking as contact options.
- Added privacy choices, default-off optional measurement, Global Privacy Control handling, updated privacy and SMS terms, and customer reviews on Services. Current selections do not affect inquiry delivery or SMS consent.

## Service-area navigation

The homepage and service headings are fixed in the rendered HTML. The header city chooser opens the corresponding city landing page, where the URL determines which content is shown.

## Inquiry delivery and SMS evidence

The form posts JSON to `/api/inquiries/` using a request UUID. It checks the origin, body size, required fields, phone, email, ZIP code, service, and a honeypot. SQLite guards idempotency and rate limits. The handler returns success after Resend or the configured webhook accepts the request and the receipt is recorded. Unconfigured delivery returns an availability error and offers the published phone and email.

Copy [the environment template](../.env.example) to `.env.local`. Configure:

| Setting | Purpose |
| --- | --- |
| `COZY_SITE_ORIGIN` | Exact browser origin, with the port for localhost. Set this explicitly behind a reverse proxy. |
| `COZY_INQUIRY_DB` | Absolute, private, persistent SQLite file path. Keep it outside web-served directories. Restrict its directory, database, journal and backups to the server account and authorized operators. |
| `COZY_INQUIRY_HMAC_KEY` | A private 32-byte key encoded as 64 hex characters. Store it in the server’s secret store. Keep it stable while existing records are needed for duplicate detection and consent correlation. |
| `COZY_INQUIRY_RETENTION_DAYS` | Owner-approved retention window in days. Stale records are purged on inquiry processing. Schedule separate maintenance if the server must purge when idle. |
| `COZY_RESEND_API_KEY` | Send-only Resend API key scoped to the verified sending domain. |
| `COZY_RESEND_FROM` | Sender email on the domain verified in Resend. Set with the Resend API key. |
| `COZY_INQUIRY_WEBHOOK_URL` | Owner-approved HTTPS CRM or notification workflow. The loopback address may use HTTP for local verification. |
| `COZY_INQUIRY_WEBHOOK_TOKEN` | Bearer credential for the configured receiver. Keep it server-only. |
| `COZY_CLIENT_IP_HEADER` | Optional trusted edge header containing one client IP for rate limiting. Strip inbound copies at the edge. |

Set both Resend variables to send plain-text notifications to **operator@cozyhouseforever.com**. Resend's test sender `onboarding@resend.dev` works for a preview test when the Resend account uses the destination email address. For production, use a verified sending subdomain and keep the current inbox's DNS records in place. The API uses the receipt ID as the Resend idempotency key. Before cutover, submit a synthetic inquiry on the temporary site and confirm it arrives in the operator inbox.

To use a webhook instead, omit both Resend variables. The receiver must accept Bearer-authenticated JSON with `id`, `notificationTo`, `source`, and `inquiry` containing name, normalized phone, email, ZIP, service ID, and optional project details. Store the submitted `id` with the CRM record and route the notification to **operator@cozyhouseforever.com**. Use the same ID from `Idempotency-Key` to recognize retries. Return 2xx for a durably accepted request and its retries.

The SQLite record contains the optional SMS choice even when it is declined, the server timestamp, wording and version, source page, submission ID, status, and a keyed phone digest. It holds no raw contact details or project text. Inquiry delivery and measurement payloads exclude SMS consent. The website sends no SMS. Configure Phone.com’s approved informational campaign, STOP and HELP handling, and the team’s suppression workflow before sending messages. Staff should honor opt-outs through Phone.com and check the latest applicable consent before texting. [Phone.com registration guide](https://support.phone.com/text-messaging-registration-field-by-field-guide)

The SQLite store is designed for a persistent disk on the same host as the Next.js process. Node.js 22 emits an experimental-module warning for its built-in SQLite implementation. Its warning did not affect the local build or tests.

## Analytics and privacy

The local project previously had no tracking or CRM integration. Read-only inspection of the public WordPress homepage confirmed its Housecall Pro booking link and GTM container `GTM-K4QKR5XH`. The public container showed GA4 `G-T7FSP4DJCZ`, Google Ads `AW-18229758154`, and a lead-event name. Public inspection did not verify a Meta Pixel, the intended Google Ads conversion action, private account settings, CRM routing, duplicate events, or delivery. [Public Cozy House site](https://cozyhouseforever.com/)

The local code supports `COZY_GA_ID`, `COZY_ADS_CONVERSION` in `AW-ID/LABEL` form, and `COZY_META_PIXEL`. Each is blank until approved. When configured, tags start only after an applicable choice and Google tags default to denied using basic Consent Mode. A recognized Global Privacy Control signal opts the browser out of advertising measurement, including a previously saved advertising setting. The site emits one lead event per allowed destination for the first successful server acceptance. GA4 URLs exclude query values and referrers. Tag execution is withheld on unrecognized URLs, queries, or fragments; this can limit campaign attribution on tagged entry URLs. Site events contain no form fields, phones, emails, consent records, or submission identifiers. [Google Consent Mode implementation](https://developers.google.com/tag-platform/security/guides/consent)

Before activating accounts, verify Google Ads conversion labels, disable duplicate GTM and GA4 automatic events, and confirm Meta automatic advanced matching, Google enhanced conversions, advertising signals, retention, and vendor settings. Test with Tag Assistant and Meta Events Manager before enabling measurement. Do not activate the old GTM container alongside these direct tags unless the owner has removed or coordinated equivalent events.

Have the owner or counsel verify CCPA applicability, the notice at collection, retention for each system, vendor contracts, whether any processing constitutes sale or sharing, privacy request and authorized-agent procedures, and whether customer-linked opt-outs must be propagated beyond this browser. The updated pages and controls are implementation work. They do not certify legal compliance. [California Privacy Protection Agency FAQ](https://cppa.ca.gov/faq) · [Current California statute and regulations](https://cppa.ca.gov/regulations/pdf/ccpa_statute_eff_20260101.pdf)

## Reviews and approvals still needed

The site uses three short, attributed review excerpts from the company’s published Google review feed. It does not publish an aggregate rating. **Leave a Google Review** opens the actual Cozy House profile until the owner shares the direct review-request link. Enter the approved link as `COZY_GOOGLE_REVIEW_URL` before building. Confirm project photos, if supplied later, belong to the specific projects. [Google’s review-link instructions](https://support.google.com/business/answer/16816815)

Owner input needed before enabling live integrations includes the CRM or notification receiver, Phone.com opt-out and operating process, trusted edge configuration for inquiry rate limiting, approved analytics identifiers and event settings, the direct Google review URL, and review of the privacy and terms language.

## Local verification

- Lint, TypeScript, and the Next.js production build passed. The updated development homepage returned HTTP 200.
- Edge checked 64 marketing and legacy pages at 375, 768, 1024 and 1440 px. It also verified the long South San Francisco heading at 320 px, the three-column Services grid on desktop, and automated axe WCAG A/AA checks on 21 primary pages.
- Sitemap checks cover unique titles and descriptions, stable canonicals, and valid internal destinations. Regional headings remain fixed, and city pages use their URL to identify the city.
- The isolated inquiry receiver verified accepted and rejected requests, both SMS consent states, the stored receipt, duplicate and rate limits, and malformed requests. A separate preview confirmed that missing receiver configuration returns an availability error.
- Browser checks intercepted vendor tags and verified default-off measurement, consent grant and revocation, Global Privacy Control, and one conversion per permitted vendor after a successful inquiry. They did not contact live analytics accounts.
- The Google Business Profile, Housecall Pro booking page, CSLB lookup, Facebook, and Instagram endpoints responded. The Yelp shortcut was replaced with the verified canonical business listing. No bookings, emails, or SMS messages were sent during verification.

## Modified files

| Area | Files |
| --- | --- |
| Project configuration | `.env.example`, `.gitignore`, `next.config.ts`, `package.json` |
| Documentation | `README.md`, `docs/seo-migration.md`, `docs/improvement-handoff.md` |
| Pages and indexing | `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/services/page.tsx`, `src/app/service-areas/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy-policy/page.tsx`, `src/app/terms-and-conditions/page.tsx`, `src/app/robots.ts`, `src/app/globals.css` |
| API handlers | `src/app/api/inquiries/route.ts`, `src/app/api/privacy/route.ts` |
| Content | `src/content/cities.ts`, `src/content/services.ts`, `src/content/site.ts`, `src/content/types.ts` |
| Shared components | `src/components/service-area-selector.tsx`, `src/components/service-page.tsx`, `src/components/ui.tsx`, `src/components/contact-form.tsx`, `src/components/layout.tsx`, `src/components/projects.tsx`, `src/components/privacy.tsx` |
| Shared and server logic | `src/lib/inquiry.ts`, `src/lib/privacy.ts`, `src/lib/tracking.ts`, `src/lib/server/inquiry-config.ts`, `src/lib/server/inquiry-store.ts` |
| Verification | `scripts/browser-check.mjs`. The former static-only `scripts/preview.mjs` was removed in favor of Next.js preview. |
