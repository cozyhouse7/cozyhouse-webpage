# SEO migration notes

## Sources and original-site audit

The published WordPress robots file named `/sitemap.xml` and `/sitemap.rss`. The XML index exposed [the page sitemap](https://cozyhouseforever.com/page-sitemap.xml), which was retrieved and enumerated. The [service-area directory](https://cozyhouseforever.com/service-areas/) and sitemap listed the same 37 city routes after removing duplicate navigation entries. The current project preserves them and adds Pacifica, Atherton, and Portola Valley with their own local content.

The desktop homepage showed a horizontal scrollbar. The mobile hero put its calls to action below the opening frame, on top of a busy image. Navigation exposed duplicate desktop/mobile content and repeated the heat pump intent across separate pages. Several service pages reused generic H1s and duplicated content. The home contact form had few service choices and no message field. Service groupings on the homepage did not offer direct access to nine distinct services. The rebuild addresses each of these issues with a responsive header, text-and-photo hero, individual service cards, specific content, and visible contact actions.

The original privacy, terms, license, rebate and contact details were used as business references. Forms and external systems were reviewed without making bookings or sending test inquiries to production. The public site did not provide a reliable source for project-specific photos, exact project cities or independently confirmed Google aggregate ratings. Confirm any additional URLs from Search Console, analytics and WordPress before a future migration.

## Route decisions

The [CSV mapping](wordpress-url-map.csv) covers every published page-sitemap URL and the legacy homepage contact fragment.

- Keep the existing canonical paths for five service pages and all 37 city pages. The historical `/duotwork-repair/` spelling is intentional for that URL.
- The Next.js server permanently redirects `/cooling-heat-pump-installation/` to `/heating-heat-pump-installation/`. Verify that the future host preserves the one-hop HTTP 308 response.
- Keep `/repair-hvac-system/` indexable as the owner-approved guide to furnace repair, AC repair and ductwork. The Services directory links to it and its canonical URL belongs in the sitemap.
- Retain `/#contacts`. Browsers handle fragments locally, so there is no server-side fragment redirect. The new contact page has its own canonical path, `/contact/`.
- Keep the server-rendered regional headings and stable SEO metadata. Each city landing page uses the city from its own canonical URL.
- Use the new sitemap at `/sitemap.xml`. If external clients still request `/page-sitemap.xml`, `/wp-sitemap.xml` or `/sitemap_index.xml` after migration, point them at the new sitemap through the future host’s redirect rules. Retire the WordPress RSS sitemap if it is unused.

## Future cutover verification

1. Confirm business service coverage, insurance wording, project material, review link and current offer details with the company. Verify the existing Housecall Pro booking destination.
2. Compare the route map with indexed URLs and top landing pages from Search Console before applying redirects. Keep valuable paths or add specific replacements.
3. Validate HTTP status, trailing slashes, canonical URLs, HTML metadata, Open Graph assets, sitemap and robots rules on the future host. Verify the custom 404 serves an HTTP 404.
4. Check internal links, the sitemap and launch-day Search Console coverage. Verify any future inquiry integration and its records before enabling delivery.
