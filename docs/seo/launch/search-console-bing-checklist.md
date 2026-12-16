# After launch: Google Search Console and Bing Webmaster Tools

Do these after `cozyhouseforever.com` points to the new site (see `docs/launch-checklist.md`). They need the owner's Google and Microsoft accounts. Nothing here was done in advance.

## Day 1

**Google Search Console** (property `https://cozyhouseforever.com/`, or the domain property)

- [ ] **Sitemaps:** submit `https://cozyhouseforever.com/sitemap.xml`. It should read "Success" with 65 discovered pages. Remove old WordPress sitemaps from the list if they are there; they now redirect to the new one.
- [ ] **URL Inspection, live test:** run it on these pages and confirm "URL is available to Google", the canonical is the page itself and the page is not blocked by robots.txt. Request indexing for each:
  - `/`
  - `/heating-heat-pump-installation/`
  - `/services/`
  - `/service-areas/`
  - `/service-areas/san-jose/`
  - `/contact/`
- [ ] **Crawled HTML:** in the live test, open "View tested page" on the San Jose page. Check that the local facts, the Why Choose section and all 7 FAQ questions are in the HTML.
- [ ] **Rich Results Test** ([search.google.com/test/rich-results](https://search.google.com/test/rich-results)): test the homepage, one service page and the San Jose page.
  - Expect valid Breadcrumbs, and a valid FAQ entry that may not show as a rich result.
  - Any error should be fixed before requesting indexing again.
- [ ] **Settings → Crawl stats:** confirm robots.txt was fetched with status 200.

**Bing Webmaster Tools**

- [ ] Add the site. Import from Google Search Console is the fastest way and verifies it automatically.
- [ ] Submit `https://cozyhouseforever.com/sitemap.xml`.
- [ ] **URL Inspection:** check the homepage and `/service-areas/san-jose/`, then use "Request indexing".
- [ ] **IndexNow:** Bing supports it. It is optional and needs a key file in `public/`; ask the developer if you want it.

**Robots check (both)**

- [ ] Open `https://cozyhouseforever.com/robots.txt`. It must show `User-agent: *`, `Allow: /`, `Disallow: /api/` and the sitemap line, with no `User-agent: Googlebot / Disallow: /` (that rule is staging only).
- [ ] In Bing Webmaster Tools, use the robots.txt tester for Bingbot.
- [ ] Make sure no Hostinger or CDN "bot protection" or "block AI crawlers" setting is switched on for the production domain. Those settings would block OAI-SearchBot (ChatGPT search) and PerplexityBot. AI-training permissions were deliberately left unchanged in robots.txt.

## Day 7

- [ ] **Pages report (Indexing → Pages):**
  - Indexed pages should be climbing towards 65.
  - Look at "Not indexed" reasons. "Page with redirect" for the old `/cooling-heat-pump-installation/` address is expected.
  - "Discovered – currently not indexed" usually clears within weeks.
- [ ] **Sitemaps:** no errors.
- [ ] **Enhancements:** Breadcrumbs (and FAQ, if listed) show valid items and no errors.
- [ ] **Bing:** Site Explorer shows the new pages, and Sitemaps has no errors.

## Days 28 and 56

- [ ] **Performance → Search results:** compare clicks and impressions with the same period before launch. Check queries for city names ("heat pump installation Saratoga" and so on) and which pages they land on.
- [ ] **Core Web Vitals:** phone and desktop reports should show "Good" URLs once there is enough traffic. Compare with `performance-report.md`.
- [ ] **Pages:** all 40 city pages and all service pages indexed. If a city page is "Crawled – currently not indexed", make its content more specific, for example by adding a project photo from that city.
- [ ] **Links:** the top linked pages internally should include the services and San Jose.
- [ ] **Bing → Search Performance:** same comparison.
- [ ] **Leads:** confirm inquiries and Housecall Pro bookings are still arriving.

## Ongoing

- Add new project photos with the city's slug (see `docs/seo/city-project-photos.md`). They appear on that city page, the matching service page and Our Work automatically.
- Keep the Google Business Profile, Bing Places, Apple Business Connect, Yelp and Facebook details identical to the site: name, phone, website and hours.
- Re-run `node scripts/seo-audit.mjs` before any larger content change. It catches duplicate titles, broken links and mismatched FAQ markup.
- Rankings, AI answers and Maps positions are decided by Google, Microsoft and the AI providers. This work makes the site clear, fast and consistent; it cannot guarantee positions.
