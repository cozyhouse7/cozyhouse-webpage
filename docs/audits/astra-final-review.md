# Cozy House website launch review

November 25, 2026 · San Jose, California · Local Next.js production build

## Launch assessment

The rebuilt site gives homeowners a clear path from a service or city page to an estimate, phone call or booking. The main migration risk was a real change in search eligibility. The public HVAC repair page permits indexing, while its local successor instructed search engines to exclude it. The revised site retains the established URL as an indexable guide. The other major migration change, consolidation of the two heat-pump pages, now works through a permanent server redirect.

**Ready for owner acceptance. Hold public cutover until inquiry delivery, business claims and cutover routing have been verified in the intended hosting environment.** The local tests cover the application side of those workflows. The production CRM, booking calendar, messaging provider and analytics accounts were outside the test boundary.

## Findings and dispositions

| Priority | Finding and evidence | Visitor or business impact | Disposition |
| --- | --- | --- | --- |
| P1 | The live repair page had a self-canonical and permitted indexing. The local page carried `noindex` and was missing from the sitemap. | A migration would make an established service URL ineligible for search. Historical clicks are unknown. | With owner approval, added diagnostic guidance, retained the original URL, linked from Services, and included it in the sitemap. |
| P1 | The published cooling heat-pump URL served a local 200 handoff page despite a documented permanent move. | Old links landed on an extra page and crawlers received an indirect consolidation signal. | Implemented and tested a one-hop 308 to the heating heat-pump installation page. |
| P1 launch gate | Inquiry success depends on a configured receiver, private SQLite storage and a durable acceptance receipt. | A misconfigured host cannot deliver leads submitted through the form. | Verified the delivery contract against a local receiver. Owner approval and a commissioning test on the intended infrastructure remain necessary. |
| P2 | At 390 px, Tab after the last mobile menu link focused the hero CTA while the menu still covered its heading and description. | The user's visual context and keyboard position diverged. | Close the outer disclosure when focus leaves it. Added a regression check and verified Escape within the nested menu. |
| P2 | At 1440 px, the long county list vertically centered its introductory heading below the viewport. The hero action linked back to the same URL without moving the user. | It took extra scrolling to understand the directory or reach the city list. | Top-aligned the columns and linked “Find your city” to the directory section. |
| P2 | The header loaded a 1920 × 1080 logo. The form imported a 36 KB service-content source file to display ten names. Lighthouse selected a 960 px crew photo on its emulated phone. | Every page paid for the oversized header asset. Estimate pages shipped editorial content again as JavaScript. | Generated a lossless WebP encoding of the resized authentic logo, passed service IDs and labels from the server, and added a 768 px crew image from the original photo. |
| P2 | About navigation went through a redirect. Rebate navigation used a duplicate route declaring another URL as canonical. | Extra routing work and inconsistent internal search signals. | Linked directly to the canonical About page and to the correct rebate and financing sections. Existing external entry URLs still resolve. |
| P3 | Privacy choices referred to a “saved city,” although the city selector navigates by URL. San Jose installation copy referred to permits without a city source. | Homeowners received inaccurate storage information and had to find the local authority themselves. | Corrected the storage copy and linked the San Jose page to the city's placement and permit guidance. |

No P0 defect surfaced in the local checks.

## Visual review and homeowner journey

1. **Start on the homepage.** At 360 px, the opening screen shows the service, geography, estimate action and phone link above the crew photograph. The brand and hierarchy carry through to desktop, where the photograph sits alongside the copy.
2. **Choose a service.** The mobile Services disclosure exposes links to individual services and a separate Indoor Air Quality control for its four offerings. Keyboard users can dismiss one level at a time and continue into the page.
3. **Compare scope and next steps.** The installation page places booking and phone actions together. The service template distinguishes repair contact, available warranty options and program guidance by service. Booking was checked through its public destination without creating an appointment.
4. **Check project evidence.** The portfolio identifies the homeowner review behind each summary. The ductless retrofit links to its service and accurately states that the source omits the city. Project-specific photographs and signed-off city details would improve trust.
5. **Request an estimate.** The contact hero links directly to the form past the office information. An empty submission focuses the name field and displays specific field errors. Phone, email and the optional SMS checkbox remain distinct choices.
6. **Receive confirmation.** The pictured success state used an intercepted local response. The separate fixture suite exercised the actual Next.js handler, authenticated loopback receiver, receipt database, failure state and duplicate handling.

