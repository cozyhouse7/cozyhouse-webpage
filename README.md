# Cozy House website

Local Next.js rebuild for Cozy House Forever Corporation, a residential HVAC and electrification contractor based in San Jose.

## Run locally

Use Node.js 22.13 or later from the Node 22 LTS line, or Node.js 24 or later. Run `node -v` before installing dependencies. On Windows, reopen Git Bash after installing a newer version so the shell picks up the updated PATH. [Node.js downloads](https://nodejs.org/en/download/)

```sh
npm install
npm run dev
```

Open [http://127.0.0.1:3000/](http://127.0.0.1:3000/). The development server binds to the local machine.

If you’re running from the original Codex workspace and Git Bash still reports Node 18, use the workspace’s portable Node installation. Run this from the `outputs/cozy-house` project directory.

```sh
export PATH="$(cd ../../work/node-v22.23.5-win-x64 && pwd):$PATH"
hash -r
node -v
npm install
npm run dev
```

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The production build prerenders the marketing pages and builds the inquiry and privacy API handlers. Preview serves the build at [http://127.0.0.1:3100/](http://127.0.0.1:3100/) with the same server features. Use `npm ci` for a clean install from the lockfile.

Copy [the environment template](.env.example) to `.env.local` when configuring the approved inquiry or tracking providers. The [integration handoff](docs/improvement-handoff.md) documents the setup, defaults and owner decisions.

## Structure

| Path | Purpose |
| --- | --- |
| `src/app/` | App Router pages, static route generation, site shell, sitemap and robots |
| `src/components/` | Shared navigation, page layouts, service cards, forms and client interactions |
| `src/content/` | Business information, service descriptions, cities, rebate providers, projects, reviews and types |
| `src/lib/` | Metadata, privacy, tracking, and server-side inquiry and consent handling |
| `src/app/globals.css` | Design tokens, reusable styling and responsive layouts |
| `public/images/`, `public/fonts/` | Local, optimized media and self-hosted font files |
| `scripts/` | Playwright/axe verification with isolated loopback fixtures |

## Update content

- **Business details and navigation** live in `src/content/site.ts`. Changes there update the shared header, footer and related page data.
- **Services** live in `src/content/services.ts`. Each entry includes a canonical path, hero image, benefits, process, FAQs and references to related services. Existing top-level routes are small wrappers. New `/services/<slug>/` pages export from the shared dynamic route.
- **Cities and ZIPs** live in `src/content/cities.ts`. Keep slugs stable. A city entry sets its county, nearby-location coordinates, likely provider, ZIP hints and editorial content. Rebuild after edits to generate routes and metadata.
- **Incentives** live in `src/content/rebates.ts`. Use administrator URLs and review the program and ZIP data when requirements or coverage change. ZIP results are provider leads, with overlapping providers shown where the local dataset contains shared ZIPs.
- **Projects and reviews** live in `src/content/projects.ts`. Add permission-cleared photos and a verified location to an individual project when available. Use short, accurately attributed review excerpts and only add ratings that can be confirmed.
- **Inquiry handling** uses shared validation in `src/lib/inquiry.ts`, `/api/inquiries/`, and a private SQLite record. Resend or the configured webhook must accept the inquiry before the form shows success. The external booking link, phone and email provide separate contact paths.
- **Service areas** use fixed regional copy on the homepage and service pages. The header city chooser opens an existing city page, and each city page gets its content from its URL.
- **SEO** uses the production domain as the public canonical origin. See [the migration guide](docs/seo-migration.md) and [the exact WordPress URL mapping](docs/wordpress-url-map.csv) before a future cutover.

## Verify locally

```sh
npm run build
npm run test:browser
```

`npm run test:inquiry` checks the inquiry API without a build: it loads the route handler directly (Node.js 22.18 or later), exercises a loopback webhook and a mocked Resend API, and stores synthetic receipts in a temporary SQLite file. It covers delivery, retries, duplicates, concurrent submissions, origin and input checks, rate limits, webhook timeouts and missing configuration.

The browser script starts its own loopback-only Next.js server and uses Microsoft Edge by default. Inquiry delivery uses a loopback receiver and a temporary SQLite database. Analytics scripts are intercepted in the browser. Set `BROWSER_CHANNEL` or `BROWSER_PATH` to use another Chromium browser. Set `TEST_BASE_URL` for read-only coverage of an already running localhost server, or `TEST_SCREENSHOTS` to save screenshots.

The script covers 360, 375, 390, 768, 1024 and 1440 px, sitemap pages and metadata, the legacy heat-pump redirect, internal links, keyboard navigation, fixed regional copy, city-page routing, inquiry delivery and failure, optional SMS evidence, privacy and tracking choices, ZIP lookup, and automated WCAG A/AA checks.

## Content and integration status

- The project writeups summarize real work described in customer reviews first located on the company’s WordPress homepage. The sources do not identify exact project cities or pair the projects with verified photos. Those fields are ready for company-approved evidence.
- Google reviews are short attributed excerpts. The review action uses the verified profile until the owner provides its direct review-request link.
- Live inquiry and analytics configuration depend on the owner’s chosen provider settings. The form records consent internally and does not send SMS.
- Current incentive funding, amounts and address-level eligibility are confirmed with the program administrator. The site contains no claimed incentive amounts or real-time eligibility decisions.
- The local server applies the permanent cooling-to-heating heat pump redirect. The existing HVAC repair URL remains an indexable guide. Verify these responses against the migration map on the future host.

## Asset credits

The Cozy House logo, crew photo and existing service imagery come from the [Cozy House website](https://cozyhouseforever.com/). The electrical-panel service illustration is [Close-up of Electrical Circuit Breakers Panel by Elite Power Group](https://www.pexels.com/photo/close-up-of-electrical-circuit-breakers-panel-38171184/), under the [Pexels License](https://www.pexels.com/license/). Manrope (all text, at weights 400 and 500) is a variable font loaded with `next/font/local`; its SIL Open Font License file is in `src/app/fonts/`. It stands in for the proprietary typeface named in `DESIGN.md`.
