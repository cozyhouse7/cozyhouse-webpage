# Structured data validation report

Checked December 15, 2026 on a local production build. The code is in `src/lib/schema.ts`; the business and website entities are printed once per page by `src/app/layout.tsx`.

## What each page type carries

| Page type | Pages | JSON-LD entities |
| --- | --- | --- |
| Every page | 65 | HVACBusiness `#business`, WebSite `#website` |
| Homepage | 1 | WebPage |
| Service pages | 10 | WebPage, Service `#service` (provider `#business`, areaServed = 40 places, image), FAQPage (same text as the visible FAQ), BreadcrumbList |
| City pages | 40 | WebPage (primary image for cities with their own photos), Service `#service` (areaServed = that City or Place, an offer catalog of the 10 services without prices, project ImageObjects), FAQPage, BreadcrumbList |
| Contact | 1 | ContactPage, BreadcrumbList |
| About | 1 | AboutPage, BreadcrumbList |
| Services, Service Areas, Our Work | 3 | CollectionPage (Services and Service Areas include an ItemList of their links), BreadcrumbList |
| Other pages (customer stories, guides, legal, license, rebates, Mitsubishi) | 9 | BreadcrumbList |

Totals from `seo-audit.json`:

| Type | Pages |
| --- | --- |
| HVACBusiness | 65 |
| WebSite | 65 |
| BreadcrumbList | 64 |
| WebPage | 51 |
| Service | 50 |
| FAQPage | 50 |
| CollectionPage | 3 |
| ContactPage | 1 |
| AboutPage | 1 |

## The business entity

- **Identity:**
  - `@id`: `https://cozyhouseforever.com/#business`
  - name "Cozy House", legalName "Cozy House Forever Corporation", url, logo (ImageObject with size), image (crew photo), description;
  - telephone, email;
  - address: 3851 Charter Park Dr, Suite Q, San Jose, CA 95136.
- **areaServed:** all 40 service areas. 34 incorporated cities and towns are `City`. Alviso (in San Jose), Monta Vista, Mount Hamilton, New Almaden, San Martin and Stanford are `Place`, each inside its county or city.
- **Hours, map and profiles:** openingHoursSpecification (every day, 8:00–20:00), hasMap, and sameAs (Google Maps, Yelp, Facebook, Instagram).
- **hasCredential:** California contractor license #1119224, recognized by the Contractors State License Board, linking to the CSLB license page.
- **knowsAbout:** the main service topics.
- **hasOfferCatalog:** 10 services, each with its URL. No prices.
- **Not included on purpose:**
  - aggregateRating, review, priceRange, price, geo coordinates;
  - other "offices" or addresses.

## Checks

| Check | Tool | Result |
| --- | --- | --- |
| JSON-LD parses on every page | `scripts/seo-audit.mjs` | 65 of 65 |
| Every `@id` reference resolves on the page | `scripts/seo-audit.mjs` | No unresolved references |
| No price, review or rating properties | `scripts/seo-audit.mjs` | None found |
| FAQPage questions and answers appear word for word in the visible page | `scripts/seo-audit.mjs`, browser suite | 50 of 50 FAQ pages |
| No identical FAQ answers between city pages | `scripts/seo-audit.mjs` | None |
| Schema image URLs answer 200 with an image type | `scripts/seo-audit.mjs` | 101 of 101 |
| No staging or local host in the markup | `scripts/seo-audit.mjs` | None |
| Schema.org vocabulary | [validator.schema.org](https://validator.schema.org/) (code snippet of the rendered JSON-LD) | 0 errors, 0 warnings on all 11 pages tested: `/`, `/heating-heat-pump-installation/`, `/contact/`, `/about-us/`, `/services/`, `/service-areas/`, `/projects/`, `/service-areas/san-jose/`, `/service-areas/stanford/`, `/service-areas/heating-cooling-services-in-san-francisco/`, `/service-areas/pacifica/` |
| Google rich result eligibility | [Rich Results Test](https://search.google.com/test/rich-results) | Not run: it needs the live URL or a Google sign-in. Run it after launch (see `search-console-bing-checklist.md`). |

## Notes

- **FAQPage:** Google shows FAQ rich results only for well-known government and health websites, so expect no FAQ snippets. The markup is still valid and matches the page.
- **Breadcrumbs** are eligible for rich results.
- **City Service entities** describe Cozy House's service in that place. Their `provider` is the single business entity, so search engines see one company serving 40 places, not 40 businesses.
- **ImageObjects** on city pages are the project photos shown there, captioned with the project title and scope. `contentLocation` is the city where the work was done; nearby projects keep their own city.
