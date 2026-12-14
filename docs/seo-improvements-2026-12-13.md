# SEO improvements: implementation log (December 13, 2026)

Branch `seo-improvements`, started from `main` at `63d6588`. Source: the Cozy House AI handoff package (prompt, launch brief, 40x10 matrix, 65-page audit, Google 400 results). Nothing here is deployed. Production cutover, account changes and live test leads need owner approval.

## Implemented in code

| Area | Change | Brief reference |
| --- | --- | --- |
| Project stories | `/projects/` now links to all three stories. Each service page lists the stories relevant to it, and each story links back to every related service. Inbound pages: gas furnace to heat pump 0 → 4, multi-room ductless 0 → 3, heat pump and panel 0 → 3. | §11, P1 Projects |
| Service → area links | Service pages list the areas whose pages recommend that service, plus the six hub cities, instead of the same six for every service. Service-to-area links in main content went from 60 to 162 of 400 pairs, and all 40 areas now have at least one service page linking to them (previously 6). San Francisco went from 1 referring page to 4. | §10, P1 Directory |
| Homepage | Title `HVAC & Electrical Contractor in San Jose, CA \| Cozy House`. H1 `Heating, Cooling & Electrical Services in San Jose, CA`. Hero and meta description open with "Based in San Jose, serving the Bay Area." | §7 |
| Rebate ZIP lookup | Singular and plural wording ("1 local utility program"). ZIPs outside California (such as 10001) say so, hide the California-only programs and link to service areas. California ZIPs not on the service list say the ZIP isn't on the list and point to the bill-based check. Service availability and incentive eligibility are worded separately. | §13, P1 Rebates |

## Verified

- Fresh crawl of the local production build from its sitemap: 65 pages, all HTTP 200, one H1 each, unique titles and descriptions, canonical and og:url equal to the production URL, no noindex. Same 65 URLs as the staging audit; no pages added or dropped.
- Area-to-service links in main content: 121 of 400, matching the audit.
- The site's own `robots.txt` allows all crawlers (except `/api/`) and points to the production sitemap. The staging Googlebot block is therefore a hosting setting, not in this code.
- The `/cooling-heat-pump-installation/` permanent redirect, `/duotwork-repair/` and `/service-areas/monte-vista/` are unchanged.
- Lint, typecheck, unit tests, production build and the browser suite (with the mock receiver) pass.

## Second pass: owner answers (December 13, 2026)

| # | Question | Answer | Result |
| --- | --- | --- | --- |
| 1 | San Francisco | Served as an additional city | One coverage source in `src/content/site.ts`: Santa Clara and San Mateo counties plus the City of San Francisco. Business and all ten Service schemas now use the same `areaServed`. Footer, homepage, About, Services, service pages and contact details say "plus San Francisco." |
| 2 | Hours | As on Google | Google Business Profile shows every day, 8 AM–8 PM (checked December 13, 2026). Shown with the phone and email on Contact and the homepage, and added to the business schema as `openingHoursSpecification`. |
| 3 | Office visits | No | Footer address now reads "Office only, no walk-ins. We come to you." The Business Profile still shows the street address; hiding it is an owner action in the profile (service-area business setting). |
| 4 | Repairs | $75 diagnostic, credited toward the repair; book by phone or contact form | Furnace and AC repair pages state the fee in the cost FAQ, the reasons list and the closing call to action. Their buttons open the contact form with the repair service chosen. The repair guide and Contact page explain that online booking is for free installation estimates. |
| 5 | Pricing | No public pricing | No cost sections added. |
| 6 | Project details | Owner will supply | Waiting for job records and photo permission. |
| 7 | Labor warranty | Depends on the manufacturer | "Up to 12-Year Labor Warranty" and "extended labor warranty options" claims replaced with "Labor coverage depends on the equipment manufacturer and its warranty program." The Mitsubishi page keeps the manufacturer's up-to-12-year parts coverage. |
| 8 | (916) 505-9051 | EcoHome program | San José Clean Energy's EcoHome Network directory now lists Cozy House with (408) 888-4959, heat pump HVAC and heat pump water heaters, and EcoHome Payment Plan eligibility. The 916 number no longer appears there, so it is treated as outdated. The listing is linked from Financing and noted on About. The directory shows cozyhouseforever@gmail.com while the site uses operator@cozyhouseforever.com; align them if one address should be public. |
| 9 | Team | Can be shown | Needs staff names, roles, photos and training details. |
| 10 | Access and tests | Will give access; tests approved | Account access pending. Test inquiry and booking: see the test log below. |
| 11 | Coverage exceptions | None | Every service is offered in every area. `docs/seo/coverage-matrix-2026-12-13.csv` marks all 400 pairs as offered and records current link status. |
| 12 | Technical reviewer | Admin | Technical claims on service pages are reviewed by the Cozy House office administrator. No "reviewed by" line is shown on pages until a review has actually taken place. |
| 13 | AI crawlers | Owner left it to us | No change. Search engines and AI search tools stay allowed, and training opt-outs (GPTBot, Google-Extended) are not set. Blocking training would not stop an AI tool from reading a link a user gives it, and allowing them keeps the site eligible to be cited. Revisit if the company prefers to opt out of model training. |

## Test log (owner approved, December 13, 2026)

Both tests used labeled, non-personal details: name "TEST Website Check", phone (408) 555-0100 (reserved fictional number), email website-test@example.com (reserved test domain). SMS and marketing consent were left unchecked. Please delete both records after confirming them.

| Test | Where | Result | Owner to confirm |
| --- | --- | --- | --- |
| Website inquiry | Staging contact form, Heat Pump Installation, ZIP 95136 | Form showed its success message; `POST /api/inquiries/` returned 201 (delivery accepted by the server) | The inquiry arrived exactly once in the configured inbox or CRM |
| Online booking | Housecall Pro booking link used by the site: Heating & Air Conditioning > Free estimate for HVAC installation, Wednesday, December 16, 2026, 5:00 PM arrival window, office address | Housecall Pro showed "Your booking was successful" | The job appears in Housecall Pro with the TEST note; cancel it so no one is dispatched |

## Updated coverage matrix

`docs/seo/coverage-matrix-2026-12-13.csv` keeps the handoff's 400 rows and columns:

- Service availability: offered in every row (owner answer 11).
- Area and service link columns: recomputed from the local crawl (121 area-to-service, 162 service-to-area).
- Landing page: the service page is proposed for each service query, pending Search Console data.
- Google position: "Not in top 10" for the 40 baseline queries (none showed cozyhouseforever.com); "Unknown" elsewhere. Maps rank and leads: "Unknown" until account access.

## Still open

| Item | Needs |
| --- | --- |
| Case studies with city, model, cost and timeline; locations for the three stories | Job records and photo permission (answer 6) |
| Team section on About | Staff names, roles, photos, training (answer 9) |
| Area-specific local content for the 40 areas | Documented local jobs, permits or measurements |
| Search Console, GA4, Bing, Business Profile, Hostinger | Account access (answer 10) |
| Hide the street address on the Business Profile | Owner action in the profile (answer 3) |
| Keyword volumes, competitor review, AI visibility and Maps rankings | Research tools and account access |
| Lighthouse medians | Not run yet |
| Migration cutover | Explicit owner authorization |