![Six views from the homeowner journey](evidence/estimate-journey.jpg)

![Mobile keyboard navigation before and after](evidence/keyboard.jpg)

![Service-area directory before and after](evidence/directory.jpg)

![Repair page, city page and ZIP result](evidence/local-services.jpg)

The visual sample included the homepage, Services, heat pumps, indoor air quality, directory, San Jose, rebates, project index and detail, About, Mitsubishi and Contact at 360, 390, 768, 1024 and 1440 px. The full browser suite separately checked every canonical page for overflow, headings and missing images. [Desktop page views](evidence/desktop-pages.jpg) · [Mobile page views](evidence/mobile-pages.jpg)

## Architecture, security and implementation

The inspected root contains the App Router, package manifest and lockfile. The shell default was Node 18, below the declared engine range. Verification used the project's portable Node 22.23.5 with Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 3.4.19, Playwright Core 1.61.1 and axe-core 4.14.1. Marketing pages prerender. Two dynamic endpoints handle inquiry delivery and privacy configuration.

| Surface | Purpose and review |
| --- | --- |
| Shared shell | Header, footer, phone and estimate links, city dialog, mobile disclosure, dropdowns, skip link and breadcrumbs. CSS tokens govern color, spacing and type. DM Sans and Manrope are self-hosted. |
| Services and locations | Ten service pages use shared cards, service-specific details, actions and FAQs. Forty city pages use static route parameters, location-specific planning copy, relevant services, providers and nearby communities. |
| Trust and business information | About, Mitsubishi, licensing, three project summaries and a project index explain credentials and work. The homepage's business schema uses the company's published identity and contact details. |
| Decision and conversion tools | Rebate search uses local ZIP data and administrator links. Home and Contact share validation and optional consent. The booking link opens Housecall Pro. Privacy and terms describe the connected workflows. |
| Server boundaries | The form now receives only the fields it displays. The API validates selections against the same service records. Webhook credentials and SQLite stay server-side. Dynamic privacy output exposes the configured public measurement identifiers and sends a private, no-store response. |

The inquiry handler bounds request size, validates typed fields and origin, uses parameterized storage operations, and disables webhook redirects. The SQLite store uses keyed digests, a retention window, transactional reservation and idempotency. Structured data serializes project-owned records and escapes the less-than character. The npm registry returned **zero known production dependency advisories** for the installed lockfile on the review date. Runtime protection still depends on a private writable disk, a trusted origin and proxy configuration.

The original project had no Git repository, no plural `AGENTS.md`, and an empty singular `AGENT.md`. A pre-edit source archive preserves source, docs, lockfile, public assets and configuration. It excludes reproducible dependencies, build outputs and the compiler cache. SHA-256 `410117AA4EB72123C47895E540D2046D2E74940A939F2C5D9AC77A7F9CF96D44`.

## Search and migration

