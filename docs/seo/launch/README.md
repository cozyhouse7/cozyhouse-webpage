# Final pre-launch SEO and AI visibility pass

December 15, 2026, branch `seo-city-photos`. Everything here was checked on a local production build (`npm run build` and `npm run preview`). Nothing was published, and no DNS settings, Hostinger settings, staging protections or external business profiles were changed.

| File | What it is |
| --- | --- |
| `README.md` (this file) | The change summary, remaining issues and the recommendations that need outside access |
| `city-verification.csv` | One row per service area page (40): title, description, H1, canonical, projects, sections, FAQ, schema, links |
| `structured-data-report.md` | Structured data on every page type, with the validator results |
| `performance-report.md` | Lab Core Web Vitals on phone and desktop |
| `owner-facts-to-confirm.md` | Facts the owner should confirm before or after launch |
| `search-console-bing-checklist.md` | What to do in Google Search Console and Bing Webmaster Tools after launch |
| `seo-audit.json`, `vitals.json` | Raw output of the two check scripts |
| `../../launch-checklist.md` | The production migration checklist (updated) |

Run the checks again at any time with a local server running:

```powershell
node scripts/seo-audit.mjs http://127.0.0.1:3100 docs/seo/launch
```

```powershell
node scripts/vitals-check.mjs http://127.0.0.1:3100 docs/seo/launch/vitals.json
```

## What changed

### All 40 service area pages

- **Title and description:** each page has its own title, built around the services most asked for in that place. For example: "HVAC & Heat Pump Installation in San Jose, CA | Cozy House" and "HVAC & Mini Split Installation in Pacifica, CA | Cozy House". Titles are 42–65 characters, descriptions 118–166, and all 40 are unique. URLs are unchanged.
- **One H1:** "Heating & Cooling Services in [City], CA" (it was "Heating & cooling in [City], CA").
- **New section, "HVAC in [City]: What to Know":**
  - An answer-style first paragraph that states which services Cozy House provides there.
  - Four short facts about the place: the kind of homes, the local climate pattern, who issues the building permit, and the electricity provider.
  - The facts are in `src/content/city-local.ts`, written from public, checkable information (city and county jurisdictions, housing history, utility service areas). They include no prices and no Title 24 climate zone numbers.
- **New section, "Why Homeowners in [City] Choose Cozy House":** six cards built from verified company facts and the page's own data:
  - the CSLB license and the San Jose base;
  - the number and type of projects completed in that city, or the nearby cities whose work is shown;
  - the permit office for that address;
  - the EcoHome Network listing (San José Clean Energy area) or that area's electricity provider;
  - Mitsubishi Diamond Contractor, with the Mitsubishi models actually installed in that city where there are any;
  - free estimates and hours.

  No "best" or "#1" claims, and no reviews.
- **New local FAQ ("HVAC Questions in [City]"), 7 questions per page.** Each answer starts with the direct answer. No pricing.
  - Services offered.
  - Permits: issued by the right city, town, county or San Francisco DBI office.
  - Incentives: from that address's electricity provider.
  - Replacing a gas furnace with a heat pump: worded for the local climate.
  - One question specific to the place. Examples: Eichlers in Sunnyvale, HOA approval in Foster City, salt air in Pacifica, Silicon Valley Power in Santa Clara, Stanford land approvals, county permits in San Martin.
  - Local work or Mitsubishi installations.
  - Getting an estimate.

  The audit confirms that no FAQ answer is repeated word for word on two city pages.
- **Projects:**
  - "Our Work in [City]" now shows only that city's own projects.
  - Where a city has fewer than three, the nearest cities' projects appear under a separate "Projects Near [City]" heading. Cities with no photos of their own show only "Projects Near [City]".
  - Every card names the city where the work was done, so no project is presented as local when it isn't.
  - Photo alt text now ends with the city (for example "… in Saratoga, CA").
- **Links:**
  - "Nearby communities" now lists the six closest service areas in any county, so San Francisco and the county-edge cities link to their real neighbors, plus a link to all service areas.
  - The Why Choose section links to License & Insurance, the Mitsubishi Diamond Contractor page and Contact.
- **Faster first view on phones:** the city hero photo is preloaded in AVIF at the size each screen uses. Phone LCP on city pages dropped from about 2.33 s to 2.10 s, and each screen still downloads only one hero file.

### Structured data (all pages)

There is now one business entity and one website entity, defined once in the root layout and referenced by `@id` everywhere else. Details are in `structured-data-report.md`.

- **HVACBusiness** (`https://cozyhouseforever.com/#business`):
  - name, legal name, URL, logo, image, description, telephone, email;
  - the San Jose office address, which is unchanged;
  - all 40 service areas (City for incorporated cities, Place for Alviso, Monta Vista, Mount Hamilton, New Almaden, San Martin and Stanford);
  - opening hours, the map and social profiles;
  - the CSLB license as a credential;
  - an offer catalog of the 10 services, with no prices.
- **WebSite** (`#website`).
- **Pages:**
  - WebPage, plus a Service and FAQPage on every service page;
  - WebPage, Service (areaServed = that place), FAQPage and project ImageObjects on every city page. Nearby projects carry their own city as `contentLocation`.
  - ContactPage, AboutPage and CollectionPage for Services, Service Areas and Our Work.
  - BreadcrumbList on every page except the homepage.
- No reviews, ratings, prices or self-serving review markup anywhere.

### New check scripts

