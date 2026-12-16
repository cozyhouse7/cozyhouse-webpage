# Mobile and desktop performance report

Measured December 15, 2026 with `scripts/vitals-check.mjs` on a local production build (`npm run build`, `npm run preview`) in Microsoft Edge (Chromium), with the cache disabled. Raw numbers are in `vitals.json`.

- **Phone:** 390 × 844 at 3× density, touch, 4× CPU slowdown, and a slow 4G network (1.6 Mbps down, 750 Kbps up, 150 ms latency).
- **Desktop:** 1440 × 900, no throttling. The server is on the same computer, so desktop numbers show rendering cost, not network time.
- **What's measured:**
  - LCP and CLS come from the browser's own performance entries. CLS is measured while scrolling through the whole page, so lazy-loaded photos are included.
  - INP is estimated from the slowest interaction while opening the menu (Services menu on desktop), expanding an FAQ and opening a project photo, when the page has them. "No slow events" means no interaction took 16 ms or more.
  - "Transfer" is everything downloaded after scrolling the whole page.

Targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

| Page | Phone LCP | Phone CLS | Phone INP (est.) | Phone transfer | Desktop LCP | Desktop CLS | Desktop INP (est.) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 2.12 s | 0.000 | 80 ms | 1.0 MB | 0.13 s | 0.002 | 32 ms |
| `/heating-heat-pump-installation/` | 1.14 s | 0.055 | 136 ms | 0.9 MB | 0.11 s | 0.003 | 40 ms |
| `/services/` | 1.06 s | 0.028 | no slow events | 0.5 MB | 0.10 s | 0.002 | 32 ms |
| `/contact/` | 1.06 s | 0.000 | no slow events | 0.3 MB | 0.10 s | 0.011 | 32 ms |
| `/projects/` | 1.14 s | 0.000 | no slow events | 2.5 MB | 0.11 s | 0.003 | 32 ms |
| `/service-areas/` | 1.65 s | 0.000 | no slow events | 0.4 MB | 0.11 s | 0.002 | 32 ms |
| `/service-areas/san-jose/` | 2.10 s | 0.017 | 72 ms | 1.3 MB | 0.16 s | 0.002 | 32 ms |
| `/service-areas/saratoga/` | 2.12 s | 0.020 | 72 ms | 1.3 MB | 0.14 s | 0.002 | 32 ms |
| `/service-areas/pacifica/` | 2.10 s | 0.000 | 56 ms | 0.8 MB | 0.13 s | 0.002 | 32 ms |
| `/service-areas/palo-alto/` | 2.13 s | 0.000 | 56 ms | 0.8 MB | 0.13 s | 0.002 | 32 ms |

**Result:** all 20 measurements are within the targets.

## What keeps the numbers down

- **Images:**
  - Photos are AVIF with a WebP fallback, in responsive sizes.
  - Photos below the first screen load lazily.
  - All photos sit in fixed-ratio frames, so they never push content around.
- **City hero:**
  - The photo (the largest paint on phones) is now preloaded in AVIF at the size each screen uses: 1024 px on phones and tablets, 1600 px on desktops.
  - This brought phone LCP on city pages from about 2.33 s to 2.10 s without downloading a second copy.
- **Pages and fonts:**
  - Marketing pages are prerendered as static HTML. The interactive parts (menus, FAQ tools, the lightbox, forms) are small client components.
  - One self-hosted font file is preloaded with metric-matched fallbacks, so text does not jump when it loads.
- **Caching:** images are cached for a week (`Cache-Control: public, max-age=604800, stale-while-revalidate=86400`).

## Notes

- **The tightest pages** are the phone homepage and the phone city pages (about 2.1 s). Their largest element is the hero photo, on a deliberately slow network. Real phones on normal 4G or 5G and Wi-Fi are usually faster.
- **Our Work transfers 2.5 MB** on a phone only because the test scrolls through all 89 project photos. Its first screen loads about 0.35 MB.
- **These are lab measurements.** Google ranks with real-user data (Chrome UX Report), shown in Search Console under Core Web Vitals once there is enough traffic, usually within a few weeks of launch. Check that report on days 28 and 56 (see `search-console-bing-checklist.md`).
- **Hosting changes timing.** Hostinger's server location, HTTPS and compression will change these numbers. After launch, run PageSpeed Insights on the homepage, a service page and a city page, and compare.