All **51 public WordPress page-sitemap paths** matched the local migration map. Fifty retain a canonical destination at their original path. The cooling heat-pump path redirects to the equivalent heating and cooling installation service. The legacy `/#contacts` fragment still resolves. Preserve the historic spelling of `/duotwork-repair/`. [Public WordPress sitemap](https://cozyhouseforever.com/page-sitemap.xml) · [Google site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)

The local sitemap contains **65 canonical pages**. A separate HTML crawl reached all 65 by following links from the homepage. It checked unique titles and descriptions, production canonicals, Open Graph URLs, index directives, one main H1, social-image files and internal fragments. Structured data parsed as one HVACBusiness, 64 BreadcrumbList records and ten Service records. Breadcrumb positions and terminal URLs matched the rendered pages. These checks establish crawlability and markup consistency. Search-engine indexing, rich-result display and AI citations require external observation.

San Jose, Santa Clara and the Peninsula pages share a template but differ in planning questions, utility guidance and linked services. The clearest local content opportunity is approved evidence of an actual installation with a city, equipment and customer permission. For the intent “heat pump installation San Jose,” Air Care's installation page connects its scope to named nearby projects. Cozy House currently has review-backed summaries and should add this detail only where records support it. Rebate lookup appropriately sends homeowners to the administrator for address-level eligibility. [Air Care installation page](https://aircareheatandcool.com/services/heat-pumps/installation) · [San José permit guidance](https://www.sanjoseca.gov/businesses/development-services-permit-center/start-your-project/single-family-duplex-properties/air-conditioning-heating-fireplaces) · [SJCE EcoHome](https://sanjosecleanenergy.org/ecohome-rebate/) · [SVCE Home Rebates](https://www.svcleanenergy.org/home-rebates/)

Treat “furnace repair San Jose,” “ductless mini split installation San Jose” and location-specific heat-pump installation as existing page intents to monitor. The review established no search volume, organic position or forecast for them. Protecting known public URLs takes precedence over creating new city/service combinations.

## Plugin coverage

| Plugin | What it contributed |
| --- | --- |
| Product Design | Used its audit workflow on the running local Next.js site. Captured current desktop and mobile screens, inspected the rendered flow, and compared the affected states at matching sizes. |
| Context7 | Retrieved Next.js 16.4.5 documentation, the closest indexed patch to 16.4.6, for metadata, permanent redirects and serializable server-to-client props. Also queried React 19.3.1, Tailwind v3 and TypeScript 5.9.3 for focus handling, responsive and focus styles, and bundler/no-emit settings. Verified implementation behavior locally. |
| OpenSEO | Authenticated successfully. Its project list was empty. Search Console, keyword metrics, live SERPs and AI visibility research require a project. Creating one or saving an audit would change the connected account, outside the read-only brief. Public sitemap, source-page and competitor reads supplied the migration and qualitative content evidence. |

## Verification

| Check | Executed result |
| --- | --- |
| Build and static checks | ESLint with zero warnings, TypeScript no-emit and the Next.js webpack production build passed. Next generated 73 static outputs including framework and metadata routes. No application dependency or lockfile changed. |
| Responsive browser checks | Headless Microsoft Edge passed 65 pages at 360, 375, 390, 768, 1024 and 1440 px. The site retained one main heading per page and passed overflow and image-load checks. Service CTA labels were also tested at 320 and 1280 px. |
| Accessibility and interaction | Axe reported zero violations across 24 representative pages at 375 px using WCAG A/AA tags through 2.2. Keyboard checks covered the skip link, disclosures, nested offers, Escape, focus return, form errors, FAQ and section anchors. Screen-reader speech, real touch hardware, Safari and Firefox remain unverified. |
| Leads and consent | A temporary SQLite database and loopback webhook verified acceptance, rejection, both SMS choices, duplicate handling, input validation and rate limits. Intercepted vendor scripts exercised grant, revocation, Global Privacy Control and conversion events. No real inquiry, SMS or booking was sent. |
| Crawl and HTTP | All 65 pages were reachable with unique metadata and working internal fragment targets. Eight distinct social images resolved. The repair guide returned 200, the old cooling URL returned 308, slash normalization returned 308, and an unknown path returned 404. Privacy configuration returned private, no-store. |
| External links | Of 23 distinct public HTTP destinations, 16 returned 200, including booking. Six rejected the automated reader with 403 and one closed the connection. These responses do not establish broken links. Independent web reads confirmed the SJCE EcoHome and San José permit pages. Recheck municipal, utility and Yelp destinations in a browser before cutover. |
| Recovery and review | Compared the final source tree with the pre-edit archive. All original source files were present. The package manifest, lockfile, logo master and original photographs were preserved. |

An early Edge run reported a suspended network. A later run exposed a test that still assumed the mobile menu stayed open after an outside click. The updated test checks dismissal and explicitly reopens the menu. The complete final run passed. [Build, browser and measurement records](verification.zip)

### Mobile performance

Lighthouse 13.6.0 used simulated mobile throttling and a 412 × 823 viewport at a 1.75 device pixel ratio on loopback. Each row is one navigation. Local timing varies with machine load and does not establish a production percentile.

| Page and build | Performance / 100 | First content | Largest content | Blocking time | Layout shift | Transferred |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage, before | 81 | 1.23 s | 2.95 s | 554 ms | 0.0000 | 509.3 KiB |
| Homepage, final | 90 | 0.97 s | 2.82 s | 265 ms | 0.0001 | 462.6 KiB |
| Heat pump installation, final | 96 | 0.77 s | 2.55 s | 144 ms | 0.0257 | 353.5 KiB |
| Contact, final | 97 | 0.76 s | 2.55 s | 66 ms | 0.0115 | 304.5 KiB |

Homepage transfer fell from 521,561 to 473,680 bytes, about 9.2%. The browser selected the new 50,276-byte crew photo in place of the 74,490-byte version. The header logo fell from 33,179 to 18,162 bytes. Transferred JavaScript fell from 174,247 to 165,317 bytes in the recorded navigations. The hero image is discoverable in the initial HTML and loads eagerly with high priority.

The final homepage's simulated largest contentful paint was 2.82 seconds. Its production response time, caching and visitors' devices can change that result. Real-user LCP, interaction to next paint (INP) and cumulative layout shift require field data. Total blocking time is the lab measurement available here.

## Changed files

- **Migration and content.** `src/app/repair-hvac-system/page.tsx`, `src/app/cooling-heat-pump-installation/page.tsx`, `src/app/services/page.tsx`, `src/app/service-areas/[city]/page.tsx`, `src/content/site.ts`, `docs/wordpress-url-map.csv` and `docs/seo-migration.md`.
- **Navigation and visual UX.** `src/components/mobile-menu.tsx`, `src/components/layout.tsx`, `src/app/service-areas/page.tsx`, its CSS module, `src/components/privacy.tsx` and the recognized directory fragment in `src/lib/tracking.ts`.
- **Form and media.** `src/app/page.tsx`, `src/app/contact/page.tsx`, `src/components/contact-form.tsx`, `src/app/api/inquiries/route.ts`, `src/lib/inquiry.ts`, `src/content/services.ts`, `src/content/home.ts`, `public/images/cozy-house-header.webp` and `public/images/crew-768.webp`.
- **Guidance and verification.** `AGENTS.md`, `README.md`, `scripts/browser-check.mjs`, and this audit and screenshot evidence under `docs/audits/`.

## Cutover checklist

- [ ] **Owner and operations.** Approve the receiver, notification routing, retention, HMAC key, private persistent disk, trusted proxy header and public origin. In an approved staging environment, confirm the receiver durably accepts the request and the designated team sees it. Verify fallback contact methods, failure handling and duplicate protection. Serve the Next.js production build with its API routes. The old `out/` directory cannot serve this workflow.
- [ ] **Business claims.** Confirm active license classifications, current insurance, Mitsubishi status, warranty terms, service coverage, review attribution and permissions. The public site corroborates the license number. The state link returned a lookup form and did not independently establish current status. Confirm booking availability with the owner. [CSLB license lookup](https://www2.cslb.ca.gov/onlineservices/CheckLicenseII/CheckLicense.aspx)
- [ ] **Privacy and messaging.** Have the owner validate notices, record retention, opt-out operations, tracking identifiers and optional SMS practices against the actual providers. Keep production tags disabled until consent, vendor settings and duplicate conversions have been checked. Review receipt and recovery behavior with the selected CRM.
- [ ] **Search baseline.** Export Search Console landing pages and queries, including seasonal traffic if available. Reconcile those URLs and any externally linked pages against the 51-row public sitemap inventory. Preserve inbound links to service and city pages. Confirm remaining WordPress sitemap aliases at the host.
- [ ] **Hosting acceptance.** Check HTTPS and host variants, one-hop permanent redirects, canonical host, slash normalization, cache headers, real 404 responses, social images, robots and sitemap on the intended hostname. Validate selected public URLs in Search Console and Google's Rich Results Test when a permitted host is available.
- [ ] **After an authorized launch.** Submit the canonical sitemap. Compare organic clicks and impressions, crawl errors, actual inquiry receipts and conversion counts against the recorded baseline. Monitor field LCP, INP and CLS by device when enough real-user data accumulates.