- `scripts/seo-audit.mjs` crawls every sitemap page and checks:
  - status, one H1, a unique title and description, a self-referencing canonical, Open Graph tags and `lang`;
  - that JSON-LD parses and every `@id` resolves;
  - no price, review or rating markup;
  - that FAQPage text matches the visible questions and answers;
  - no duplicate FAQ answers between cities;
  - that every internal link answers 200 with no redirect, and that no page is an orphan;
  - that every schema image loads;
  - no staging or local host anywhere in the HTML.

  It writes `city-verification.csv`.
- `scripts/vitals-check.mjs` measures lab LCP, CLS and an INP estimate on phone (throttled) and desktop.
- The browser suite (`npm run test:browser`) has new checks:
  - the new H1;
  - the separate "Projects Near" heading;
  - that Belmont's own gallery shows only Belmont work;
  - the local sections on San Jose, Pacifica and Stanford;
  - FAQPage text matching the visible FAQ;
  - no price or review markup.

### Kept as it was

- All project photos and descriptions.
- The general customer reviews on the homepage, service pages and Our Work.
- The three customer stories.
- Forms, contact details, navigation, the design and every URL.

No case study pages, "Common HVAC Problems" sections, city review sections, pricing or new offices were added.

## Verification results

- **City pages (`city-verification.csv`):**
  - All 40 return 200.
  - Each has one H1, a self-referencing canonical, the local facts and Why Choose sections, and 7 FAQs whose FAQPage markup matches the visible text.
  - Each has 10 service links, 6 nearby-city links, and links to Services, Our Work, Contact and Service Areas.
  - No issues.
- **Photos on city pages:**
  - 22 places have their own photos; 18 show nearby projects only.
  - There are 149 project card placements: 84 own and 65 nearby. Counting the extra photos inside cards, that is 163 photos.
  - These come from 79 city project entries (86 image files) plus 5 gallery projects tagged with their city.
  - Every photo has unique, descriptive alt text that includes brand and model where the owner's description gave it.
  - Photos are lazy-loaded below the fold, served as AVIF with a WebP fallback in responsive sizes, and set in fixed-ratio frames, so they cause no layout shift.
- **Whole site (`seo-audit.json`):**
  - 65 pages and 65 internal link targets: no broken links, redirects, orphan pages, duplicate titles or descriptions, or staging links.
  - 101 schema images load.
- **Schema.org validator:** 11 page types (home, service, contact, about, services, service areas, Our Work, and the San Jose, Stanford, San Francisco and Pacifica city pages) returned 0 errors and 0 warnings.
- **Core Web Vitals (lab):** all 20 measurements are within LCP 2.5 s, CLS 0.1 and INP 200 ms. See `performance-report.md`.
- **Repository checks:** lint, typecheck, 98 unit tests, production build, and the browser suite (65 routes, axe WCAG A/AA on 24 pages) all pass.
- **Crawling:**
  - `robots.txt` allows all crawlers (Googlebot, Googlebot-Image, Bingbot, OAI-SearchBot, PerplexityBot and others) except `/api/`, and lists the sitemap.
  - AI-training permissions were not changed.
  - The sitemap lists all 65 pages, including all 40 cities and every service.
  - Every page has `lang="en"`.
  - `COZY_NOINDEX=1` still keeps staging out of search results when set.

## Remaining issues

1. **Staging's `robots.txt` blocks Googlebot.** That is Hostinger's staging rule, not the site's. The production domain must not carry it; this is checked in the launch checklist.
2. **Rich Results Test not run yet.** It needs a public URL or a Google sign-in. Run it on the live URLs after launch.
   - Google shows FAQ rich results only for well-known government and health sites, so the FAQPage markup will not produce FAQ snippets. It still describes the page accurately.
   - Breadcrumbs are eligible for rich results.
3. **Core Web Vitals are lab numbers from this computer.** Real-user data (CrUX) appears in Search Console only after the site has enough Chrome traffic, usually a few weeks. Phone city pages are the closest to the limit (about 2.1 s LCP on throttled 4G).
4. **Heading order:** the hidden estimate dialog and the city chooser in the header use H2 headings that come before the page's H1 in the HTML. Screen readers and search engines handle this, and the browser suite's accessibility checks pass, but a later cleanup could make those dialog titles non-heading elements.
5. **Places without their own photos:** 18 places show only "Projects Near". New photos appear on their page automatically once a project is added with the city's slug (see `docs/seo/city-project-photos.md`).
6. **`coverageAreaServed` in `src/content/site.ts`** is no longer used by the structured data (the 40 places replaced it). It is left in place in case other code is added that needs the county-level list.

## Recommendations that need outside access

These need the owner's accounts or a decision, so nothing was changed:

- **Google Business Profile:**
  - Keep one profile for San Jose.
  - Use the website link from the launch checklist.
  - Add the same service list as the site.
  - If you switch to a service-area business, add the 40 places, or the counties plus the main cities, as service areas.
  - Do not create profiles for other cities.
- **Bing Places:** claim or import the same profile from Google so name, address, phone and hours match.
- **Yelp, Facebook and Instagram:** check that the name, phone, website URL and hours match the site exactly. Add the website link where it is missing.
- **Apple Business Connect:** claim the listing with the same details. Apple Maps and Siri use it.
- **Manufacturer and program directories:** check that Mitsubishi Electric's Diamond Contractor locator, San José Clean Energy's EcoHome Network and the TECH Clean California contractor list point to `https://cozyhouseforever.com/`.
- **Reviews:** keep asking customers for Google reviews in the normal way. Do not add review markup to the site.
- **Analytics:** set up Google Analytics or another tool through the existing consent banner (`COZY_GA_ID`) when ready, to measure leads from search.
