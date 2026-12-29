# Launch checklist: moving cozyhouseforever.com to the new site

Status on December 15, 2026. The code is ready. The remaining steps happen in GitHub, Hostinger, Housecall Pro, the inbox and Google, and need the owner's accounts.

## Ready in the code (verified)

- All 51 URLs from the WordPress page sitemap work on the new site: 49 keep their address, `/cooling-heat-pump-installation/` redirects once (308) to `/heating-heat-pump-installation/`, and `/repair-hvac-system/` stays as the repair guide.
- Old WordPress sitemap addresses (`/page-sitemap.xml`, `/wp-sitemap.xml`, `/sitemap_index.xml`, `/sitemap.rss`) redirect to `/sitemap.xml`.
- 65 pages return 200 with one H1, unique titles and descriptions, and canonical URLs on `https://cozyhouseforever.com`. Unknown pages return a real 404.
- The site's own `robots.txt` allows all crawlers (except `/api/`) and lists the sitemap.
- Lint, typecheck, unit tests, production build, browser suite and accessibility checks pass.
- The final SEO pass (`docs/seo/launch/`) is complete:
  - unique titles, descriptions, local facts, Why Choose sections and 7-question local FAQs on all 40 city pages;
  - one business and website entity in the structured data, with 0 errors and 0 warnings on validator.schema.org;
  - no broken links, redirect chains or orphan pages;
  - lab Core Web Vitals within the targets on phone and desktop.
- The staging contact form delivered a labeled test inquiry (server returned 201), and a labeled Housecall Pro test booking was confirmed.

## 1. Before the switch

1. **Merge** the `seo-city-photos` pull request into `main` on GitHub. Staging should then show the city project photos and the "Why Homeowners in [City] Choose Cozy House" section on `/service-areas/san-jose/`.
2. **Confirm the facts** in `docs/seo/launch/owner-facts-to-confirm.md`, and correct anything that is wrong before the switch.
3. **Check the tests:** the test inquiry ("TEST Website Check") arrived once in the inbox; delete it. Cancel the Housecall Pro test booking for Wednesday, December 16, 5:00 PM.
4. **Back up** the WordPress site (files and database) in Hostinger, and keep it until the new site has run well for a few weeks.
5. **Search Console (optional but recommended):** export the top pages for the last 3 months and check that each one is among the 51 addresses above.

## 2. Production settings in Hostinger

Use Node.js 22.13 or later (or 24+), and the same build and start commands as staging (`npm run build`, then `next start`).

| Setting | Production value |
| --- | --- |
| `COZY_SITE_ORIGIN` | `https://cozyhouseforever.com` |
| `COZY_RESEND_API_KEY`, `COZY_RESEND_FROM` | Same delivery setup as staging (or the webhook pair) |
| `COZY_INQUIRY_DB` | A private, persistent path outside the public folder |
| `COZY_INQUIRY_HMAC_KEY` | A private 64-character hex key, kept stable |
| `COZY_INQUIRY_RETENTION_DAYS` | The approved number of days |
| `COZY_NOINDEX` | **Leave unset** |
| `COZY_GA_ID` and other tags | Only when analytics is set up |

**Crawl access:** staging's `robots.txt` currently blocks Googlebot (`User-agent: Googlebot / Disallow: /`). That rule comes from the Hostinger staging setup, not this code. Make sure the production domain does **not** carry it: after the switch, `https://cozyhouseforever.com/robots.txt` must show `User-agent: *`, `Allow: /` and the sitemap line, with no Googlebot block.

## 3. Switch the domain

Do these in one sitting: the site is down between steps 2 and 3. WordPress is moved, not deleted, so it stays available as the way back.

1. In hPanel, check the WordPress site's **Subdomains** page. Changing its domain deletes subdomains created inside it.
2. **Websites → ⋮ next to the WordPress site → Change domain → Use temporary domain.** Hostinger's older backups for that domain stop being available, so download one first if you want it.
3. **Websites → ⋮ next to the new site → Connect domain → `cozyhouseforever.com`.** SSL installs automatically. Leave the DNS records for Google email (MX) and `forms.cozyhouseforever.com` (Resend) as they are.
4. In the new site's **Environment variables**, set `COZY_SITE_ORIGIN` to `https://cozyhouseforever.com`, save and wait for the redeploy. With the staging address still in place, the contact form rejects every inquiry.
5. Check that HTTPS works on both addresses and that `www` goes to `https://cozyhouseforever.com` with the same path (the site does this itself).

The staging app becomes the live site, so there is no staging copy left. If you create a new one later, set `COZY_NOINDEX=1` there.

## 4. Right after the switch (same day)

- [ ] `https://cozyhouseforever.com/` loads the new site; spot-check Services, a city page, Projects and Contact on a phone.
- [ ] `https://cozyhouseforever.com/robots.txt` has no Googlebot block; `/sitemap.xml` lists 65 pages.
- [ ] No Hostinger or CDN bot-protection setting blocks Googlebot, Bingbot, OAI-SearchBot or PerplexityBot on the production domain. AI-training permissions stay as they are unless the owner decides otherwise.
- [ ] Every page links to `https://cozyhouseforever.com`, not the staging host. From a computer with Node.js, run `node scripts/seo-audit.mjs https://cozyhouseforever.com docs/seo/launch`. It should end with "No problems found".
- [ ] `/cooling-heat-pump-installation/` and `/page-sitemap.xml` redirect as expected.
- [ ] Send one labeled test inquiry from the live contact form and confirm it arrives once; tap Book Online and confirm Housecall Pro opens.
- [ ] Google Search Console and Bing Webmaster Tools: follow day 1 of `docs/seo/launch/search-console-bing-checklist.md` (sitemap, URL inspection, Rich Results Test).
- [ ] Google Business Profile: website link `https://cozyhouseforever.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`; switch to a service-area business so the street address is hidden (customers don't visit).

## 5. If something goes wrong

Move the new site to a temporary domain, then connect `cozyhouseforever.com` to the WordPress site again (the same menus as section 3). Typical reasons: pages return errors, Search Console shows the site blocked, or inquiries stop arriving.

## 6. Follow-up (days 7, 28 and 56)

Follow days 7, 28 and 56 of `docs/seo/launch/search-console-bing-checklist.md`: indexed pages, crawl errors, clicks and impressions, Core Web Vitals from real visitors, and leads and bookings. See `docs/seo-improvements-2026-12-13.md` for the open content items and `docs/seo/launch/README.md` for the remaining issues and recommendations that need outside access.
