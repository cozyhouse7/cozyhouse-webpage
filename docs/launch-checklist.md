# Launch checklist: moving cozyhouseforever.com to the new site

Status on December 13, 2026. The code is ready. The remaining steps happen in GitHub, Hostinger, Housecall Pro, the inbox and Google, and need the owner's accounts.

## Ready in the code (verified)

- All 51 URLs from the WordPress page sitemap work on the new site: 49 keep their address, `/cooling-heat-pump-installation/` redirects once (308) to `/heating-heat-pump-installation/`, and `/repair-hvac-system/` stays as the repair guide.
- Old WordPress sitemap addresses (`/page-sitemap.xml`, `/wp-sitemap.xml`, `/sitemap_index.xml`, `/sitemap.rss`) redirect to `/sitemap.xml`.
- 65 pages return 200 with one H1, unique titles and descriptions, and canonical URLs on `https://cozyhouseforever.com`. Unknown pages return a real 404.
- The site's own `robots.txt` allows all crawlers (except `/api/`) and lists the sitemap.
- Lint, typecheck, unit tests, production build, browser suite and accessibility checks pass.
- The staging contact form delivered a labeled test inquiry (server returned 201), and a labeled Housecall Pro test booking was confirmed.

## 1. Before the switch

1. **Merge** the `seo-improvements` branch into `main` on GitHub (it merges cleanly). Staging should then show "Every day, 8 AM–8 PM" on `/contact/`.
2. **Check the tests:** the test inquiry ("TEST Website Check") arrived once in the inbox; delete it. Cancel the Housecall Pro test booking for Wednesday, December 16, 5:00 PM.
3. **Back up** the WordPress site (files and database) in Hostinger, and keep it until the new site has run well for a few weeks.
4. **Search Console (optional but recommended):** export the top pages for the last 3 months and check that each one is among the 51 addresses above.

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

1. Point `cozyhouseforever.com` to the new Node.js app in Hostinger.
2. Make sure HTTPS works for `cozyhouseforever.com` and `www.cozyhouseforever.com`, and that `www`, `http://` and `http://www` each redirect in one step to `https://cozyhouseforever.com` with the same path.
3. On staging, set `COZY_NOINDEX=1` and redeploy, so the staging copy stays out of search results.

## 4. Right after the switch (same day)

- [ ] `https://cozyhouseforever.com/` loads the new site; spot-check Services, a city page, Projects and Contact on a phone.
- [ ] `https://cozyhouseforever.com/robots.txt` has no Googlebot block; `/sitemap.xml` lists 65 pages.
- [ ] `/cooling-heat-pump-installation/` and `/page-sitemap.xml` redirect as expected.
- [ ] Send one labeled test inquiry from the live contact form and confirm it arrives once; tap Book Online and confirm Housecall Pro opens.
- [ ] Google Search Console: inspect the homepage, request indexing, and submit `https://cozyhouseforever.com/sitemap.xml`. Do the same in Bing Webmaster Tools.
- [ ] Google Business Profile: website link `https://cozyhouseforever.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`; switch to a service-area business so the street address is hidden (customers don't visit).

## 5. If something goes wrong

Point the domain back to the WordPress site from the backup in step 1.3. Typical reasons: pages return errors, Search Console shows the site blocked, or inquiries stop arriving.

## 6. Follow-up (days 7, 28 and 56)

Check Search Console for indexed pages and crawl errors, compare clicks and impressions with the previous period, and confirm leads and bookings are still arriving. See `docs/seo-improvements-2026-12-13.md` for the open content items.
