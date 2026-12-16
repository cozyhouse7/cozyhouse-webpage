import type { NextConfig } from "next";

/** Set COZY_NOINDEX=1 on staging only: every response then carries a noindex header. Production leaves it unset. */
const noindex = process.env.COZY_NOINDEX === "1";

const config: NextConfig = {
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  async headers() {
    return [{
      // Photos and icons: browsers keep them for a week and refresh them in the background after that.
      source: "/images/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
    }, {
      source: "/:path*",
      headers: [
        { key: "Referrer-Policy", value: "no-referrer" },
        { key: "Permissions-Policy", value: "geolocation=()" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        // Clickjacking protection and safe defaults that don't restrict the site's own or analytics scripts.
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'" },
        ...(noindex ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
      ],
    }];
  },
  // WordPress sitemap addresses that search engines and directories may still request after the move.
  async redirects() {
    return ["/page-sitemap.xml", "/wp-sitemap.xml", "/sitemap_index.xml", "/sitemap.rss"].map(source => ({ source, destination: "/sitemap.xml", permanent: true }));
  },
  experimental: { cpus: 2 },
};

export default config;
