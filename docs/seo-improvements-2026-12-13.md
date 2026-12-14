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

## Not done, and why

| Item | Reason |
| --- | --- |
| Pricing sections (§12) | Need the company's real price ranges or approved quotes. |
| Case-study pages with city, model, cost and timeline (§11) | Need job records and photo consent. The three stories' locations stay undisclosed until checked against records. |
| Area-specific local content for all 40 areas (§8) | Each assignment needs verified local work, permits or measurements. Writing it without records would be invented. |
| Repair booking split, fees and credits (§20, P1 Repair) | Need the diagnostic fee, repair credit terms and the Housecall Pro repair route. |
| Opening hours in schema and on the site (§17) | Need verified hours. |
| Single coverage source (business: 3 counties, services: 2) | Needs a decision on San Francisco (question 1). |
| Keyword volumes, competitor review, AI visibility tests, Maps rankings (§5, §6, §16) | Need research tools and owner-approved accounts. The handoff's Google 400 file is the saved baseline. |
| Google Business Profile, listings, Search Console, GA4, Bing (§14, §15, §21) | External accounts; changes need owner access and approval. |
| Lighthouse medians (§19) | Not run in this pass. |
| Migration cutover (§22) | Requires explicit owner authorization. |

## Owner questions

1. **San Francisco:** does dispatch serve San Francisco? The site has a San Francisco page and the business schema lists San Francisco County, but the service schema and homepage copy name only Santa Clara and San Mateo counties.
2. **Hours:** what are the regular and holiday hours?
3. **Address:** are customers received at 3851 Charter Park Dr, Suite Q, or should the Business Profile hide the address as a service-area business?
4. **Repairs:** what is the diagnostic fee, is it credited toward a repair, and what appointment windows are offered? Should repair requests use a separate Housecall Pro route?
5. **Pricing:** can you share real price ranges or anonymized quotes for heat pumps, mini splits, furnaces, AC, panels, heat pump water heaters and ductwork?
6. **Projects:** for the three customer stories and the gallery jobs, can you confirm the city, month, equipment model, capacity, permits, timeline and approved cost from job records, and confirm photo permission?
7. **Warranty:** which installations qualify for the up-to-12-year labor coverage, and who provides it?
8. **Phone numbers:** is (916) 505-9051 (in an older EcoHome document) a program-specific number or outdated?
9. **Team:** can staff names, photos and training be shown on the About page?
10. **Access:** please arrange access to Google Search Console, GA4, Bing Webmaster Tools, the Business Profile and the Hostinger staging settings, and say whether labeled test leads and a Housecall Pro test booking may be sent.
11. **Coverage matrix:** every row in the 400-pair matrix is marked "Confirm coverage." Which services are not offered in which areas?
12. **Technical reviewer:** who should approve technical claims on the service pages?
13. **AI crawlers:** all crawlers are currently allowed. Do you want any training preference changes (for example GPTBot or Google-Extended)? Search crawlers would remain allowed.

## Next code steps once answers arrive

- One coverage list used by the header, pages, forms, ZIP lookup and `areaServed`.
- Opening hours on Contact and in `openingHoursSpecification`.
- A case-study template for project stories (city, month, property type, challenge, equipment, work, timeline, cost, photos, result).
- Cost sections per service, and the separate repair route.
